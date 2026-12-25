// The same frame in raw WebGL 2 and raw WebGPU, shaped like the hero:
//  1. "outside" pass: 2048x1024 rgba16f with 5-octave fbm clouds, then a full mip chain
//  2. "room" pass at canvas size: box room, 8 pinholes x 5 taps of (1), 4 transport samples
//  3. "air" pass at half size: 24-step march sampling (1) at a blurred mip
//  4. composite to screen
const q = new URLSearchParams(location.search);
const api = q.get('api') ?? 'webgl2';
const W = +(q.get('w') ?? 1920), H = +(q.get('h') ?? 1080);
const N = +(q.get('frames') ?? 400), HOLES = +(q.get('holes') ?? 8);
const EW = 2048, EH = 1024, MIPS = 12;
const canvas = document.getElementById('c'); canvas.width = W; canvas.height = H;
const out = document.getElementById('o');
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(s.length * p))]; };
const stat = a => a.length ? { mean: +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(3), p50: +pct(a, .5).toFixed(3), p95: +pct(a, .95).toFixed(3), n: a.length } : null;

// ---- shader bodies written once in a tiny common subset, then specialised -----------------
const common = (g) => g ? `
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+17.;a*=.5;}return s;}
` : `
fn hash(p0:vec2f)->f32{var p=fract(p0*vec2f(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
fn noise(p:vec2f)->f32{let i=floor(p);var f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2f(1,0)),f.x),mix(hash(i+vec2f(0,1)),hash(i+vec2f(1,1)),f.x),f.y);}
fn fbm(p0:vec2f)->f32{var p=p0;var a=.5;var s=0.;for(var i=0;i<5;i++){s+=a*noise(p);p=p*2.03+17.;a*=.5;}return s;}
`;
const toWGSL = s => s; // bodies differ enough that both are spelled out below

async function runGL() {
  const t0 = performance.now();
  const gl = canvas.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' });
  gl.getExtension('EXT_color_buffer_float'); gl.getExtension('EXT_color_buffer_half_float');
  const tq = gl.getExtension('EXT_disjoint_timer_query_webgl2');
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  const vs = `#version 300 es
  out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}`;
  const head = `#version 300 es
  precision highp float;in vec2 uv;out vec4 o;uniform float t;`;
  const lib = common(true);
  const roomLib = `uniform sampler2D ext;
  vec2 dirUV(vec3 d){return vec2(atan(d.x,d.z)/2.3+.5,asin(clamp(d.y,-1.,1.))/1.5+.5);}
  vec2 box(vec3 ro,vec3 rd,vec3 b,out vec3 n){vec3 k=(sign(rd)*b-ro)/rd;float m=min(k.x,min(k.y,k.z));n=-sign(rd)*step(k.xyz,vec3(m));return vec2(m);}`;
  const fsExt = head + lib + `void main(){vec2 p=uv*vec2(6.,3.);float c=fbm(p+vec2(t*.05,0));float l=fbm(p+vec2(t*.05+.12,.1));vec3 sky=mix(vec3(1.4,.8,.4),vec3(.2,.35,.6),uv.y);o=vec4(mix(sky,vec3(1.8,1.2,.8)*(1.2-l),smoothstep(.45,.7,c)),1);}`;
  const fsRoom = head + roomLib + `uniform sampler2D tr;void main(){vec2 q=(uv*2.-1.)*vec2(1.7778,1.)*.47;vec3 ro=vec3(sin(t*.3)*.3,0,1.9),rd=normalize(vec3(q,-1.)),n;float m=box(ro,rd,vec3(2.6,1.55,3.),n).x;vec3 x=ro+rd*m,c=vec3(0);
  for(int h=0;h<${HOLES};h++){vec3 P=vec3(float(h&3)*.1-.15,float(h>>2)*.1,2.95);vec3 d=P-x;float r2=dot(d,d);vec3 e=normalize(d);float cs=max(dot(n,e),0.)*max(e.z,0.);for(int k=0;k<5;k++){float a=float(k)*2.4;vec3 j=vec3(cos(a),sin(a),0.)*sqrt(float(k)/5.)*.006;c+=textureLod(ext,dirUV(normalize(d+j)),1.5).rgb*cs/r2;}}
  vec2 l=x.xy*.2+x.z*.1+.5;vec3 tr4=texture(tr,l).rgb+texture(tr,l+.25).rgb+texture(tr,l+.5).rgb+texture(tr,l+.75).rgb;o=vec4(c*3.+tr4*.01,m);}`;
  const fsAir = head + roomLib + `uniform sampler2D depth;void main(){vec2 q=(uv*2.-1.)*vec2(1.7778,1.)*.47;vec3 ro=vec3(sin(t*.3)*.3,0,1.9),rd=normalize(vec3(q,-1.));float m=texture(depth,uv).a;vec3 s=vec3(0);float dt=m/24.,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));for(int i=0;i<24;i++){vec3 x=ro+rd*(float(i)+j)*dt;vec3 d=vec3(0,0,2.95)-x;s+=textureLod(ext,dirUV(normalize(d)),4.).rgb/(dot(d,d)+.02)*dt;}o=vec4(s*.03,1);}`;
  const fsOut = head + `uniform sampler2D a,b;void main(){vec3 c=texture(a,uv).rgb+texture(b,uv).rgb;c=c/(1.+c);o=vec4(pow(c,vec3(1./2.2)),1);}`;
  const prog = (f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); return p; };
  const tex = (w, h, m) => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texStorage2D(gl.TEXTURE_2D, m, gl.RGBA16F, w, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, m > 1 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); return { x, f, w, h }; };
  const P = { ext: prog(fsExt), room: prog(fsRoom), air: prog(fsAir), out: prog(fsOut) };
  const T = { ext: tex(EW, EH, MIPS), room: tex(W, H, 1), air: tex(W >> 1, H >> 1, 1), tr: tex(1024, 1024, 1) };
  gl.bindVertexArray(gl.createVertexArray());
  const pass = (p, target, t, inputs) => { gl.useProgram(p); gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.f : null); gl.viewport(0, 0, target ? target.w : W, target ? target.h : H); gl.uniform1f(gl.getUniformLocation(p, 't'), t); let u = 0; for (const k in inputs) { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, inputs[k].x); gl.uniform1i(gl.getUniformLocation(p, k), u++); } gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const frame = t => { pass(P.ext, T.ext, t, {}); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.ext.x); gl.generateMipmap(gl.TEXTURE_2D); pass(P.room, T.room, t, { ext: T.ext, tr: T.tr }); pass(P.air, T.air, t, { ext: T.ext, depth: T.room }); pass(P.out, null, t, { a: T.room, b: T.air }); };
  frame(0); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  const init = performance.now() - t0, gpu = [], pend = [];
  return { renderer, init, step(t) { let qy; if (tq && pend.length < 8) { qy = gl.createQuery(); gl.beginQuery(tq.TIME_ELAPSED_EXT, qy); } frame(t); if (qy) { gl.endQuery(tq.TIME_ELAPSED_EXT); pend.push(qy); } while (pend.length && gl.getQueryParameter(pend[0], gl.QUERY_RESULT_AVAILABLE)) { const x = pend.shift(); if (!gl.getParameter(tq.GPU_DISJOINT_EXT)) gpu.push(gl.getQueryParameter(x, gl.QUERY_RESULT) / 1e6); gl.deleteQuery(x); } }, gpu };
}

async function runGPU() {
  const t0 = performance.now();
  const ad = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
  const hasT = ad.features.has('timestamp-query');
  const dev = await ad.requestDevice({ requiredFeatures: hasT ? ['timestamp-query'] : [] });
  const fmt = navigator.gpu.getPreferredCanvasFormat(); const ctx = canvas.getContext('webgpu'); ctx.configure({ device: dev, format: fmt, alphaMode: 'opaque' });
  const lib = common(false);
  const vs = `struct V{@builtin(position) p:vec4f,@location(0) uv:vec2f};@vertex fn vs(@builtin(vertex_index) i:u32)->V{var v:V;let p=vec2f(f32((i<<1)&2),f32(i&2));v.uv=vec2f(p.x,1.-p.y);v.p=vec4f(p*2.-1.,0,1);return v;}
  struct U{t:f32};@group(0) @binding(0) var<uniform> u:U;@group(0) @binding(1) var s:sampler;@group(0) @binding(2) var A:texture_2d<f32>;@group(0) @binding(3) var B:texture_2d<f32>;`;
  const roomLib = `fn dirUV(d:vec3f)->vec2f{return vec2f(atan2(d.x,d.z)/2.3+.5,asin(clamp(d.y,-1.,1.))/1.5+.5);}`;
  const fExt = vs + lib + `@fragment fn fs(v:V)->@location(0) vec4f{let p=v.uv*vec2f(6.,3.);let c=fbm(p+vec2f(u.t*.05,0));let l=fbm(p+vec2f(u.t*.05+.12,.1));let sky=mix(vec3f(1.4,.8,.4),vec3f(.2,.35,.6),v.uv.y);return vec4f(mix(sky,vec3f(1.8,1.2,.8)*(1.2-l),smoothstep(.45,.7,c)),1);}`;
  const fRoom = vs + roomLib + `@fragment fn fs(v:V)->@location(0) vec4f{let q=(v.uv*2.-1.)*vec2f(1.7778,1.)*.47;let ro=vec3f(sin(u.t*.3)*.3,0,1.9);let rd=normalize(vec3f(q,-1.));let k=(sign(rd)*vec3f(2.6,1.55,3.)-ro)/rd;let m=min(k.x,min(k.y,k.z));let n=-sign(rd)*step(k,vec3f(m));let x=ro+rd*m;var c=vec3f(0);
  for(var h=0;h<${HOLES};h++){let P=vec3f(f32(h&3)*.1-.15,f32(h>>2)*.1,2.95);let d=P-x;let r2=dot(d,d);let e=normalize(d);let cs=max(dot(n,e),0.)*max(e.z,0.);for(var k2=0;k2<5;k2++){let a=f32(k2)*2.4;let j=vec3f(cos(a),sin(a),0.)*sqrt(f32(k2)/5.)*.006;c+=textureSampleLevel(A,s,dirUV(normalize(d+j)),1.5).rgb*cs/r2;}}
  let l=x.xy*.2+x.z*.1+.5;let tr4=textureSampleLevel(B,s,l,0.).rgb+textureSampleLevel(B,s,l+.25,0.).rgb+textureSampleLevel(B,s,l+.5,0.).rgb+textureSampleLevel(B,s,l+.75,0.).rgb;return vec4f(c*3.+tr4*.01,m);}`;
  const fAir = vs + roomLib + `@fragment fn fs(v:V)->@location(0) vec4f{let q=(v.uv*2.-1.)*vec2f(1.7778,1.)*.47;let ro=vec3f(sin(u.t*.3)*.3,0,1.9);let rd=normalize(vec3f(q,-1.));let m=textureSampleLevel(B,s,v.uv,0.).a;var c=vec3f(0);let dt=m/24.;let j=fract(52.98*fract(dot(v.p.xy,vec2f(.0671,.00584))));for(var i=0;i<24;i++){let x=ro+rd*(f32(i)+j)*dt;let d=vec3f(0,0,2.95)-x;c+=textureSampleLevel(A,s,dirUV(normalize(d)),4.).rgb/(dot(d,d)+.02)*dt;}return vec4f(c*.03,1);}`;
  const fOut = vs + `@fragment fn fs(v:V)->@location(0) vec4f{var c=textureSampleLevel(A,s,v.uv,0.).rgb+textureSampleLevel(B,s,v.uv,0.).rgb;c=c/(1.+c);return vec4f(pow(c,vec3f(1./2.2)),1);}`;
  const fMip = vs + `@fragment fn fs(v:V)->@location(0) vec4f{return textureSampleLevel(A,s,v.uv,0.);}`;
  const bgl = dev.createBindGroupLayout({ entries: [{ binding: 0, visibility: 3, buffer: {} }, { binding: 1, visibility: 2, sampler: {} }, { binding: 2, visibility: 2, texture: {} }, { binding: 3, visibility: 2, texture: {} }] });
  const layout = dev.createPipelineLayout({ bindGroupLayouts: [bgl] });
  const pipe = (code, format) => { const m = dev.createShaderModule({ code }); return dev.createRenderPipelineAsync({ layout, vertex: { module: m }, fragment: { module: m, targets: [{ format }] } }); };
  const [pE, pR, pA, pO, pM] = await Promise.all([pipe(fExt, 'rgba16float'), pipe(fRoom, 'rgba16float'), pipe(fAir, 'rgba16float'), pipe(fOut, fmt), pipe(fMip, 'rgba16float')]);
  const tex = (w, h, m) => dev.createTexture({ size: [w, h], mipLevelCount: m, format: 'rgba16float', usage: 0x14 });
  const E = tex(EW, EH, MIPS), R = tex(W, H, 1), A = tex(W >> 1, H >> 1, 1), Tr = tex(1024, 1024, 1);
  const ub = dev.createBuffer({ size: 16, usage: 0x48 }); const smp = dev.createSampler({ magFilter: 'linear', minFilter: 'linear', mipmapFilter: 'linear' });
  const bg = (a, b) => dev.createBindGroup({ layout: bgl, entries: [{ binding: 0, resource: { buffer: ub } }, { binding: 1, resource: smp }, { binding: 2, resource: a }, { binding: 3, resource: b }] });
  const mv = i => E.createView({ baseMipLevel: i, mipLevelCount: 1 }); const mips = [...Array(MIPS)].map((_, i) => mv(i)); const trv = Tr.createView();
  const bE = bg(trv, trv), bR = bg(E.createView(), trv), bA = bg(E.createView(), R.createView()), bO = bg(R.createView(), A.createView()), bM = mips.slice(0, -1).map(m => bg(m, trv));
  const qs = hasT && dev.createQuerySet({ type: 'timestamp', count: 2 }), qb = hasT && dev.createBuffer({ size: 16, usage: 0x204 }), pool = [];
  const gpu = []; let last = MIPS + 3;
  const frame = (t, timed) => {
    dev.queue.writeBuffer(ub, 0, new Float32Array([t])); const ce = dev.createCommandEncoder(); let i = 0;
    const pass = (p, b, view) => { const ts = timed && (i === 0 || i === last - 1) ? { querySet: qs, ...(i === 0 ? { beginningOfPassWriteIndex: 0 } : { endOfPassWriteIndex: 1 }) } : undefined; i++; const r = ce.beginRenderPass({ colorAttachments: [{ view, loadOp: 'clear', storeOp: 'store' }], timestampWrites: ts }); r.setPipeline(p); r.setBindGroup(0, b); r.draw(3); r.end(); };
    pass(pE, bE, mips[0]); for (let m = 1; m < MIPS; m++) pass(pM, bM[m - 1], mips[m]); pass(pR, bR, R.createView()); pass(pA, bA, A.createView()); pass(pO, bO, ctx.getCurrentTexture().createView());
    if (i !== last) last = i;
    let rb; if (timed) { rb = pool.pop() ?? dev.createBuffer({ size: 16, usage: 9 }); ce.resolveQuerySet(qs, 0, 2, qb, 0); ce.copyBufferToBuffer(qb, 0, rb, 0, 16); }
    dev.queue.submit([ce.finish()]);
    if (rb) rb.mapAsync(1).then(() => { const [a, b] = new BigUint64Array(rb.getMappedRange()); const d = Number(b - a) / 1e6; if (d > 0 && d < 1000) gpu.push(d); rb.unmap(); pool.push(rb); });
  };
  frame(0, false); await dev.queue.onSubmittedWorkDone(); const init = performance.now() - t0; const i = ad.info;
  return { renderer: [i.vendor, i.architecture, i.device, i.description].filter(Boolean).join(' '), init, step: t => frame(t, hasT && pool.length + 1 > 0), gpu };
}

const r = await (api === 'webgpu' ? runGPU() : runGL());
const cpu = [], dt = []; let n = 0, prev = 0;
await new Promise(res => requestAnimationFrame(function f(now) {
  if (n > 20) dt.push(now - prev); prev = now; const a = performance.now(); r.step(now / 1000); const b = performance.now(); if (n > 20) cpu.push(b - a);
  if (n++ < N) requestAnimationFrame(f); else setTimeout(res, 300);
}));
const result = { api, size: `${W}x${H}`, holes: HOLES, renderer: r.renderer, initMs: +r.init.toFixed(1), gpuMs: stat(r.gpu.slice(20)), cpuMs: stat(cpu), frameMs: stat(dt), ua: navigator.userAgent.match(/Chrome\/[\d.]+|Version\/[\d.]+/)?.[0] };
out.textContent = JSON.stringify(result, null, 1); window.__result = result;
