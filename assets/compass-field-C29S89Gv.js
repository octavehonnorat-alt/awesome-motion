var e=`import { color, element, range, roam } from 'tachyscope';

export default element({
  id: 'compass-field', kind: 'cursor', name: 'Compass field', line: 'Hundreds of small needles, and your pointer is the magnet.', paper: '#fff3df', wide: true,
  sample: '<div></div>',
  params: { north: color('#c3202f', 'North'), south: color('#25408f', 'South'), gap: range(30, 18, 60, 'Gap', 'Distance between needles.', 'px') },
  setup(s) {
    s.css('&{min-height:180px;touch-action:pan-y}'); const p = s.pen(), m = roam(s); s.press(); let A = new Float32Array(0), V = new Float32Array(0), nx = 0, ny = 0;
    s.loop((dt, t) => { m.step(dt, t); const g = s.p.gap, x = Math.ceil(p.w / g), y = Math.ceil(p.h / g); if (x !== nx || y !== ny) { nx = x; ny = y; A = new Float32Array(nx * ny).map(() => s.rnd() * 6); V = new Float32Array(nx * ny); } const c = p.wipe(), L = g * 0.41, w = g * 0.12, X = (i: number) => (i - (nx - 1) / 2) * g, Y = (j: number) => (j - (ny - 1) / 2) * g; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i, dx = m.x - X(i), dy = m.y - Y(j), d = Math.hypot(dx, dy), want = Math.atan2(dy, dx), f = 260 / (1 + d * 0.013); V[k] += (Math.sin(want - A[k]) * f - V[k] * (3.4 + f * 0.012)) * dt; A[k] += V[k] * dt; if (s.calm) A[k] = want; } for (const q of [1, -1]) { c.fillStyle = q > 0 ? s.p.north : s.p.south; c.beginPath(); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = A[j * nx + i], u = Math.cos(a), v = Math.sin(a), x0 = X(i), y0 = Y(j); c.moveTo(x0 + u * L * q, y0 + v * L * q); c.lineTo(x0 - v * w, y0 + u * w); c.lineTo(x0 + v * w, y0 - u * w); c.closePath(); } c.fill(); } c.fillStyle = '#fff3df'; c.beginPath(); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { c.moveTo(X(i) + w * 0.5, Y(j)); c.arc(X(i), Y(j), w * 0.5, 0, 7); } c.fill(); return true; });
  },
});
`;export{e as default};