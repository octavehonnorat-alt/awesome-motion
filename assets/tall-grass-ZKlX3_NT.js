var e=`import { blend, clamp, color, element, oval, range, roam, tint } from 'tachyscope';

export default element({
  id: 'tall-grass', kind: 'surface', name: 'Tall grass', line: 'Wind goes through it in waves. So do you, and it takes a moment to stand up again.', paper: '#ffd98a', wide: true,
  sample: '<div></div>',
  params: { near: color('#2f7a4a', 'Near'), far: color('#a9c468', 'Far'), ear: color('#c3602f', 'Ears'), wind: range(1, 0, 3, 'Wind', 'Strength of the wind.') },
  setup(s) {
    s.css('&{min-height:180px;touch-action:pan-y}'); const p = s.pen(), m = roam(s), R = 5, B: { x: number; h: number; a: number; v: number; o: number; w: number; e: boolean }[][] = []; s.press(); let W = 0; const plant = () => { W = p.w; B.length = 0; for (let r = 0; r < R; r++) { const n = Math.round(W / (9 + r * 1.6)); B.push(Array.from({ length: n + 4 }, (_, i) => ({ x: ((i - 1 + s.rnd() * 0.8) / (n + 1) - 0.5) * W, h: 0.72 + s.rnd() * 0.5, a: 0, v: 0, o: s.rnd() * 6, w: 2.6 + s.rnd() * 2.4, e: s.rnd() > 0.72 }))); } };
    s.loop((dt, t) => {
      m.step(dt, t); if (p.w !== W) plant(); const c = p.wipe(), H = p.h; for (let r = 0; r < R; r++) { const k = r / (R - 1), base = H * (0.5 + 0.02) + (1 - k) * -H * 0.10, L = H * (0.40 + 0.20 * k), col = blend(s.p.far, s.p.near, k), dark = tint(col, -0.22); for (const b of B[r]) { const ty = base - L * b.h * 0.7, d = b.x - m.x, near = Math.exp(-(d * d) / 2600) * (m.y > ty - 60 ? 1 : 0.3), wind = (Math.sin(b.x * 0.012 - t * 1.7 + r * 0.5) * 0.5 + 0.5) ** 2 * 0.42 * s.p.wind + Math.sin(t * 3 + b.o) * 0.035, push = near * ((d >= 0 ? 1 : -1) * 0.9 + clamp(m.vx * 0.0016, -0.9, 0.9)); b.v += ((wind + push - b.a) * 58 - b.v * 6.4) * dt; b.a += b.v * dt; const l = L * b.h, x1 = b.x + Math.sin(b.a * 0.5) * l * 0.55, y1 = base - Math.cos(b.a * 0.5) * l * 0.55, x2 = b.x + Math.sin(b.a) * l, y2 = base - Math.cos(b.a) * l, w = b.w * (0.7 + k * 0.8); c.fillStyle = b.o > 3 ? col : dark; c.beginPath(); c.moveTo(b.x - w, base + 40); c.lineTo(b.x - w, base); c.quadraticCurveTo(x1 - w, y1, x2, y2); c.quadraticCurveTo(x1 + w, y1, b.x + w, base); c.lineTo(b.x + w, base + 40); c.fill(); if (b.e) for (let i = 0; i < 6; i++) { const u = i / 6, a = b.a * (1 + u * 0.12), ex = x2 - Math.sin(a) * u * l * 0.18, ey = y2 + Math.cos(a) * u * l * 0.18; oval(c, ex + (i % 2 ? 2.4 : -2.4) * (0.6 + k * 0.6), ey, 1.8 + k, 4 + k * 2, blend(s.p.ear, s.p.far, (1 - k) * 0.5), a + (i % 2 ? 0.5 : -0.5)); } } } return true;
    });
  },
});
`;export{e as default};