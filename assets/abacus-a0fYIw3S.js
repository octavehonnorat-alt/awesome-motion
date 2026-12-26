var e=`import { color, element, oval, pill, ranged, tint, wire } from 'tachyscope';

export default element({
  id: 'abacus', kind: 'slider', name: 'Abacus', line: 'Ten beads on a wire. Push one and it pushes the others.', paper: '#0b6b62',
  sample: '<div><input type="range" aria-label="Quantity" min="0" max="10" step="1" value="3"></div>',
  params: { one: color('#ff5a4a', 'Beads'), two: color('#ffd45c', 'Last five'), wood: color('#8d5a2b', 'Frame') },
  setup(s) {
    const p = s.picture(290, 80), N = 10, R = 11, x = Array.from({ length: N }, () => 0), v = x.map(() => 0), r = ranged(s, p, (X) => (X + 124 - R) / (248 - R * 2 - 8), () => s.wake()), home = (i: number, n: number) => (i < n ? -118 + R + i * R * 2 : 118 - R - (N - 1 - i) * R * 2); { const n = Math.round(r.u * N); x.forEach((_, i) => { x[i] = home(i, n); }); }
    s.loop((dt) => {
      const c = p.wipe(), n = Math.round(r.u * N); let live = false; for (let q = 0; q < 3; q++) { for (let i = 0; i < N; i++) { v[i] += ((home(i, n) - x[i]) * 420 - v[i] * 20) * (dt / 3); x[i] += v[i] * (dt / 3); } for (let i = 1; i < N; i++) { const g = x[i] - x[i - 1] - R * 2; if (g < 0) { x[i] -= g / 2; x[i - 1] += g / 2; const m = (v[i] + v[i - 1]) / 2; v[i] = v[i - 1] = m; } } } if (s.calm) x.forEach((_, i) => { x[i] = home(i, n); v[i] = 0; }); for (let i = 0; i < N; i++) if (Math.abs(v[i]) > 1) live = true;
      pill(c, 0, 5, 278, 62, 10, '#03312c66'); pill(c, 0, 0, 278, 62, 10, tint(s.p.wood, -0.25)); pill(c, 0, -1.5, 276, 58, 9, s.p.wood); pill(c, 0, 0, 246, 38, 5, '#04433d'); pill(c, 0, -17, 246, 4, 2, '#0004'); wire(c, '#aab1c0', 3, -122, 0, 122, 0); wire(c, '#fff', 0.8, -122, -0.8, 122, -0.8); x.forEach((X, i) => { const col = i < 5 ? s.p.one : s.p.two; c.save(); c.translate(X, 0); oval(c, 2, 5, R, 14, '#0004'); oval(c, 0, 0, R - 0.4, 15, tint(col, -0.3)); oval(c, -1.2, -1.6, R - 2, 12.4, col); oval(c, -3, -7, 2.6, 3.6, '#ffffffc0', 0.5); c.restore(); }); return live;
    });
    return r.api;
  },
});
`;export{e as default};