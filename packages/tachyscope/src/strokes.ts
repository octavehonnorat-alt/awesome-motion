/**
 * Tachyscope Line: a single-line alphabet drawn for this project. Letters are paths, not shapes, so anything that can
 * follow a path (a rope, a train, a row of dominoes) can write. Capital height is 100, y runs down, baseline at 100.
 */
const O = (r: number) => `M${r} 0A${r} 50 0 1 0 ${r} 100A${r} 50 0 1 0 ${r} 0`;
const GLYPHS: Record<string, [number, ...string[]]> = {
  A: [72, 'M0 100L36 0L72 100', 'M13 64H59'], B: [60, 'M0 100V0H32A24 24 0 0 1 32 48H0', 'M32 48H34A26 26 0 0 1 34 100H0'], C: [76, 'M74 20A40 50 0 1 0 74 80'],
  D: [76, 'M0 100V0H26A50 50 0 0 1 26 100Z'], E: [56, 'M56 0H0V100H56', 'M0 49H47'], F: [54, 'M54 0H0V100', 'M0 49H45'], G: [82, 'M75 19A40 50 0 1 0 81 56H48'],
  H: [66, 'M0 0V100', 'M0 49H66', 'M66 0V100'], I: [2, 'M1 0V100'], J: [46, 'M46 0V76A23 24 0 0 1 0 76'], K: [64, 'M0 0V100', 'M60 0L0 62', 'M22 40L64 100'], L: [52, 'M0 0V100H52'],
  M: [84, 'M0 100V0L42 66L84 0V100'], N: [68, 'M0 100V0L68 100V0'], O: [84, O(42)], P: [62, 'M0 100V0H34A28 28 0 0 1 34 56H0'], Q: [86, O(42), 'M52 70L84 104'],
  R: [64, 'M0 100V0H34A28 28 0 0 1 34 56H0', 'M32 56L64 100'], S: [60, 'M58 18C54 6 44 0 31 0C14 0 4 11 4 25C4 40 16 45 31 49C48 53 60 59 60 75C60 91 47 100 31 100C15 100 4 92 0 79'],
  T: [66, 'M0 0H66', 'M33 0V100'], U: [64, 'M0 0V66A32 34 0 0 0 64 66V0'], V: [70, 'M0 0L35 100L70 0'], W: [104, 'M0 0L26 100L52 20L78 100L104 0'], X: [66, 'M0 0L66 100', 'M66 0L0 100'],
  Y: [68, 'M0 0L34 50L68 0', 'M34 50V100'], Z: [64, 'M2 0H62L0 100H64'],
  0: [64, O(32)], 1: [24, 'M0 20L24 0V100'], 2: [62, 'M2 28A29 28 0 1 1 52 46L0 100H62'], 3: [58, 'M4 16A27 25 0 1 1 28 48A28 26 0 1 1 0 80'], 4: [66, 'M50 100V0L0 68H66'],
  5: [58, 'M54 0H10L4 44A31 30 0 1 1 0 84'], 6: [60, 'M50 2C22 16 0 40 0 69A30 31 0 1 0 60 69A30 31 0 0 0 2 60'], 7: [60, 'M0 0H60L20 100'], 8: [60, 'M30 47A24 23.5 0 1 1 30 0A24 23.5 0 1 1 30 47A30 26.5 0 1 0 30 100A30 26.5 0 1 0 30 47'],
  9: [60, 'M10 98C38 84 60 60 60 31A30 31 0 1 0 0 31A30 31 0 0 0 58 40'],
  '.': [2, 'M1 96V100'], ',': [6, 'M5 94L0 110'], '!': [2, 'M1 0V68', 'M1 96V100'], '?': [50, 'M0 22A25 24 0 1 1 34 46C27 50 25 55 25 66', 'M25 96V100'], '-': [34, 'M0 55H34'], "'": [2, 'M1 0V18'], ':': [2, 'M1 34V38', 'M1 96V100'],
  '/': [40, 'M0 108L40 -8'], '+': [50, 'M0 52H50', 'M25 27V77'], '&': [66, 'M66 100L14 28C4 12 14 0 27 0C41 0 48 14 38 27C30 38 0 46 0 73C0 90 12 100 28 100C46 100 60 84 64 58'], '→': [62, 'M0 52H62', 'M40 30L62 52L40 74'], ' ': [34],
};
const MARKS: Record<string, string> = { '\u0301': 'M-3 -13L9 -30', '\u0300': 'M3 -13L-9 -30', '\u0302': 'M-13 -14L0 -28L13 -14', '\u0308': 'M-11 -20V-17|M11 -20V-17', '\u0327': 'M2 100C12 108 6 120 -6 118', '\u0303': 'M-15 -18C-8 -28 6 -10 15 -22', '\u030a': 'M0 -28A8 8 0 1 0 0 -12A8 8 0 1 0 0 -28' };

export interface Stroke { /** x, y pairs about `step` apart. */ pts: number[]; /** Real distance between two points. */ step: number; length: number; glyph: number; /** SVG path. */ d: string; /** Length of everything written before it. */ start: number; closed: boolean }
export interface Line { strokes: Stroke[]; width: number; length: number; glyphs: number; /** Point and direction at a distance along one stroke. */ }

/** Walks an SVG path made of absolute M L H V C A Z and returns points `step` apart. */
function walk(d: string, step: number, dx: number, dy: number): { pts: number[]; step: number; length: number; closed: boolean } {
  const raw: number[] = [], t = d.match(/[a-z]|-?[\d.]+/gi)!;
  let x = 0, y = 0, sx = 0, sy = 0, i = 0, cmd = '', closed = false;
  const n = () => parseFloat(t[i++]), put = (a: number, b: number) => { raw.push(a, b); x = a; y = b; };
  while (i < t.length) {
    if (/[a-z]/i.test(t[i])) cmd = t[i++];
    if (cmd === 'M') { put(n(), n()); sx = x; sy = y; }
    else if (cmd === 'L') put(n(), n()); else if (cmd === 'H') put(n(), y); else if (cmd === 'V') put(x, n()); else if (cmd === 'Z') { put(sx, sy); closed = true; }
    else if (cmd === 'C') { const [a, b, c, e, X, Y, x0, y0] = [n(), n(), n(), n(), n(), n(), x, y]; for (let k = 1; k <= 24; k++) { const s = k / 24, r = 1 - s; put(r * r * r * x0 + 3 * r * r * s * a + 3 * r * s * s * c + s * s * s * X, r * r * r * y0 + 3 * r * r * s * b + 3 * r * s * s * e + s * s * s * Y); } }
    else if (cmd === 'A') {
      let rx = n(), ry = n(); n(); const large = n(), sweep = n(), X = n(), Y = n(), x0 = x, y0 = y, ux = (x0 - X) / 2, uy = (y0 - Y) / 2, l = (ux / rx) ** 2 + (uy / ry) ** 2;
      if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
      const q = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * uy * uy - ry * ry * ux * ux) / (rx * rx * uy * uy + ry * ry * ux * ux))), cx = (q * rx * uy) / ry, cy = (-q * ry * ux) / rx, mx = cx + (x0 + X) / 2, my = cy + (y0 + Y) / 2;
      const a0 = Math.atan2((uy - cy) / ry, (ux - cx) / rx); let da = Math.atan2((-uy - cy) / ry, (-ux - cx) / rx) - a0;
      if (sweep && da < 0) da += Math.PI * 2; if (!sweep && da > 0) da -= Math.PI * 2;
      const m = Math.max(6, Math.ceil(Math.abs(da) * 12)); for (let k = 1; k <= m; k++) put(mx + rx * Math.cos(a0 + (da * k) / m), my + ry * Math.sin(a0 + (da * k) / m)); x = X; y = Y;
    }
  }
  let length = 0; for (let k = 2; k < raw.length; k += 2) length += Math.hypot(raw[k] - raw[k - 2], raw[k + 1] - raw[k - 1]);
  const count = Math.max(1, Math.round(length / step)), gap = length / count, pts = [raw[0] + dx, raw[1] + dy];
  let run = 0, next = gap;
  for (let k = 2; k < raw.length; k += 2) { const ax = raw[k - 2], ay = raw[k - 1], l = Math.hypot(raw[k] - ax, raw[k + 1] - ay); while (next <= run + l + 1e-6 && pts.length < (count + 1) * 2) { const s = l ? (next - run) / l : 0; pts.push(ax + (raw[k] - ax) * s + dx, ay + (raw[k + 1] - ay) * s + dy); next += gap; } run += l; }
  if (pts.length < (count + 1) * 2) pts.push(raw[raw.length - 2] + dx, raw[raw.length - 1] + dy);
  return { pts, step: gap, length, closed: closed || Math.hypot(raw[0] - raw[raw.length - 2], raw[1] - raw[raw.length - 1]) < 0.5 };
}

/** Writes `text` on one line. Accents are built from marks, so French, Spanish and German work. */
export function write(text: string, step = 4, tracking = 26): Line {
  const strokes: Stroke[] = [];
  let x = 0, length = 0, glyph = 0;
  for (const ch of text.toUpperCase()) {
    const [base, ...marks] = ch.normalize('NFD'), g = GLYPHS[base] ?? GLYPHS['?'], w = g[0];
    const paths = [...(g.slice(1) as string[]).map((d) => [d, x] as const), ...marks.flatMap((m) => (MARKS[m] ?? '').split('|').filter(Boolean).map((d) => [d, x + w / 2] as const))];
    for (const [d, at] of paths) { const s = walk(d, step, at, 0); strokes.push({ ...s, glyph, d: 'M' + s.pts.reduce((a, v, k) => a + (k % 2 ? ' ' : k ? 'L' : '') + v.toFixed(1), ''), start: length }); length += s.length; }
    x += w + tracking; glyph++;
  }
  return { strokes, width: Math.max(1, x - tracking), length, glyphs: glyph };
}
/** Position and angle at distance `s` along a stroke. */
export function along(k: Stroke, s: number): [number, number, number] {
  const n = k.pts.length / 2 - 1, f = Math.max(0, Math.min(n - 1e-6, (s / k.length) * n)), i = Math.floor(f), u = f - i, a = i * 2, p = k.pts;
  return [p[a] + (p[a + 2] - p[a]) * u, p[a + 1] + (p[a + 3] - p[a + 1]) * u, Math.atan2(p[a + 3] - p[a + 1], p[a + 2] - p[a])];
}
