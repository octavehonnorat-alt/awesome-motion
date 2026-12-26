var e=`import { color, disc, element, range, tint } from 'tachyscope';

export default element({
  id: 'garden-hose', kind: 'type', name: 'Garden hose', line: 'Water pushes a bulge round every letter and drips out at the end. Hover to turn the tap up.', paper: '#ffd45c', wide: true,
  sample: '<h2>Summer</h2>',
  params: { hose: color('#1f8a5b', 'Hose'), stripe: color('#f5e663', 'Stripe'), water: color('#2f7fd1', 'Water'), size: range(11, 6, 16, 'Thickness', 'Diameter of the hose.') },
  setup(s) {
    const t = s.writing({ step: 3, tracking: 38, pad: 40 }), K = t.line.strokes, paths = K.map((k) => new Path2D(k.d)), drops: number[][] = [], G = t.line.glyphs; let d = 0, tap = 1;
    s.loop((dt) => {
      tap += ((t.near ? 2.4 : 1) - tap) * Math.min(1, dt * 3); d += dt * 150 * tap; const c = t.ink(), R = s.p.size; c.lineCap = c.lineJoin = 'round'; c.save(); c.translate(3, 6); c.strokeStyle = '#7a4b0030'; c.lineWidth = R; for (const p of paths) c.stroke(p); c.restore();
      const at_ = (k: typeof K[0], u: number) => { const e = 230, q = (((u + k.start - d) % e) + e) % e, z = Math.min(q, e - q); return Math.exp(-(z * z) / 190) * 8.5; };
      const lay = (w: number, col: string, dx: number, dy: number, dash?: number[]) => { c.strokeStyle = col; K.forEach((k, j) => { c.setLineDash(dash ?? []); c.lineWidth = w; c.save(); c.translate(dx, dy); c.stroke(paths[j]); if (!dash) for (let i = 1; i < k.pts.length / 2; i++) { const b = at_(k, i * k.step); if (b > 0.7) { c.lineWidth = w + b * (w / R); c.beginPath(); c.moveTo(k.pts[i * 2 - 2], k.pts[i * 2 - 1]); c.lineTo(k.pts[i * 2], k.pts[i * 2 + 1]); c.stroke(); } } c.restore(); }); c.setLineDash([]); };
      lay(R, tint(s.p.hose, -0.3), 0, 0.8); lay(R * 0.86, s.p.hose, -0.3, -0.5); lay(R * 0.2, s.p.stripe, 0, 0); lay(R * 0.13, '#ffffff90', -R * 0.2, -R * 0.27);
      K.forEach((k) => { if (k.closed) return; const n = k.pts.length, x = k.pts[n - 2], y = k.pts[n - 1], b = at_(k, k.length); disc(c, x, y, R * 0.62, '#d9a441'); disc(c, x, y, R * 0.38, '#5b3a10'); if (b > 5 && s.rnd() < 0.5 * tap && k.glyph <= G) drops.push([x, y, (s.rnd() - 0.5) * 60, -20 - s.rnd() * 50, 0]); });
      for (let i = drops.length; i--;) { const q = drops[i]; q[3] += 520 * dt; q[0] += q[2] * dt; q[1] += q[3] * dt; q[4] += dt; if (q[4] > 0.7) drops.splice(i, 1); else { c.globalAlpha = 1 - q[4] / 0.7; disc(c, q[0], q[1], 2.4, s.p.water); disc(c, q[0] - 0.7, q[1] - 0.8, 0.8, '#fff'); } } c.globalAlpha = 1; return true;
    });
  },
});
`;export{e as default};