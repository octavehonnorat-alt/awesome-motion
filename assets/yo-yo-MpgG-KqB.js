var e=`import { TAU, arc, at, color, disc, element, oval, pill, poly, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'yo-yo', kind: 'loader', name: 'Yo-yo', line: 'Down, sleep at the bottom, tug, back up.', paper: '#ffd45c', sample: '<div></div>',
  params: { one: color('#c3202f', 'Yo-yo'), two: color('#fff3df', 'Star'), speed },
  setup(s) {
    const p = s.picture(160, 170); let T = 0, a = 0;
    s.loop((dt) => {
      T = (T + dt * s.p.speed * 0.62) % 1; const c = p.wipe(), u = T, f = u < 0.28 ? (u / 0.28) ** 2 : u < 0.66 ? 1 : u < 0.94 ? 1 - ((u - 0.66) / 0.28) ** 0.62 : 0, sleep = u > 0.28 && u < 0.66 ? 1 : 0; a += dt * s.p.speed * (u < 0.66 ? 8 + 26 * f : -30 * Math.max(0.15, f)); const hand = -66 + (u > 0.64 && u < 0.78 ? -9 * Math.sin(((u - 0.64) / 0.14) * Math.PI) : 0) + (u > 0.94 ? 3 * Math.sin(((u - 0.94) / 0.06) * Math.PI) : 0), y = -38 + f * 90 + sleep * 1.3 * Math.sin(u * 160), x = 3 * Math.sin(u * TAU);
      oval(c, 0, 80, 18 + 12 * f, 3.4, '#7a4b0040'); wire(c, '#fff', 1.7, 0, hand + 9, x, y); pill(c, 26, hand - 6, 60, 16, 8, '#f2b8a4'); pill(c, 62, hand - 6, 30, 22, 3, '#25408f'); pill(c, 0, hand + 1, 11, 20, 5.5, '#f2b8a4'); wire(c, '#fff', 2.4, -5, hand + 8, 5, hand + 8);
      disc(c, x, y + 1.6, 23, tint(s.p.one, -0.35)); disc(c, x, y, 23, s.p.one); arc(c, x, y, 20, 0, TAU, tint(s.p.one, 0.16), 1.6); at(c, x, y, a, () => { const q: number[] = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 14, g = (i * TAU) / 10; q.push(Math.cos(g) * r, Math.sin(g) * r); } if (sleep) { c.globalAlpha = 0.28; for (let i = 0; i < 3; i++) at(c, 0, 0, i * 0.42, () => poly(c, s.p.two, ...q)); c.globalAlpha = 0.6; } poly(c, s.p.two, ...q); c.globalAlpha = 1; }); disc(c, x, y, 3, '#ffd45c'); arc(c, x, y, 18, 3.7, 4.6, '#ffffff90', 3); return true;
    });
  },
});
`;export{e as default};