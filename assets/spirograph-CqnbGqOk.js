var e=`import { TAU, arc, at, color, disc, element, poly, range, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'spirograph', kind: 'loader', name: 'Spirograph', line: 'A toothed wheel rolls inside a ring and the pen draws the flower.', paper: '#fff3df', sample: '<div></div>',
  params: { ink: color('#c3202f', 'Ink'), wheel: color('#25408f', 'Wheel'), teeth: range(56, 24, 80, 'Wheel size', 'Teeth on the small wheel. The ring has 105.'), speed },
  setup(s) {
    const p = s.picture(200, 160); let T = 0, trail: number[] = [], key = 0;
    s.loop((dt) => {
      const R = 74, n = Math.round(s.p.teeth), r = (R * n) / 105, g = (a: number, b: number): number => (b ? g(b, a % b) : a), turns = n / g(105, n), d = r * 0.72; if (key !== n) { key = n; trail = []; T = 0; }
      const end = turns * TAU, at_ = (a: number) => [(R - r) * Math.cos(a) + d * Math.cos(((R - r) / r) * a), (R - r) * Math.sin(a) - d * Math.sin(((R - r) / r) * a)]; const from = T; T += dt * s.p.speed * 5.2; if (T < end) for (let a = from; a < T; a += 0.05) trail.push(...at_(a)); if (T > end + 8) { T = 0; trail = []; }
      const c = p.wipe(), fade = T > end + 6 ? 1 - (T - end - 6) / 2 : 1; c.globalAlpha = 0.9 * fade; c.strokeStyle = s.p.ink; c.lineWidth = 1.05; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < trail.length; i += 2) c.lineTo(trail[i], trail[i + 1]); c.stroke(); c.globalAlpha = 1;
      c.strokeStyle = tint(s.p.wheel, 0.55); c.lineWidth = 2.4; c.setLineDash([(R * TAU) / 210, (R * TAU) / 210]); c.beginPath(); c.arc(0, 0, R + 1.4, 0, TAU); c.stroke(); c.setLineDash([]); arc(c, 0, 0, R + 4, 0, TAU, tint(s.p.wheel, 0.55), 3.2);
      if (T < end) { const x = (R - r) * Math.cos(T), y = (R - r) * Math.sin(T); at(c, x, y, (-(R - r) / r) * T, () => { c.globalAlpha = 0.24; disc(c, 0, 0, r - 1, s.p.wheel); c.globalAlpha = 0.8; c.setLineDash([(r * TAU) / (2 * n), (r * TAU) / (2 * n)]); c.strokeStyle = s.p.wheel; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, r - 1, 0, TAU); c.stroke(); c.setLineDash([]); c.globalAlpha = 0.5; for (let i = 0; i < 6; i++) disc(c, Math.cos(i * 1.05) * r * (0.2 + i * 0.1), Math.sin(i * 1.05) * r * (0.2 + i * 0.1), 2, '#fff3df'); c.globalAlpha = 1; }); const [a, b] = at_(T); wire(c, '#0b6b62', 4.6, a + 2, b - 3, a + 16, b - 28); poly(c, '#ffd45c', a, b, a + 0.4, b - 5, a + 4.4, b - 3); disc(c, a, b, 1.5, s.p.ink); }
      return true;
    });
  },
});
`;export{e as default};