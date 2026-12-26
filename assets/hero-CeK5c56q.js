import"./modulepreload-polyfill-BnyTyFZV.js";import{_ as u,a as h,c as g,d as _,f as i,g as a,h as o,i as s,l as c,m as l,n as e,p as d,r as f,t as p,u as m}from"./shared-so0bFxZU.js";import{n as t,t as n}from"./studio-B-sjiId9.js";var r=`
uniform vec4 uView; // width, height, camera distance, time
vec4 project(vec3 p){
  float w = uView.z - p.z, n = uView.z*.35, f = uView.z*1.8;
  return vec4(p.x*2.*uView.z/uView.x, p.y*2.*uView.z/uView.y, ((f+n)*w - 2.*f*n)/(f-n), w);
}`,v=`
in vec2 uv; out vec4 o; uniform sampler2D src; uniform vec2 px; uniform float first;
vec3 s(vec2 d){ vec4 c = texture(src, uv + d*px); return first > .5 ? c.rgb*smoothstep(.75, 2.6, max(c.r, max(c.g, c.b))) : c.rgb; }
void main(){ o = vec4((s(vec2(0))*4. + s(vec2(-1,-1)) + s(vec2(1,-1)) + s(vec2(-1,1)) + s(vec2(1,1)))/8., 1.); }`,y=`
in vec2 uv; out vec4 o; uniform sampler2D src; uniform vec2 px;
vec3 s(vec2 d){ return texture(src, uv + d*px).rgb; }
void main(){ o = vec4((s(vec2(-2,0)) + s(vec2(2,0)) + s(vec2(0,2)) + s(vec2(0,-2)) + 2.*(s(vec2(-1,1)) + s(vec2(1,1)) + s(vec2(-1,-1)) + s(vec2(1,-1))))/12., 1.); }`,b=`
in vec2 uv; out vec4 o; uniform sampler2D src, glow; uniform vec4 k; // exposure, bloom, time, unused
${t}void main(){
  vec4 c = texture(src, uv); vec3 g = texture(glow, uv).rgb*k.y;
  vec3 col = enc(film((c.rgb/max(c.a, 1e-3) + g)*k.x))*c.a + enc(film(g*k.x))*(1. - c.a)*.6;
  float n = (ign(gl_FragCoord.xy + fract(k.z*7.)*61.) - .5)/200.;
  o = vec4(col + n*c.a, c.a < 1. && c.a > 0. ? c.a + n*1.4 : c.a);
}`,x=class{host;canvas;gl;width=1;height=1;dpr=1;time=0;quality=1;state=`loading`;reducedMotion;stats={frames:0,interval:16.7,work:0,resizes:0};ready;opts;msaa;scene;chain=[];programs;empty;raf=0;last=0;onscreen=!0;dirty=!0;disposed=!1;held=!1;built=!1;window=[];calm=0;ceiling=1;cleanup=[];constructor(e,t){this.host=e,this.opts={layers:t.layers,onState:t.onState,fov:t.fov??28,maxDpr:t.maxDpr??2,maxPixels:t.maxPixels??4e6,bloom:t.bloom??.1,exposure:t.exposure??1,clock:t.clock??`auto`},this.reducedMotion=matchMedia(`(prefers-reduced-motion: reduce)`).matches,this.canvas=document.createElement(`canvas`),this.canvas.setAttribute(`aria-hidden`,`true`),this.canvas.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none`,e.append(this.canvas);let n=this.canvas.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});if(!n||!n.getExtension(`EXT_color_buffer_float`)){this.setState(`unsupported`),this.canvas.remove(),this.ready=Promise.resolve();return}this.gl=n;let r=(e,t,n)=>{e.addEventListener(t,n),this.cleanup.push(()=>e.removeEventListener(t,n))};r(this.canvas,`webglcontextlost`,e=>{e.preventDefault(),this.disposed||(this.built=!1,this.msaa=this.scene=void 0,this.chain=[],cancelAnimationFrame(this.raf),this.raf=0,this.setState(`lost`))}),r(this.canvas,`webglcontextrestored`,()=>{this.disposed||this.build()}),r(document,`visibilitychange`,()=>this.schedule());let i=new ResizeObserver(()=>{this.measure(),this.dirty=!0,this.schedule()});i.observe(e);let a=new IntersectionObserver(([e])=>{this.onscreen=e.isIntersecting,this.schedule()},{rootMargin:`64px`});a.observe(e),this.cleanup.push(()=>i.disconnect(),()=>a.disconnect()),this.measure(),this.ready=this.build()}get distance(){return this.height/2/Math.tan(this.opts.fov*Math.PI/360)}get view(){return[this.width,this.height,this.distance,this.time]}get running(){return this.raf!==0}invalidate(){this.dirty=!0,this.schedule()}hold(e){e!==this.held&&(this.held=e,this.dirty=!0,this.schedule())}tick(e){if(!this.built||this.disposed)return!1;this.time+=e;let t=!1;for(let n of this.opts.layers)n.update?.(this,e)&&(t=!0);return(t||this.dirty)&&(this.dirty=!1,this.render()),t}dispose(){if(!this.disposed){this.disposed=!0,cancelAnimationFrame(this.raf),this.raf=0;for(let e of this.cleanup)e();if(this.gl){if(this.built)for(let e of this.opts.layers)e.dispose?.(this);this.freeTargets(),this.gl.getExtension(`WEBGL_lose_context`)?.loseContext()}this.canvas.remove()}}setState(e){this.state=e,this.canvas.style.visibility=e===`lost`?`hidden`:``,this.host.dataset.tachyscope=e,this.opts.onState?.(e)}async build(){let e=this.gl;e.getExtension(`EXT_color_buffer_float`);let[t,n,r]=await Promise.all([o(e,i,v),o(e,i,y),o(e,i,b),...this.opts.layers.map(e=>e.init(this))]);this.disposed||e.isContextLost()||(this.programs={down:t,up:n,finish:r},this.empty=e.createVertexArray(),this.freeTargets(),this.built=!0,this.measure(!0),this.dirty=!0,this.tick(0),this.setState(`live`),this.schedule())}measure(e=!1){let t=this.host.getBoundingClientRect(),n=Math.max(1,Math.round(this.host.clientWidth||t.width)),r=Math.max(1,Math.round(this.host.clientHeight||t.height)),i=Math.min(devicePixelRatio||1,this.opts.maxDpr,Math.max(1,Math.sqrt(this.opts.maxPixels/(n*r))))*this.quality;if(!e&&n===this.width&&r===this.height&&Math.abs(i-this.dpr)<.001)return;let a=n!==this.width||r!==this.height||e;if(this.width=n,this.height=r,this.dpr=i,this.built&&(this.freeTargets(),this.stats.resizes++,a))for(let e of this.opts.layers)e.resize?.(this)}freeTargets(){this.msaa?.dispose(),this.scene?.dispose();for(let e of this.chain)e.dispose();this.msaa=this.scene=void 0,this.chain=[]}targets(){if(this.msaa)return;let e=this.gl,t=e.getParameter(e.MAX_RENDERBUFFER_SIZE),n=Math.min(t,Math.round(this.width*this.dpr)),r=Math.min(t,Math.round(this.height*this.dpr));this.canvas.width=n,this.canvas.height=r;let i=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES);this.msaa=l(e,n,r,e.RGBA16F,Math.min(4,i?.[0]??0)),this.scene=a(e,n,r,e.RGBA16F);for(let t=0,i=n>>1,o=r>>1;t<6&&Math.min(i,o)>8;t++,i>>=1,o>>=1)this.chain.push(a(e,i,o,e.RGBA16F))}render(){this.targets();let e=this.gl,{down:t,up:n,finish:r}=this.programs,i=this.scene,a=this.chain;for(let e of this.opts.layers)e.prepare?.(this);e.bindFramebuffer(e.FRAMEBUFFER,this.msaa.fbo),e.viewport(0,0,i.w,i.h),e.clearColor(0,0,0,0),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.disable(e.BLEND);for(let e of this.opts.layers)e.draw(this);e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.bindFramebuffer(e.READ_FRAMEBUFFER,this.msaa.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,i.fbo),e.blitFramebuffer(0,0,i.w,i.h,0,0,i.w,i.h,e.COLOR_BUFFER_BIT,e.NEAREST),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[e.COLOR_ATTACHMENT0,e.DEPTH_ATTACHMENT]),e.bindVertexArray(this.empty);let o=(t,n,r,a)=>{e.bindFramebuffer(e.FRAMEBUFFER,r?r.fbo:null),e.viewport(0,0,r?r.w:i.w,r?r.h:i.h),t.use(a),t.tex(`src`,0,n.tex)};a.forEach((n,r)=>{let s=r?a[r-1]:i;o(t,s,n,{px:[1/s.w,1/s.h],first:+!r}),e.drawArrays(e.TRIANGLES,0,3)}),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let t=a.length-1;t>0;t--){let r=a[t];o(n,r,a[t-1],{px:[.5/r.w,.5/r.h]}),e.drawArrays(e.TRIANGLES,0,3)}e.disable(e.BLEND),o(r,i,null,{k:[this.opts.exposure,this.opts.bloom,this.reducedMotion?0:this.time,0]}),r.tex(`glow`,1,a[0]?.tex??null),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),this.stats.frames++}schedule(){!this.built||this.disposed||this.held||!this.onscreen||document.hidden||this.opts.clock!==`auto`?(cancelAnimationFrame(this.raf),this.raf=0,this.last=0,this.window.length=0):this.raf||=requestAnimationFrame(this.loop)}loop=e=>{this.raf=0;let t=this.last?e-this.last:16.7;this.last=e;let n=performance.now(),r=this.tick(h(t/1e3,0,.05));this.stats.work=performance.now()-n,this.govern(t),r||this.dirty?this.schedule():this.last=0};govern(e){if(e>250||(this.window.push(e),this.window.length<40))return;let t=[...this.window].sort((e,t)=>e-t);this.window.length=0;let n=t[20],r=t[34];if(this.stats.interval=n,n>20||r>34){if(this.quality<=.5)return;this.calm<0&&(this.ceiling=this.quality*.85),this.quality=Math.max(.5,this.quality*.85),this.calm=0,this.measure(),this.dirty=!0}else++this.calm>8&&this.quality<this.ceiling&&(this.quality=Math.min(this.ceiling,this.quality/.85),this.calm=-4,this.measure(),this.dirty=!0)}},S=`
uniform vec4 uFold;  // amplitude, wavelength, sway time, bunch wavelength
uniform vec4 uSeam;  // x at mid height, slope, slider y, 1 when there is a seam
uniform vec4 uOpen;  // opening width, opening length, slide-out 0..1, slider scale
uniform sampler2D uRipple;
float seamX(float t){ return uSeam.x + uSeam.y*(t - uView.y*.5); }
float gapAt(float t){
  float d = max(uSeam.z - t, 0.);
  d = d*d/(d + 46.*uOpen.w);
  return uSeam.w*(uOpen.x*(1. - exp(-d/uOpen.y)));
}
vec3 cloth(vec2 st){
  float s = st.x, t = st.y, H = uView.y;
  float a = 6.2832*s/uFold.y + .55*sin(3.1*t/H + 1.3) + .12*sin(uFold.z*.5);
  float z = sin(a) + .42*sin(a*1.73 + 2.1 + .8*t/H) + .2*sin(a*3.1 - 2.6*t/H + uFold.z*.23);
  z *= uFold.x*(.5 + .5*t/H);
  float x = s;
  if (uSeam.w > .5) {
    float q0 = s - seamX(t), side = q0 < 0. ? -1. : 1., q = abs(q0);
    float room = side < 0. ? uSeam.x : uView.x - uSeam.x;
    float L = room*1.15, g = gapAt(t), k = exp(-q/L), out1 = uOpen.z;
    float lag = out1*(1.12 - .12*t/H);
    float squeeze = clamp(g/L*k + .42*lag, 0., .75);
    z *= 1. - .85*exp(-q/(70.*uOpen.w));
    z += squeeze*uFold.w*.36*(1. - exp(-q/(uFold.w*.5)))*sin(6.2832*q/uFold.w + .9*sin(4.*t/H));
    z += 34.*uOpen.w*exp(-q/(90.*uOpen.w))*smoothstep(0., .22*H, uSeam.z - t);
    x = seamX(t) + side*(q*(1. - .42*lag) + g*k + lag*(room + 80.*uOpen.w));
  }
  z += texture(uRipple, st/uView.xy).r;
  return vec3(x - uView.x*.5, uView.y*.5 - t, z);
}`,C=64,w=40,T=class{amp=15;wave=420;bunch=110;hasSeam=!1;seamX=0;slope=0;sliderY=0;opening=0;openLength=1;out=0;scale=1;sway=0;w=1;h=1;height=new Float32Array(2560);speed=new Float32Array(2560);energy=0;tex=null;unit=7;init(e){let t=e.gl;this.tex=u(t,C,w,t.R16F),this.upload(t)}dispose(e){e.deleteTexture(this.tex),this.tex=null}resize(e){this.w=e.width,this.h=e.height}get height0(){return this.h}uniforms(){return{uFold:[this.amp,this.wave,this.sway,this.bunch],uSeam:[this.seamX,this.slope,this.sliderY,+!!this.hasSeam],uOpen:[this.opening,this.openLength,this.out,this.scale]}}bind(e){e.tex(`uRipple`,this.unit,this.tex)}poke(e,t,n,r){let i=e/this.w*C,a=t/this.h*w,o=n/this.w*C,s=n/this.h*w;for(let e=Math.max(1,Math.floor(a-s*2));e<Math.min(39,a+s*2);e++)for(let t=Math.max(1,Math.floor(i-o*2));t<Math.min(63,i+o*2);t++){let n=((t-i)/o)**2+((e-a)/s)**2;this.speed[e*C+t]+=r*Math.exp(-n)}this.energy=1}update(e,t){if(this.energy<.001||t===0)return!1;let{height:n,speed:r}=this,i=Math.max(1,Math.ceil(t/.006)),a=t/i,o=0;for(let e=0;e<i;e++){for(let e=1;e<39;e++)for(let t=1;t<63;t++){let i=e*C+t;r[i]+=((n[i-1]+n[i+1]+n[i-C]+n[i+C]-4*n[i])*900-n[i]*30-r[i]*3.4)*a}for(let e=0;e<n.length;e++)n[e]+=r[e]*a}for(let e=0;e<n.length;e+=3)o=Math.max(o,Math.abs(n[e]),Math.abs(r[e])*.02);return this.energy=o<.03?0:o,this.energy||(n.fill(0),r.fill(0)),this.upload(e),this.energy>0}upload(e){e.activeTexture(e.TEXTURE0+this.unit),e.bindTexture(e.TEXTURE_2D,this.tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,C,w,e.RED,e.FLOAT,this.height)}seamAt(e){return this.seamX+this.slope*(e-this.h*.5)}gapAt(e){if(!this.hasSeam)return 0;let t=Math.max(this.sliderY-e,0);return t=t*t/(t+46*this.scale),this.opening*(1-Math.exp(-t/this.openLength))}at(e,t){let n=this.h,r=this.w,i=Math.sin,a=6.2832*e/this.wave+.55*i(3.1*t/n+1.3)+.12*i(this.sway*.5),o=i(a)+.42*i(a*1.73+2.1+.8*t/n)+.2*i(a*3.1-2.6*t/n+this.sway*.23);o*=this.amp*(.5+.5*t/n);let s=e;if(this.hasSeam){let a=this.seamAt(t),c=e-a,l=c<0?-1:1,u=Math.abs(c),d=l<0?this.seamX:r-this.seamX,f=d*1.15,p=this.gapAt(t),m=Math.exp(-u/f),h=this.out*(1.12-.12*t/n),g=Math.min(.75,Math.max(0,p/f*m+.42*h));o*=1-.85*Math.exp(-u/(70*this.scale)),o+=g*this.bunch*.36*(1-Math.exp(-u/(this.bunch*.5)))*i(6.2832*u/this.bunch+.9*i(4*t/n)),o+=34*this.scale*Math.exp(-u/(90*this.scale))*_(0,.22*n,this.sliderY-t),s=a+l*(u*(1-.42*h)+p*m+h*(d+80*this.scale))}return[s-r/2,n/2-t,o]}pick(e,t){if(!this.hasSeam)return[e,t];let n=e<this.seamAt(t)?-1:1,r=e;for(let n=0;n<6;n++)r+=e-(this.at(r,t)[0]+this.w/2);return(r-this.seamAt(t))*n>0?[r,t]:null}},E=`
layout(location=0) in vec3 grid; // side, u, v
uniform vec4 uCut; // inner offset, margin, unused, unused
out vec3 vP, vN; out vec2 vQ; out vec3 vT;
${r}${S}
void main(){
  float t = mix(-uCut.y, uView.y + uCut.y, grid.z), s, q = 1e4;
  if (uSeam.w > .5) {
    float room = (grid.x < 0. ? uSeam.x : uView.x - uSeam.x) + uCut.y + abs(uSeam.y)*uView.y*.5;
    q = uCut.x + mix(grid.y, grid.y*grid.y, .55)*room;
    s = seamX(t) + grid.x*q;
  } else {
    s = mix(-uCut.y, uView.x + uCut.y, grid.y);
    if (grid.x > 0.) { gl_Position = vec4(2, 2, 2, 1); return; }
  }
  vec2 st = vec2(s, t);
  float e = 4.;
  vec3 P = cloth(st), A = cloth(st + vec2(uSeam.w > .5 ? grid.x*e : e, 0.)) - P, B = cloth(st - vec2(0., e)) - P;
  if (uSeam.w > .5) A *= grid.x;
  vP = P; vN = cross(A, B); vT = A; vQ = vec2(q, t);
  P.z -= 5.;
  gl_Position = project(P);
}`,D=`
in vec3 vP, vN; in vec2 vQ; in vec3 vT; out vec4 o;
uniform vec4 uColor; // linear rgb, sheen
uniform vec4 uView;
${n}
void main(){
  vec3 N = normalize(vN), V = normalize(vec3(0., 0., uView.z) - vP), T = normalize(vT);
  if (dot(N, V) < 0.) N = -N;
  // Satin: warp threads scatter across, so the highlight stretches along the fold.
  float w = sin((vP.x + vP.y)*1.9)*.02 + sin((vP.x*2.7 - vP.y*3.1)*.9)*.015;
  vec3 R = reflect(-V, normalize(N + T*w));
  vec3 spec = studio(R, .34)*.5 + studio(R, .8)*.5;
  vec3 dif = studio(N, 1.)*.5;
  float f = pow(1. - max(dot(N, V), 0.), 3.);
  vec3 c = uColor.rgb*(dif + spec*uColor.w) + spec*uColor.w*(.05 + .3*f);
  o = vec4(c*smoothstep(-70., 20., vP.z), 1.);
}`,O=`
out vec2 xy; ${r}
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); xy = vec2(p.x*uView.x, (1. - p.y)*uView.y); gl_Position = vec4(p*2. - 1., .9999, 1.); }`,k=`
in vec2 xy; out vec4 o; uniform float uShade;
${r}${S}
void main(){
  // What the parted cloth throws onto the page underneath.
  float t = xy.y - 14., sx = seamX(t), lag = uOpen.z*(1.12 - .12*t/uView.y);
  float side = xy.x < sx ? -1. : 1., room = side < 0. ? uSeam.x : uView.x - uSeam.x;
  float edge = gapAt(t) + lag*(room + 80.*uOpen.w);
  float d = edge - abs(xy.x - sx);
  float a = .62*exp(-max(d, 0.)/(16.*uOpen.w)) + .34*exp(-max(d, 0.)/(90.*uOpen.w));
  a *= smoothstep(1.02, .7, uOpen.z);
  o = vec4(vec3(.02, .0, .004)*a, a)*uShade;
}`,A=class{cloth;options;geo;program;shade;blank;count=0;constructor(e,t){this.cloth=e,this.options=t}async init(e){let t=e.gl;if(this.cloth.init(e),[this.program,this.shade]=await Promise.all([o(t,E,D),o(t,O,k)]),t.isContextLost())return;let n=[],r=[];for(let e of[-1,1]){let t=n.length/3;for(let t=0;t<=56;t++)for(let r=0;r<=120;r++)n.push(e,r/120,t/56);for(let e=0;e<56;e++)for(let n=0;n<120;n++){let i=t+e*121+n,a=i+120+1;r.push(i,a,i+1,i+1,a,a+1)}}this.count=r.length,this.geo=d(t,[{loc:0,size:3,data:new Float32Array(n)}],new Uint16Array(r)),this.blank=t.createVertexArray()}resize(e){this.cloth.resize(e)}update(e,t){return this.cloth.update(e.gl,t)}draw(e){let t=e.gl,n={...this.cloth.uniforms(),uView:e.view};this.cloth.hasSeam&&this.cloth.out<1&&(t.depthMask(!1),this.shade.use({...n,uShade:this.options.shade??1}),this.cloth.bind(this.shade),t.bindVertexArray(this.blank),t.drawArrays(t.TRIANGLES,0,3),t.depthMask(!0)),this.program.use({...n,uCut:[this.options.inset??0,70,0,0],uColor:[...this.options.color,this.options.sheen??.35],uLook:j.of(e)}),this.cloth.bind(this.program),t.bindVertexArray(this.geo.vao),t.drawElements(t.TRIANGLES,this.count,t.UNSIGNED_SHORT,0)}dispose(e){this.geo?.dispose(),this.cloth.dispose(e.gl)}},j={store:new WeakMap,of(e){let t=this.store.get(e);return t||this.store.set(e,t=[0,0,1,0]),t}},M=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},ee=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],N=e({text:{type:`text`,default:`HELLO`,label:`Text`,help:`Written in turned-over sequins. Use \\n for a new line.`},font:{type:`text`,default:`900 1em system-ui`,label:`Font`,help:`CSS font shorthand. Fat faces work best; the size is fitted for you.`},face:{type:`color`,default:`#c1121f`,label:`Face`,help:`Colour of the side you see first.`},back:{type:`color`,default:`#f7f0e4`,label:`Back`,help:`Colour of the side the text is written in.`},size:{type:`number`,default:0,min:0,max:40,step:.5,unit:`px`,label:`Sequin size`,help:`Diameter. 0 picks a size from the width of the element.`},brush:{type:`number`,default:58,min:10,max:240,step:1,unit:`px`,label:`Brush`,help:`Radius of the hand.`},memory:{type:`number`,default:5,min:0,max:60,step:.5,unit:`s`,label:`Memory`,help:`Seconds before a stroke smooths itself out. 0 keeps strokes forever.`},folds:{type:`number`,default:15,min:0,max:40,step:1,unit:`px`,label:`Folds`,help:`Depth of the folds in the cloth.`},gloss:{type:`number`,default:.85,min:0,max:1,step:.01,label:`Gloss`,help:`From brushed to mirror.`},glints:{type:`number`,default:.7,min:0,max:1,step:.01,label:`Glints`,help:`Star-shaped flashes on the sequins that catch a lamp dead on.`}}),P=`
layout(location=1) in vec4 inst; // s, t, random, random
layout(location=2) in float flip;
uniform vec4 uDisc; // radius, column pitch, row pitch, hold-off from the seam
uniform vec4 uFace, uBack; // linear rgb, roughness
out vec4 oP, oD, oT; out vec3 oF, oB;
${r}${S}${n}
void main(){
  vec2 st = inst.xy;
  float e = uDisc.x*.9;
  vec3 P = cloth(st), T = normalize(cloth(st + vec2(e, 0.)) - P), U = normalize(cloth(st - vec2(0., e)) - P), N = normalize(cross(T, U));
  U = cross(N, T);
  // Hung from one stitch at the rim: 0 lies down over the row below, 1 lies up over the row above.
  float lift = .20 + .07*(inst.z - .5), f = mix(lift, 3.14159 - lift, flip);
  vec3 d = -U*cos(f) + N*sin(f), n = N*cos(f) + U*sin(f);
  float odd = step(.985, inst.w)*.11 + .055;
  T = normalize(T + n*(fract(inst.w*7.13) - .5)*2.*odd);
  n = normalize(cross(d, T));
  vec3 V = normalize(vec3(0., 0., uView.z) - P);
  bool front = dot(n, V) > 0.;
  if (!front) n = -n;
  vec4 m = front ? uFace : uBack;
  vec3 F = fresnel(m.rgb, max(dot(n, V), 0.));
  oB = F*studio(reflect(-V, n), .55 + m.w*.4)*.30 + m.rgb*(front ? studio(n, 1.)*.10 : studio(normalize(n + vec3(-.3, .5, 0.)), .9)*.47 + .06);
  // The key light is a pool, not a floodlight: it falls away towards the corners.
  float pool = mix(1.08, .40, smoothstep(.35, 1.25, length((P.xy - vec2(-.10, .06)*uView.xy)/(uView.xy*vec2(.56, .62)))));
  oB *= pool; F *= pool;
  oF = front ? F : -F;
  bool cut = uSeam.w > .5 && abs(st.x - seamX(st.y)) < uDisc.w;
  oP = vec4(P, flip); oD = vec4(d, cut ? -1. : inst.z); oT = vec4(T, inst.w);
}`,te=`out vec4 o; void main(){ o = vec4(0); }`,F=[`oP`,`oD`,`oT`,`oF`,`oB`],I=72,L=`
layout(location=0) in vec2 corner;
layout(location=1) in vec4 aP; layout(location=2) in vec4 aD; layout(location=3) in vec4 aT;
layout(location=4) in vec3 aF; layout(location=5) in vec3 aB; // aF is negative when the back shows
uniform vec4 uDisc;
${r}`,R=`
${L}
out vec3 vP; out vec2 vL; flat out vec3 vN, vT, vD, vV, vF, vB; flat out vec2 vR;
void main(){
  if (aD.w < 0.) { gl_Position = vec4(2, 2, 2, 1); return; }
  // A turned sequin has been pushed over its neighbours, so it rides on top of them.
  vP = aP.xyz + aD.xyz*uDisc.x*(.86 - corner.y) + aT.xyz*uDisc.x*corner.x + vec3(0., 0., uDisc.x*.62*aP.w);
  float s = aF.x > 0. ? 1. : -1.;
  vN = normalize(cross(aD.xyz, aT.xyz))*s; vT = aT.xyz; vD = aD.xyz; vV = normalize(vec3(0., 0., uView.z) - aP.xyz);
  vF = abs(aF); vB = aB; vL = corner; vR = vec2(aD.w, s);
  gl_Position = project(vP);
}`,z=`
in vec3 vP; in vec2 vL; flat in vec3 vN, vT, vD, vV, vF, vB; flat in vec2 vR; out vec4 o;
uniform vec4 uDisc, uFold;
uniform vec4 uFace, uBack; // linear rgb, roughness
uniform vec4 uHand; // x, y, height, strength
${n}
void main(){
  bool front = vR.y > 0.;
  float r = length(vL), a = atan(vL.y, vL.x);
  // A cupped sequin: flat middle, six pressed facets round the rim.
  float k = floor(a/1.0472 + .5)*1.0472;
  vec2 cup = mix(vL*.10, vec2(cos(k), sin(k))*.15, smoothstep(.46, .52, r));
  vec3 n = normalize(vN + vT*cup.x - vD*cup.y), S = studio(reflect(-vV, n), front ? uFace.w : uBack.w);
  vec3 c = vF*S*(front ? .70 : 1.16) + (front ? S*.006 : vec3(0.)) + vB*(front ? .72 : .84 + .5*vR.x);
  // The side you see first is a ground for the text: its brightest folds roll off early, so letters keep 3:1 against them.
  if (front) { float top = max(c.r, max(c.g, c.b)); float over = max(top - .30, 0.); if (over > 0.) c *= (.30 + over/(1. + over*1.25))/top; }
  // The hand carries a lamp, so whatever you touch answers.
  vec3 L = vec3(uHand.xy, uHand.z) - vP;
  float d2 = dot(L, L)/(uHand.z*uHand.z);
  c += vF*uHand.w*(pow(max(dot(n, normalize(normalize(L) + vV)), 0.), 260.)*13. + .05)/(1. + d2*d2);
  c += (vF*S*.12 + vB*.55)*smoothstep(.90, .97, r);
  // Neighbours sewn over the stitched end shade what they cover.
  vec2 p = vec2(uDisc.y*.5, uDisc.z)/uDisc.x;
  float e = min(min(length(vL - p), length(vL - vec2(-p.x, p.y))), length(vL - vec2(0., 2.*p.y))) - 1.;
  float ao = 1. - .82*exp(-max(e, 0.)*5.2);
  ao *= mix(.42, 1., smoothstep(-1.5*uFold.x - 2., .9*uFold.x + 2., vP.z));
  ao *= smoothstep(.07, .13, length(vL - vec2(0., .84)));
  c *= ao*(.88 + .24*vR.x);
  // Hold the hue in the highlights: a bright red should be a bright red, not pink.
  float pk = max(c.r, max(c.g, c.b));
  if (front && pk > .8) c *= (.8 + (pk - .8)*.46)/pk;
  o = vec4(c, 1.);
}`,B=`
${L}
uniform vec4 uLook, uGlint; // amount, size, unused, unused
out vec2 vL; flat out float vK;
void main(){
  vec3 c = aP.xyz + aD.xyz*uDisc.x*.7, V = normalize(vec3(0., 0., uView.z) - c), n = normalize(cross(aD.xyz, aT.xyz))*sign(aF.x);
  vec3 R = normalize(reflect(-V, n) + vec3(-uLook.x*.10, uLook.y*.07, 0.));
  // Five bare bulbs around the studio.
  float g = 0.;
  g += pow(max(dot(R, vec3(-.24, .31, .92)), 0.), 5200.);
  g += pow(max(dot(R, vec3(.33, .19, .925)), 0.), 5200.);
  g += pow(max(dot(R, vec3(.08, -.22, .972)), 0.), 5200.);
  g += pow(max(dot(R, vec3(-.45, -.05, .891)), 0.), 5200.);
  g += pow(max(dot(R, vec3(.52, .44, .732)), 0.), 5200.);
  g *= uGlint.x*uLook.z*step(.68, fract(aT.w*31.7));
  if (aD.w < 0. || g < .06) { gl_Position = vec4(2, 2, 2, 1); return; }
  vK = min(g, 1.); vL = corner;
  gl_Position = project(c + vec3(corner*uGlint.y*(.35 + .65*vK), 12.));
}`,V=`
in vec2 vL; flat in float vK; out vec4 o;
void main(){
  vec2 a = abs(vL);
  // Four needles and a pinpoint core, like a cross filter on a lens.
  float r = length(vL), fall = max(1. - r, 0.);
  float needle = max(1. - a.y/(.004 + .030*pow(max(1. - a.x, 0.), 3.)), 0.)*fall*fall + max(1. - a.x/(.004 + .030*pow(max(1. - a.y, 0.), 3.)), 0.)*fall*fall;
  float s = needle*.9 + exp(-r*r*900.)*3. + exp(-r*7.)*.10*fall;
  o = vec4(vec3(1., .93, .84)*s*vK*1.5, 0.);
}`,H=14,U=class{cloth;params;holdOff=0;radius=9;count=0;artwork;rows=0;cols=0;px=1;py=1;margin=64;inst=new Float32Array;x=new Float32Array;v=new Float32Array;base=new Uint8Array;goal=new Uint8Array;due=new Float32Array;live=new Uint8Array;queue=new Uint32Array;queued=0;now=0;hand={x:0,y:0,on:0,goal:0};built=!1;written=!1;key=``;program;hang;loom=null;hung=null;glint;geo;quad;bufInst=null;bufFlip=null;constructor(e,t={},n){this.cloth=e,this.params=f(N,t),this.artwork=n}async init(e){let t=e.gl;if(this.built=!1,this.geo=this.quad=void 0,this.bufInst=this.bufFlip=this.hung=null,this.loom=null,[this.program,this.glint,this.hang]=await Promise.all([o(t,R,z),o(t,B,V),o(t,P,te,F)]),t.isContextLost())return;this.key=``,this.built=!0,this.unhook();let n=()=>{this.built&&this.count&&(this.trace(e.width,e.height,!1),this.written&&(this.reveal(e,.6),e.invalidate()))};document.fonts.addEventListener(`loadingdone`,n),this.unhook=()=>document.fonts.removeEventListener(`loadingdone`,n)}unhook=()=>{};resize(e){if(!this.built)return;let t=e.width,n=e.height,r=e.gl,i=this.params;this.cloth.amp=i.folds;let a=`${t}x${n}:${i.size}`;if(a===this.key)return;this.key=a;let o=i.size||Math.max(t<700?h(t/63,3.4,6.2):h(t*.0079,6.2,20),Math.sqrt(t*n/13600));this.radius=o/2,this.px=this.radius*1.72,this.py=this.radius*1.06;let s=this.margin=h(Math.max(t,n)*.036,26,70);this.cols=Math.ceil((t+2*s)/this.px)+1,this.rows=Math.ceil((n+2*s)/this.py)+1;let c=this.count=this.cols*this.rows,l=m(7),u=this.x.length===c;this.inst=new Float32Array(c*4),u||(this.x=new Float32Array(c),this.v=new Float32Array(c),this.base=new Uint8Array(c),this.goal=new Uint8Array(c),this.due=new Float32Array(c).fill(1/0),this.live=new Uint8Array(c),this.queue=new Uint32Array(c),this.queued=0);for(let e=0;e<c;e++){let t=e/this.cols|0,n=e%this.cols,r=e*4;this.inst[r]=-s+(n+(t&1)*.5)*this.px+(l()-.5)*this.radius*.1,this.inst[r+1]=-s+t*this.py,this.inst[r+2]=l(),this.inst[r+3]=l()}this.trace(t,n,!0),this.free(r),this.bufInst=r.createBuffer(),this.bufFlip=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.bufInst),r.bufferData(r.ARRAY_BUFFER,this.inst,r.STATIC_DRAW),r.bindBuffer(r.ARRAY_BUFFER,this.bufFlip),r.bufferData(r.ARRAY_BUFFER,this.x,r.DYNAMIC_DRAW);let f=new Float32Array(28);for(let e=0;e<H;e++){let t=(e+.5)/H*Math.PI*2;f[e*2]=Math.cos(t),f[e*2+1]=Math.sin(t)}this.loom=d(r,[{loc:1,size:4,data:this.bufInst},{loc:2,size:1,data:this.bufFlip}]).vao,this.hung=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.hung),r.bufferData(r.ARRAY_BUFFER,c*I,r.DYNAMIC_COPY);let p=[4,4,4,3,3].map((e,t)=>({loc:t+1,size:e,data:this.hung,divisor:1,stride:I,offset:[0,16,32,48,60][t]}));this.geo=d(r,[{loc:0,size:2,data:f},...p]),this.quad=d(r,[{loc:0,size:2,data:new Float32Array([-1,-1,1,-1,1,1,-1,1])},...p])}write(e,t,n=1.2){typeof e==`string`?(this.params.text=e,this.artwork=void 0):this.artwork=e,this.trace(t.width,t.height,!1),this.reveal(t,n)}reveal(e,t){this.written=!0;let n=e.width;for(let r=0;r<this.count;r++){if(t===0){this.x[r]=this.goal[r]=this.base[r],this.v[r]=0;continue}if(this.goal[r]===this.base[r]&&this.x[r]===this.base[r])continue;let i=this.inst[r*4]/n,a=this.inst[r*4+1]/e.height;this.due[r]=this.now+h(i*.8+a*.2)*t+this.inst[r*4+2]*.09,this.wake(r)}t===0&&this.upload(e)}stroke(e,t,n,r){let i=this.cloth.pick(e,t),a=this.cloth.pick(n,r);if(this.hand.x=n,this.hand.y=r,this.hand.goal=1,!i||!a)return;let o=a[0]-i[0],s=a[1]-i[1],c=Math.hypot(o,s);if(c<.5)return;let l=Math.abs(s)>c*.3?+(s<0):2;this.each(i,a,this.params.brush,(e,t)=>{let n=l===2?1-this.base[e]:l;this.goal[e]===n?this.v[e]+=(this.inst[e*4+2]-.5)*2.2*(1-t):(this.goal[e]=n,this.v[e]+=(n?1:-1)*3*(1-t)),this.due[e]=this.params.memory&&n!==this.base[e]?this.now+this.params.memory+t*.5+this.inst[e*4+3]*.35:1/0,this.wake(e)}),this.cloth.poke(a[0],a[1],this.params.brush*1.5,-Math.min(90,c*3.2))}tap(e,t){let n=this.cloth.pick(e,t);this.hand.x=e,this.hand.y=t,this.hand.goal=1,n&&(this.each(n,n,this.params.brush*1.9,(e,t)=>{this.goal[e]=1-this.base[e],this.v[e]+=(this.goal[e]?1:-1)*5*(1-t),this.due[e]=this.params.memory?this.now+this.params.memory*.6+t*.9:1/0,this.wake(e)}),this.cloth.poke(n[0],n[1],this.params.brush*1.6,-900))}release(){this.hand.goal=0}update(e,t){this.now+=t;let n=this.hand;n.on+=(n.goal-n.on)*(1-Math.exp(-t*7));let r=Math.abs(n.goal-n.on)>.004;if(r||(n.on=n.goal),!this.queued)return r;let i=Math.max(1,Math.ceil(t/.009)),a=t/i,o=0;for(let e=0;e<this.queued;e++){let t=this.queue[e];this.due[t]<=this.now&&(this.due[t]=1/0,this.goal[t]=this.base[t]);let n=this.goal[t],r=this.x[t],s=this.v[t];for(let e=0;e<i;e++)s+=((n-r)*330-s*19)*a,(r+=s*a)<0?(r=0,s*=-.28):r>1&&(r=1,s*=-.28);Math.abs(n-r)<.002&&Math.abs(s)<.05&&(r=n,s=0,this.due[t]===1/0&&(this.live[t]=0)),this.x[t]=r,this.v[t]=s,this.live[t]&&(this.queue[o++]=t)}return this.queued=o,this.upload(e),!0}uniforms(e){let t=this.params,n=.02+(1-t.gloss)*.55;return{...this.cloth.uniforms(),uView:e.view,uLook:j.of(e),uDisc:[this.radius,this.px,this.py,this.holdOff],uFace:[...g(t.face),n],uBack:[...g(t.back),n+.06]}}prepare(e){if(!this.geo)return;let t=e.gl;this.hang.use(this.uniforms(e)),this.cloth.bind(this.hang),t.bindVertexArray(this.loom),t.bindBuffer(t.ARRAY_BUFFER,null),t.enable(t.RASTERIZER_DISCARD),t.bindBufferBase(t.TRANSFORM_FEEDBACK_BUFFER,0,this.hung),t.beginTransformFeedback(t.POINTS),t.drawArrays(t.POINTS,0,this.count),t.endTransformFeedback(),t.bindBufferBase(t.TRANSFORM_FEEDBACK_BUFFER,0,null),t.disable(t.RASTERIZER_DISCARD)}draw(e){if(!this.geo)return;let t=e.gl,n=this.params,r=this.uniforms(e);this.program.use({...r,uHand:[this.hand.x-e.width/2,e.height/2-this.hand.y,150,this.hand.on]}),t.bindVertexArray(this.geo.vao),t.drawArraysInstanced(t.TRIANGLE_FAN,0,H,this.count),n.glints>0&&e.quality>.7&&(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.depthMask(!1),this.glint.use({...r,uGlint:[n.glints,this.radius*6.6,0,0]}),t.bindVertexArray(this.quad.vao),t.drawArraysInstanced(t.TRIANGLE_FAN,0,4,this.count),t.disable(t.BLEND),t.depthMask(!0))}dispose(e){this.unhook(),this.built=!1,this.free(e.gl)}free(e){this.geo?.dispose(),this.quad?.dispose(),e.deleteVertexArray(this.loom);for(let t of[this.bufInst,this.bufFlip,this.hung])e.deleteBuffer(t)}wake(e){this.live[e]||(this.live[e]=1,this.queue[this.queued++]=e)}each(e,t,n,r){let i=this.margin,a=t[0]-e[0],o=t[1]-e[1],s=a*a+o*o||1,c=Math.max(0,Math.floor((Math.min(e[1],t[1])-n+i)/this.py)),l=Math.min(this.rows-1,Math.ceil((Math.max(e[1],t[1])+n+i)/this.py)),u=Math.max(0,Math.floor((Math.min(e[0],t[0])-n+i)/this.px)-1),d=Math.min(this.cols-1,Math.ceil((Math.max(e[0],t[0])+n+i)/this.px));for(let t=c;t<=l;t++)for(let i=u;i<=d;i++){let c=t*this.cols+i,l=this.inst[c*4],u=this.inst[c*4+1],d=h(((l-e[0])*a+(u-e[1])*o)/s),f=Math.hypot(l-e[0]-d*a,u-e[1]-d*o)/n;f<.82+this.inst[c*4+2]*.3&&r(c,Math.min(1,f))}}upload(e){let t=e.gl;t.bindBuffer(t.ARRAY_BUFFER,this.bufFlip),t.bufferSubData(t.ARRAY_BUFFER,0,this.x)}trace(e,t,n){let r=document.createElement(`canvas`),i=Math.min(1,900/Math.max(e,t));r.width=Math.max(1,Math.round(e*i)),r.height=Math.max(1,Math.round(t*i));let a=r.getContext(`2d`,{willReadFrequently:!0});a.scale(i,i),(this.artwork??W(this.params.text,this.params.font))(a,e,t);let o=a.getImageData(0,0,r.width,r.height).data;for(let e=0;e<this.count;e++){let t=Math.round(this.inst[e*4]*i),a=Math.round(this.inst[e*4+1]*i);this.base[e]=+(t>=0&&a>=0&&t<r.width&&a<r.height&&o[(a*r.width+t)*4+3]>127),n&&(this.goal[e]=this.x[e]=this.written?this.base[e]:0,this.v[e]=0,this.due[e]=1/0,this.live[e]=0)}n&&(this.queued=0)}};function W(e,t,n){return(r,i,a)=>{let o=n?.(i,a)??{x:i*.08,y:a*.1,w:i*.84,h:a*.8,align:`center`},s=e.split(`
`),c=o.leading??.86,l=e=>{r.font=t.replace(/[\d.]+em/,`${e}px`)};l(100);let u=Math.max(...s.map(e=>r.measureText(e).width))/100,d=r.measureText(`H`).actualBoundingBoxAscent/100,f=Math.min(o.w/u,o.h/(d+c*(s.length-1)));l(f),r.textAlign=o.align??`left`;let p=o.y+(o.h-f*(d+c*(s.length-1)))/2;s.forEach((e,t)=>r.fillText(e,o.align===`center`?o.x+o.w/2:o.x,p+f*(d+c*t)))}}function G(e,t={}){let n=new T,r=new U(n,t,t.artwork),i=new x(e,{layers:[new A(n,{color:g(r.params.face).map(e=>e*.12),sheen:.1}),r],clock:t.clock,onState:t.onState}),a=K(e,i,r);return i.ready.then(()=>{i.state!==`unsupported`&&(r.reveal(i,i.reducedMotion?0:1.4),i.invalidate())}),{stage:i,layer:r,write(e){r.write(e,i),i.invalidate()},dispose(){a(),i.dispose()}}}function K(e,t,n){let r=0,i=0,a=!1,o=e=>{let n=t.canvas.getBoundingClientRect();return[e.clientX-n.left,e.clientY-n.top]},s=e=>{for(let t of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){let[e,s]=o(t);a&&n.stroke(r,i,e,s),r=e,i=s,a=!0}t.invalidate()},c=()=>{a=!1,n.release(),t.invalidate()},l=e=>{if(e.pointerType===`touch`){let[s,c]=o(e);n.tap(s,c),r=s,i=c,a=!0,t.invalidate()}};return e.addEventListener(`pointermove`,s,{passive:!0}),e.addEventListener(`pointerleave`,c,{passive:!0}),e.addEventListener(`pointercancel`,c,{passive:!0}),e.addEventListener(`pointerdown`,l,{passive:!0}),()=>{e.removeEventListener(`pointermove`,s),e.removeEventListener(`pointerleave`,c),e.removeEventListener(`pointercancel`,c),e.removeEventListener(`pointerdown`,l)}}var q=e({position:{type:`number`,default:.5,min:.05,max:.95,step:.01,label:`Position`,help:`Where the zip runs, as a fraction of the width.`},tilt:{type:`number`,default:0,min:-20,max:20,step:.5,unit:`deg`,label:`Tilt`,help:`Lean of the zip from vertical.`},rest:{type:`number`,default:.16,min:0,max:.6,step:.01,label:`Rest`,help:`How far down the slider sits before anything is scrolled. Above 0 the top is already parted.`},scale:{type:`number`,default:0,min:0,max:3,step:.05,label:`Scale`,help:`Size of teeth and slider. 0 picks one from the size of the element.`},metal:{type:`color`,default:`#d9a441`,label:`Metal`,help:`Colour of teeth and slider.`},tape:{type:`color`,default:`#86121f`,label:`Tape`,help:`Colour of the woven tape the teeth are clamped to.`},cloth:{type:`color`,default:`#8f1220`,label:`Cloth`,help:`Colour of the cloth when the zip is used on its own.`},pull:{type:`text`,default:`PULL`,label:`Pull tab`,help:`Up to eight characters, stamped into the tab.`},shadow:{type:`number`,default:1,min:0,max:1,step:.05,label:`Shadow`,help:`Shadow the cloth throws on the page underneath.`}}),J=`
vec3 brass(vec3 n, vec3 V, vec3 tint, float rough){
  vec3 R = reflect(-V, n);
  vec3 F = fresnel(tint, max(dot(n, V), 0.));
  return F*(studio(R, rough)*.8 + studio(R, rough + .4)*.35) + tint*studio(n, 1.)*.16;
}`,ne=`
layout(location=0) in vec3 grid;
uniform vec4 uTape; // inner q, outer q, lift, unused
${r}${S}
out vec3 vP, vN, vT; out vec3 vQ;
void main(){
  float t = mix(-60., uView.y + 60., grid.z), q = mix(uTape.x, uTape.y, grid.y), sx = seamX(t), e = 4.;
  vec2 st = vec2(sx + grid.x*q, t);
  vec3 P = cloth(st), A = (cloth(st + vec2(grid.x*e, 0.)) - P)*grid.x, B = cloth(st - vec2(0., e)) - P;
  vP = P; vN = cross(A, B); vT = A; vQ = vec3(q, t, grid.x);
  P += normalize(vN)*uTape.z;
  gl_Position = project(P);
}`,re=`
in vec3 vP, vN, vT; in vec3 vQ; out vec4 o;
uniform vec4 uView, uTape, uTint, uOpen;
${n}
void main(){
  vec3 N = normalize(vN), V = normalize(vec3(0., 0., uView.z) - vP), T = normalize(vT);
  if (dot(N, V) < 0.) N = -N;
  float k = uOpen.w, q = vQ.x/k, t = vQ.y/k;
  // Herringbone: two twills that meet along the middle of the tape.
  float mid = mix(uTape.x, uTape.y, .5)/k, w = (q < mid ? 1. : -1.)*vQ.z;
  float rib = sin((t + w*q)*2.5), thread = sin((t - w*q)*2.5)*.5 + .5;
  float fw = clamp(1.6 - fwidth(t)*1.3, 0., 1.);
  vec3 n = normalize(N + (T*w + vec3(0., 1., 0.))*rib*.16*fw);
  vec3 c = uTint.rgb*(studio(n, 1.)*.75 + studio(reflect(-V, n), .5)*.55)*(1. - .35*thread*fw);
  // One row of stitches holds the tape to the cloth.
  float edge = uTape.y/k, sq = q - (edge - 5.), st = fract(t/9.) - .5;
  float d = length(vec2(max(abs(st*9.) - 2.6, 0.), sq)) - 1.05;
  float stitch = smoothstep(.45, -.35, d);
  c *= 1. - .6*smoothstep(2.2, 0., d)*(1. - stitch);
  c = mix(c, uTint.rgb*2.2*(studio(normalize(N + T*sq*.5), .7) + .08), stitch*.85);
  c *= smoothstep(-1., 7., q - uTape.x/k)*.55 + .45;
  c *= mix(.55, 1., smoothstep(edge, edge - 1.6, q));
  o = vec4(c, 1.);
}`,ie=`
layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec2 inst; // t, side
uniform vec4 uTooth; // length, half height, half depth, root q
${r}${S}
out vec3 vP, vN; out float vZ, vH;
void main(){
  float t = inst.x, side = inst.y, sx = seamX(t), e = 5.;
  vec2 st = vec2(sx + side*uTooth.w, t);
  vec3 P = cloth(st), A = normalize(cloth(st + vec2(side*e, 0.)) - P), B = normalize(cloth(st - vec2(0., e)) - P), N = normalize(cross(A, B)*side);
  B = normalize(cross(N, A)*side);
  vec3 p = pos, n = nor;
  float head = smoothstep(.1, -1., p.x); // the head is fatter than the neck
  p.y *= .90 + .14*head; p.z *= .86 + .2*head;
  vP = P + A*p.x*uTooth.x + B*p.y*uTooth.y + N*(p.z*uTooth.z + uTooth.z*.75);
  vN = A*n.x + B*n.y + N*n.z; vZ = pos.z; vH = pos.x;
  gl_Position = project(vP);
}`,ae=`
in vec3 vP, vN; in float vZ, vH; out vec4 o; uniform vec4 uView, uTint;
${n}${J}
void main(){
  vec3 V = normalize(vec3(0., 0., uView.z) - vP);
  vec3 c = brass(normalize(vN), V, uTint.rgb, uTint.w);
  o = vec4(c*mix(.18, 1., smoothstep(-.9, .75, vZ))*mix(1., .45, smoothstep(.45, 1., vH)), 1.);
}`,oe=`
layout(location=0) in vec2 corner;
uniform vec4 uSlider; // world x, y, z, unit
uniform vec4 uSwing;  // lateral, outward, seam angle, pressed
${r}
out vec2 vL;
void main(){
  vL = vec2(corner.x*2.3, mix(-3.9, 1.75, corner.y*.5 + .5));
  float c = cos(uSwing.z), s = sin(uSwing.z);
  gl_Position = project(vec3(uSlider.xy + mat2(c, s, -s, c)*vL*uSlider.w, uSlider.z + 14.*uSlider.w/50.));
}`,se=`
in vec2 vL; out vec4 o;
uniform vec4 uSwing, uTint, uSlider; uniform sampler2D uStamp;
${n}${J}
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.)/k; return min(a, b) - h*h*k*.25; }
float rbox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float slab(float d, float z, float h, float r){ vec2 w = vec2(d + r, abs(z) - h + r); return min(max(w.x, w.y), 0.) + length(max(w, 0.)) - r; }
float body(vec3 p){
  // Shield outline: wide shoulders where the two chains enter, narrow where they leave as one.
  float w = mix(.40, .80, smoothstep(-.95, .75, p.y));
  float d = rbox(vec2(p.x*.72/w, p.y + .02), vec2(.72, 1.02), .34)*.8;
  d = -smin(-d, length(p.xy - vec2(0., 1.32)) - .36, .16);
  float dome = .17*(1. - .55*p.x*p.x - .30*p.y*p.y);
  return slab(d, p.z - dome*.5, .11 + dome*.5, .075);
}
float bail(vec3 p){
  float a = length(vec2((p.y - .16)*.60, p.z - .16)) - .36;
  vec2 q = abs(vec2(a, p.x)) - vec2(.030, .115);
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .045;
}
vec3 toPull(vec3 p){
  p -= vec3(0., .10, .50);
  p.xy = rot(uSwing.x)*p.xy;
  p.yz = rot(uSwing.y)*p.yz;
  return p;
}
float pull(vec3 p){
  float w = mix(.27, .43, smoothstep(-.4, -2.6, p.y));
  float d = rbox(vec2(p.x*.43/w, p.y + 1.42), vec2(.43, 1.66), .27);
  d = max(d, -rbox(p.xy - vec2(0., -.10), vec2(.165, .30), .13));
  float inset = rbox(p.xy + vec2(0., 1.72), vec2(w - .12, 1.02), .16);
  float h = .070 - .026*smoothstep(.03, -.03, inset);
  return slab(d, p.z, h, .045);
}
float map(vec3 p){ return min(smin(body(p), bail(p), .07), pull(toPull(p))); }
float stamp(vec3 p){
  vec2 q = vec2(-p.x, -p.y - .72)/vec2(.66, 1.98) + vec2(.5, 0.);
  if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1. || p.z < 0.) return 0.;
  return textureLod(uStamp, vec2(1. - q.x, q.y), 0.).r;
}
float fine(vec3 p){ vec3 k = toPull(p); return min(smin(body(p), bail(p), .07), pull(k) - .022*stamp(k)); }
vec3 normal(vec3 p, float e){ vec2 k = vec2(1, -1); return normalize(k.xyy*fine(p + k.xyy*e) + k.yyx*fine(p + k.yyx*e) + k.yxy*fine(p + k.yxy*e) + k.xxx*fine(p + k.xxx*e)); }
float shade(vec3 p, vec3 l){ float r = 1., t = .04; for (int i = 0; i < 18; i++) { float d = map(p + l*t); r = min(r, 7.*d/t); t += clamp(d, .04, .22); if (r < .01 || t > 2.6) break; } return clamp(r, 0., 1.); }
void main(){
  vec3 ro = vec3(vL, 2.4), key = normalize(vec3(-.52, .60, .62));
  float px = fwidth(vL.x), t = 0., near = 1e3, tn = 0., d;
  for (int i = 0; i < 64; i++) { d = map(ro - vec3(0, 0, t)); if (d < near) { near = d; tn = t; } if (d < .0012 || t > 2.75) break; t += d*.86; }
  float cover = clamp(.5 - near/px + .5, 0., 1.);
  vec3 g = vec3(vL, -.34);
  float under = (1. - shade(g, key))*.58;
  under = max(under, .50*smoothstep(.30, .0, map(g)));
  under *= smoothstep(2.25, 1.5, abs(vL.x))*smoothstep(-3.85, -3.2, vL.y)*smoothstep(1.7, 1.35, vL.y);
  vec4 base = vec4(vec3(0.), under);
  if (cover > 0.) {
    vec3 p = ro - vec3(0, 0, tn), n = normal(p, max(px*.6, .004)), V = vec3(0, 0, 1);
    float ao = clamp(.35 + .65*map(p + n*.16)/.16, 0., 1.)*clamp(.5 + .5*map(p + n*.4)/.4, 0., 1.);
    float scratch = sin(dot(p.xy, vec2(41., 13.)) + 3.*sin(p.y*7.))*.008;
    vec3 c = brass(normalize(n + vec3(scratch, scratch*.4, 0.)), V, uTint.rgb, uTint.w);
    vec3 k = toPull(p);
    if (pull(k) < .02) c *= 1. - .42*(1. - smoothstep(.05, .75, stamp(k)))*smoothstep(.02, -.02, rbox(k.xy + vec2(0., 1.72), vec2(.29, 1.0), .16));
    c *= ao*mix(.42, 1., shade(p + n*.02, key));
    base = mix(base, vec4(c, 1.), cover);
  }
  o = base;
}`,Y=class{cloth;params;target=0;progress=0;held=!1;scale=1;side={a:0,v:0};lift={a:.05,v:0};lastX=0;lastY=0;lastVx=0;count=0;toothIdx=0;key=``;p;tapeGeo;toothGeo;quad;inst=null;stampTex=null;constructor(e,t={}){this.cloth=e,this.params=f(q,t)}get tapeWidth(){return 27*this.scale}get done(){return this.progress>.9995}async init(e){let t=e.gl,[n,r,i]=await Promise.all([o(t,ne,re),o(t,ie,ae),o(t,oe,se)]);if(t.isContextLost())return;this.p={tape:n,tooth:r,slider:i},this.toothGeo=void 0,this.inst=null,this.key=``;let a=[],s=[];for(let e of[-1,1]){let t=a.length/3;for(let t=0;t<=90;t++)for(let n=0;n<=4;n++)a.push(e,n/4,t/90);for(let e=0;e<90;e++)for(let n=0;n<4;n++){let r=t+e*5+n,i=r+5;s.push(r,i,r+1,r+1,i,i+1)}}this.tapeGeo=d(t,[{loc:0,size:3,data:new Float32Array(a)}],new Uint16Array(s)),this.count=s.length,this.quad=d(t,[{loc:0,size:2,data:new Float32Array([-1,-1,1,-1,1,1,-1,1])}]),this.stampTex=this.engrave(t)}resize(e){let t=e.width,n=e.height,r=this.params,i=this.cloth;this.scale=r.scale||h(Math.min(t/1500,n/860),Math.min(.62,t/420),1.35),i.resize(e),i.hasSeam=!0,i.scale=this.scale,i.seamX=t*r.position,i.slope=Math.tan(-r.tilt*Math.PI/180),i.opening=Math.max(t*.34,120),i.openLength=i.opening/.4,this.place();let a=`${n}:${this.scale}`;if(a===this.key||!this.p)return;this.key=a;let o=e.gl,s=12.4*this.scale,c=[];for(let e=-50;e<n+50;e+=s/2)c.push(e,c.length/2&1?1:-1);this.toothGeo?.dispose(),o.deleteBuffer(this.inst),this.inst=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.inst),o.bufferData(o.ARRAY_BUFFER,new Float32Array(c),o.STATIC_DRAW);let l=function(e,t,n){let r=[],i=[],a=[];for(let o=0;o<6;o++){let s=o>>1,c=o&1?1:-1,l=(s+1)%3,u=(s+2)%3,d=r.length/3;for(let a=0;a<=n;a++)for(let o=0;o<=n;o++){let d=[0,0,0];d[s]=c*e[s],d[l]=(o/n*2-1)*e[l],d[u]=(a/n*2-1)*e[u];let f=d.map((n,r)=>h(n,-e[r]+t,e[r]-t)),p=d.map((e,t)=>e-f[t]),m=Math.hypot(...p)||1;for(let n=0;n<3;n++)r.push((f[n]+p[n]/m*t)/e[n]),i.push(p[n]/m)}for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=d+e*6+t,i=r+n+1;a.push(...c>0?[r,r+1,i,r+1,i+1,i]:[r,i,r+1,r+1,i,i+1])}}return{pos:new Float32Array(r),nor:new Float32Array(i),idx:new Uint16Array(a)}}([1.35,.55,.6],.26,5);this.toothIdx=l.idx.length,this.toothGeo=d(o,[{loc:0,size:3,data:l.pos},{loc:1,size:3,data:l.nor},{loc:2,size:2,data:this.inst,divisor:1}],l.idx),this.teeth=c.length/2}teeth=0;update(e,t){let n=this.progress;this.progress+=(this.target-this.progress)*(1-Math.exp(-t*(this.held?40:13))),Math.abs(this.target-this.progress)<2e-4&&(this.progress=this.target),this.place();let r=this.cloth,i=r.sliderY,a=r.seamAt(i),o=t?(i-this.lastY)/t:0,s=t?(a-this.lastX)/t:0;if(this.lastY===0)return this.lastY=i,this.lastX=a,!0;Math.abs(o)>30&&i<e.height&&r.poke(a,i,60*this.scale,h(-o*.05,-60,60));let c=t?(s-this.lastVx)/t:0,l=this.side,u=this.lift,d=Math.max(1,Math.ceil(t/.004)),f=t/d;for(let e=0;e<d;e++)l.v+=(-62*Math.sin(l.a)-3.1*l.v-c*9e-4*Math.cos(l.a))*f,l.a+=l.v*f,u.v+=(-120*(u.a-.05)-7*u.v+h(o*.028,-18,60))*f,u.a+=u.v*f,u.a<.05&&(u.a=.05,u.v*=-.34),u.a>1.25&&(u.a=1.25,u.v*=-.2);return Math.abs(o)>400&&(l.v+=Math.sin(e.time*21)*o/6e4),this.lastX=a,this.lastY=i,this.lastVx=s,n!==this.progress||Math.abs(l.v)>.004||Math.abs(l.a)>.002||Math.abs(u.v)>.004}flick(e){this.side.v=h(this.side.v+e,-9,9)}handle(e){let t=this.cloth.sliderY;if(t>e.height+60*this.scale)return null;let[n]=this.cloth.at(this.cloth.seamAt(t),t);return{x:n+e.width/2-44*this.scale,y:t-60*this.scale,w:88*this.scale,h:230*this.scale}}draw(e){if(!this.p||!this.toothGeo||this.done)return;let t=e.gl,n=this.scale,r=this.cloth,i={...r.uniforms(),uView:e.view,uLook:j.of(e)},a=g(this.params.metal);this.p.tape.use({...i,uTape:[5*n,this.tapeWidth,5.5,0],uTint:[...g(this.params.tape),0]}),r.bind(this.p.tape),t.bindVertexArray(this.tapeGeo.vao),t.drawElements(t.TRIANGLES,this.count,t.UNSIGNED_SHORT,0),this.p.tooth.use({...i,uTooth:[7.8*n,2.95*n,4.2*n,4.8*n],uTint:[...a,.2]}),r.bind(this.p.tooth),t.bindVertexArray(this.toothGeo.vao),t.drawElementsInstanced(t.TRIANGLES,this.toothIdx,t.UNSIGNED_SHORT,0,this.teeth);let o=r.sliderY;if(o>e.height+80*n)return;let s=r.at(r.seamAt(o)+.01,o);t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),t.disable(t.DEPTH_TEST),this.p.slider.use({...i,uSlider:[s[0],s[1]+12*n,s[2],41*n],uSwing:[this.side.a,-this.lift.a,Math.atan(-r.slope)*-1,0],uTint:[...a,.13]}),this.p.slider.tex(`uStamp`,0,this.stampTex),t.bindVertexArray(this.quad.vao),t.drawArrays(t.TRIANGLE_FAN,0,4),t.disable(t.BLEND),t.depthMask(!0),t.enable(t.DEPTH_TEST)}dispose(e){this.tapeGeo?.dispose(),this.toothGeo?.dispose(),this.quad?.dispose(),e.gl.deleteBuffer(this.inst),e.gl.deleteTexture(this.stampTex)}place(){let e=this.cloth.height0,t=this.progress;this.cloth.sliderY=c(e*this.params.rest,e+170*this.scale,h(t/.7)),this.cloth.out=_(.5,1,t)*_(.42,.9,t)}engrave(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`),r=this.params.pull.slice(0,8);t.width=128,t.height=384,n.fillStyle=`#000`,n.fillRect(0,0,128,384),n.translate(64,192),n.rotate(-Math.PI/2),n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`800 92px "Hanken Grotesk", system-ui, sans-serif`,n.letterSpacing=`6px`;let i=n.measureText(r).width;n.scale(Math.min(1,330/i),1),n.filter=`blur(1.2px)`,n.fillText(r,0,4);let a=u(e,128,384,e.R8);return e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texSubImage2D(e.TEXTURE_2D,0,0,0,128,384,e.RED,e.UNSIGNED_BYTE,t),a}};function ce(e,t={}){let n=new T,r=new Y(n,t),i=new x(e,{layers:[new le(r),new A(n,{color:g(r.params.cloth),sheen:.55,inset:3,shade:r.params.shadow}),r],clock:t.clock,onState:t.onState}),a=t.track?ue(t.track,e,i,r,t.onOpen):()=>{};return{stage:i,layer:r,set(e){r.target=h(e),i.invalidate()},dispose(){a(),i.dispose()}}}var le=class{zip;constructor(e){this.zip=e}init(){}resize(e){this.zip.resize(e)}draw(){}};function ue(e,t,n,r,i,a,o=()=>Math.max(1,e.offsetHeight-t.offsetHeight)){let s=!1,c=null,l=!1,u=()=>{r.target=h(-e.getBoundingClientRect().top/o());let t=r.target>.985;a?.(r.target),t!==s&&i?.(s=t),n.invalidate()},d=e=>{let t=n.canvas.getBoundingClientRect(),i=r.handle(n),a=e.clientX-t.left,o=e.clientY-t.top;return!!i&&a>i.x&&a<i.x+i.w&&o>i.y&&o<i.y+i.h},f=e=>{!e.button&&d(e)&&(c={id:e.pointerId,y:e.clientY,from:scrollY},r.held=!0,t.setPointerCapture(e.pointerId),t.style.cursor=`grabbing`,e.preventDefault())},p=e=>{if(c&&e.pointerId===c.id){let t=n.height*(1-r.params.rest)+170*r.scale;scrollTo({top:c.from+(e.clientY-c.y)/t*.7*o(),behavior:`instant`}),r.flick(e.movementX*.05);return}let i=d(e);i!==l&&(l=i,t.style.cursor=i?`grab`:``,i&&(r.flick(h(e.movementX*.25,-3,3)),n.invalidate()))},m=e=>{c?.id===e.pointerId&&(c=null,r.held=!1,t.style.cursor=``)},g=e=>{c&&e.preventDefault()};return addEventListener(`scroll`,u,{passive:!0}),addEventListener(`resize`,u),t.addEventListener(`pointerdown`,f),t.addEventListener(`pointermove`,p),t.addEventListener(`pointerup`,m),t.addEventListener(`pointercancel`,m),t.addEventListener(`touchmove`,g,{passive:!1}),n.ready.then(u),()=>{removeEventListener(`scroll`,u),removeEventListener(`resize`,u),t.removeEventListener(`pointerdown`,f),t.removeEventListener(`pointermove`,p),t.removeEventListener(`pointerup`,m),t.removeEventListener(`pointercancel`,m),t.removeEventListener(`touchmove`,g)}}var de=e({strap:{type:`color`,default:`#f4e9dc`,label:`Strap`,help:`Colour of the leather.`},stitch:{type:`color`,default:`#a3182a`,label:`Stitching`,help:`Colour of the thread.`},metal:{type:`color`,default:`#d9a441`,label:`Metal`,help:`Colour of the cap.`},lift:{type:`number`,default:.55,min:0,max:1,step:.05,label:`Lift`,help:`How far the strap opens under the pointer.`},grain:{type:`number`,default:.5,min:0,max:1,step:.05,label:`Grain`,help:`Depth of the leather grain.`}}),et=`
in vec2 uv; out vec4 o;
uniform vec4 uBox;    // width, height, padding, pixels per unit (all in CSS px except the last)
uniform vec4 uState;  // lift, press, flash, grain
uniform vec4 uStrap, uStitch, uMetal;
${n}${t}
float rbox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float cell(vec2 p){ vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(x, y), c = g + vec2(hash(i + g), hash(i + g + 7.7)) - f; float d = dot(c, c); if (d < a) { b = a; a = d; } else b = min(b, d); } return sqrt(b) - sqrt(a); }
vec2 H; float C; // half size of the strap, x of the cap
float rise(float x){ float k = clamp((x + H.x*.15)/(H.x*1.15), 0., 1.); return uState.x*H.y*1.15*k*k*(1.6 - .6*k); }
float strap(vec3 p){
  float d = rbox(p.xy, H, H.y*.98), z = p.z - 3.2 - rise(p.x);
  float edge = smoothstep(-9., 0., d);
  vec2 w = vec2(d + 1.8, abs(z) - (2.6 - 1.1*edge) + 1.4);
  return min(max(w.x, w.y), 0.) + length(max(w, 0.)) - 1.5;
}
float cap(vec3 p){
  p -= vec3(C, 0., 5.4 + rise(p.x) - uState.y*2.2); // sheared, so it stays flat on the strap
  float r = length(p.xy), R = H.y*.56;
  // Turned brass: a domed middle inside a rolled rim.
  float dome = length(vec3(p.xy, p.z + R*.62)) - R*1.02;
  dome = max(dome, r - R*.80);
  float rim = length(vec2(r - R*.90, p.z - 1.1)) - 2.0;
  float base = max(r - R*.95, abs(p.z) - 1.4);
  return min(min(dome, rim), base);
}
float map(vec3 p){ return min(strap(p), cap(p)); }
vec3 normal(vec3 p){ vec2 k = vec2(1, -1); float e = .35; return normalize(k.xyy*map(p + k.xyy*e) + k.yyx*map(p + k.yyx*e) + k.yxy*map(p + k.yxy*e) + k.xxx*map(p + k.xxx*e)); }
float shade(vec3 p, vec3 l, float k){ float r = 1., t = 1.; for (int i = 0; i < 22; i++) { float d = map(p + l*t); r = min(r, k*d/t); t += clamp(d*.8, .9, 7.); if (r < .01 || t > 70.) break; } return clamp(r, 0., 1.); }
void main(){
  vec2 full = uBox.xy + 2.*uBox.z, xy = (uv - .5)*full;
  H = uBox.xy*.5; C = H.x - H.y;
  vec3 key = normalize(vec3(-.42, .62, .66)), ro = vec3(xy*(1. - .0), 60.), V = vec3(0, 0, 1);
  float px = 1./uBox.w, t = 0., near = 1e3, tn = 0.;
  // Slight perspective, so the raised end comes towards you.
  vec3 rd = normalize(vec3(xy*.0034, -1.)); ro.xy -= xy*.0034*56.;
  for (int i = 0; i < 70; i++) { float d = map(ro + rd*t); if (d < near) { near = d; tn = t; } if (d < .02 || t > 64.) break; t += d*.72; }
  float cover = clamp(1. - near/px, 0., 1.);
  vec3 g = vec3(xy, 0.);
  float under = (1. - shade(g, key, 5.))*.46*smoothstep(0., uBox.z*.6, min(full.x*.5 - abs(xy.x), full.y*.5 - abs(xy.y)));
  under = max(under, .34*smoothstep(7., 0., rbox(xy, H, H.y*.98)));
  vec4 base = vec4(vec3(.05, .0, .01)*under, under);
  if (cover > 0.) {
    vec3 p = ro + rd*tn, n = normal(p), c;
    float ao = clamp(.4 + .6*map(p + n*3.)/3., 0., 1.), sh = mix(.5, 1., shade(p + n*.4, key, 9.));
    if (cap(p) < strap(p)) {
      vec3 F = fresnel(uMetal.rgb, max(dot(n, V), 0.)), R = reflect(-V, n);
      float r = length(p.xy - vec2(C, 0.))/(H.y*.56), rim = smoothstep(.74, .82, r);
      c = F*(studio(R, mix(.62, .14, rim))*1.25 + uState.z*1.6) + uMetal.rgb*(studio(n, 1.)*.30 + .05);
      c *= mix(1., .45, smoothstep(.09, .0, abs(r - .79)));
    } else {
      float e = rbox(p.xy, H, H.y*.98), grain = cell(p.xy*.42);
      // The seam is measured along itself, with a whole number of stitches, so they stay even round both ends.
      float A = H.x - H.y*.98, q = H.y*.98 - 5.5, turn = 3.14159*q, seam = 4.*A + 2.*turn, one = seam/floor(seam/6.2 + .5);
      float run = p.x > A ? 2.*A + q*atan(p.x - A, p.y) : p.x < -A ? 4.*A + turn + q*atan(-p.x - A, -p.y) : p.y > 0. ? p.x + A : 3.*A + turn - p.x;
      float s = e + 5.5, along = (fract(run/one) - .5)*one;
      float th = length(vec2(max(abs(along) - 1.75, 0.), s)) - .72, inside = smoothstep(.35, -.25, th);
      float groove = smoothstep(2.4, 0., abs(s));
      n = normalize(n + vec3(dFdx(grain), dFdy(grain), 0.)*uState.w*.55*(1. - inside)*smoothstep(-1., -5., e) + vec3(0., s*.18, 0.)*inside);
      vec3 col = mix(uStrap.rgb*(1. - .22*groove), uStitch.rgb, inside);
      c = col*(studio(n, 1.)*.74 + studio(normalize(n + key), 1.)*.66 + .30) + studio(reflect(-V, n), .42)*.035;
      c *= mix(1., .42, smoothstep(H.y*.72, H.y*.52, length(p.xy - vec2(C, 0.)))*step(0., .5));
    }
    c *= ao*sh;
    vec3 k = enc(film(c));
    k += (ign(gl_FragCoord.xy) - .5)/220.;
    base = mix(base, vec4(k, 1.), cover);
  }
  o = base;
}`,tt=26;function X(e,t={}){let n=f(de,t),r=p.use(),a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=!0,c=!1,l=!1,u=0,d=0,m=0,_=!1,v=null,y=new s(0,260,17),b=new s(0,900,34);t.toggle&&(o=e.getAttribute(`aria-pressed`)===`true`,e.setAttribute(`aria-pressed`,String(o)));let x=document.createElement(`canvas`),S=x.getContext(`2d`);x.setAttribute(`aria-hidden`,`true`),x.style.cssText=`position:absolute;left:-26px;top:-26px;width:calc(100% + 52px);height:calc(100% + 52px);pointer-events:none;z-index:-1`,getComputedStyle(e).position===`static`&&(e.style.position=`relative`),e.style.isolation=`isolate`;let C=()=>{if(!v||!r||_)return;let t=e.offsetWidth,i=e.offsetHeight,a=Math.min(devicePixelRatio||1,2);if(!t||!i)return;let o=Math.round((t+52)*a),s=Math.round((i+52)*a);(x.width!==o||x.height!==s)&&(x.width=o,x.height=s),r.paint(v,{uBox:[t,i,tt,a],uState:[Math.max(0,y.x),b.x,u,n.grain],uLook:[0,0,1,0],uStrap:[...g(n.strap),1],uStitch:[...g(n.stitch),1],uMetal:[...g(n.metal),1]},S),e.style.setProperty(`--snap-lift`,y.x.toFixed(3))},w=()=>{let e=t.toggle&&!o;y.target=l?0:e?n.lift:c&&!a?t.toggle?.12:n.lift:0,b.target=+!!l,a&&(y.x=y.target,b.x=b.target,y.v=b.v=0),d||=(m=0,requestAnimationFrame(T))},T=e=>{d=0;let t=h((e-(m||e-16))/1e3,0,.05);m=e,y.step(t),b.step(t),u*=Math.exp(-t*9),C(),!y.resting||!b.resting||u>.01?d=requestAnimationFrame(T):(y.x=y.target,b.x=b.target,u=0,C())},E=e=>{e.pointerType!==`touch`&&(c=!0,w())},D=()=>{c=l=!1,w()},O=()=>{l=!0,y.v-=9,w()},k=()=>{l&&(l=!1,w())},A=[[`pointerenter`,E],[`pointerleave`,D],[`pointerdown`,O],[`pointerup`,k],[`pointercancel`,D],[`click`,()=>{u=+!a,t.toggle&&(o=!o,e.setAttribute(`aria-pressed`,String(o))),l=!1,c=t.toggle?c:!1,t.onSnap?.(o),w()}],[`focus`,()=>{e.matches(`:focus-visible`)&&(c=!0,w())}],[`blur`,D],[`keydown`,e=>{e.key!==`Enter`&&e.key!==` `||e.repeat||O()}],[`keyup`,k]],j=new ResizeObserver(C),M=()=>{};if(r){let a=()=>r.program(i,et).then(r=>{!_&&r&&(v=r,t.toggle&&!o&&(y.x=y.target=n.lift),x.isConnected||e.prepend(x),e.dataset.snap=`live`,C())});a(),M=r.onRestore(()=>void a());for(let[t,n]of A)e.addEventListener(t,n);j.observe(e)}else e.dataset.snap=`plain`;return{element:e,get closed(){return o},set(n){o=n,t.toggle&&e.setAttribute(`aria-pressed`,String(n)),w()},dispose(){if(!_){_=!0,cancelAnimationFrame(d),j.disconnect(),M();for(let[t,n]of A)e.removeEventListener(t,n);x.remove(),delete e.dataset.snap,r?.release()}}}}var nt=e({face:{...N.face,default:`#c1121f`},back:{...N.back,default:`#f7f0e4`},metal:{...q.metal,default:`#d9a441`},tape:{...q.tape,default:`#86121f`},pull:{...q.pull,default:`PULL`},font:{...N.font,default:`1em Shrikhand`},folds:{...N.folds,default:15},glints:{...N.glints,default:.6},memory:{...N.memory,default:5},breath:{type:`number`,default:.6,min:0,max:2,step:.1,label:`Breath`,help:`How much the cloth moves when nobody touches it. 0 lets the page go fully idle.`},length:{type:`number`,default:1.7,min:.8,max:4,step:.1,unit:`screens`,label:`Length`,help:`How much scrolling it takes to open the zip.`}});function Z(e,t){let n=e/t<.9;return n?{tall:n,position:.86,tilt:3,text:{x:e*.055,y:t*.13,w:e*.735,h:t*.36,leading:.92},label:[e*.42,t*.7]}:{tall:n,position:.705,tilt:5,text:{x:e*.045,y:t*.13,w:e*.605,h:t*.72,leading:.92},label:[e*.866,t*.64]}}var rt=class{cloth;breath;x=0;y=0;level=1;from=.4;look=[0,0,1,0];constructor(e,t){this.cloth=e,this.breath=t}init(e){this.look=j.of(e),this.look[2]=e.reducedMotion?1:this.from}update(e,t){let n=this.look,r=1-Math.exp(-t*3.2),i=n[0]+n[1]*7+n[2]*31;return n[0]+=(this.x-n[0])*r,n[1]+=(this.y-n[1])*r,n[2]+=(this.level-n[2])*(1-Math.exp(-t*3.4)),e.reducedMotion?Math.abs(n[0]+n[1]*7+n[2]*31-i)>1e-4:(this.cloth.sway+=t*this.breath,this.breath>0||Math.abs(n[0]+n[1]*7+n[2]*31-i)>1e-4)}draw(){}};function it(e,t={}){let n=f(nt,t),r=t=>{let n=e.querySelector(t);if(!n)throw Error(`please-touch: the section needs a "${t}" element`);return n},i=r(`.pt-over`),a=r(`.pt-under`),o=r(`.pt-title`),s=r(`.pt-label`),c=e.querySelector(`.pt-open`),l=matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.style.setProperty(`--pt-length`,String(n.length));let u=new T,d=Z(i.clientWidth||innerWidth,i.clientHeight||innerHeight),p=new Y(u,{metal:n.metal,tape:n.tape,pull:n.pull,position:d.position,tilt:d.tilt,rest:.17}),m=()=>o.innerHTML.split(/<br\s*\/?>/i).map(e=>e.replace(/<[^>]*>/g,``).replace(/\s+/g,` `).trim()).join(`
`),_=e=>W(e,n.font,(e,t)=>Z(e,t).text),v=new U(u,{face:n.face,back:n.back,folds:n.folds,glints:n.glints,memory:n.memory},_(m())),y=new rt(u,n.breath),b={init(){},resize(t){let n=Z(t.width,t.height);p.params.position=n.position,p.params.tilt=n.tilt,e.dataset.shape=n.tall?`tall`:`wide`,v.holdOff=p.tapeWidth-3},draw(){}},S={init(){},draw(){I?.update(),O&&p.done&&w===`live`&&N(!1)}},C=g(n.face).map(e=>e*.09),w=`plain`,E=!1,D=null,O=!1,k=n=>{w===n&&e.dataset.mode||(w=n,e.dataset.mode=n,j(O),t.onMode?.(n))},j=e=>{O=e;let t=w===`live`;a.inert=t&&!e,i.inert=t&&e,t&&e||N(!0)},N=e=>{i.style.visibility=e?``:`hidden`,F?.hold(!e)},P=!1,te=t=>{t!==`loading`&&(t!==`live`&&I?.release(),t===`live`&&!e.dataset.mode&&(P=+getComputedStyle(o).opacity>.5)&&(y.from=.8),k(t===`live`?l?`still`:`live`:`plain`))},F,I;F=new x(i,{layers:[b,new le(p),b,new A(u,{color:C,sheen:.12,inset:3}),y,v,p,S],clock:t.clock,bloom:.09,onState:te}),I=function(e,t,n,r){let i=e.parentElement,a={position:`absolute`,left:`0`,top:`0`,right:`auto`,bottom:`auto`,transformOrigin:`0 0`,willChange:`transform`},o=``;return{update:()=>{o||Object.assign(e.style,a);let s=t.width,c=t.height,[l,u]=r(s,c),d=e.offsetWidth*.34,f=e.offsetHeight*.34;i.style.perspective=`${t.distance}px`;let p=n.at(l-d,u),m=n.at(l+d,u),h=n.at(l,u-f),g=n.at(l,u+f),_=M([m[0]-p[0],m[1]-p[1],m[2]-p[2]]),v=M([h[0]-g[0],h[1]-g[1],h[2]-g[2]]),y=M(ee(_,v));v=ee(y,_);let b=[(p[0]+m[0]+h[0]+g[0])/4+y[0]*7,(p[1]+m[1]+h[1]+g[1])/4+y[1]*7,(p[2]+m[2]+h[2]+g[2])/4+y[2]*7],x=[_[0],-_[1],_[2],0,-v[0],v[1],-v[2],0,y[0],-y[1],y[2],0,b[0]+s/2,c/2-b[1],b[2],1].map(e=>e.toFixed(4)).join();x!==o&&(o=x,e.style.transform=`matrix3d(${x}) translate(-50%,-50%)`,e.style.setProperty(`--lean`,(y[0]*-.55+y[1]*.4).toFixed(3)))},release:()=>{o=``;for(let t of Object.keys(a))e.style[t]=``;e.style.transform=i.style.perspective=``,e.style.removeProperty(`--lean`)}}}(s,F,u,(e,t)=>{let n=Z(e,t);return n.tall?[n.text.x+s.offsetWidth/2,n.label[1]]:n.label});let L=[],R=()=>Math.max(1,n.length*i.offsetHeight);if(F.state!==`unsupported`){L.push(K(i,F,v));let n=e=>{let t=i.getBoundingClientRect();y.x=h((e.clientX-t.left)/t.width*2-1,-1,1),y.y=h((e.clientY-t.top)/t.height*2-1,-1,1)};i.addEventListener(`pointermove`,n,{passive:!0}),L.push(()=>i.removeEventListener(`pointermove`,n));let r=e=>{e.target!==i||e.key!==`ArrowUp`&&e.key!==`ArrowDown`||e.shiftKey||(e.preventDefault(),function(e){cancelAnimationFrame(z);let{text:t}=Z(F.width,F.height),n=performance.now(),r=v.params.brush;v.params.brush=t.h*.2;let i=0,a=o=>{let s=h((o-n)/700),c=n=>e>0?t.y+t.h*(1-n):t.y+t.h*n,l=e=>t.x+t.w*(.2+.6*e);v.stroke(l(i),c(i),l(s),c(s)),F.invalidate(),i=s,s<1?z=requestAnimationFrame(a):(v.params.brush=r,v.release())};z=requestAnimationFrame(a)}(e.key===`ArrowUp`?1:-1))};i.addEventListener(`keydown`,r),L.push(()=>i.removeEventListener(`keydown`,r)),l||L.push(ue(e,i,F,p,e=>{j(e),t.onOpen?.(e)},t.onProgress,R))}if(c){D=X(c,{strap:`#a3182a`,stitch:`#ffd9c2`,metal:n.metal});let e=()=>V();c.addEventListener(`click`,e),L.push(()=>c.removeEventListener(`click`,e))}let z=0,B=0;function V(){let t=e.getBoundingClientRect().top+scrollY+R(),n=()=>{a.tabIndex=-1,a.focus({preventScroll:!0})};if(w!==`live`){a.scrollIntoView({behavior:`instant`,block:`start`}),n();return}let r=scrollY,i=performance.now(),o=()=>{cancelAnimationFrame(B),removeEventListener(`wheel`,o),removeEventListener(`touchstart`,o),removeEventListener(`keydown`,o)},s=e=>{let a=h((e-i)/2100),c=a<.5?2*a*a:1-(-2*a+2)**2/2;scrollTo({top:r+(t-r)*c,behavior:`instant`}),a<1?B=requestAnimationFrame(s):(o(),n())};o(),addEventListener(`wheel`,o,{passive:!0}),addEventListener(`touchstart`,o,{passive:!0}),addEventListener(`keydown`,o),B=requestAnimationFrame(s),L.push(o)}let H=/([\w\s-]+|"[^"]+")$/.exec(n.font.split(`em`)[1]??``)?.[0].trim()??`Shrikhand`,G=!1,q=Promise.race([document.fonts.load(`40px ${H}`).catch(()=>[]),new Promise(e=>setTimeout(e,1200))]);return Promise.all([F.ready,q]).then(()=>{E||F.state===`unsupported`||(G=!0,l||P?(v.write(_(m()),F,0),F.invalidate()):setTimeout(()=>{E||(v.write(_(m()),F,1.6),F.invalidate())},450))}),{stage:F,sequins:v,zip:p,get mode(){return w},write(e){o.replaceChildren(...e.split(`
`).flatMap((e,t)=>t?[document.createElement(`br`),e]:[e])),G&&(v.write(_(e),F,l?0:1.2),F.invalidate())},open:V,dispose(){if(!E){E=!0,cancelAnimationFrame(z),cancelAnimationFrame(B);for(let e of L)e();D?.dispose(),F.dispose(),a.inert=i.inert=!1,i.style.visibility=``,I.release(),delete e.dataset.mode,delete e.dataset.shape}}}}var Q=e=>document.querySelector(e),$=null;function at(){if($)return;let e=e=>W(e||` `,`1em Shrikhand`,(e,t)=>({x:e*.09,y:t*.2,w:e*.82,h:t*.6,align:`center`})),t=Q(`#word`),n=Q(`#open`),r=Q(`#k-sequins .cloth`).clientWidth<320,i=G(Q(`#k-sequins .cloth`),{face:`#0b6b62`,back:`#ffb38a`,size:r?4.2:8.5,folds:r?4:8,brush:r?18:34,artwork:e(t.value)}),a=ce(Q(`#k-zip .cloth`),{cloth:`#25408f`,tape:`#1a2c66`,metal:`#dfe3ea`,pull:`HI`,scale:r?0:.85,rest:.2}),o=0,s=Q(`#k-sequins .cloth span`);t.addEventListener(`input`,()=>{s.textContent=t.value,clearTimeout(o),o=window.setTimeout(()=>i.write(e(t.value)),160)});let c=()=>a.set(+n.value);n.addEventListener(`input`,c),a.stage.ready.then(c),X(Q(`.strap`),{strap:`#a3182a`,stitch:`#ffd9c2`,toggle:!0}),X(Q(`.strap.two`),{strap:`#2b2625`,stitch:`#d9a441`,metal:`#dfe3ea`}),X(Q(`.strap.three`),{strap:`#f4e2c8`,stitch:`#25408f`,metal:`#c98a6a`}),$={sequins:i,zip:a}}var ot=()=>it(Q(`#hero`),{onProgress(e){e>.04&&at()},onMode(e){e!==`live`&&at()}}),st=ot();Object.assign(window,{hero:st,mount:ot,kit:()=>$});