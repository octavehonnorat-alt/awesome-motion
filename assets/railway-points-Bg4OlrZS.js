var e=`import { at, ball, clamp, color, disc, element, pill, switchable, tint, wire } from 'tachyscope';

export default element({
  id: 'railway-points', kind: 'toggle', name: 'Railway points', line: 'Throw the lever and the rails move across. The next train takes the other line.', paper: '#b9d3a4',
  sample: '<button type="button" aria-label="Diversion"></button>',
  params: { train: color('#c3202f', 'Train'), rail: color('#3a3440', 'Rails'), lever: color('#ffd45c', 'Lever') },
  setup(s) {
    s.css('&{width:200px;height:96px}'); const p = s.pen({ box: [200, 96] }), k = s.spring(0, 160, 15); let T = -0.4, side = 0; const sw = switchable(s, (v) => s.to(k, v ? 1 : 0)); s.press();
    s.loop((dt) => {
      T += dt * 0.62; if (T > 1.5) T = -0.3; if (T < 0.2) side = sw.on ? 1 : 0; const c = p.wipe(), way = (u: number, q: number) => { const x = -104 + u * 208, m = clamp((x + 50) / 90, 0, 1), e = m * m * (3 - 2 * m); return [x, 14 - e * 44 * q]; };
      const track = (q: number) => { for (let i = 0; i <= 30; i++) { const [x, y] = way(i / 30, q), [X, Y] = way(i / 30 + 0.01, q); if (q && x < -46) continue; at(c, x, y, Math.atan2(Y - y, X - x), () => pill(c, 0, 0, 3, 19, 0.8, '#8a6a45')); } for (const o of [-5.4, 5.4]) { const l: number[] = []; for (let i = 0; i <= 46; i++) { const [x, y] = way(i / 46, q), [X, Y] = way(i / 46 + 0.01, q), a = Math.atan2(Y - y, X - x), blade = Math.max(0, 1 - Math.abs(x + 26) / 26) * (q ? 1 - k.x : k.x) * 3.4 * (q ? -1 : 1); if (q && x < -48) continue; l.push(x - Math.sin(a) * o, y + Math.cos(a) * o + blade); } wire(c, s.p.rail, 2.2, ...l); c.save(); c.translate(0, -0.6); wire(c, '#ffffff66', 0.7, ...l); c.restore(); } }; track(1); track(0);
      for (let i = 2; i >= 0; i--) { const u = T - i * 0.115, [x, y] = way(u, side), [X, Y] = way(u + 0.01, side); at(c, x, y, Math.atan2(Y - y, X - x), () => { pill(c, 1, 2.4, 22, 14, 3, '#0003'); pill(c, 0, 0, 22, 14, 3, i ? '#fff3df' : s.p.train); pill(c, 0, -4, 18, 2, 1, i ? '#fff' : '#ffffff70'); if (!i) { pill(c, 5, 0, 6, 10, 1.4, '#2b2430'); disc(c, 10.4, 0, 1.6, '#ffd45c'); } else for (const w of [-6, 0, 6]) pill(c, w, 0, 4, 8, 1, s.p.train); }); }
      pill(c, -66, 40, 34, 10, 3, tint(s.p.rail, 0.1)); at(c, -66, 38, -0.62 + k.x * 1.24, () => { wire(c, '#0003', 4, 2, 2, 2, -23); wire(c, '#dfe3ea', 4, 0, 0, 0, -24); ball(c, 0, -26, 6, s.p.lever); }); return true;
    });
    return sw.api;
  },
});
`;export{e as default};