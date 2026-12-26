var e=`import { TAU, arc, at, color, disc, element, oval, pill, poly, speed, tint, words } from 'tachyscope';

export default element({
  id: 'cassette', kind: 'loader', name: 'Cassette', line: 'Tape moves from one reel to the other, then you turn it over. Click to flip it.', paper: '#25408f', sample: '<div></div>',
  params: { shell: color('#fff3df', 'Shell'), label: color('#ff5a4a', 'Label'), tape: color('#4a2412', 'Tape'), title: words('SIDE A', 'Title', 'What is written on it.'), speed },
  setup(s) {
    const p = s.picture(200, 140), flip = s.spring(0, 70, 11); let f = 0.12, a = 0, b = 0, side = 0; const turn = () => { side++; s.to(flip, side); }; s.on('click', turn);
    s.loop((dt) => {
      const d = side % 2 ? -1 : 1; f += dt * s.p.speed * 0.1 * d; if (f > 0.96 && d > 0) turn(); if (f < 0.04 && d < 0) turn(); const R = (k: number) => 11 + 21 * Math.sqrt(k), ra = R(1 - f), rb = R(f); a -= (dt * s.p.speed * d * 62) / ra; b -= (dt * s.p.speed * d * 62) / rb;
      const c = p.wipe(), q = Math.cos(flip.x * Math.PI), k = Math.max(0.03, Math.abs(q)); oval(c, 0, 64, 84 * k + 6, 4, '#0a164555'); at(c, 0, -2 - 10 * (1 - k), 0, () => {
        pill(c, 0, 3, 178, 112, 9, tint(s.p.shell, -0.3)); pill(c, 0, 0, 178, 112, 9, s.p.shell); pill(c, 0, -10, 154, 72, 6, s.p.label); pill(c, 0, -36, 142, 14, 2, '#fffaf0'); c.fillStyle = '#4a0811'; c.font = '700 10px ui-sans-serif, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; at(c, 0, -35.5, 0, () => c.fillText(s.p.title, 0, 0), q < 0 ? -1 : 1, 1); pill(c, 0, 17.5, 154, 5, 0, '#ffd45c');
        c.save(); c.beginPath(); c.roundRect(-62, -26, 124, 40, 20); c.fillStyle = '#2b1410'; c.fill(); c.clip(); for (const [x, r, g] of [[-38, ra, a], [38, rb, b]]) { disc(c, x, -6, r, s.p.tape); arc(c, x, -6, r * 0.8, 3.4, 4.6, '#ffffff22', 2); disc(c, x, -6, 11, '#fff'); at(c, x, -6, g, () => { for (let i = 0; i < 6; i++) at(c, 0, 0, (i * TAU) / 6, () => { c.fillStyle = '#2b1410'; c.fillRect(6, -1.4, 5.4, 2.8); }); }); disc(c, x, -6, 6.4, '#2b1410'); } c.restore(); poly(c, tint(s.p.shell, -0.14), -50, 56, -42, 33, 42, 33, 50, 56); for (const x of [-32, -14, 14, 32]) disc(c, x, 47, 3, '#2b1410'); for (const [x, y] of [[-82, -49], [82, -49], [-82, 49], [82, 49]]) { disc(c, x, y, 2.6, tint(s.p.shell, -0.35)); }
      }, k, 1); return true;
    });
  },
});
`;export{e as default};