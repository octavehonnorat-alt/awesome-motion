var e=`import { TAU, arc, blend, clamp, color, disc, element, pill, poly, ranged, tint } from 'tachyscope';

export default element({
  id: 'sun-arc', kind: 'slider', name: 'Hour of the day', line: 'Carry the sun over the town. Shadows turn, windows light up at both ends.', paper: '#5b1018',
  sample: '<div><input type="range" aria-label="Hour" min="5" max="22" step="0.25" value="10"></div>',
  params: { noon: color('#9fdcf2', 'Noon sky'), dusk: color('#ff7a4c', 'Dusk'), town: color('#fff3df', 'Houses') },
  setup(s) {
    const p = s.picture(290, 170), x = s.spring(0, 170, 19), r = ranged(s, p, (X, Y) => 1 - clamp(Math.atan2(62 - Math.min(Y, 60), X) / Math.PI, 0, 1), (u) => s.to(x, u)); x.x = x.target; const H = [[-108, 34, 40], [-76, 28, 62], [-44, 36, 34], [-6, 30, 52], [26, 38, 30], [64, 32, 70], [100, 36, 42]];
    s.loop((_, t) => {
      const c = p.wipe(), u = x.x, day = Math.sin(clamp(u, 0, 1) * Math.PI) ** 0.7, a = Math.PI * (1 + u), sx = Math.cos(a) * 112, sy = 58 + Math.sin(a) * 112; c.save(); c.beginPath(); c.roundRect(-140, -80, 280, 160, 18); c.clip(); const top = blend('#232a5c', s.p.noon, day), g = c.createLinearGradient(0, -80, 0, 60); g.addColorStop(0, top); g.addColorStop(1, blend(s.p.dusk, tint(s.p.noon, 0.4), clamp(day * 1.4 - 0.35, 0, 1))); c.fillStyle = g; c.fillRect(-140, -80, 280, 160);
      for (let i = 0; i < 24; i++) { c.globalAlpha = clamp(0.75 - day * 1.6, 0, 1) * (0.5 + 0.5 * Math.sin(t * 2 + i)); disc(c, -134 + ((i * 53) % 268), -74 + ((i * 29) % 70), 1, '#fff'); } c.globalAlpha = 1; c.setLineDash([1, 7]); arc(c, 0, 58, 112, Math.PI, TAU, '#ffffff80', 2); c.setLineDash([]); const sg = c.createRadialGradient(sx, sy, 6, sx, sy, 60); sg.addColorStop(0, '#fff3c4'); sg.addColorStop(1, '#ffd45c00'); c.fillStyle = sg; c.fillRect(sx - 60, sy - 60, 120, 120); disc(c, sx, sy, r.held ? 17 : 15, blend('#ff6a3c', '#ffd23b', day));
      const lit = clamp(1 - day * 1.35, 0, 1); H.forEach(([X, w, h], i) => { const sh = clamp(-(sx - X) / Math.max(20, 70 - sy), -3, 3) * 10; poly(c, '#0002', X - w / 2, 62, X + w / 2, 62, X + w / 2 + sh, 80, X - w / 2 + sh, 80); const wall = blend(tint(s.p.town, -0.62), s.p.town, 0.2 + day * 0.8), col = i % 2 ? wall : tint(wall, -0.12); c.fillStyle = col; c.fillRect(X - w / 2, 62 - h, w, h); poly(c, blend('#3a1420', '#c3202f', 0.2 + day * 0.8), X - w / 2 - 3, 62 - h, X, 62 - h - 15, X + w / 2 + 3, 62 - h); const side = sx < X ? 1 : -1; c.fillStyle = '#00000022'; c.fillRect(side > 0 ? X + w / 2 - 7 : X - w / 2, 62 - h, 7, h); for (let yy = 62 - h + 8; yy < 52; yy += 14) for (const q of [-1, 1]) { const on = (i * 5 + yy + q * 3) % 4 > 1.2 ? lit : lit * 0.15; pill(c, X + q * w * 0.2, yy + 3, 6, 8, 1, blend(blend('#2b2f55', '#6f8fb0', day), '#ffd45c', on)); } }); c.fillStyle = blend('#1c1a33', '#8fbf7a', day); c.fillRect(-140, 62, 280, 20); c.restore(); return true;
    });
    return r.api;
  },
});
`;export{e as default};