var e=`import { TAU, at, clamp, color, disc, element, pill, poly, ranged, tint, veil, wire } from 'tachyscope';

export default element({
  id: 'cable-car', kind: 'slider', name: 'Cable car', line: 'The cable sags where the cabin is, and the cabin swings when you stop too fast.', paper: '#8fd0ff', wide: true,
  sample: '<div><input type="range" aria-label="Distance" value="30"></div>',
  params: { cabin: color('#c3202f', 'Cabin'), rock: color('#25408f', 'Mountains') },
  setup(s) {
    const p = s.picture(380, 200), x = s.spring(0, 26, 9), r = ranged(s, p, (X) => (X + 132) / 264, (u) => s.to(x, u)); x.x = x.target; let a = 0, w = 0, old = 0;
    s.loop((dt, t) => {
      const c = p.wipe(), K = s.p.rock, X = -132 + x.x * 264, v = x.v * 264, acc = (v - old) / Math.max(dt, 0.008); old = v; w += (-a * 34 - w * 1.5 - clamp(acc, -2600, 2600) * 0.0125) * dt; a = clamp(a + w * dt, -0.8, 0.8); if (s.calm) a = 0; const top = (q: number) => -58 - q * 0.05, sag = 30 * (1 - (X / 165) ** 2), Y = top(X) + sag + Math.sin(t * 2) * 0.8;
      for (const [m, h, b, col] of [[-98, 118, 90, veil(tint(K, 0.45), 1)], [96, 132, 92, veil(tint(K, 0.4), 1)], [10, 86, 120, tint(K, 0.18)]] as const) { poly(c, col, m - b, 98, m, 98 - h, m + b, 98); poly(c, '#fff', m, 98 - h, m + b * 0.24, 98 - h * 0.76, m + b * 0.1, 98 - h * 0.7, m + 2, 98 - h * 0.8, m - b * 0.1, 98 - h * 0.68, m - b * 0.24, 98 - h * 0.76); } pill(c, 0, 97, 376, 8, 4, '#fff'); for (let i = 0; i < 15; i++) { const q = -172 + i * 25 + Math.sin(i * 7) * 6, h = 18 + (i % 3) * 7; poly(c, '#0b6b62', q - 8, 94, q, 94 - h, q + 8, 94); } const cl = ((t * 7) % 300) - 150, cz = clamp((150 - Math.abs(cl)) / 40, 0, 1); for (const [q, g, z] of [[0, 0, 13], [15, 4, 10], [-14, 5, 9]]) disc(c, cl + q, -76 + g, z * cz, '#ffffffc0');
      for (const q of [-1, 1]) { const px = q * 165; wire(c, '#3a3346', 7, px, 96, px, top(px) + 2); wire(c, '#3a3346', 5, px - 13, top(px), px + 13, top(px)); for (const g of [-10, 10]) disc(c, px + g, top(px) - 3, 4, '#dfe3ea'); } const rope = (o: number) => { c.strokeStyle = '#2b2430'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-165, top(-165) - 5 + o); c.quadraticCurveTo((X - 165) / 2, (top(-165) + Y) / 2 + 5 + o, X, Y - 4 + o); c.quadraticCurveTo((X + 165) / 2, (top(165) + Y) / 2 + 5 + o, 165, top(165) - 5 + o); c.stroke(); }; rope(0);
      at(c, X, Y - 4, 0, () => { for (const q of [-8, 8]) disc(c, q, -1, 4.4, '#dfe3ea'); pill(c, 0, 3, 26, 5, 2, '#3a3346'); }); at(c, X, Y, a, () => { const B = s.p.cabin; wire(c, '#3a3346', 4, 0, 0, 0, 20); pill(c, 0, 22, 34, 5, 2, '#3a3346'); pill(c, 0, 49, 66, 50, 12, tint(B, -0.25)); pill(c, -2, 48, 62, 48, 11, B); pill(c, -2, 27, 50, 4, 2, '#ffffff70'); for (const q of [-19, 0, 19]) { pill(c, q, 42, 16, 20, 4, '#dff2ff'); } [['#f0b48c', '#5b1018', -19], ['#8d5a3b', '#f5cf4a', 0], ['#ffd2ae', '#0f8a7e', 19]].forEach(([k, h, q], i) => { const X2 = +q + clamp(-a * 9, -4, 4); c.save(); c.beginPath(); c.roundRect(+q - 8, 32, 16, 20, 4); c.clip(); disc(c, X2, 55, 8, String(h)); disc(c, X2, 44 + Math.sin(t * 3 + i) * 0.5, 5, String(k)); c.fillStyle = String(h); c.beginPath(); c.arc(X2, 43, 5.3, Math.PI, TAU); c.fill(); c.restore(); }); pill(c, -2, 62, 62, 5, 0, '#fff3df'); }); return !s.calm;
    });
    return r.api;
  },
});
`;export{e as default};