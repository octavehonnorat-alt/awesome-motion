import {
  clamp, CLOTH, Cloth, createGeometry, createProgram, createTexture, defineParams, FabricLayer, linear, LOOK, mix, PROJECT, resolveParams, smoothstep, Stage, STUDIO,
  type Geometry, type Layer, type Program, type StageState, type Values,
} from 'tachyscope';

export const zipParams = defineParams({
  position: { type: 'number', default: 0.5, min: 0.05, max: 0.95, step: 0.01, label: 'Position', help: 'Where the zip runs, as a fraction of the width.' },
  tilt: { type: 'number', default: 0, min: -20, max: 20, step: 0.5, unit: 'deg', label: 'Tilt', help: 'Lean of the zip from vertical.' },
  rest: { type: 'number', default: 0.16, min: 0, max: 0.6, step: 0.01, label: 'Rest', help: 'How far down the slider sits before anything is scrolled. Above 0 the top is already parted.' },
  scale: { type: 'number', default: 0, min: 0, max: 3, step: 0.05, label: 'Scale', help: 'Size of teeth and slider. 0 picks one from the size of the element.' },
  metal: { type: 'color', default: '#d9a441', label: 'Metal', help: 'Colour of teeth and slider.' },
  tape: { type: 'color', default: '#86121f', label: 'Tape', help: 'Colour of the woven tape the teeth are clamped to.' },
  cloth: { type: 'color', default: '#8f1220', label: 'Cloth', help: 'Colour of the cloth when the zip is used on its own.' },
  pull: { type: 'text', default: 'PULL', label: 'Pull tab', help: 'Up to eight characters, stamped into the tab.' },
  shadow: { type: 'number', default: 1, min: 0, max: 1, step: 0.05, label: 'Shadow', help: 'Shadow the cloth throws on the page underneath.' },
});
export type ZipParams = Values<typeof zipParams>;

const METAL = /* glsl */ `
vec3 brass(vec3 n, vec3 V, vec3 tint, float rough){
  vec3 R = reflect(-V, n);
  vec3 F = fresnel(tint, max(dot(n, V), 0.));
  return F*(studio(R, rough)*.8 + studio(R, rough + .4)*.35) + tint*studio(n, 1.)*.16;
}`;

const TAPE_VS = /* glsl */ `
layout(location=0) in vec3 grid;
uniform vec4 uTape; // inner q, outer q, lift, unused
${PROJECT}${CLOTH}
out vec3 vP, vN, vT; out vec3 vQ;
void main(){
  float t = mix(-60., uView.y + 60., grid.z), q = mix(uTape.x, uTape.y, grid.y), sx = seamX(t), e = 4.;
  vec2 st = vec2(sx + grid.x*q, t);
  vec3 P = cloth(st), A = (cloth(st + vec2(grid.x*e, 0.)) - P)*grid.x, B = cloth(st - vec2(0., e)) - P;
  vP = P; vN = cross(A, B); vT = A; vQ = vec3(q, t, grid.x);
  P += normalize(vN)*uTape.z;
  gl_Position = project(P);
}`;
const TAPE_FS = /* glsl */ `
in vec3 vP, vN, vT; in vec3 vQ; out vec4 o;
uniform vec4 uView, uTape, uTint, uOpen;
${STUDIO}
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
}`;

const TOOTH_VS = /* glsl */ `
layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec2 inst; // t, side
uniform vec4 uTooth; // length, half height, half depth, root q
${PROJECT}${CLOTH}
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
}`;
const TOOTH_FS = /* glsl */ `
in vec3 vP, vN; in float vZ, vH; out vec4 o; uniform vec4 uView, uTint;
${STUDIO}${METAL}
void main(){
  vec3 V = normalize(vec3(0., 0., uView.z) - vP);
  vec3 c = brass(normalize(vN), V, uTint.rgb, uTint.w);
  o = vec4(c*mix(.18, 1., smoothstep(-.9, .75, vZ))*mix(1., .45, smoothstep(.45, 1., vH)), 1.);
}`;

const SLIDER_VS = /* glsl */ `
layout(location=0) in vec2 corner;
uniform vec4 uSlider; // world x, y, z, unit
uniform vec4 uSwing;  // lateral, outward, seam angle, pressed
${PROJECT}
out vec2 vL;
void main(){
  vL = vec2(corner.x*2.3, mix(-3.9, 1.75, corner.y*.5 + .5));
  float c = cos(uSwing.z), s = sin(uSwing.z);
  gl_Position = project(vec3(uSlider.xy + mat2(c, s, -s, c)*vL*uSlider.w, uSlider.z + 14.*uSlider.w/50.));
}`;
const SLIDER_FS = /* glsl */ `
in vec2 vL; out vec4 o;
uniform vec4 uSwing, uTint, uSlider; uniform sampler2D uStamp;
${STUDIO}${METAL}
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
}`;

/** A box with rounded edges, `n` cells per face; positions run -1..1 and are scaled in the shader. */
function pebble(half: [number, number, number], r: number, n: number): { pos: Float32Array; nor: Float32Array; idx: Uint16Array } {
  const pos: number[] = [], nor: number[] = [], idx: number[] = [];
  for (let f = 0; f < 6; f++) {
    const a = f >> 1, s = f & 1 ? 1 : -1, b = (a + 1) % 3, c = (a + 2) % 3, start = pos.length / 3;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const p = [0, 0, 0]; p[a] = s * half[a]; p[b] = (i / n * 2 - 1) * half[b]; p[c] = (j / n * 2 - 1) * half[c];
      const k = p.map((v, q) => clamp(v, -half[q] + r, half[q] - r)), d = p.map((v, q) => v - k[q]), l = Math.hypot(...d) || 1;
      for (let q = 0; q < 3; q++) { pos.push((k[q] + (d[q] / l) * r) / half[q]); nor.push(d[q] / l); }
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const o = start + j * (n + 1) + i, u = o + n + 1; idx.push(...(s > 0 ? [o, o + 1, u, o + 1, u + 1, u] : [o, u, o + 1, o + 1, u, u + 1])); }
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint16Array(idx) };
}

/** Teeth, tape and slider. It owns the seam of the cloth it is given: any layer on that cloth parts with it. */
export class ZipLayer implements Layer {
  readonly params: ZipParams;
  /** Where the zip should be, 0 closed to 1 gone. The slider follows with a little weight. */
  target = 0;
  progress = 0;
  held = false;
  scale = 1;
  private side = { a: 0, v: 0 };
  private lift = { a: 0.05, v: 0 };
  private lastX = 0;
  private lastY = 0;
  private lastVx = 0;
  private count = 0;
  private toothIdx = 0;
  private key = '';
  private p?: { tape: Program; tooth: Program; slider: Program };
  private tapeGeo?: Geometry;
  private toothGeo?: Geometry;
  private quad?: Geometry;
  private inst: WebGLBuffer | null = null;
  private stampTex: WebGLTexture | null = null;

  constructor(readonly cloth: Cloth, params: Partial<ZipParams> = {}) { this.params = resolveParams(zipParams, params); }

  /** Half width of the tape in px, for layers that must keep clear of it. */
  get tapeWidth(): number { return 27 * this.scale; }
  get done(): boolean { return this.progress > 0.9995; }

  async init(stage: Stage): Promise<void> {
    const gl = stage.gl;
    const [tape, tooth, slider] = await Promise.all([createProgram(gl, TAPE_VS, TAPE_FS), createProgram(gl, TOOTH_VS, TOOTH_FS), createProgram(gl, SLIDER_VS, SLIDER_FS)]);
    if (gl.isContextLost()) return;
    this.p = { tape, tooth, slider };
    this.toothGeo = undefined; this.inst = null;
    this.key = '';
    const V = 90, pos: number[] = [], idx: number[] = [];
    for (const s of [-1, 1]) { const o = pos.length / 3; for (let j = 0; j <= V; j++) for (let i = 0; i <= 4; i++) pos.push(s, i / 4, j / V); for (let j = 0; j < V; j++) for (let i = 0; i < 4; i++) { const a = o + j * 5 + i, b = a + 5; idx.push(a, b, a + 1, a + 1, b, b + 1); } }
    this.tapeGeo = createGeometry(gl, [{ loc: 0, size: 3, data: new Float32Array(pos) }], new Uint16Array(idx));
    this.count = idx.length;
    this.quad = createGeometry(gl, [{ loc: 0, size: 2, data: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]) }]);
    this.stampTex = this.engrave(gl);
  }

  /** Sets the seam before other layers lay themselves out, so list this layer first. */
  resize(stage: Stage): void {
    const W = stage.width, H = stage.height, p = this.params, c = this.cloth;
    this.scale = p.scale || clamp(Math.min(W / 1500, H / 860), Math.min(0.62, W / 420), 1.35);
    c.resize(stage);
    c.hasSeam = true; c.scale = this.scale;
    c.seamX = W * p.position; c.slope = Math.tan((-p.tilt * Math.PI) / 180);
    c.opening = Math.max(W * 0.34, 120); c.openLength = c.opening / 0.40;
    this.place();
    const key = `${H}:${this.scale}`;
    if (key === this.key || !this.p) return;
    this.key = key;
    const gl = stage.gl, pitch = 12.4 * this.scale, list: number[] = [];
    for (let t = -50; t < H + 50; t += pitch / 2) list.push(t, (list.length / 2) & 1 ? 1 : -1);
    this.toothGeo?.dispose(); gl.deleteBuffer(this.inst);
    this.inst = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.inst); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(list), gl.STATIC_DRAW);
    const m = pebble([1.35, 0.55, 0.6], 0.26, 5);
    this.toothIdx = m.idx.length;
    this.toothGeo = createGeometry(gl, [{ loc: 0, size: 3, data: m.pos }, { loc: 1, size: 3, data: m.nor }, { loc: 2, size: 2, data: this.inst, divisor: 1 }], m.idx);
    this.teeth = list.length / 2;
  }
  private teeth = 0;

  update(stage: Stage, dt: number): boolean {
    const was = this.progress;
    this.progress += (this.target - this.progress) * (1 - Math.exp(-dt * (this.held ? 40 : 13)));
    if (Math.abs(this.target - this.progress) < 2e-4) this.progress = this.target;
    this.place();
    const c = this.cloth, y = c.sliderY, x = c.seamAt(y), vy = dt ? (y - this.lastY) / dt : 0, vx = dt ? (x - this.lastX) / dt : 0;
    if (this.lastY === 0) { this.lastY = y; this.lastX = x; return true; }
    if (Math.abs(vy) > 30 && y < stage.height) c.poke(x, y, 60 * this.scale, clamp(-vy * 0.05, -60, 60));
    const ax = dt ? (vx - this.lastVx) / dt : 0, s = this.side, l = this.lift;
    const n = Math.max(1, Math.ceil(dt / 0.004)), h = dt / n;
    for (let i = 0; i < n; i++) {
      // The tab is a pendulum: gravity brings it back, friction at the bail stops it.
      s.v += (-62 * Math.sin(s.a) - 3.1 * s.v - ax * 0.0009 * Math.cos(s.a)) * h;
      s.a += s.v * h;
      l.v += (-120 * (l.a - 0.05) - 7 * l.v + clamp(vy * 0.028, -18, 60)) * h;
      l.a += l.v * h;
      if (l.a < 0.05) { l.a = 0.05; l.v *= -0.34; } // it knocks against the body
      if (l.a > 1.25) { l.a = 1.25; l.v *= -0.2; }
    }
    if (Math.abs(vy) > 400) s.v += (Math.sin(stage.time * 21) * vy) / 60000;
    this.lastX = x; this.lastY = y; this.lastVx = vx;
    return was !== this.progress || Math.abs(s.v) > 0.004 || Math.abs(s.a) > 0.002 || Math.abs(l.v) > 0.004;
  }

  /** Nudges the tab sideways, in radians per second. */
  flick(v: number): void { this.side.v = clamp(this.side.v + v, -9, 9); }

  /** Slider position in page pixels relative to the canvas, or null once it has left. */
  handle(stage: Stage): { x: number; y: number; w: number; h: number } | null {
    const y = this.cloth.sliderY;
    if (y > stage.height + 60 * this.scale) return null;
    const [x] = this.cloth.at(this.cloth.seamAt(y), y);
    return { x: x + stage.width / 2 - 44 * this.scale, y: y - 60 * this.scale, w: 88 * this.scale, h: 230 * this.scale };
  }

  draw(stage: Stage): void {
    if (!this.p || !this.toothGeo || this.done) return;
    const gl = stage.gl, k = this.scale, c = this.cloth, u = { ...c.uniforms(), uView: stage.view, uLook: LOOK.of(stage) }, metal = linear(this.params.metal);
    this.p.tape.use({ ...u, uTape: [5 * k, this.tapeWidth, 5.5, 0], uTint: [...linear(this.params.tape), 0] });
    c.bind(this.p.tape);
    gl.bindVertexArray(this.tapeGeo!.vao);
    gl.drawElements(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0);
    this.p.tooth.use({ ...u, uTooth: [7.8 * k, 2.95 * k, 4.2 * k, 4.8 * k], uTint: [...metal, 0.2] });
    c.bind(this.p.tooth);
    gl.bindVertexArray(this.toothGeo.vao);
    gl.drawElementsInstanced(gl.TRIANGLES, this.toothIdx, gl.UNSIGNED_SHORT, 0, this.teeth);
    const y = c.sliderY;
    if (y > stage.height + 80 * k) return;
    const at = c.at(c.seamAt(y) + 0.01, y);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.disable(gl.DEPTH_TEST);
    this.p.slider.use({ ...u, uSlider: [at[0], at[1] + 12 * k, at[2], 41 * k], uSwing: [this.side.a, -this.lift.a, Math.atan(-c.slope) * -1, 0], uTint: [...metal, 0.13] });
    this.p.slider.tex('uStamp', 0, this.stampTex);
    gl.bindVertexArray(this.quad!.vao);
    gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
    gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.DEPTH_TEST);
  }

  dispose(stage: Stage): void {
    this.tapeGeo?.dispose(); this.toothGeo?.dispose(); this.quad?.dispose();
    stage.gl.deleteBuffer(this.inst); stage.gl.deleteTexture(this.stampTex);
  }

  /** The first two thirds of the scroll run the slider; the cloth lets go before it arrives. */
  private place(): void {
    const H = this.cloth.height0, p = this.progress;
    this.cloth.sliderY = mix(H * this.params.rest, H + 170 * this.scale, clamp(p / 0.7));
    this.cloth.out = smoothstep(0.5, 1, p) * smoothstep(0.42, 0.9, p);
  }

  private engrave(gl: WebGL2RenderingContext): WebGLTexture {
    const c = document.createElement('canvas'), ctx = c.getContext('2d')!, text = this.params.pull.slice(0, 8);
    c.width = 128; c.height = 384;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 128, 384);
    ctx.translate(64, 192); ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '800 92px "Hanken Grotesk", system-ui, sans-serif';
    ctx.letterSpacing = '6px';
    const w = ctx.measureText(text).width;
    ctx.scale(Math.min(1, 330 / w), 1);
    ctx.filter = 'blur(1.2px)';
    ctx.fillText(text, 0, 4);
    const tex = createTexture(gl, 128, 384, gl.R8);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 128, 384, gl.RED, gl.UNSIGNED_BYTE, c);
    return tex;
  }
}

export interface ZipHandle { readonly stage: Stage; readonly layer: ZipLayer; /** 0 closed, 1 open. Ignored while following scroll. */ set(progress: number): void; dispose(): void }
export interface ZipOptions extends Partial<ZipParams> { /** Tall element whose scroll drives the zip. Leave out to drive it yourself with `set`. */ track?: HTMLElement; clock?: 'auto' | 'manual'; onState?(s: StageState): void; onOpen?(open: boolean): void }

/** Closes `host` with cloth and a zip. Whatever is already inside `host` is what the zip reveals. */
export function createZip(host: HTMLElement, options: ZipOptions = {}): ZipHandle {
  const cloth = new Cloth(), layer = new ZipLayer(cloth, options);
  const stage = new Stage(host, { layers: [new ZipSeam(layer), new FabricLayer(cloth, { color: linear(layer.params.cloth), sheen: 0.55, inset: 3, shade: layer.params.shadow }), layer], clock: options.clock, onState: options.onState });
  const stop = options.track ? followScroll(options.track, host, stage, layer, options.onOpen) : () => {};
  return { stage, layer, set(p) { layer.target = clamp(p); stage.invalidate(); }, dispose() { stop(); stage.dispose(); } };
}

/** Lays out the seam before the layers that depend on it, while the zip itself is drawn last. */
export class ZipSeam implements Layer {
  constructor(private readonly zip: ZipLayer) {}
  init(): void {}
  resize(stage: Stage): void { this.zip.resize(stage); }
  draw(): void {}
}

/** Ties a zip to the scroll of a tall track, and lets the tab be dragged. Dragging scrolls the page, so there is one source of truth. */
export function followScroll(track: HTMLElement, host: HTMLElement, stage: Stage, layer: ZipLayer, onOpen?: (open: boolean) => void, onProgress?: (progress: number) => void, span: () => number = () => Math.max(1, track.offsetHeight - host.offsetHeight)): () => void {
  let open = false, grab: { id: number; y: number; from: number } | null = null, hover = false;
  const read = () => {
    layer.target = clamp(-track.getBoundingClientRect().top / span());
    const now = layer.target > 0.985;
    onProgress?.(layer.target);
    if (now !== open) onOpen?.((open = now));
    stage.invalidate();
  };
  const over = (e: PointerEvent) => {
    const r = stage.canvas.getBoundingClientRect(), h = layer.handle(stage), x = e.clientX - r.left, y = e.clientY - r.top;
    return !!h && x > h.x && x < h.x + h.w && y > h.y && y < h.y + h.h;
  };
  const down = (e: PointerEvent) => {
    if (e.button || !over(e)) return;
    grab = { id: e.pointerId, y: e.clientY, from: scrollY };
    layer.held = true;
    host.setPointerCapture(e.pointerId);
    host.style.cursor = 'grabbing';
    e.preventDefault();
  };
  const move = (e: PointerEvent) => {
    if (grab && e.pointerId === grab.id) {
      // One pixel of hand is one pixel of slider.
      const run = stage.height * (1 - layer.params.rest) + 170 * layer.scale;
      scrollTo({ top: grab.from + ((e.clientY - grab.y) / run) * 0.7 * span(), behavior: 'instant' });
      layer.flick(e.movementX * 0.05);
      return;
    }
    const h = over(e);
    if (h !== hover) { hover = h; host.style.cursor = h ? 'grab' : ''; if (h) { layer.flick(clamp(e.movementX * 0.25, -3, 3)); stage.invalidate(); } }
  };
  const up = (e: PointerEvent) => { if (grab?.id === e.pointerId) { grab = null; layer.held = false; host.style.cursor = ''; } };
  const lock = (e: TouchEvent) => { if (grab) e.preventDefault(); };
  addEventListener('scroll', read, { passive: true }); addEventListener('resize', read);
  host.addEventListener('pointerdown', down); host.addEventListener('pointermove', move);
  host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
  host.addEventListener('touchmove', lock, { passive: false });
  void stage.ready.then(read);
  return () => {
    removeEventListener('scroll', read); removeEventListener('resize', read);
    host.removeEventListener('pointerdown', down); host.removeEventListener('pointermove', move);
    host.removeEventListener('pointerup', up); host.removeEventListener('pointercancel', up);
    host.removeEventListener('touchmove', lock);
  };
}
