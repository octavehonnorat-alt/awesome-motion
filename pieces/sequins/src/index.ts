import {
  clamp, CLOTH, Cloth, createGeometry, createProgram, defineParams, FabricLayer, linear, LOOK, PROJECT, random, resolveParams, Stage, STUDIO,
  type Geometry, type Layer, type Program, type StageState, type Values,
} from 'tachyscope';

export const sequinsParams = defineParams({
  text: { type: 'text', default: 'HELLO', label: 'Text', help: 'Written in turned-over sequins. Use \\n for a new line.' },
  font: { type: 'text', default: '900 1em system-ui', label: 'Font', help: 'CSS font shorthand. Fat faces work best; the size is fitted for you.' },
  face: { type: 'color', default: '#c1121f', label: 'Face', help: 'Colour of the side you see first.' },
  back: { type: 'color', default: '#f7f0e4', label: 'Back', help: 'Colour of the side the text is written in.' },
  size: { type: 'number', default: 0, min: 0, max: 40, step: 0.5, unit: 'px', label: 'Sequin size', help: 'Diameter. 0 picks a size from the width of the element.' },
  brush: { type: 'number', default: 58, min: 10, max: 240, step: 1, unit: 'px', label: 'Brush', help: 'Radius of the hand.' },
  memory: { type: 'number', default: 5, min: 0, max: 60, step: 0.5, unit: 's', label: 'Memory', help: 'Seconds before a stroke smooths itself out. 0 keeps strokes forever.' },
  folds: { type: 'number', default: 15, min: 0, max: 40, step: 1, unit: 'px', label: 'Folds', help: 'Depth of the folds in the cloth.' },
  gloss: { type: 'number', default: 0.85, min: 0, max: 1, step: 0.01, label: 'Gloss', help: 'From brushed to mirror.' },
  glints: { type: 'number', default: 0.7, min: 0, max: 1, step: 0.01, label: 'Glints', help: 'Star-shaped flashes on the sequins that catch a lamp dead on.' },
});
export type SequinsParams = Values<typeof sequinsParams>;

/** Draws the artwork: anything opaque is written in turned-over sequins. */
export type Artwork = (ctx: CanvasRenderingContext2D, width: number, height: number) => void;

/** Once per sequin and frame: where it hangs, and the soft light on it. Everything after this only reads the result. */
const HANG_VS = /* glsl */ `
layout(location=1) in vec4 inst; // s, t, random, random
layout(location=2) in float flip;
uniform vec4 uDisc; // radius, column pitch, row pitch, hold-off from the seam
uniform vec4 uFace, uBack; // linear rgb, roughness
out vec4 oP, oD, oT; out vec3 oF, oB;
${PROJECT}${CLOTH}${STUDIO}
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
}`;
const HANG_FS = `out vec4 o; void main(){ o = vec4(0); }`;
const HANG = ['oP', 'oD', 'oT', 'oF', 'oB'], STRIDE = 18 * 4;

const SEQUIN = /* glsl */ `
layout(location=0) in vec2 corner;
layout(location=1) in vec4 aP; layout(location=2) in vec4 aD; layout(location=3) in vec4 aT;
layout(location=4) in vec3 aF; layout(location=5) in vec3 aB; // aF is negative when the back shows
uniform vec4 uDisc;
${PROJECT}`;

const VS = /* glsl */ `
${SEQUIN}
out vec3 vP; out vec2 vL; flat out vec3 vN, vT, vD, vV, vF, vB; flat out vec2 vR;
void main(){
  if (aD.w < 0.) { gl_Position = vec4(2, 2, 2, 1); return; }
  // A turned sequin has been pushed over its neighbours, so it rides on top of them.
  vP = aP.xyz + aD.xyz*uDisc.x*(.86 - corner.y) + aT.xyz*uDisc.x*corner.x + vec3(0., 0., uDisc.x*.62*aP.w);
  float s = aF.x > 0. ? 1. : -1.;
  vN = normalize(cross(aD.xyz, aT.xyz))*s; vT = aT.xyz; vD = aD.xyz; vV = normalize(vec3(0., 0., uView.z) - aP.xyz);
  vF = abs(aF); vB = aB; vL = corner; vR = vec2(aD.w, s);
  gl_Position = project(vP);
}`;

const FS = /* glsl */ `
in vec3 vP; in vec2 vL; flat in vec3 vN, vT, vD, vV, vF, vB; flat in vec2 vR; out vec4 o;
uniform vec4 uDisc, uFold;
uniform vec4 uFace, uBack; // linear rgb, roughness
uniform vec4 uHand; // x, y, height, strength
${STUDIO}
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
}`;

const GLINT_VS = /* glsl */ `
${SEQUIN}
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
}`;
const GLINT_FS = /* glsl */ `
in vec2 vL; flat in float vK; out vec4 o;
void main(){
  vec2 a = abs(vL);
  // Four needles and a pinpoint core, like a cross filter on a lens.
  float r = length(vL), fall = max(1. - r, 0.);
  float needle = max(1. - a.y/(.004 + .030*pow(max(1. - a.x, 0.), 3.)), 0.)*fall*fall + max(1. - a.x/(.004 + .030*pow(max(1. - a.y, 0.), 3.)), 0.)*fall*fall;
  float s = needle*.9 + exp(-r*r*900.)*3. + exp(-r*7.)*.10*fall;
  o = vec4(vec3(1., .93, .84)*s*vK*1.5, 0.);
}`;

const SEG = 14;

export class SequinLayer implements Layer {
  readonly params: SequinsParams;
  /** Keep sequins this far from the seam, in px. */
  holdOff = 0;
  radius = 9;
  count = 0;
  private artwork?: Artwork;
  private rows = 0;
  private cols = 0;
  private px = 1;
  private py = 1;
  private margin = 64;
  private inst = new Float32Array(0);
  private x = new Float32Array(0);
  private v = new Float32Array(0);
  private base = new Uint8Array(0);
  private goal = new Uint8Array(0);
  private due = new Float32Array(0);
  private live = new Uint8Array(0);
  private queue = new Uint32Array(0);
  private queued = 0;
  private now = 0;
  private hand = { x: 0, y: 0, on: 0, goal: 0 };
  private built = false;
  private written = false;
  private key = '';
  private program?: Program;
  private hang?: Program;
  private loom: WebGLVertexArrayObject | null = null;
  private hung: WebGLBuffer | null = null;
  private glint?: Program;
  private geo?: Geometry;
  private quad?: Geometry;
  private bufInst: WebGLBuffer | null = null;
  private bufFlip: WebGLBuffer | null = null;

  constructor(readonly cloth: Cloth, params: Partial<SequinsParams> = {}, artwork?: Artwork) {
    this.params = resolveParams(sequinsParams, params);
    this.artwork = artwork;
  }

  async init(stage: Stage): Promise<void> {
    const gl = stage.gl;
    this.built = false;
    this.geo = this.quad = undefined; this.bufInst = this.bufFlip = this.hung = null; this.loom = null;
    [this.program, this.glint, this.hang] = await Promise.all([createProgram(gl, VS, FS), createProgram(gl, GLINT_VS, GLINT_FS), createProgram(gl, HANG_VS, HANG_FS, HANG)]);
    if (gl.isContextLost()) return;
    this.key = '';
    this.built = true;
    // Text drawn before its font arrived was drawn with another font, or with nothing. Read it again when one lands.
    this.unhook();
    const again = () => { if (!this.built || !this.count) return; this.trace(stage.width, stage.height, false); if (this.written) { this.reveal(stage, 0.6); stage.invalidate(); } };
    document.fonts.addEventListener('loadingdone', again);
    this.unhook = () => document.fonts.removeEventListener('loadingdone', again);
  }
  private unhook = () => {};

  resize(stage: Stage): void {
    if (!this.built) return;
    const W = stage.width, H = stage.height, gl = stage.gl, p = this.params;
    this.cloth.amp = p.folds;
    const key = `${W}x${H}:${p.size}`;
    if (key === this.key) return;
    this.key = key;
    // Never more than about 36,000 of them, whatever the shape of the screen: a tablet held upright would otherwise get 60,000.
    const D = p.size || Math.max(W < 700 ? clamp(W / 63, 3.4, 6.2) : clamp(W * 0.0079, 6.2, 20), Math.sqrt((W * H) / 13600));
    this.radius = D / 2;
    this.px = this.radius * 1.72;
    this.py = this.radius * 1.06;
    const m = (this.margin = clamp(Math.max(W, H) * 0.036, 26, 70));
    this.cols = Math.ceil((W + 2 * m) / this.px) + 1;
    this.rows = Math.ceil((H + 2 * m) / this.py) + 1;
    const n = (this.count = this.cols * this.rows), rnd = random(7);
    const same = this.x.length === n;
    this.inst = new Float32Array(n * 4);
    if (!same) {
      this.x = new Float32Array(n); this.v = new Float32Array(n); this.base = new Uint8Array(n); this.goal = new Uint8Array(n);
      this.due = new Float32Array(n).fill(Infinity); this.live = new Uint8Array(n); this.queue = new Uint32Array(n); this.queued = 0;
    }
    for (let i = 0; i < n; i++) {
      const r = (i / this.cols) | 0, c = i % this.cols, o = i * 4;
      this.inst[o] = -m + (c + (r & 1) * 0.5) * this.px + (rnd() - 0.5) * this.radius * 0.1;
      this.inst[o + 1] = -m + r * this.py;
      this.inst[o + 2] = rnd();
      this.inst[o + 3] = rnd();
    }
    this.trace(W, H, true); // decides which side every sequin shows, so it comes before the upload
    this.free(gl);
    this.bufInst = gl.createBuffer()!; this.bufFlip = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufInst); gl.bufferData(gl.ARRAY_BUFFER, this.inst, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufFlip); gl.bufferData(gl.ARRAY_BUFFER, this.x, gl.DYNAMIC_DRAW);
    const ring = new Float32Array(SEG * 2);
    for (let i = 0; i < SEG; i++) { const a = ((i + 0.5) / SEG) * Math.PI * 2; ring[i * 2] = Math.cos(a); ring[i * 2 + 1] = Math.sin(a); }
    this.loom = createGeometry(gl, [{ loc: 1, size: 4, data: this.bufInst }, { loc: 2, size: 1, data: this.bufFlip }]).vao;
    this.hung = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.hung); gl.bufferData(gl.ARRAY_BUFFER, n * STRIDE, gl.DYNAMIC_COPY);
    const shared = [4, 4, 4, 3, 3].map((size, i) => ({ loc: i + 1, size, data: this.hung!, divisor: 1, stride: STRIDE, offset: [0, 16, 32, 48, 60][i] }));
    this.geo = createGeometry(gl, [{ loc: 0, size: 2, data: ring }, ...shared]);
    this.quad = createGeometry(gl, [{ loc: 0, size: 2, data: new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]) }, ...shared]);
  }

  /** Change what is written. Sequins that differ turn over in one stroke from left to right. */
  write(text: string | Artwork, stage: Stage, seconds = 1.2): void {
    if (typeof text === 'string') { this.params.text = text; this.artwork = undefined; } else this.artwork = text;
    this.trace(stage.width, stage.height, false);
    this.reveal(stage, seconds);
  }

  /** Turn every sequin to its written side, sweeping from left to right over `seconds`. 0 is immediate. */
  reveal(stage: Stage, seconds: number): void {
    this.written = true;
    const W = stage.width;
    for (let i = 0; i < this.count; i++) {
      if (seconds === 0) { this.x[i] = this.goal[i] = this.base[i]; this.v[i] = 0; continue; }
      if (this.goal[i] === this.base[i] && this.x[i] === this.base[i]) continue;
      const s = this.inst[i * 4] / W, t = this.inst[i * 4 + 1] / stage.height;
      this.due[i] = this.now + clamp(s * 0.8 + t * 0.2) * seconds + this.inst[i * 4 + 2] * 0.09;
      this.wake(i);
    }
    if (seconds === 0) this.upload(stage);
  }

  /** One movement of the hand, in page pixels relative to the canvas. */
  stroke(x0: number, y0: number, x1: number, y1: number): void {
    const a = this.cloth.pick(x0, y0), b = this.cloth.pick(x1, y1);
    this.hand.x = x1; this.hand.y = y1; this.hand.goal = 1;
    if (!a || !b) return;
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
    if (len < 0.5) return;
    const up = Math.abs(dy) > len * 0.3 ? (dy < 0 ? 1 : 0) : 2; // 2: sideways, turn whatever is there
    this.each(a, b, this.params.brush, (i, d) => {
      const goal = up === 2 ? 1 - this.base[i] : up;
      if (this.goal[i] !== goal) { this.goal[i] = goal; this.v[i] += (goal ? 1 : -1) * 3 * (1 - d); }
      else this.v[i] += (this.inst[i * 4 + 2] - 0.5) * 2.2 * (1 - d); // rattle
      this.due[i] = this.params.memory && goal !== this.base[i] ? this.now + this.params.memory + d * 0.5 + this.inst[i * 4 + 3] * 0.35 : Infinity;
      this.wake(i);
    });
    this.cloth.poke(b[0], b[1], this.params.brush * 1.5, -Math.min(90, len * 3.2));
  }

  /** A tap: a ring of sequins turns outward from the finger. */
  tap(x: number, y: number): void {
    const a = this.cloth.pick(x, y);
    this.hand.x = x; this.hand.y = y; this.hand.goal = 1;
    if (!a) return;
    this.each(a, a, this.params.brush * 1.9, (i, d) => {
      this.goal[i] = 1 - this.base[i];
      this.v[i] += (this.goal[i] ? 1 : -1) * 5 * (1 - d);
      this.due[i] = this.params.memory ? this.now + this.params.memory * 0.6 + d * 0.9 : Infinity;
      this.wake(i);
    });
    this.cloth.poke(a[0], a[1], this.params.brush * 1.6, -900);
  }

  release(): void { this.hand.goal = 0; }

  update(stage: Stage, dt: number): boolean {
    this.now += dt;
    const h = this.hand;
    h.on += (h.goal - h.on) * (1 - Math.exp(-dt * 7));
    const fading = Math.abs(h.goal - h.on) > 0.004;
    if (!fading) h.on = h.goal;
    if (!this.queued) return fading;
    const n = Math.max(1, Math.ceil(dt / 0.009)), k = dt / n;
    let keep = 0;
    for (let q = 0; q < this.queued; q++) {
      const i = this.queue[q];
      if (this.due[i] <= this.now) { this.due[i] = Infinity; this.goal[i] = this.base[i]; }
      const g = this.goal[i];
      let x = this.x[i], v = this.v[i];
      for (let s = 0; s < n; s++) {
        v += ((g - x) * 330 - v * 19) * k;
        x += v * k;
        if (x < 0) { x = 0; v *= -0.28; } else if (x > 1) { x = 1; v *= -0.28; } // it hits its neighbour
      }
      if (Math.abs(g - x) < 0.002 && Math.abs(v) < 0.05) { x = g; v = 0; if (this.due[i] === Infinity) this.live[i] = 0; }
      this.x[i] = x; this.v[i] = v;
      if (this.live[i]) this.queue[keep++] = i;
    }
    this.queued = keep;
    this.upload(stage);
    return true;
  }

  private uniforms(stage: Stage) {
    const p = this.params, rough = 0.02 + (1 - p.gloss) * 0.55;
    return { ...this.cloth.uniforms(), uView: stage.view, uLook: LOOK.of(stage), uDisc: [this.radius, this.px, this.py, this.holdOff], uFace: [...linear(p.face), rough], uBack: [...linear(p.back), rough + 0.06] };
  }

  prepare(stage: Stage): void {
    if (!this.geo) return;
    const gl = stage.gl;
    this.hang!.use(this.uniforms(stage));
    this.cloth.bind(this.hang!);
    gl.bindVertexArray(this.loom);
    gl.bindBuffer(gl.ARRAY_BUFFER, null); // the target may not be bound anywhere else
    gl.enable(gl.RASTERIZER_DISCARD);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, this.hung);
    gl.beginTransformFeedback(gl.POINTS);
    gl.drawArrays(gl.POINTS, 0, this.count);
    gl.endTransformFeedback();
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null);
    gl.disable(gl.RASTERIZER_DISCARD);
  }

  draw(stage: Stage): void {
    if (!this.geo) return;
    const gl = stage.gl, p = this.params, u = this.uniforms(stage);
    this.program!.use({ ...u, uHand: [this.hand.x - stage.width / 2, stage.height / 2 - this.hand.y, 150, this.hand.on] });
    gl.bindVertexArray(this.geo.vao);
    gl.drawArraysInstanced(gl.TRIANGLE_FAN, 0, SEG, this.count);
    if (p.glints > 0 && stage.quality > 0.7) {
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false);
      this.glint!.use({ ...u, uGlint: [p.glints, this.radius * 6.6, 0, 0] });
      gl.bindVertexArray(this.quad!.vao);
      gl.drawArraysInstanced(gl.TRIANGLE_FAN, 0, 4, this.count);
      gl.disable(gl.BLEND); gl.depthMask(true);
    }
  }

  dispose(stage: Stage): void { this.unhook(); this.built = false; this.free(stage.gl); }

  private free(gl: WebGL2RenderingContext): void {
    this.geo?.dispose(); this.quad?.dispose();
    gl.deleteVertexArray(this.loom);
    for (const b of [this.bufInst, this.bufFlip, this.hung]) gl.deleteBuffer(b);
  }

  private wake(i: number): void { if (!this.live[i]) { this.live[i] = 1; this.queue[this.queued++] = i; } }

  private each(a: [number, number], b: [number, number], r: number, f: (i: number, d: number) => void): void {
    const m = this.margin, dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1;
    const r0 = Math.max(0, Math.floor((Math.min(a[1], b[1]) - r + m) / this.py)), r1 = Math.min(this.rows - 1, Math.ceil((Math.max(a[1], b[1]) + r + m) / this.py));
    const c0 = Math.max(0, Math.floor((Math.min(a[0], b[0]) - r + m) / this.px) - 1), c1 = Math.min(this.cols - 1, Math.ceil((Math.max(a[0], b[0]) + r + m) / this.px));
    for (let y = r0; y <= r1; y++) for (let x = c0; x <= c1; x++) {
      const i = y * this.cols + x, s = this.inst[i * 4], t = this.inst[i * 4 + 1];
      const k = clamp(((s - a[0]) * dx + (t - a[1]) * dy) / l2), d = Math.hypot(s - a[0] - k * dx, t - a[1] - k * dy) / r;
      if (d < 0.82 + this.inst[i * 4 + 2] * 0.3) f(i, Math.min(1, d));
    }
  }

  private upload(stage: Stage): void {
    const gl = stage.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bufFlip);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.x);
  }

  /** Reads the artwork once per sequin. */
  private trace(W: number, H: number, settle: boolean): void {
    const c = document.createElement('canvas'), k = Math.min(1, 900 / Math.max(W, H));
    c.width = Math.max(1, Math.round(W * k)); c.height = Math.max(1, Math.round(H * k));
    const ctx = c.getContext('2d', { willReadFrequently: true })!;
    ctx.scale(k, k);
    (this.artwork ?? fitText(this.params.text, this.params.font))(ctx, W, H);
    const px = ctx.getImageData(0, 0, c.width, c.height).data;
    for (let i = 0; i < this.count; i++) {
      const x = Math.round(this.inst[i * 4] * k), y = Math.round(this.inst[i * 4 + 1] * k);
      this.base[i] = x >= 0 && y >= 0 && x < c.width && y < c.height && px[(y * c.width + x) * 4 + 3] > 127 ? 1 : 0;
      if (settle) { this.goal[i] = this.x[i] = this.written ? this.base[i] : 0; this.v[i] = 0; this.due[i] = Infinity; this.live[i] = 0; }
    }
    if (settle) this.queued = 0;
  }
}

/** Fits lines of text into a box (defaults to the whole element with a margin). */
export function fitText(text: string, font: string, box?: (w: number, h: number) => { x: number; y: number; w: number; h: number; align?: 'left' | 'center'; leading?: number }): Artwork {
  return (ctx, W, H) => {
    const b = box?.(W, H) ?? { x: W * 0.08, y: H * 0.1, w: W * 0.84, h: H * 0.8, align: 'center' as const };
    const lines = text.split('\n'), lead = b.leading ?? 0.86, set = (s: number) => { ctx.font = font.replace(/[\d.]+em/, `${s}px`); };
    set(100);
    const wide = Math.max(...lines.map((l) => ctx.measureText(l).width)) / 100;
    const m = ctx.measureText('H'), cap = m.actualBoundingBoxAscent / 100;
    const size = Math.min(b.w / wide, b.h / (cap + lead * (lines.length - 1)));
    set(size);
    ctx.textAlign = b.align ?? 'left';
    const top = b.y + (b.h - size * (cap + lead * (lines.length - 1))) / 2;
    lines.forEach((l, i) => ctx.fillText(l, b.align === 'center' ? b.x + b.w / 2 : b.x, top + size * (cap + lead * i)));
  };
}

export interface SequinsHandle {
  readonly stage: Stage;
  readonly layer: SequinLayer;
  write(text: string | Artwork): void;
  dispose(): void;
}
export interface SequinsOptions extends Partial<SequinsParams> { artwork?: Artwork; clock?: 'auto' | 'manual'; onState?(s: StageState): void }

/** Covers `host` with sequins. The host must be positioned and have a size; its DOM stays readable underneath. */
export function createSequins(host: HTMLElement, options: SequinsOptions = {}): SequinsHandle {
  const cloth = new Cloth();
  const layer = new SequinLayer(cloth, options, options.artwork);
  const dark = linear(layer.params.face).map((c) => c * 0.12) as [number, number, number];
  const stage = new Stage(host, { layers: [new FabricLayer(cloth, { color: dark, sheen: 0.1 }), layer], clock: options.clock, onState: options.onState });
  const stop = brush(host, stage, layer);
  // Also when the context is lost right now: the text is then in place when it comes back.
  void stage.ready.then(() => { if (stage.state !== 'unsupported') { layer.reveal(stage, stage.reducedMotion ? 0 : 1.4); stage.invalidate(); } });
  return {
    stage, layer,
    write(t) { layer.write(t, stage); stage.invalidate(); },
    dispose() { stop(); stage.dispose(); },
  };
}

/** Connects pointer and keyboard to a sequin layer. Returns a function that disconnects them. */
export function brush(host: HTMLElement, stage: Stage, layer: SequinLayer): () => void {
  let px = 0, py = 0, inside = false;
  const at = (e: PointerEvent) => { const r = stage.canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  const move = (e: PointerEvent) => {
    for (const c of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
      const [x, y] = at(c);
      if (inside) layer.stroke(px, py, x, y);
      px = x; py = y; inside = true;
    }
    stage.invalidate();
  };
  const leave = () => { inside = false; layer.release(); stage.invalidate(); };
  const down = (e: PointerEvent) => { if (e.pointerType === 'touch') { const [x, y] = at(e); layer.tap(x, y); px = x; py = y; inside = true; stage.invalidate(); } };
  host.addEventListener('pointermove', move, { passive: true });
  host.addEventListener('pointerleave', leave, { passive: true });
  host.addEventListener('pointercancel', leave, { passive: true });
  host.addEventListener('pointerdown', down, { passive: true });
  return () => {
    host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave);
    host.removeEventListener('pointercancel', leave); host.removeEventListener('pointerdown', down);
  };
}
