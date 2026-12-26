var e=`import { along, at, clamp, color, element, range, tint, wire } from 'tachyscope';

export default element({
  id: 'embroidery', kind: 'type', name: 'Embroidery', line: 'Satin stitch, sewn one thread at a time. Hover and somebody pulls the thread out.', paper: '#e9dcc4', wide: true,
  sample: '<h2>Handmade</h2>',
  params: { thread: color('#c3202f', 'Thread'), second: color('#25408f', 'Second thread', 'Every other letter.'), size: range(13, 7, 18, 'Width', 'Length of a stitch.') },
  setup(s) {
    const t = s.writing({ step: 2, tracking: 34, pad: 44 }), S: { x: number; y: number; a: number; g: number; r: number }[] = []; for (const k of t.line.strokes) { const n = Math.max(3, Math.round(k.length / 2.3)); for (let i = 0; i <= n - (k.closed ? 1 : 0); i++) { const [x, y, a] = along(k, (i / n) * k.length); S.push({ x, y, a: a + 1.12 + (s.rnd() - 0.5) * 0.1, g: k.glyph, r: s.rnd() }); } }
    let f = 0; s.press();
    s.loop((dt) => {
      const old = f; f = clamp(f + (t.near ? -1 : 1) * dt * S.length * (t.near ? 0.65 : 0.42), 0, S.length); if (s.calm) f = S.length; const c = t.ink(), R = s.p.size / 2, n = Math.floor(f); c.lineCap = 'round';
      c.strokeStyle = '#5b101830'; c.lineWidth = 2.6; c.beginPath(); for (let i = 0; i < n; i++) { const q = S[i], x = Math.cos(q.a) * R, y = Math.sin(q.a) * R; c.moveTo(q.x - x + 0.9, q.y - y + 2.2); c.lineTo(q.x + x + 0.9, q.y + y + 2.2); } c.stroke();
      for (const g of [0, 1]) for (const [w, o, col] of [[2.7, 0, tint(g ? s.p.second : s.p.thread, -0.25)], [1.9, -0.25, g ? s.p.second : s.p.thread], [0.55, -0.7, '#ffffff75']] as const) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let i = 0; i < n; i++) { const q = S[i]; if (q.g % 2 !== g) continue; const k = w < 1 ? 0.45 : 0.94 + q.r * 0.12, x = Math.cos(q.a) * R * k, y = Math.sin(q.a) * R * k; c.moveTo(q.x - x + o, q.y - y + o); c.lineTo(q.x + x + o, q.y + y + o); } c.stroke(); }
      if (f < S.length && n < S.length) { const q = S[Math.min(n, S.length - 1)], col = q.g % 2 ? s.p.second : s.p.thread, e = f % 1, ex = q.x + 34 + 8 * Math.sin(f * 0.5), ey = q.y - 34 - Math.abs(Math.sin(f * Math.PI)) * 8; c.strokeStyle = col; c.lineWidth = 1.7; c.beginPath(); c.moveTo(q.x, q.y); c.bezierCurveTo(q.x + 14, q.y + 16 - e * 10, q.x + 26, q.y - 6, ex, ey); c.stroke(); if (!t.near) at(c, ex, ey, 2.2, () => { wire(c, '#0003', 2.6, 0, 3, 30, 3); wire(c, '#8b93a5', 2.6, -4, 0, 28, 0); wire(c, '#fff', 0.9, -4, -0.6, 24, -0.6); }); }
      return f !== old;
    });
  },
});
`;export{e as default};