var e=`import { TAU, color, element, range } from 'tachyscope';

export default element({
  id: 'bent-wire', kind: 'type', name: 'Bent wire', line: 'Straight lengths of wire that bend themselves into the word.', paper: '#ff8f5c', wide: true,
  sample: '<h2>Paperclip</h2>',
  params: { wire: color('#f4f6fa', 'Wire'), size: range(5, 2.5, 8, 'Gauge', 'Thickness of the wire.') },
  setup(s) {
    const t = s.writing({ step: 2.5, tracking: 30, pad: 40 }), bend = t.line.strokes.map((_, i) => ({ s: s.spring(0, 34, 6.4), wait: 0.25 + i * 0.075 }));
    s.press((w) => { if (w === 'over' || w === 'out') bend.forEach((b) => { b.s.v += (s.rnd() - 0.5) * 3; }); });
    s.on('click', () => { bend.forEach((b, i) => { s.to(b.s, 0); b.wait = 0.5 + i * 0.05; }); });
    // Same length, same joints: only the angle at each joint grows from nothing to its place in the letter.
    const shapes = t.line.strokes.map((k) => { const n = k.pts.length / 2, a: number[] = []; for (let i = 1; i < n; i++) a.push(Math.atan2(k.pts[i * 2 + 1] - k.pts[i * 2 - 1], k.pts[i * 2] - k.pts[i * 2 - 2])); for (let i = 1; i < a.length; i++) { while (a[i] - a[i - 1] > Math.PI) a[i] -= TAU; while (a[i] - a[i - 1] < -Math.PI) a[i] += TAU; } let cx = 0, cy = 0; for (let i = 0; i < n; i++) { cx += k.pts[i * 2] / n; cy += k.pts[i * 2 + 1] / n; } const seg = Math.hypot(k.pts[2] - k.pts[0], k.pts[3] - k.pts[1]); let mean = 0; for (const v of a) mean += v / a.length; return { a, cx, cy, seg, mean, n }; });
    s.loop((dt) => {
      let wait = false; bend.forEach((b) => { if (b.wait > 0) { wait = true; if ((b.wait -= dt) <= 0) s.to(b.s, 1); } });
      const c = t.ink(), P = shapes.map((q, j) => { const f = bend[j].s.x, o = [0, 0]; let x = 0, y = 0, mx = 0, my = 0; const w = 1 - f, flat = (j % 2 ? -0.22 : 0.16) * w; for (const a of q.a) { const g = q.mean * f + (a - q.mean) * f + flat; x += Math.cos(g) * q.seg; y += Math.sin(g) * q.seg; o.push(x, y); mx += x / q.n; my += y / q.n; } const p = new Path2D(); for (let i = 0; i < o.length; i += 2) p[i ? 'lineTo' : 'moveTo'](o[i] - mx + q.cx, o[i + 1] - my + q.cy); return p; });
      c.lineCap = 'round'; c.lineJoin = 'round'; const R = s.p.size;
      c.save(); c.translate(1.8, 4.2); c.strokeStyle = '#7a2a0a3d'; c.lineWidth = R; for (const p of P) c.stroke(p); c.restore();
      for (const p of P) { c.strokeStyle = '#6f7789'; c.lineWidth = R; c.stroke(p); c.save(); c.translate(-0.25, -0.35); c.strokeStyle = '#aab1c0'; c.lineWidth = R * 0.74; c.stroke(p); c.translate(-0.3, -0.45); c.strokeStyle = s.p.wire; c.lineWidth = R * 0.34; c.stroke(p); c.restore(); }
      return wait;
    });
  },
});
`;export{e as default};