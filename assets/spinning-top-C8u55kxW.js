var e=`import { TAU, at, color, disc, element, oval, tint, wire } from 'tachyscope';

export default element({
  id: 'spinning-top', kind: 'loader', name: 'Spinning top', line: 'It leans, wobbles, nearly falls, and somebody spins it again. Click to spin it yourself.', paper: '#0f8a7e', sample: '<div></div>',
  params: { one: color('#ff5a4a', 'First stripe'), two: color('#ffd45c', 'Second stripe'), three: color('#fff3df', 'Third stripe') },
  setup(s) {
    const p = s.picture(); let E = 1, spin = 0, pre = 0; s.on('click', () => { E = 1.05; s.wake(); });
    s.loop((dt) => {
      E -= dt * 0.15; if (E < 0.12) E = 1; spin += dt * (4 + 26 * E); pre += dt * (1.6 + 5 * (1 - E)); const c = p.wipe(), lean = 0.05 + 0.62 * (1 - E) ** 1.8, a = lean * Math.cos(pre), tilt = 0.3 + 0.35 * lean * Math.sin(pre), foot = 50;
      oval(c, 34 * Math.sin(a) + 6, foot + 5, 32, 6, '#03312c55'); for (let i = 0; i < 2; i++) { const q = (pre * 0.5 + i * 0.5) % 1; c.globalAlpha = (1 - q) * 0.35 * E; c.strokeStyle = '#fff'; c.lineWidth = 1; c.beginPath(); c.ellipse(0, foot + 2, 6 + q * 26, 1.5 + q * 5, 0, 0, TAU); c.stroke(); } c.globalAlpha = 1;
      at(c, 0, foot, a, () => {
        const ring = (y: number, r: number, col: string) => oval(c, 0, y, r, r * tilt, col), prof = [[-4, 3], [-14, 10], [-26, 22], [-38, 33], [-46, 37], [-52, 36], [-58, 27], [-62, 14], [-66, 6]], cols = [s.p.one, s.p.two, s.p.three, s.p.one, s.p.two, s.p.three, s.p.one, s.p.two];
        wire(c, '#5b1018', 3.6, 0, 0, 0, -8); for (let i = 0; i < prof.length - 1; i++) { const [y, r] = prof[i], [Y, R] = prof[i + 1]; for (let k = 0; k <= 6; k++) { const u = k / 6; ring(y + (Y - y) * u, r + (R - r) * u, tint(cols[i], i < 4 ? -0.22 + i * 0.05 : 0)); } }
        for (let k = 0; k < 4; k++) { const q = spin + (k * TAU) / 4; if (Math.sin(q) > -0.2) oval(c, Math.cos(q) * 29, -57 + Math.sin(q) * 29 * tilt, 3.2, 2, '#25408f'); }
        wire(c, '#5b1018', 5, 0, -66, 0, -86); wire(c, '#a83a44', 1.6, -1, -68, -1, -85); disc(c, 0, -87, 4, '#ffd45c'); c.globalAlpha = 0.35; oval(c, -13, -53, 9, 3, '#fff', -0.35); c.globalAlpha = 1;
      });
      return true;
    });
  },
});
`;export{e as default};