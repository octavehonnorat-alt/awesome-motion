var e=`import { at, clamp, color, disc, element, oval, poly, switchable, tint, wire } from 'tachyscope';

export default element({
  id: 'egg', kind: 'toggle', name: 'Egg', line: 'Off, it is an egg. On, it cracks and somebody looks out.', paper: '#ffc7d1',
  sample: '<button type="button" aria-label="Hatch"></button>',
  params: { shell: color('#fff6e6', 'Shell'), chick: color('#ffd23b', 'Chick'), spots: color('#e79aab', 'Spots') },
  setup(s) {
    s.css('&{width:110px;height:120px}'); const p = s.pen({ box: [170, 180], pad: 30 }), k = s.spring(0, 110, 9), jig = s.spring(0, 420, 7); const sw = switchable(s, (v) => { s.to(k, v ? 1 : 0); s.to(jig, 0, 9); }); s.press((w) => { if (w === 'over') s.to(jig, 0, 5); });
    const egg = new Path2D('M0-48C20-48 34-14 34 8A34 34 0 0 1-34 8C-34-14-20-48 0-48Z'), z = [-40, 0, -26, -9, -15, 2, -3, -8, 9, 3, 20, -7, 40, 1];
    s.loop((_, t) => {
      const c = p.wipe(), o = clamp(k.x, 0, 1.15), S = s.p.shell, half = (top: boolean) => { c.save(); c.beginPath(); if (top) { c.moveTo(-50, -60); for (let i = 0; i < z.length; i += 2) c.lineTo(z[i], z[i + 1]); c.lineTo(50, -60); } else { c.moveTo(-50, 60); for (let i = 0; i < z.length; i += 2) c.lineTo(z[i], z[i + 1]); c.lineTo(50, 60); } c.clip(); c.fillStyle = tint(S, -0.17); c.fill(egg); c.save(); c.clip(egg); oval(c, -5, -6, 34, 46, S); for (const [x, y, r] of [[-14, -26, 4], [12, -18, 5.5], [-20, 14, 6], [6, 20, 4], [22, 8, 4]]) disc(c, x, y, r, s.p.spots); oval(c, -14, -20, 5, 10, '#ffffffc0', 0.5); c.restore(); c.restore(); if (o > 0.01 && o < 0.98 || o >= 0.98) { c.save(); c.clip(egg); c.restore(); } };
      oval(c, 0, 45, 28, 4, '#9a3d5533'); at(c, 0, 42, jig.x * 0.12, () => { c.translate(0, -42); if (o > 0.04) { const y = 12 - o * 24; c.save(); c.beginPath(); c.rect(-60, -90, 120, 90 + 12); c.clip(); oval(c, 0, y + 12, 24, 27, tint(s.p.chick, -0.12)); oval(c, -1.5, y + 10, 23, 25, s.p.chick); const b = Math.sin(t * 2.1) > 0.95 ? 0.12 : 1; oval(c, -8, y + 4, 2.7, 3.2 * b, '#2b2430'); oval(c, 8, y + 4, 2.7, 3.2 * b, '#2b2430'); poly(c, '#ff8f3c', -4.5, y + 9, 4.5, y + 9, 0, y + 15); for (const q of [-4, 0, 4]) wire(c, s.p.chick, 2.6, 0, y - 13, q, y - 20); c.restore(); } half(false); at(c, 0, 0, o * 0.3, () => { c.translate(4 * o, -24 * o); half(true); }); if (o < 0.04 && s.over) wire(c, tint(S, -0.4), 1.2, 4, -5, 9, 3, 14, -2); }); return o > 0.5;
    });
    return sw.api;
  },
});
`;export{e as default};