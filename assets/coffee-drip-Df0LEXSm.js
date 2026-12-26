var e=`import { arc, clamp, color, easeInOut, element, oval, pill, poly, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'coffee-drip', kind: 'loader', name: 'Slow coffee', line: 'One drop at a time until the glass is full, then somebody drinks it.', paper: '#f6e3c8', sample: '<div></div>',
  params: { coffee: color('#4a2412', 'Coffee'), cone: color('#c3202f', 'Cone'), speed },
  setup(s) {
    const p = s.picture(), jug = new Path2D('M-17-2L17-2L15 6C36 18 40 58 28 62L-28 62C-40 58-36 18-15 6Z'); let T = 0;
    s.loop((dt, t) => {
      T = (T + dt * s.p.speed) % 9; const c = p.wipe(), f = T < 7.6 ? T / 7.6 : 1 - easeInOut(clamp((T - 7.8) / 1, 0, 1)), y = 58 - f * 36, d = (T * 1.7) % 1, falling = T < 7.4;
      oval(c, 0, 63, 42, 4, '#4a241226'); c.fillStyle = '#ffffff80'; c.fill(jug); c.save(); c.clip(jug); c.fillStyle = s.p.coffee; c.beginPath(); c.moveTo(-44, 66); c.lineTo(-44, y); const w = falling ? Math.exp(-((d + 0.3) % 1) * 5) * 3.4 : 1; for (let x = -44; x <= 44; x += 4) c.lineTo(x, y + w * Math.sin(Math.abs(x) * 0.28 - t * 16) * Math.exp(-Math.abs(x) * 0.05)); c.lineTo(44, 66); c.fill(); c.fillStyle = tint(s.p.coffee, 0.22); c.fillRect(-44, y - 0.4, 88, 1.6); c.restore();
      if (falling) { const e = d < 0.55 ? 0 : ((d - 0.55) / 0.45) ** 2, yy = -13 + (y + 13) * e, r = 2.6 * Math.min(1, d / 0.5); if (e) oval(c, 0, yy, 2.1, 3.4, s.p.coffee); else oval(c, 0, -14 + r, r * 0.9, r * 1.15, s.p.coffee); }
      c.strokeStyle = '#4a241255'; c.lineWidth = 1.8; c.stroke(jug); wire(c, '#ffffffd0', 3, -27, 26, -30, 40); arc(c, 37, 34, 13, -1.3, 1.3, s.p.cone, 5);
      poly(c, tint(s.p.cone, -0.3), -34, -50, 34, -50, 9, -14, -9, -14); poly(c, s.p.cone, -34, -50, 26, -50, 4, -14, -9, -14); for (let i = -2; i < 3; i++) wire(c, '#ffffff38', 1.4, i * 11, -46, i * 3.2, -17); pill(c, 0, -11.5, 44, 5, 2.5, tint(s.p.cone, -0.15)); poly(c, '#fff', -38, -59, 38, -59, 33, -50, -33, -50); oval(c, 0, -58, 34, 3, s.p.coffee);
      for (let i = 0; i < 3; i++) { const u = (t * 0.35 + i / 3) % 1; c.globalAlpha = 0.5 * Math.sin(u * Math.PI) * (f > 0.15 ? 1 : 0.5); wire(c, '#fff', 2.6, -12 + i * 12 + 3 * Math.sin(u * 7 + i), -60 - u * 9, -12 + i * 12 - 3 * Math.sin(u * 7 + i), -66 - u * 9); } c.globalAlpha = 1; return true;
    });
  },
});
`;export{e as default};