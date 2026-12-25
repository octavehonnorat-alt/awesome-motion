/**
 * Ten ways to dye the whole library. Lightness never changes, so whatever was readable stays readable;
 * only hue and strength move, family by family. A colourway is a preset, not an element: it is counted as such.
 */
type Family = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'violet';
type Dye = readonly [hue: number, strength: number];
export interface Colourway { id: string; name: string; dyes: Partial<Record<Family, Dye>>; tint?: Dye }
export const COLOURWAYS: readonly Colourway[] = [
  { id: 'haberdashery', name: 'Haberdashery', dyes: {} },
  { id: 'lido', name: 'Lido', dyes: { red: [34, 1], orange: [205, 0.8], yellow: [197, 0.75], green: [232, 1.05], blue: [255, 1.1], violet: [212, 1] }, tint: [210, 0.02] },
  { id: 'citrus', name: 'Citrus', dyes: { red: [44, 1], orange: [66, 1.1], yellow: [106, 1.1], green: [136, 1.25], blue: [150, 0.9], violet: [96, 1.3] }, tint: [100, 0.03] },
  { id: 'allotment', name: 'Allotment', dyes: { red: [6, 0.85], orange: [56, 1], yellow: [98, 0.9], green: [138, 1.1], blue: [158, 0.6], violet: [334, 1] } },
  { id: 'night-market', name: 'Night market', dyes: { red: [358, 1.15], orange: [344, 1.2], yellow: [84, 1.1], green: [172, 1.2], blue: [292, 1.15], violet: [306, 1.6] }, tint: [330, 0.02] },
  { id: 'fishmonger', name: 'Fishmonger', dyes: { red: [28, 0.75], orange: [36, 0.7], yellow: [215, 0.3], green: [220, 0.7], blue: [240, 0.55], violet: [225, 0.6] }, tint: [220, 0.012] },
  { id: 'terracotta', name: 'Terracotta', dyes: { red: [32, 0.85], orange: [46, 0.9], yellow: [78, 0.75], green: [58, 0.9], blue: [28, 0.45], violet: [40, 1.1] }, tint: [70, 0.03] },
  { id: 'plum-jam', name: 'Plum jam', dyes: { red: [348, 0.9], orange: [330, 0.8], yellow: [72, 0.8], green: [300, 0.9], blue: [285, 0.9], violet: [308, 1.2] }, tint: [330, 0.02] },
  { id: 'moss', name: 'Moss', dyes: { red: [40, 0.8], orange: [80, 0.8], yellow: [112, 0.8], green: [150, 1], blue: [172, 0.6], violet: [122, 1] }, tint: [110, 0.02] },
  { id: 'newsprint', name: 'Newsprint', dyes: { orange: [70, 0.14], yellow: [85, 0.16], green: [90, 0.05], blue: [260, 0.08], violet: [80, 0.12] }, tint: [80, 0.01] },
];

const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), enc = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
const toLch = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16), [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => lin(v / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(a, B), ((Math.atan2(B, a) * 180) / Math.PI + 360) % 360];
};
const toRgb = (L: number, C: number, h: number): number[] => {
  const a = C * Math.cos((h * Math.PI) / 180), b = C * Math.sin((h * Math.PI) / 180), l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
};
const hex = (L: number, C: number, h: number): string => {
  let c = C, v = toRgb(L, c, h);
  for (let i = 0; i < 24 && v.some((x) => x < -0.002 || x > 1.002); i++) v = toRgb(L, (c *= 0.93), h);
  return '#' + v.map((x) => Math.round(Math.min(1, Math.max(0, enc(Math.max(0, x)))) * 255).toString(16).padStart(2, '0')).join('');
};
const family = (h: number): Family => (h < 38 || h >= 340 ? 'red' : h < 70 ? 'orange' : h < 112 ? 'yellow' : h < 205 ? 'green' : h < 290 ? 'blue' : 'violet');

export const dye = (col: string, way: Colourway): string => {
  if (way.id === 'haberdashery' || !/^#[0-9a-f]{6}$/i.test(col)) return col;
  const [L, C, h] = toLch(col);
  if (C < 0.045) return way.tint ? hex(L, L > 0.35 ? way.tint[1] : Math.min(C, 0.02), way.tint[0]) : col;
  const d = way.dyes[family(h)];
  return d ? hex(L, C * d[1], d[0]) : col;
};
