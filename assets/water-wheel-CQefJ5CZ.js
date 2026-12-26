var e=`import { TAU, arc, at, color, disc, element, oval, pill, poly, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'water-wheel', kind: 'loader', name: 'Water wheel', line: 'Buckets fill at the top and empty at the bottom, which is what turns it.', paper: '#f5cf4a', sample: '<div></div>',
  params: { water: color('#2f7fd1', 'Water'), wood: color('#8d3b1b', 'Wood'), speed },
  setup(s) {
    const p = s.picture(200, 150); let a = 0;
    s.loop((dt, t) => {
      a += dt * s.p.speed * (0.8 + 0.12 * Math.sin(a * 8)); const c = p.wipe(), N = 8, W = s.p.wood;
      c.fillStyle = s.p.water; c.beginPath(); c.moveTo(-98, 74); for (let x = -98; x <= 98; x += 7) c.lineTo(x, 58 + 2 * Math.sin(x * 0.09 - t * 4) + 1.4 * Math.sin(x * 0.2 + t * 3)); c.lineTo(98, 74); c.fill(); wire(c, tint(W, -0.3), 6, -26, 66, 0, 4, 26, 66);
      pill(c, -66, -60, 66, 7, 3, W); pill(c, -66, -64, 62, 4, 2, s.p.water); c.fillStyle = s.p.water; c.beginPath(); c.moveTo(-34, -66); c.bezierCurveTo(-18, -66, -14, -58, -13, -42); c.lineTo(-22, -42); c.bezierCurveTo(-23, -54, -26, -58, -34, -58); c.fill(); for (let i = 0; i < 3; i++) { const u = (t * 2.4 + i / 3) % 1; wire(c, '#ffffff90', 1.2, -30 + u * 13, -64 + u * u * 16, -28 + u * 13, -62 + u * u * 18); }
      for (let i = 0; i < N; i++) { const q = a + (i * TAU) / N - Math.PI / 2, x = Math.cos(q) * 44, y = Math.sin(q) * 44 + 4, full = Math.max(0, Math.min(1, (Math.sin(((q + Math.PI / 2) % TAU) * 0.5)) * 1.4)) * (Math.cos(q) > -0.25 || Math.sin(q) < -0.4 ? 1 : 0), spill = Math.sin(q) > 0.45 && Math.cos(q) > -0.3; wire(c, tint(W, -0.15), 4, 0, 4, x, y);
        at(c, x, y, q + Math.PI / 2, () => { poly(c, tint(W, 0.12), -10, -9, -7, 6, 10, 6, 13, -9, 10, -9, 8, 3, -5, 3, -7, -9); if (full > 0.1 && !spill) { c.save(); c.beginPath(); c.moveTo(-7, -9); c.lineTo(-5, 3); c.lineTo(8, 3); c.lineTo(10, -9); c.clip(); c.rotate(-(q + Math.PI / 2)); c.fillStyle = s.p.water; c.fillRect(-20, -6 * full + 1, 40, 30); c.restore(); } }); if (spill) for (let k = 0; k < 3; k++) { const u = (t * 2.6 + k / 3 + i * 0.2) % 1; oval(c, x + 3 + k * 2, y + u * (62 - y), 1.7, 3, s.p.water); } }
      arc(c, 0, 4, 38, 0, TAU, W, 5); arc(c, 0, 4, 37, 3.4, 5.4, '#ffffff40', 1.4); disc(c, 0, 4, 8, tint(W, -0.35)); disc(c, 0, 4, 3.4, '#fff3df'); return true;
    });
  },
});
`;export{e as default};