import { createTexture, type GL, type UniformValue } from './gl';
import { smoothstep } from './motion';
import type { Stage } from './stage';

/**
 * A sheet of cloth the size of the canvas, described by a function rather than simulated vertex by vertex.
 * Coordinates on the cloth are CSS pixels with y down, like the page. `CLOTH` (GLSL) and `Cloth.at` (JS)
 * are the same function, so the DOM can be pinned to fabric that only exists on the GPU.
 */
export const CLOTH = /* glsl */ `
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
}`;

const COLS = 64, ROWS = 40;

export class Cloth {
  /** Fold height in px. */ amp = 15;
  /** Fold spacing in px. */ wave = 420;
  bunch = 110;
  hasSeam = false;
  seamX = 0;
  slope = 0;
  sliderY = 0;
  opening = 0;
  openLength = 1;
  out = 0;
  scale = 1;
  sway = 0;
  private w = 1;
  private h = 1;
  private readonly height = new Float32Array(COLS * ROWS);
  private readonly speed = new Float32Array(COLS * ROWS);
  private energy = 0;
  private tex: WebGLTexture | null = null;
  private unit = 7;

  init(stage: Stage): void {
    const gl = stage.gl;
    this.tex = createTexture(gl, COLS, ROWS, gl.R16F);
    this.upload(gl);
  }
  dispose(gl: GL): void { gl.deleteTexture(this.tex); this.tex = null; }
  resize(stage: Stage): void { this.w = stage.width; this.h = stage.height; }
  /** Height of the sheet at rest, in px. */
  get height0(): number { return this.h; }

  uniforms(): Record<string, UniformValue> {
    return {
      uFold: [this.amp, this.wave, this.sway, this.bunch],
      uSeam: [this.seamX, this.slope, this.sliderY, this.hasSeam ? 1 : 0],
      uOpen: [this.opening, this.openLength, this.out, this.scale],
    };
  }
  bind(p: { tex(n: string, u: number, t: WebGLTexture | null): void }): void { p.tex('uRipple', this.unit, this.tex); }

  /** Push the cloth in (negative) or out (positive) around a point, in px per second. */
  poke(s: number, t: number, radius: number, force: number): void {
    const cx = (s / this.w) * COLS, cy = (t / this.h) * ROWS, rx = (radius / this.w) * COLS, ry = (radius / this.h) * ROWS;
    for (let j = Math.max(1, Math.floor(cy - ry * 2)); j < Math.min(ROWS - 1, cy + ry * 2); j++)
      for (let i = Math.max(1, Math.floor(cx - rx * 2)); i < Math.min(COLS - 1, cx + rx * 2); i++) {
        const d = ((i - cx) / rx) ** 2 + ((j - cy) / ry) ** 2;
        this.speed[j * COLS + i] += force * Math.exp(-d);
      }
    this.energy = 1;
  }

  /** Returns true while ripples are still travelling. */
  update(gl: GL, dt: number): boolean {
    if (this.energy < 1e-3 || dt === 0) return false;
    const { height: a, speed: v } = this, n = Math.max(1, Math.ceil(dt / 0.006)), h = dt / n;
    let e = 0;
    for (let k = 0; k < n; k++) {
      for (let j = 1; j < ROWS - 1; j++)
        for (let i = 1; i < COLS - 1; i++) {
          const o = j * COLS + i;
          v[o] += ((a[o - 1] + a[o + 1] + a[o - COLS] + a[o + COLS] - 4 * a[o]) * 900 - a[o] * 30 - v[o] * 3.4) * h;
        }
      for (let o = 0; o < a.length; o++) a[o] += v[o] * h;
    }
    for (let o = 0; o < a.length; o += 3) e = Math.max(e, Math.abs(a[o]), Math.abs(v[o]) * 0.02);
    this.energy = e < 0.03 ? 0 : e;
    if (!this.energy) { a.fill(0); v.fill(0); }
    this.upload(gl);
    return this.energy > 0;
  }

  private upload(gl: GL): void {
    gl.activeTexture(gl.TEXTURE0 + this.unit);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, COLS, ROWS, gl.RED, gl.FLOAT, this.height);
  }

  seamAt(t: number): number { return this.seamX + this.slope * (t - this.h * 0.5); }
  gapAt(t: number): number {
    if (!this.hasSeam) return 0;
    let d = Math.max(this.sliderY - t, 0);
    d = (d * d) / (d + 46 * this.scale);
    return this.opening * (1 - Math.exp(-d / this.openLength));
  }

  /** World position (origin at the canvas centre, y up) of a point on the cloth. Ripples are left out. */
  at(s: number, t: number): [number, number, number] {
    const H = this.h, W = this.w, S = Math.sin;
    const a = (6.2832 * s) / this.wave + 0.55 * S((3.1 * t) / H + 1.3) + 0.12 * S(this.sway * 0.5);
    let z = S(a) + 0.42 * S(a * 1.73 + 2.1 + (0.8 * t) / H) + 0.2 * S(a * 3.1 - (2.6 * t) / H + this.sway * 0.23);
    z *= this.amp * (0.5 + (0.5 * t) / H);
    let x = s;
    if (this.hasSeam) {
      const sx = this.seamAt(t), q0 = s - sx, side = q0 < 0 ? -1 : 1, q = Math.abs(q0), room = side < 0 ? this.seamX : W - this.seamX;
      const L = room * 1.15, g = this.gapAt(t), k = Math.exp(-q / L), lag = this.out * (1.12 - (0.12 * t) / H);
      const squeeze = Math.min(0.75, Math.max(0, (g / L) * k + 0.42 * lag));
      z *= 1 - 0.85 * Math.exp(-q / (70 * this.scale));
      z += squeeze * this.bunch * 0.36 * (1 - Math.exp(-q / (this.bunch * 0.5))) * S((6.2832 * q) / this.bunch + 0.9 * S((4 * t) / H));
      z += 34 * this.scale * Math.exp(-q / (90 * this.scale)) * smoothstep(0, 0.22 * H, this.sliderY - t);
      x = sx + side * (q * (1 - 0.42 * lag) + g * k + lag * (room + 80 * this.scale));
    }
    return [x - W / 2, H / 2 - t, z];
  }

  /** The cloth point under a page point, or null where the cloth has been pulled aside. */
  pick(x: number, y: number): [number, number] | null {
    if (!this.hasSeam) return [x, y];
    const side = x < this.seamAt(y) ? -1 : 1;
    let s = x;
    for (let i = 0; i < 6; i++) s += x - (this.at(s, y)[0] + this.w / 2);
    return (s - this.seamAt(y)) * side > 0 ? [s, y] : null;
  }
}
