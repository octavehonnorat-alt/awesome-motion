/** Small drawing words for 2D canvases, so an element reads as a list of what is in the picture. */
type C = CanvasRenderingContext2D;
/** Red, green and blue of `#rgb`, `#rrggbb` or `rgb(…)`. */
const parts = (col: string): number[] => { if (col[0] !== '#') return (col.match(/[\d.]+/g) ?? [0, 0, 0]).slice(0, 3).map(Number); const n = parseInt((col.length < 6 ? col.replace(/[^#]/g, '$&$&') : col).slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
/** The colour as a shader wants it: 0 to 1, still in sRGB. */
export const rgb = (col: string): [number, number, number] => parts(col).map((v) => v / 255) as [number, number, number];
/** The colour as light, for shaders that add light up. */
export const lin = (col: string): [number, number, number] => rgb(col).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)) as [number, number, number];
/** From one colour to another. */
export const blend = (a: string, b: string, k: number): string => { const v = parts(b); return `rgb(${parts(a).map((x, i) => Math.round(x + (v[i] - x) * k)).join()})`; };
/** Towards white (k > 0) or black (k < 0). */
export const tint = (col: string, k: number): string => blend(col, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
/** The same colour, see-through. */
export const veil = (col: string, a: number): string => `rgba(${parts(col).join()},${a})`;
/** Words drawn in the element's own font, centred on the point. */
export const say = (c: C, text: string, x: number, y: number, size: number, col: string, font = '700 1px ui-sans-serif, system-ui, sans-serif'): void => { c.fillStyle = col; c.font = font.replace('1px', `${size}px`); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y); };
export const disc = (c: C, x: number, y: number, r: number, col: string): void => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fill(); };
export const oval = (c: C, x: number, y: number, rx: number, ry: number, col: string, a = 0): void => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, 7); c.fill(); };
/** A round-ended line through the points. */
export const wire = (c: C, col: string, w: number, ...p: number[]): void => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
export const poly = (c: C, col: string, ...p: number[]): void => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); };
/** A rounded rectangle around its middle. */
export const pill = (c: C, x: number, y: number, w: number, h: number, r: number, col: string): void => { c.fillStyle = col; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, r); c.fill(); };
export const arc = (c: C, x: number, y: number, r: number, a: number, b: number, col: string, w: number): void => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); c.stroke(); };
/** A lit ball: body, shaded foot, highlight. */
export const ball = (c: C, x: number, y: number, r: number, col: string): void => { disc(c, x, y, r, tint(col, -0.28)); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); disc(c, x - r * 0.14, y - r * 0.18, r * 0.98, col); c.restore(); oval(c, x - r * 0.34, y - r * 0.42, r * 0.26, r * 0.17, '#ffffffc8', -0.6); };
/** Draw inside a moved, turned and scaled frame. */
export const at = (c: C, x: number, y: number, a: number, f: () => void, sx = 1, sy = sx): void => { c.save(); c.translate(x, y); c.rotate(a); c.scale(sx, sy); f(); c.restore(); };
