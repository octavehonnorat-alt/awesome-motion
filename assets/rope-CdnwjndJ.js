var e=`import { TAU, color, element, range } from 'tachyscope';

export default element({
  id: 'rope', kind: 'type', name: 'Rope', line: 'Slack rope that pulls tight into letters. Let go and it sags again.', paper: '#c9dbe6', wide: true,
  sample: '<h2>Ahoy</h2>',
  params: { rope: color('#e0b36a', 'Rope'), strand: color('#8a5a22', 'Strand'), size: range(11, 6, 17, 'Thickness', 'Thickness of the rope.') },
  setup(s) {
    const t = s.writing({ step: 2.6, tracking: 36, pad: 36 }), slack = s.spring(1, 26, 4.6), ph = t.line.strokes.map(() => s.rnd() * 9);
    s.press((w) => { if (w === 'over') s.to(slack, 0.75); if (w === 'out') s.to(slack, 0); if (w === 'down') s.to(slack, 1.15); if (w === 'up') s.to(slack, 0); });
    s.after(350, () => s.to(slack, 0));
    s.loop(() => {
      const c = t.ink(), z = slack.x, R = s.p.size / 2;
      const lines = t.line.strokes.map((k, j) => { const n = k.pts.length / 2, o: number[] = []; for (let i = 0; i < n; i++) { const u = i / (n - 1), e = k.closed ? 1 : Math.sin(u * Math.PI) ** 0.6, w = z * e * 9; o.push(k.pts[i * 2] + w * Math.sin(u * k.length * 0.055 + ph[j] + z * 2), k.pts[i * 2 + 1] + w * (0.9 * Math.cos(u * k.length * 0.043 + ph[j] * 2) + Math.abs(z) * 0.8)); } return o; });
      const trace = (o: number[], dx: number, dy: number) => { c.beginPath(); for (let i = 0; i < o.length; i += 2) c[i ? 'lineTo' : 'moveTo'](o[i] + dx, o[i + 1] + dy); };
      c.lineCap = 'round'; c.lineJoin = 'round';
      for (const o of lines) { trace(o, 2.6, 5); c.strokeStyle = '#27455a38'; c.lineWidth = R * 2; c.stroke(); }
      for (const o of lines) {
        trace(o, 0, 0); c.strokeStyle = s.p.strand; c.lineWidth = R * 2; c.stroke(); let run = 0, next = 0;
        for (let i = 2; i < o.length; i += 2) { const dx = o[i] - o[i - 2], dy = o[i + 1] - o[i - 1], l = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, dx); while (next <= run + l) { const f = (next - run) / l, x = o[i - 2] + dx * f, y = o[i - 1] + dy * f; c.save(); c.translate(x, y); c.rotate(a + 0.62); c.fillStyle = s.p.rope; c.beginPath(); c.ellipse(0, 0, R * 1.18, R * 0.36, 0, 0, TAU); c.fill(); c.fillStyle = '#ffffff59'; c.beginPath(); c.ellipse(-R * 0.28, -R * 0.1, R * 0.55, R * 0.1, 0, 0, TAU); c.fill(); c.restore(); next += R * 0.86; } run += l; }
        for (const e of [0, o.length - 2]) { c.fillStyle = '#c3202f'; c.beginPath(); const p = e ? e - 2 : 2, a = Math.atan2(o[p + 1] - o[e + 1], o[p] - o[e]); c.save(); c.translate(o[e], o[e + 1]); c.rotate(a); c.roundRect(-R * 0.7, -R * 1.05, R * 1.5, R * 2.1, R * 0.35); c.fill(); c.restore(); }
      }
      return false;
    });
  },
});
`;export{e as default};