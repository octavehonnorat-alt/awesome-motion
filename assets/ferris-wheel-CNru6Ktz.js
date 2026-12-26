var e=`import { TAU, arc, at, color, disc, element, oval, poly, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'ferris-wheel', kind: 'loader', name: 'Ferris wheel', line: 'Eight cabins that stay upright, more or less. The lights chase each other round.', paper: '#25408f', sample: '<div></div>',
  params: { wheel: color('#fff3df', 'Wheel'), one: color('#ff5a4a', 'Cabins'), two: color('#ffd45c', 'Other cabins'), speed },
  setup(s) {
    const p = s.picture(200, 170), sw = Array(8).fill(0); let a = 0;
    s.loop((dt, t) => {
      a += dt * s.p.speed * 0.55; const c = p.wipe(), R = 58, Y = -10; oval(c, 0, 78, 60, 4, '#0a164566'); wire(c, tint(s.p.wheel, -0.35), 5, -34, 78, 0, Y, 34, 78); wire(c, tint(s.p.wheel, -0.35), 3, -20, 48, 20, 48);
      for (const r of [R, R - 9]) arc(c, 0, Y, r, 0, TAU, s.p.wheel, r === R ? 2.6 : 1.4); for (let i = 0; i < 16; i++) { const q = a + (i * TAU) / 16; wire(c, '#fff3dfa0', 1.1, 0, Y, Math.cos(q) * R, Y + Math.sin(q) * R); const on = (Math.floor(t * 9) - i) % 4 === 0; disc(c, Math.cos(q) * (R - 4.5), Y + Math.sin(q) * (R - 4.5), on ? 2.6 : 1.7, on ? '#ffd45c' : '#fff3df88'); }
      disc(c, 0, Y, 9, s.p.one); disc(c, 0, Y, 4.5, s.p.two); for (let i = 0; i < 8; i++) { const q = a + (i * TAU) / 8, x = Math.cos(q) * R, y = Y + Math.sin(q) * R; sw[i] = 0.17 * Math.sin(t * 2.2 + i * 1.9); at(c, x, y, sw[i], () => { const k = i % 2 ? s.p.one : s.p.two; wire(c, '#fff3df', 1.2, -7, 6, 0, 0, 7, 6); c.fillStyle = tint(k, -0.18); c.beginPath(); c.roundRect(-9, 11, 18, 9, [1, 1, 7, 7]); c.fill(); c.fillStyle = k; c.beginPath(); c.roundRect(-9, 11, 18, 6, 1); c.fill(); poly(c, k, -10, 7, 0, 1.5, 10, 7); wire(c, k, 1.4, -8, 7, -8, 12); wire(c, k, 1.4, 8, 7, 8, 12); disc(c, i % 3 ? 2 : -2, 9.6, 2.3, '#5b1018'); }); }
      return true;
    });
  },
});
`;export{e as default};