var e=`import { clamp, color, disc, element, oval, pill, ranged, tint, veil, wire } from 'tachyscope';

export default element({
  id: 'birthday-cake', kind: 'slider', name: 'Birthday rating', line: 'A rating out of five, in candles. Slide back and the last ones go out in smoke.', paper: '#25408f',
  sample: '<div><input type="range" aria-label="Rating out of five" min="0" max="5" step="1" value="3"></div>',
  params: { cake: color('#fff3df', 'Cake'), icing: color('#ff8fa6', 'Icing'), flame: color('#ffb03a', 'Flames') },
  setup(s) {
    const p = s.picture(230, 170), f = Array.from({ length: 5 }, () => s.spring(0, 220, 11)), sm: number[][] = [], X = (i: number) => (i - 2) * 33; let was = 0; const r = ranged(s, p, (x) => (x + 100) / 166 - 0.02, (u) => { const n = Math.round(u * 5); f.forEach((q, i) => { s.to(q, i < n ? 1 : 0); if (i >= n && i < was) for (let j = 0; j < 5; j++) sm.push([X(i), -34, -j * 0.12]); }); was = n; });
    s.loop((dt, t) => {
      const c = p.wipe(); oval(c, 0, 68, 104, 9, '#0a164566'); oval(c, 0, 64, 102, 9, '#dfe3ea'); oval(c, 0, 62, 96, 7, '#fff'); c.fillStyle = tint(s.p.cake, -0.12); c.beginPath(); c.roundRect(-84, 6, 168, 56, [6, 6, 12, 12]); c.fill(); c.fillStyle = s.p.cake; c.beginPath(); c.roundRect(-84, 6, 160, 54, [6, 6, 12, 12]); c.fill(); pill(c, 0, 40, 168, 6, 0, s.p.icing); oval(c, 0, 8, 84, 12, tint(s.p.icing, 0.14)); c.fillStyle = s.p.icing; c.beginPath(); c.moveTo(-84, 8); for (let i = 0; i < 9; i++) { const x = -84 + i * 18.66; c.bezierCurveTo(x, 24 + ((i * 5) % 3) * 6, x + 18.66, 24 + ((i * 5) % 3) * 6, x + 18.66, 10); } c.ellipse(0, 8, 84, 12, 0, 0, Math.PI); c.fill();
      f.forEach((q, i) => { const x = X(i), y = i % 2 ? 9 : 5; pill(c, x, y - 17, 8, 34, 2, ['#c3202f', '#0f8a7e', '#ffd45c', '#7a5bb5', '#ff8f5c'][i]); for (let j = 0; j < 3; j++) wire(c, '#ffffffb0', 2, x - 3.4, y - 6 - j * 10, x + 3.4, y - 11 - j * 10); wire(c, '#2b2430', 1.6, x, y - 34, x, y - 39); const k = q.x; if (k > 0.03) { const fl = 1 + 0.14 * Math.sin(t * 17 + i * 2) + 0.1 * Math.sin(t * 29 + i), sw = Math.sin(t * 6 + i * 1.7) * 2; const g = c.createRadialGradient(x, y - 46, 0, x, y - 46, 32); g.addColorStop(0, veil(s.p.flame, 0.6 * clamp(k, 0, 1))); g.addColorStop(1, veil(s.p.flame, 0)); c.fillStyle = g; c.fillRect(x - 32, y - 78, 64, 64); const fm = (R: number, col: string) => { const h = R * 2.7 * k * fl; c.fillStyle = col; c.beginPath(); c.moveTo(x + sw, y - 37 - h); c.bezierCurveTo(x + R * 1.3, y - 38 - h * 0.4, x + R, y - 35, x, y - 35); c.bezierCurveTo(x - R, y - 35, x - R * 1.3, y - 38 - h * 0.4, x + sw, y - 37 - h); c.fill(); }; fm(7, s.p.flame); fm(4.4, '#ffe9a8'); fm(2, '#fff'); } });
      for (let i = sm.length; i--;) { const q = sm[i]; q[2] += dt * 0.9; if (q[2] > 1) { sm.splice(i, 1); continue; } if (q[2] > 0) { c.globalAlpha = 0.5 * (1 - q[2]); disc(c, q[0] + Math.sin(q[2] * 7) * 6, q[1] - q[2] * 38, 2.5 + q[2] * 7, '#dfe3ea'); } } c.globalAlpha = 1; return sm.length > 0 || r.u > 0;
    });
    return r.api;
  },
});
`;export{e as default};