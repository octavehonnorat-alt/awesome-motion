var e=`import { clamp, color, element, random, range } from 'tachyscope';

export default element({
  id: 'tally', kind: 'number', name: 'Tally', line: 'Counts the way prisoners and bartenders do. Click to add one.', paper: '#fff3df',
  sample: '<span>17</span>',
  params: { ink: color('#25408f', 'Ink'), width: range(4.6, 2, 9, 'Pen', 'Thickness of the pen.'), pace: range(9, 2, 30, 'Pace', 'Marks per second.') },
  setup(s) {
    const p = s.picture(312, 150); let n = parseInt(s.text) || 0, u = 0; s.label('ts-sr'); const go = (v: number) => { n = v; s.el.querySelector('.ts-sr')!.textContent = String(v); s.wake(); }; s.press(); s.on('click', () => { if (n >= 40) u = 0; go(n >= 40 ? 1 : n + 1); });
    s.loop((dt) => {
      u = u < n ? Math.min(n, u + dt * s.p.pace) : n; if (s.calm) u = n; const c = p.wipe(), G = Math.ceil(Math.max(n, 1) / 5), per = G > 4 ? 4 : G, rows = Math.ceil(G / per), k = rows > 1 ? 0.72 : 1; c.lineCap = 'round'; for (let i = 0; i < Math.ceil(u); i++) { const g = Math.floor(i / 5), j = i % 5, R = random(i * 7 + 3), a = clamp(u - i, 0, 1), cx = ((g % per) - (Math.min(per, G - Math.floor(g / per) * per) - 1) / 2) * 76 * k, cy = (Math.floor(g / per) - (rows - 1) / 2) * 72, q = () => (R() - 0.5) * 6 * k; let x0, y0, x1, y1; if (j < 4) { x0 = cx + (j - 1.5) * 14 * k + q(); y0 = cy - 30 * k + q(); x1 = x0 + q() - 2; y1 = cy + 30 * k + q(); } else { x0 = cx - 31 * k + q(); y0 = cy + 19 * k + q(); x1 = cx + 33 * k + q(); y1 = cy - 19 * k + q(); } const mx = (x0 + x1) / 2 + q() * 0.7, my = (y0 + y1) / 2 + q() * 0.4; c.strokeStyle = s.p.ink; let px = x0, py = y0; for (let t = 1; t <= 14 * a; t++) { const e = t / 14, X = (1 - e) ** 2 * x0 + 2 * e * (1 - e) * mx + e * e * x1, Y = (1 - e) ** 2 * y0 + 2 * e * (1 - e) * my + e * e * y1; c.lineWidth = s.p.width * k * (1.18 - 0.5 * e + 0.12 * Math.sin(e * 9 + i)); c.beginPath(); c.moveTo(px, py); c.lineTo(X, Y); c.stroke(); px = X; py = Y; } } return u < n;
    });
    return { get value() { return n; }, set value(v: number) { go(v); } };
  },
});
`;export{e as default};