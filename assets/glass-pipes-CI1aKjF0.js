var e=`import { along, arc, clamp, color, disc, element, range } from 'tachyscope';

export default element({
  id: 'glass-pipes', kind: 'type', name: 'Glass pipes', line: 'Laboratory glass that fills up letter by letter and fizzes.', paper: '#f1d5cf', wide: true,
  sample: '<h2>Potion</h2>',
  params: { liquid: color('#c3202f', 'Liquid'), second: color('#0b6b62', 'Second liquid', 'Every other letter.'), size: range(13, 8, 20, 'Bore', 'Width of the pipes.') },
  setup(s) {
    const t = s.writing({ step: 3, tracking: 36, pad: 30 }), K = t.line.strokes, P = K.map((k) => new Path2D(k.d)), bub = Array.from({ length: Math.round(t.line.length / 22) }, () => [s.rnd() * t.line.length, 0.4 + s.rnd(), s.rnd()]); let d = 0; s.on('click', () => { d = 0; s.wake(); });
    s.loop((dt, tm) => {
      d += dt * 330; if (d > t.line.length + 2600) d = -80; if (s.calm) d = t.line.length; const c = t.ink(), R = s.p.size, drain = clamp((d - t.line.length - 1900) / 600, 0, 1); c.lineCap = c.lineJoin = 'round';
      const all = (w: number, col: string, dx = 0, dy = 0) => { c.save(); c.translate(dx, dy); c.strokeStyle = col; c.lineWidth = w; for (const p of P) c.stroke(p); c.restore(); }; all(R + 2, '#8d3b3b26', 3, 7); all(R + 3, '#ffffffd0'); all(R, '#f3e3e0');
      K.forEach((k, j) => { const u = clamp(d - k.start, 0, k.length); if (u <= 0) return; const col = k.glyph % 2 ? s.p.second : s.p.liquid, n = Math.floor(u / k.step), from = Math.floor(drain * (k.pts.length / 2)); c.strokeStyle = col; c.lineWidth = R - 3.4; if (u >= k.length && !from) c.stroke(P[j]); else { c.beginPath(); for (let i = from; i <= Math.min(n, k.pts.length / 2 - 1); i++) c.lineTo(k.pts[i * 2], k.pts[i * 2 + 1]); c.stroke(); } });
      for (const b of bub) { b[0] += dt * 26 * b[1]; if (b[0] > t.line.length) b[0] = 0; const k = K.find((q) => b[0] >= q.start && b[0] <= q.start + q.length); if (k && b[0] < d && !drain) { const [x, y, a] = along(k, b[0] - k.start), o = Math.sin(tm * 3 * b[1] + b[2] * 9) * (R * 0.22); arc(c, x - Math.sin(a) * o, y + Math.cos(a) * o, 0.8 + b[2] * 1.2, 0, 7, '#ffffffb8', 0.8); } }
      all(R * 0.17, '#ffffffb8', -R * 0.2, -R * 0.24); for (const k of K) if (!k.closed) for (const e of [0, k.pts.length - 2]) { disc(c, k.pts[e], k.pts[e + 1], R * 0.62, '#b98a55'); disc(c, k.pts[e] - 0.6, k.pts[e + 1] - 0.8, R * 0.46, '#d9b07a'); } return true;
    });
  },
});
`;export{e as default};