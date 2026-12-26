var e=`import { clamp, at, color, disc, element, oval, poly, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'paper-round', kind: 'loader', name: 'Paper plane', line: 'Loops the loop and leaves its flight path behind.', paper: '#8fd0ff', sample: '<div></div>',
  params: { paper: color('#ffffff', 'Paper'), trail: color('#25408f', 'Trail'), speed },
  setup(s) {
    const p = s.picture(), where = (u: number) => [78 * Math.sin(u), 34 * Math.sin(u * 2) * 0.9 + 14 * Math.cos(u * 3)]; let T = 0;
    s.loop((dt, t) => {
      T += dt * s.p.speed * 1.25; const c = p.wipe(), [x, y] = where(T), [X, Y] = where(T + 0.03), a = Math.atan2(Y - y, X - x), roll = Math.sin(T * 2 + 0.6);
      for (const [q, w, k] of [[-60, 40, 0.5], [30, -46, 0.35], [70, 52, 0.7]]) { const cx = ((q - t * 14 * k + 1000) % 240) - 120; c.globalAlpha = 0.55 * clamp((84 - Math.abs(cx)) / 24, 0, 1); disc(c, cx, w, 10, '#fff'); disc(c, cx + 12, w + 3, 7, '#fff'); disc(c, cx - 11, w + 3, 7, '#fff'); } c.globalAlpha = 1;
      for (let i = 2; i < 26; i++) { const [q, r] = where(T - i * 0.075); c.globalAlpha = (1 - i / 26) * 0.9; disc(c, q, r, 1.5, s.p.trail); } c.globalAlpha = 1; oval(c, x, 64, 11 - y * 0.05, 2.4, '#25408f26');
      at(c, x, y, a, () => { const W = 15 * Math.max(0.25, Math.abs(roll)), up = roll > 0 ? 1 : -1; poly(c, tint(s.p.paper, -0.24), 22, 0, -15, 5 * up, -11, 11 * up); poly(c, tint(s.p.paper, -0.1), 22, 0, -18, -W * 0.62 * up, -12, 1 * up); poly(c, s.p.paper, 22, 0, -18, W * up, -11, 2 * up); wire(c, tint(s.p.paper, -0.35), 0.8, 21, 0, -12, 1.4 * up); }); return true;
    });
  },
});
`;export{e as default};