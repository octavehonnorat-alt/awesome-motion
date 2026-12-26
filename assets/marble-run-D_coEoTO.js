var e=`import { ball, color, element, oval, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'marble-run', kind: 'loader', name: 'Marble run', line: 'Marbles roll down the ramps and get carried back up.', paper: '#c9b6e4', sample: '<div></div>',
  params: { ramp: color('#fff3df', 'Ramps'), one: color('#c3202f', 'Marble'), two: color('#25408f', 'Second marble'), speed },
  setup(s) {
    const p = s.picture(), way = [[-52, -46, 34, -34], [34, -34, 34, -14], [34, -14, -40, -2], [-40, -2, -40, 18], [-40, 18, 58, 34], [58, 34, 74, 40], [74, 40, 74, -60], [74, -60, -52, -60], [-52, -60, -52, -46]], dur = [0.75, 0.2, 0.75, 0.2, 0.85, 0.16, 1.1, 0.75, 0.16], total = dur.reduce((a, b) => a + b); let T = 0;
    const where = (t: number) => { let i = 0; t %= total; while (t > dur[i]) t -= dur[i++]; const u = t / dur[i], e = i < 6 && i % 2 === 0 ? 0.3 * u + 0.7 * u * u : i === 1 || i === 3 || i === 8 ? u * u : u, [a, b, x, y] = way[i]; return [a + (x - a) * e, b + (y - b) * e]; };
    s.loop((dt) => {
      T += dt * s.p.speed; const c = p.wipe(); oval(c, 4, 61, 84, 4, '#4b2f7a22');
      wire(c, '#4b2f7a40', 2.4, 74, 48, 74, -56, 68, -62, -46, -62, -52, -56); c.setLineDash([3, 9]); c.lineDashOffset = -T * 60; wire(c, '#4b2f7a', 3, 74, 46, 74, -56, 68, -62, -46, -62, -52, -56); c.setLineDash([]);
      for (const x of [-60, 46]) { wire(c, '#4b2f7a', 3.4, x, 60, x, -44); }
      for (const m of [0, 1, 2]) { const [x, y] = where(T + (m * total) / 3); ball(c, x, y - 2, 6.4, m % 2 ? s.p.two : s.p.one); }
      for (const [a, b, x, y] of [[-60, -39, 27, -27], [46, -8, -33, 5], [-52, 24, 64, 43]]) { wire(c, tint(s.p.ramp, -0.35), 5, a, b + 3, x, y + 3); wire(c, s.p.ramp, 5, a, b, x, y); }
      return true;
    });
  },
});
`;export{e as default};