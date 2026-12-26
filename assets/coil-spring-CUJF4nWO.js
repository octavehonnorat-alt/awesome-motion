var e=`import { TAU, along, clamp, color, element, range, tint } from 'tachyscope';

export default element({
  id: 'coil-spring', kind: 'type', name: 'Coil spring', line: 'Every stroke is wound wire. Poke one end and the wave runs to the other.', paper: '#0f8a7e', wide: true,
  sample: '<h2>Bounce</h2>',
  params: { wire: color('#ffe2c4', 'Wire'), size: range(8, 4, 12, 'Radius', 'Radius of the coil.'), turns: range(1, 0.5, 1.6, 'Winding', 'How tight it is wound.') },
  setup(s) {
    const t = s.writing({ step: 2, tracking: 36, pad: 34 }), W = t.line.strokes.map((k) => { const n = Math.max(6, Math.round(k.length / 7)); return { k, n, x: new Float32Array(n), v: new Float32Array(n) }; }); let ox = -999, oy = 0;
    s.after(300, () => { for (const w of W) w.v[0] = 260; s.wake(); }); s.on('click', () => { for (const w of W) w.v[0] += 380; s.wake(); });
    s.loop((dt) => {
      let live = false; const sp = ox > -900 && t.near ? Math.hypot(t.x - ox, t.y - oy) : 0; ox = t.x; oy = t.y; const h = dt / 3;
      for (const w of W) { if (sp > 1) for (let i = 0; i < w.n; i++) { const [x, y, a] = along(w.k, (i / (w.n - 1)) * w.k.length); if (Math.hypot(x - t.x, y - t.y) < 14) w.v[i] += clamp(sp * 9, 0, 160) * (Math.cos(a) >= 0 ? 1 : -1); } for (let q = 0; q < 3; q++) for (let i = 0; i < w.n; i++) { const l = i ? w.x[i - 1] : w.k.closed ? w.x[w.n - 1] : 0, r = i < w.n - 1 ? w.x[i + 1] : w.k.closed ? w.x[0] : 0; w.v[i] += ((l + r - 2 * w.x[i]) * 900 - w.x[i] * 24 - w.v[i] * 1.9) * h; w.x[i] = clamp(w.x[i] + w.v[i] * h, -13, 13); if (Math.abs(w.v[i]) > 1.2) live = true; } }
      const c = t.ink(), R = s.p.size; for (const [dx, dy, col, lw, half] of [[3, 6, '#03312c55', 2.6, 2], [0, 0, tint(s.p.wire, -0.42), 2.6, 0], [0, 0, s.p.wire, 2.8, 1], [-0.4, -0.7, '#ffffffb0', 0.8, 1]] as const) { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; for (const w of W) { const L = w.k.length, turns = Math.max(2, Math.round((L / 7.4) * s.p.turns)), N = turns * 14; c.beginPath(); let pen = false; for (let i = 0; i <= N; i++) { const u = i / N, ph = u * turns * TAU, front = Math.sin(ph) > -0.12; if (half < 2 && (half ? !front : Math.sin(ph) > 0.12)) { pen = false; continue; } const f = u * (w.n - 1), j = Math.min(w.n - 2, Math.floor(f)), dis = w.x[j] + (w.x[j + 1] - w.x[j]) * (f - j), [x, y, a] = along(w.k, clamp(u * L + dis, 0, L)), n = Math.cos(ph) * R * (w.k.closed ? 1 : Math.min(1, u * 9 + 0.5, (1 - u) * 9 + 0.5)), g = Math.sin(ph) * 3; const X = x - Math.sin(a) * n + Math.cos(a) * g + dx, Y = y + Math.cos(a) * n + Math.sin(a) * g + dy; if (pen) c.lineTo(X, Y); else c.moveTo(X, Y); pen = true; } c.stroke(); } }
      return live;
    });
  },
});
`;export{e as default};