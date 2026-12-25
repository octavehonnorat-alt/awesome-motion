import { createGeometry, createProgram, type Geometry, type Program } from './gl';
import { CLOTH, type Cloth } from './cloth';
import { PROJECT, type Layer, type Stage } from './stage';
import { STUDIO } from './studio';

const VS = /* glsl */ `
layout(location=0) in vec3 grid; // side, u, v
uniform vec4 uCut; // inner offset, margin, unused, unused
out vec3 vP, vN; out vec2 vQ; out vec3 vT;
${PROJECT}${CLOTH}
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
}`;
const FS = /* glsl */ `
in vec3 vP, vN; in vec2 vQ; in vec3 vT; out vec4 o;
uniform vec4 uColor; // linear rgb, sheen
uniform vec4 uView;
${STUDIO}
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
}`;
const SHADE_VS = /* glsl */ `
out vec2 xy; ${PROJECT}
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); xy = vec2(p.x*uView.x, (1. - p.y)*uView.y); gl_Position = vec4(p*2. - 1., .9999, 1.); }`;
const SHADE_FS = /* glsl */ `
in vec2 xy; out vec4 o; uniform float uShade;
${PROJECT}${CLOTH}
void main(){
  // What the parted cloth throws onto the page underneath.
  float t = xy.y - 14., sx = seamX(t), lag = uOpen.z*(1.12 - .12*t/uView.y);
  float side = xy.x < sx ? -1. : 1., room = side < 0. ? uSeam.x : uView.x - uSeam.x;
  float edge = gapAt(t) + lag*(room + 80.*uOpen.w);
  float d = edge - abs(xy.x - sx);
  float a = .62*exp(-max(d, 0.)/(16.*uOpen.w)) + .34*exp(-max(d, 0.)/(90.*uOpen.w));
  a *= smoothstep(1.02, .7, uOpen.z);
  o = vec4(vec3(.02, .0, .004)*a, a)*uShade;
}`;

export interface FabricOptions { color: [number, number, number]; sheen?: number; inset?: number; shade?: number }

/** The cloth itself, plus the soft shadow it casts on the page where a seam has parted. */
export class FabricLayer implements Layer {
  private geo?: Geometry;
  private program?: Program;
  private shade?: Program;
  private blank?: WebGLVertexArrayObject;
  private count = 0;
  constructor(readonly cloth: Cloth, public options: FabricOptions) {}

  async init(stage: Stage): Promise<void> {
    const gl = stage.gl;
    this.cloth.init(stage);
    [this.program, this.shade] = await Promise.all([createProgram(gl, VS, FS), createProgram(gl, SHADE_VS, SHADE_FS)]);
    if (gl.isContextLost()) return;
    const U = 120, V = 56, pos: number[] = [], idx: number[] = [];
    for (const side of [-1, 1]) {
      const base = pos.length / 3;
      for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) pos.push(side, i / U, j / V);
      for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const a = base + j * (U + 1) + i, b = a + U + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    }
    this.count = idx.length;
    this.geo = createGeometry(gl, [{ loc: 0, size: 3, data: new Float32Array(pos) }], new Uint16Array(idx));
    this.blank = gl.createVertexArray()!;
  }
  resize(stage: Stage): void { this.cloth.resize(stage); }
  update(stage: Stage, dt: number): boolean { return this.cloth.update(stage.gl, dt); }
  draw(stage: Stage): void {
    const gl = stage.gl, u = { ...this.cloth.uniforms(), uView: stage.view };
    if (this.cloth.hasSeam && this.cloth.out < 1) {
      gl.depthMask(false);
      this.shade!.use({ ...u, uShade: this.options.shade ?? 1 });
      this.cloth.bind(this.shade!);
      gl.bindVertexArray(this.blank!);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.depthMask(true);
    }
    this.program!.use({ ...u, uCut: [this.options.inset ?? 0, 70, 0, 0], uColor: [...this.options.color, this.options.sheen ?? 0.35], uLook: LOOK.of(stage) });
    this.cloth.bind(this.program!);
    gl.bindVertexArray(this.geo!.vao);
    gl.drawElements(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0);
  }
  dispose(stage: Stage): void { this.geo?.dispose(); this.cloth.dispose(stage.gl); }
}

/** Where the lights lean and how bright they are, shared by every layer of a stage. */
export const LOOK = {
  store: new WeakMap<Stage, [number, number, number, number]>(),
  of(stage: Stage): [number, number, number, number] {
    let v = this.store.get(stage);
    if (!v) this.store.set(stage, (v = [0, 0, 1, 0]));
    return v;
  },
};
