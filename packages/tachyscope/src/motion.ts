export const clamp = (x: number, a = 0, b = 1): number => (x < a ? a : x > b ? b : x);
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smoothstep = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** Slow start, long settle: a hand finishing a stroke. */
export const easeInOut = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t: number): number => 1 - (1 - t) ** 3;

/** Damped spring, integrated at a fixed inner step so it behaves the same at 30 and 120 Hz. */
export class Spring {
  v = 0;
  constructor(public x: number, public stiffness: number, public damping: number, public target = x) {}
  step(dt: number): number {
    const n = Math.max(1, Math.ceil(dt / 0.004));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      this.v += ((this.target - this.x) * this.stiffness - this.v * this.damping) * h;
      this.x += this.v * h;
    }
    return this.x;
  }
  get resting(): boolean { return Math.abs(this.target - this.x) < 1e-3 && Math.abs(this.v) < 1e-3; }
}

/** Small deterministic generator, so a piece looks the same on every load. */
export function random(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const srgb = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
/** '#rrggbb' to linear RGB. */
export function linear(hex: string): [number, number, number] {
  const m = /^#?([\da-f]{6})$/i.exec(hex.trim());
  if (!m) throw new Error(`tachyscope: expected a #rrggbb colour, got "${hex}"`);
  const n = parseInt(m[1], 16);
  return [srgb((n >> 16) / 255), srgb(((n >> 8) & 255) / 255), srgb((n & 255) / 255)];
}
