var e=`import { arc, at, blend, clamp, color, disc, element, oval, pill, ranged, tint, wire } from 'tachyscope';

export default element({
  id: 'thermometer', kind: 'slider', name: 'Thermometer', line: 'Drag the mercury up. Ice at the bottom, steam at the top, and a face that shows it.', paper: '#ffc7d1',
  sample: '<div><input type="range" aria-label="Temperature" min="-10" max="50" value="22"></div>',
  params: { hot: color('#c3202f', 'Hot'), cold: color('#3f8fd6', 'Cold'), glass: color('#ffffff', 'Glass') },
  setup(s) {
    const p = s.picture(130, 230), x = s.spring(0, 130, 11), puffs: number[][] = [], r = ranged(s, p, (_, Y) => (46 - Y) / 128, (u) => s.to(x, u)); x.x = x.target;
    s.loop((dt, t) => {
      const c = p.wipe(), u = clamp(x.x, 0, 1.03), col = blend(s.p.cold, s.p.hot, clamp(u * 1.5 - 0.25, 0, 1)), shiver = u < 0.2 ? Math.sin(t * 55) * (0.2 - u) * 9 : 0, y = 46 - u * 128; c.save(); c.translate(shiver, 0); pill(c, 3, -16, 42, 164, 21, '#9a3d5522'); disc(c, 3, 73, 33, '#9a3d5522'); pill(c, 0, -20, 40, 164, 20, tint(s.p.glass, -0.1)); disc(c, 0, 68, 33, tint(s.p.glass, -0.1)); pill(c, -1, -21, 36, 160, 18, s.p.glass); disc(c, -1, 67, 31, s.p.glass); pill(c, 0, -18, 14, 150, 7, '#f1e4e7'); c.fillStyle = col; c.beginPath(); c.roundRect(-7, y, 14, 66 - y, 7); c.fill(); disc(c, 0, 68, 25, tint(col, -0.16)); disc(c, -1.5, 66, 23, col); for (let i = 0; i <= 12; i++) wire(c, i % 3 ? '#c9a3ac' : '#7a4a55', i % 3 ? 1.4 : 2.2, 12, 46 - i * 10.66, i % 3 ? 17 : 20, 46 - i * 10.66);
      const m = u > 0.85 ? 2 : u < 0.2 ? 0 : 1; for (const q of [-1, 1]) if (m === 2) { wire(c, '#3a0c12', 2.4, q * 13, 60, q * 6, 63); wire(c, '#3a0c12', 2.4, q * 13, 66, q * 6, 63); } else disc(c, q * 8.5, 63, 2.8, '#3a0c12'); if (m === 0) wire(c, '#fff', 2.4, -8, 74, -4, 71, 0, 74, 4, 71, 8, 74); else if (m === 2) oval(c, 0, 76, 5, 6, '#3a0c12'); else arc(c, 0, 69, 6, 0.3, 2.84, '#3a0c12', 2.4); oval(c, -14, 52, 5, 3, '#ffffff90', -0.7); pill(c, -11, -30, 4, 110, 2, '#ffffffcc'); disc(c, 0, y + 6, r.held ? 10 : 8.4, tint(col, -0.12)); disc(c, -1, y + 5, r.held ? 7.4 : 6, '#fff'); c.restore();
      if (u > 0.85 && puffs.length < 16 && s.rnd() < 0.3) puffs.push([(s.rnd() - 0.5) * 26, -100, 0]); for (let i = puffs.length; i--;) { const q = puffs[i]; q[2] += dt * 1.3; if (q[2] > 1) { puffs.splice(i, 1); continue; } c.globalAlpha = 0.8 * (1 - q[2]); disc(c, q[0] + Math.sin(q[2] * 5 + i) * 5, q[1] - q[2] * 16, 4 + q[2] * 7, '#fff'); } c.globalAlpha = 1; if (u < 0.2) for (let i = 0; i < 6; i++) at(c, -40 + ((i * 31) % 80), 90 - ((t * 22 + i * 37) % 190) * -1 - 190, i, () => { for (let j = 0; j < 3; j++) at(c, 0, 0, j * 1.047, () => wire(c, '#ffffff', 1.4, -4, 0, 4, 0)); }); return u > 0.8 || u < 0.22 || puffs.length > 0;
    });
    return r.api;
  },
});
`;export{e as default};