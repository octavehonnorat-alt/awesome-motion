var e=`import { along, color, disc, element, range, tint } from 'tachyscope';

export default element({
  id: 'strings', kind: 'type', name: 'Letter strings', line: 'Letters strung like a harp. Strum the word with your pointer.', paper: '#8d3b1b', wide: true,
  sample: '<h2>Harmony</h2>',
  params: { string: color('#ffe2b0', 'Strings'), pin: color('#ffd45c', 'Pins'), ply: range(4, 1, 7, 'Strings per stroke', 'How many run side by side.') },
  setup(s) {
    const t = s.writing({ step: 3, tracking: 36, pad: 36 }), M = 14, W = t.line.strokes.map((k) => ({ k, a: Array.from({ length: 7 }, () => new Float32Array(4)), hold: 0, hu: 0.5 })); let px = 0, py = 0;
    s.after(400, () => { for (const w of W) w.a.forEach((q, i) => { q[0] = 7 - i * 0.5; q[1] = 2; }); s.wake(); });
    s.loop((dt, tm) => {
      const c = t.ink(); let live = t.near; const n = Math.round(s.p.ply);
      for (const w of W) { let best = 99, bu = 0, side = 0; if (t.near) for (let i = 1; i < M; i++) { const [x, y, a] = along(w.k, (i / M) * w.k.length), q = Math.hypot(x - t.x, y - t.y); if (q < best) { best = q; bu = i / M; side = -(t.x - x) * Math.sin(a) + (t.y - y) * Math.cos(a); } } const touch = best < 13; if (touch && Math.hypot(t.x - px, t.y - py) < 60) { w.hold = side; w.hu = bu; } else if (w.hold) { for (const q of w.a) for (let m = 0; m < 4; m++) q[m] += (w.hold * 0.8 * Math.sin((m + 1) * Math.PI * w.hu)) / (m + 1); w.hold = 0; } }
      px = t.x; py = t.y; for (const [dx, dy, col, lw] of [[2.5, 5, '#2a0d0455', 1.6], [0, 0, s.p.string, 1.5]] as const) { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; for (const w of W) for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 2.7, q = w.a[i], N = Math.max(8, Math.round(w.k.length / 5)); c.beginPath(); for (let j = 0; j <= N; j++) { const u = j / N, [x, y, a] = along(w.k, u * w.k.length); let z = o * (w.k.closed ? 1 : Math.min(1, Math.sin(u * Math.PI) * 4 + 0.15)); for (let m = 0; m < 4; m++) z += q[m] * Math.sin((m + 1) * Math.PI * u) * Math.cos(tm * (62 + i * 5) * (m + 1)); if (w.hold) z += w.hold * 0.8 * (u < w.hu ? u / w.hu : (1 - u) / (1 - w.hu)); c.lineTo(x - Math.sin(a) * z + dx, y + Math.cos(a) * z + dy); } c.stroke(); } }
      for (const w of W) { for (const q of w.a) for (let m = 0; m < 4; m++) { q[m] *= Math.exp(-dt * (2 + m * 1.6)); if (Math.abs(q[m]) > 0.12) live = true; } for (const u of w.k.closed ? [0] : [0, w.k.length]) { const [x, y] = along(w.k, u); disc(c, x + 1, y + 2, 4.4, '#2a0d0466'); disc(c, x, y, 4.2, tint(s.p.pin, -0.25)); disc(c, x - 0.5, y - 0.7, 3.2, s.p.pin); disc(c, x - 1, y - 1.4, 1, '#fff'); } }
      return live;
    });
  },
});
`;export{e as default};