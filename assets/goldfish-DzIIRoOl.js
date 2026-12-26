var e=`import { TAU, arc, at, clamp, color, disc, element, oval, poly, tint } from 'tachyscope';

export default element({
  id: 'goldfish', kind: 'loader', name: 'Goldfish', line: 'Laps of the bowl. It follows your pointer when it remembers to.', paper: '#f1d5cf', sample: '<div></div>',
  params: { fish: color('#ff6a2b', 'Fish'), water: color('#7cc4e8', 'Water') },
  setup(s) {
    const p = s.picture(180, 170), bub: number[][] = []; let T = 0, x = 0, y = 0, dir = 1, turn = 1, n = 0; s.press();
    s.loop((dt, t) => {
      T += dt * 0.9; const c = p.wipe(), gx = s.over ? s.x * 42 : 42 * Math.sin(T), gy = s.over ? s.y * 40 + 8 : 14 + 12 * Math.sin(T * 1.7), ox = x; x += (gx - x) * Math.min(1, dt * 3.2); y += (gy - y) * Math.min(1, dt * 2.6); const v = (x - ox) / Math.max(dt, 0.001); if (Math.abs(v) > 5) dir = Math.sign(v); turn += (dir - turn) * Math.min(1, dt * 9); if ((n -= dt) < 0) { n = 0.7 + s.rnd(); bub.push([x + dir * 16, y, 0]); }
      oval(c, 0, 76, 48, 4, '#9a4a3a33'); c.save(); c.beginPath(); c.arc(0, 12, 62, -0.98, Math.PI + 0.98); c.closePath(); c.save(); c.clip(); c.fillStyle = '#ffffff70'; c.fillRect(-70, -80, 140, 160); c.fillStyle = s.p.water; c.beginPath(); c.moveTo(-70, 80); for (let q = -70; q <= 70; q += 7) c.lineTo(q, -18 + 1.8 * Math.sin(q * 0.08 + t * 2.2)); c.lineTo(70, 80); c.fill(); c.fillStyle = '#ffffff40'; c.fillRect(-70, -18, 140, 2.4);
      oval(c, 0, 76, 54, 13, '#f5cf4a'); for (let i = 0; i < 16; i++) disc(c, -40 + ((i * 29) % 80), 66 + ((i * 7) % 8), 2.4, ['#c3202f', '#fff3df', '#0b6b62'][i % 3]); for (let i = 0; i < 3; i++) { const g = -36 + i * 7; c.strokeStyle = '#0b6b62'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(g, 66); c.bezierCurveTo(g - 6, 50, g + 7 + 5 * Math.sin(t * 1.6 + i), 38, g + 6 * Math.sin(t * 1.4 + i), 24 + i * 6); c.stroke(); }
      for (let i = bub.length; i--;) { const b = bub[i]; b[2] += dt; if (b[1] - b[2] * 34 < -16) bub.splice(i, 1); else arc(c, b[0] + 2 * Math.sin(b[2] * 6), b[1] - b[2] * 34, 2.2, 0, TAU, '#ffffffd0', 1.1); }
      at(c, x, y, clamp((gy - y) * 0.02, -0.4, 0.4) * dir, () => { const w = Math.sin(t * 9) * 0.3 * (1 + Math.min(1, Math.abs(v) * 0.02)); at(c, -13, 0, w, () => { c.fillStyle = tint(s.p.fish, 0.25); c.beginPath(); c.moveTo(2, 0); c.bezierCurveTo(-8, -4, -12, -15, -22, -13); c.quadraticCurveTo(-15, 0, -22, 13); c.bezierCurveTo(-12, 15, -8, 4, 2, 0); c.fill(); }); poly(c, tint(s.p.fish, 0.2), -6, -8, 0, -18, 8, -9); oval(c, 0, 0, 18, 11.5, s.p.fish); c.globalAlpha = 0.35; oval(c, 0, 5, 14, 5, '#fff3df'); c.globalAlpha = 1; at(c, 0, 4, 0.5 + 0.4 * Math.sin(t * 7), () => oval(c, -5, 2, 6, 3, tint(s.p.fish, 0.3))); disc(c, 10, -3, 3.4, '#fff'); disc(c, 11, -3, 1.8, '#2a120a'); }, Math.abs(turn) < 0.15 ? 0.15 * dir : turn, 1);
      c.restore(); c.restore(); arc(c, 0, 12, 62, -0.98, Math.PI + 0.98, '#ffffffd8', 3); oval(c, 0, -39.5, 36, 5, '#ffffff55'); c.strokeStyle = '#fff'; c.lineWidth = 2.6; c.beginPath(); c.ellipse(0, -39.5, 36, 5, 0, 0, TAU); c.stroke(); arc(c, 0, 12, 53, 2.7, 3.5, '#ffffffb0', 5); return true;
    });
  },
});
`;export{e as default};