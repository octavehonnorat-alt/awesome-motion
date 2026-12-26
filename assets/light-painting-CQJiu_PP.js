var e=`import { along, color, element, range, wire } from 'tachyscope';

export default element({
  id: 'light-painting', kind: 'type', name: 'Light painting', line: 'A long exposure of somebody writing in the dark with a hand-held flare.', paper: '#0d0f1a', wide: true,
  sample: '<h2>Exposure</h2>',
  params: { hot: color('#fff3c4', 'Core'), glow: color('#ff7a2b', 'Glow'), pace: range(720, 200, 2000, 'Pace', 'How fast the hand moves.'), memory: range(4.6, 1, 9, 'Exposure', 'Seconds the light stays.', 's') },
  setup(s) {
    const t = s.writing({ step: 3, tracking: 34, pad: 60 }), K = t.line.strokes, L = t.line.length, sparks: number[][] = []; let d = -200;
    s.loop((dt) => {
      d += dt * s.p.pace; const all = L + s.p.pace * (s.p.memory + 0.8); if (d > all) d = -120; if (s.calm) d = L; const c = t.ink(); c.lineCap = c.lineJoin = 'round'; c.globalCompositeOperation = 'lighter';
      for (const [w, a, core] of [[40, 0.05, 0], [22, 0.1, 0], [11, 0.24, 0], [5, 0.85, 0], [2.6, 1, 1]] as const) for (const k of K) { const N = Math.ceil(k.length / 12), n = k.pts.length / 2; for (let i = 0; i < N; i++) { const age = (d - k.start - ((i + 0.5) / N) * k.length) / s.p.pace; if (age < 0) continue; const b = s.calm ? 1 : Math.max(0, 1 - age / s.p.memory) ** 1.3 + 0.9 * Math.exp(-age * 9); if (b < 0.02) continue; c.globalAlpha = Math.min(1, a * b * (core ? b : 1) * (0.86 + 0.14 * Math.sin(k.start + i * 2.1))); c.strokeStyle = core ? s.p.hot : s.p.glow; c.lineWidth = w * (0.82 + 0.3 * Math.sin((k.start + i * 12) * 0.021)); const p = Math.floor((i / N) * (n - 1)), q = Math.ceil(((i + 1) / N) * (n - 1)); c.beginPath(); for (let j = p; j <= q; j++) c.lineTo(k.pts[j * 2], k.pts[j * 2 + 1]); c.stroke(); } }
      const k = K.find((q) => d >= q.start && d <= q.start + q.length); if (k && !s.calm) { const [x, y] = along(k, d - k.start); for (let i = 0; i < 3; i++) sparks.push([x, y, (s.rnd() - 0.5) * 130, (s.rnd() - 0.7) * 130, 0]); c.globalAlpha = 1; const g = c.createRadialGradient(x, y, 0, x, y, 42); g.addColorStop(0, '#fff'); g.addColorStop(0.18, s.p.glow); g.addColorStop(1, s.p.glow + '00'); c.fillStyle = g; c.fillRect(x - 42, y - 42, 84, 84); }
      for (let i = sparks.length; i--;) { const q = sparks[i]; q[4] += dt; if (q[4] > 0.5) { sparks.splice(i, 1); continue; } q[3] += 260 * dt; const x = q[0], y = q[1]; q[0] += q[2] * dt; q[1] += q[3] * dt; c.globalAlpha = 1 - q[4] * 2; wire(c, s.p.hot, 1.2, x, y, q[0], q[1]); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; return true;
    });
  },
});
`;export{e as default};