var e=`import { TAU, arc, at, color, disc, element, oval, pill, poly, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'steam-engine', kind: 'loader', name: 'Steam engine', line: 'Piston, rod and flywheel with the right geometry, and a puff on every stroke.', paper: '#dfe3ea', sample: '<div></div>',
  params: { body: color('#0b6b62', 'Cylinder'), wheel: color('#c3202f', 'Flywheel'), brass: color('#d9a441', 'Brass'), speed },
  setup(s) {
    const p = s.picture(), puffs: number[][] = []; let a = 0, n = 0;
    s.loop((dt) => {
      a += dt * s.p.speed * 4.2; const c = p.wipe(), R = 17, L = 62, cx = 46, cy = 4, px = cx + Math.cos(a) * R, py = cy + Math.sin(a) * R, X = px - Math.sqrt(L * L - (py - cy) ** 2);
      if (Math.floor(a / Math.PI) !== n) { n = Math.floor(a / Math.PI); puffs.push([-70, -30, 0]); } for (let i = puffs.length; i--;) { const q = puffs[i]; q[2] += dt; if (q[2] > 1.2) puffs.splice(i, 1); else { c.globalAlpha = 0.9 * (1 - q[2] / 1.2); disc(c, q[0] + q[2] * 10, q[1] - q[2] * 30, 5 + q[2] * 11, '#fff'); } } c.globalAlpha = 1;
      oval(c, 0, 60, 90, 5, '#3a415733'); pill(c, 0, 52, 176, 13, 3, '#3a4157'); poly(c, '#56607c', 32, 47, 40, 2, 52, 2, 60, 47); pill(c, -52, 34, 60, 24, 3, tint(s.p.body, -0.35)); pill(c, -70, -18, 9, 22, 2, s.p.brass); pill(c, -70, -30, 14, 5, 2, tint(s.p.brass, 0.25));
      pill(c, -52, 5, 66, 36, 6, tint(s.p.body, -0.25)); pill(c, -52, 3, 66, 34, 6, s.p.body); pill(c, -52, -8, 58, 4, 2, '#ffffff45'); for (const x of [-82, -22]) { pill(c, x, 4, 7, 42, 2, s.p.brass); pill(c, x - 1.4, 4, 1.6, 40, 1, '#ffffff70'); }
      c.save(); c.beginPath(); c.roundRect(-73, -4, 42, 16, 3); c.clip(); c.fillStyle = '#062f2b'; c.fillRect(-80, -10, 60, 30); pill(c, X - 34, 4, 11, 20, 2, '#dfe3ea'); c.restore(); wire(c, '#8b93a5', 5, X - 30, 4, X, 4); wire(c, '#fff', 1.6, X - 30, 3, X, 3);
      at(c, cx, cy, a, () => { arc(c, 0, 0, 40, 0, TAU, tint(s.p.wheel, -0.3), 10); arc(c, 0, 0, 40.6, 0, TAU, s.p.wheel, 8); for (let i = 0; i < 5; i++) at(c, 0, 0, (i * TAU) / 5 + 0.3, () => wire(c, s.p.wheel, 5, 8, 0, 36, 0)); disc(c, -30, 0, 0, '#000'); disc(c, 0, 0, 10, s.p.brass); }); arc(c, cx, cy, 41, 3.6, 4.6, '#ffffff66', 2);
      wire(c, '#3a4157', 8, X, 4, px, py); wire(c, '#aab1c0', 4.6, X, 4, px, py); disc(c, X, 4, 5.4, s.p.brass); disc(c, px, py, 5.4, s.p.brass); disc(c, px - 1, py - 1.4, 1.8, '#fff'); disc(c, cx, cy, 3.4, '#3a4157'); return true;
    });
  },
});
`;export{e as default};