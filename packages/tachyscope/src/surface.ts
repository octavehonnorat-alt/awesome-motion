import { roam, type Scope } from './element';
import type { UniformValue } from './gl';

/**
 * Backgrounds that remember where you touched them. `look` is the body of `vec3 look(vec2 p)`: p is in CSS pixels from the
 * middle, y up; it returns the colour to show. The last places the pointer went through are in `uT`, oldest first:
 * x, y, age in seconds, direction. `n` says how many are kept.
 */
export const surface = (look: string, head = '', n = 24): string => /* glsl */ `
in vec2 uv; out vec4 o; uniform vec4 uBox; uniform vec4 uP; uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
#define N ${n}
uniform vec4 uT[N];
#define T uBox.w
#define PI 3.14159265
#define NORMAL(H, p, e, k) normalize(vec3(H(p - vec2(e, 0)) - H(p + vec2(e, 0)), H(p - vec2(0, e)) - H(p + vec2(0, e)), k))
mat2 rot(float a){ float s = sin(a), c = cos(a); return mat2(c, s, -s, c); }
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
vec2 hash2(vec2 p){ float h = hash(p); return vec2(h, hash(p + h + 7.3)); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a*noise(p); p = rot(.6)*p*2.03 + 11.; a *= .5; } return s/.9375; }
float edge(float d, float w){ return clamp(.5 - d/w, 0., 1.); }
${head}
vec3 look(vec2 p){ ${look} }
void main(){ o = vec4(clamp(look((uv - .5)*uBox.xy), 0., 1.), 1.); }`;

/** Runs a surface shader and feeds it the pointer and its trail. With nobody there the pointer wanders by itself. */
export function field<P>(s: Scope<P>, fs: string, uniforms: () => Record<string, UniformValue>, o: { every?: number; reach?: number; dpr?: number; css?: string } = {}): void {
  s.css(`&{min-height:180px;touch-action:pan-y}&[data-plain]{background:${s.meta.paper}}${o.css ?? ''}`);
  const n = +fs.match(/#define N (\d+)/)![1], T = new Float32Array(n * 4).fill(99), sh = s.shader(fs, { dpr: o.dpr ?? 1.5 }), m = roam(s, o.reach); let lx = 0, ly = 0;
  s.press();
  s.loop((dt, t) => {
    m.step(dt, t);
    for (let i = 2; i < T.length; i += 4) T[i] += dt;
    const dx = m.x - lx, dy = m.y - ly;
    if (Math.hypot(dx, dy) > (o.every ?? 14)) { lx = m.x; ly = m.y; T.copyWithin(0, 4); T.set([m.x, -m.y, 0, Math.atan2(-dy, dx)], T.length - 4); }
    sh?.draw({ uP: [m.x, -m.y, m.vx, -m.vy], uT: T, ...uniforms() });
    return !!sh;
  });
}
