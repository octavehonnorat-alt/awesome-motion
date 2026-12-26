var e=`import { TAU, color, element, range } from 'tachyscope';

export default element({
  id: 'rubber-band', kind: 'button', name: 'Rubber band', line: 'The frame is a band stretched over four pins. Brush it and it twangs.', paper: '#f6efe2',
  sample: '<button type="button">Pluck me</button>',
  params: { band: color('#c3202f', 'Band'), pin: color('#d9a441', 'Pins'), tension: range(1, 0.4, 2, 'Tension', 'Higher is tighter: faster and shorter waves.') },
  setup(s) {
    s.css(\`&{color:#5b1018;font-weight:800;line-height:1;padding:1.5em 2.3em}\`);
    const pen = s.pen({ pad: 34 }), N = 36, y = [0, 1, 2, 3].map(() => new Float32Array(N + 1)), v = y.map(() => new Float32Array(N + 1));
    const side = (k: number): [number, number, number, number, number] => { const a = s.w / 2, b = s.h / 2; return k === 0 ? [-a, -b, 1, 0, 2 * a] : k === 1 ? [a, -b, 0, 1, 2 * b] : k === 2 ? [a, b, -1, 0, 2 * a] : [-a, b, 0, -1, 2 * b]; };
    let px = 9e9, py = 9e9;
    const move = (e: PointerEvent) => { const r = s.el.getBoundingClientRect(); px = e.clientX - r.left - s.w / 2; py = e.clientY - r.top - s.h / 2; if (Math.abs(px) < s.w / 2 + 60 && Math.abs(py) < s.h / 2 + 60) s.wake(); };
    s.on<PointerEvent>('pointermove', move, window);
    const held = [0, 0, 0, 0];
    s.on('click', () => { for (let k = 0; k < 4; k += 2) for (let i = 1; i < N; i++) v[k][i] -= 400 * Math.sin((i / N) * Math.PI); s.wake(); });
    s.loop((dt) => {
      let live = 0;
      const steps = 6, h = dt / steps, c2 = 52000 * s.p.tension;
      for (let k = 0; k < 4; k++) {
        const [ox, oy, dx, dy, L] = side(k), t = (px - ox) * dx + (py - oy) * dy, off = (px - ox) * dy - (py - oy) * dx, near = t > 6 && t < L - 6;
        // The pointer catches the band when it crosses, carries it, and lets go when it is stretched too far.
        if (near && (held[k] || Math.abs(off) < 7) && Math.abs(off) < 30) held[k] ||= off >= 0 ? 1 : -1; else held[k] = 0;
        const Y = y[k], V = v[k], at = Math.min(N - 1, Math.max(1, Math.round((t / L) * N)));
        for (let q = 0; q < steps; q++) {
          for (let i = 1; i < N; i++) V[i] += ((Y[i - 1] + Y[i + 1] - 2 * Y[i]) * c2 / 14 - V[i] * 5.5) * h;
          for (let i = 1; i < N; i++) Y[i] += V[i] * h;
          if (held[k]) for (let i = 1; i < N; i++) { const g = off * (i < at ? i / at : (N - i) / (N - at)); Y[i] += (g - Y[i]) * 0.5; V[i] *= 0.5; }
        }
        for (let i = 1; i < N; i++) live = Math.max(live, Math.abs(Y[i]), Math.abs(V[i]) * 0.02);
      }
      const c = pen.wipe(), path = (o: number) => { c.beginPath(); for (let k = 0; k < 4; k++) { const [ox, oy, dx, dy, L] = side(k); for (let i = 0; i <= N; i++) { const t = (i / N) * L, d = y[k][i] + 6.5; c[k + i ? 'lineTo' : 'moveTo'](ox + dx * t + dy * d + o, oy + dy * t - dx * d + o); } } c.closePath(); };
      c.lineJoin = 'round';
      path(3); c.strokeStyle = '#5b101824'; c.lineWidth = 6; c.stroke();
      path(0); c.strokeStyle = s.p.band; c.lineWidth = 6; c.stroke();
      path(-1.2); c.strokeStyle = '#ffffff66'; c.lineWidth = 1.4; c.stroke();
      for (let k = 0; k < 4; k++) { const [x, yy] = side(k); c.fillStyle = '#0003'; c.beginPath(); c.arc(x + 1.5, yy + 2.5, 7.5, 0, TAU); c.fill(); c.fillStyle = s.p.pin; c.beginPath(); c.arc(x, yy, 7, 0, TAU); c.fill(); c.strokeStyle = '#0003'; c.lineWidth = 1; c.beginPath(); c.arc(x, yy, 4.4, 0, TAU); c.stroke(); c.fillStyle = '#fffc'; c.beginPath(); c.ellipse(x - 2, yy - 2.4, 2, 1.3, -0.7, 0, TAU); c.fill(); }
      return live > 0.12 || held.some(Boolean);
    });
  },
});
`;export{e as default};