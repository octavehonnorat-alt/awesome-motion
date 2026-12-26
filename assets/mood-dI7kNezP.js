var e=`import { at, ball, blend, clamp, color, disc, element, oval, pill, poly, ranged, tint, wire } from 'tachyscope';

export default element({
  id: 'mood', kind: 'slider', name: 'Mood', line: 'From a bad day to a good one. The whole face answers, eyebrows first.', paper: '#fff3df',
  sample: '<div><input type="range" aria-label="How was it?" value="70"></div>',
  params: { sad: color('#7fa2d9', 'Bad day'), glad: color('#ffc93c', 'Good day') },
  setup(s) {
    const p = s.picture(200, 190), k = s.spring(0.5, 150, 12), brow = s.spring(0.5, 260, 12), look = s.spring(0, 180, 16); let tear = 0; const r = ranged(s, p, (X) => (X + 78) / 156, (u) => { s.to(k, u); s.to(brow, u); s.to(look, u * 2 - 1); });
    s.loop((dt, t) => {
      const c = p.wipe(), u = clamp(k.x, -0.1, 1.1), v = u * 2 - 1, col = u < 0.5 ? blend(s.p.sad, '#f6e3b8', clamp(u, 0, 0.5) * 2) : blend('#f6e3b8', s.p.glad, clamp(u - 0.5, 0, 0.5) * 2), hop = v > 0.55 ? Math.abs(Math.sin(t * 5)) * 7 * (v - 0.55) : 0, y0 = -28 - hop; oval(c, 0, 38, 44 - hop, 5, '#5b101822'); at(c, 0, y0, Math.sin(t * 2.5) * 0.05 * Math.max(0, v), () => { disc(c, 0, 0, 58, tint(col, -0.2)); c.save(); c.beginPath(); c.arc(0, 0, 58, 0, 7); c.clip(); disc(c, -5, -7, 57, col); c.globalAlpha = Math.max(0, v) * 0.5; oval(c, -36, 13, 11, 8, '#ff7a5c'); oval(c, 36, 13, 11, 8, '#ff7a5c'); c.globalAlpha = 1; c.restore();
        const lx = look.x * 5, bl = Math.sin(t * 1.3) > 0.985 ? 0.1 : 1, sq = v > 0.7 ? 1 - (v - 0.7) * 2 : 1; for (const q of [-1, 1]) { oval(c, q * 20 + lx, -9, 6.4, 9 * bl * Math.max(0.25, sq), '#3a190b'); if (bl > 0.5 && sq > 0.6) disc(c, q * 20 + lx - 2, -12, 2, '#fff'); const b = brow.x * 2 - 1; wire(c, '#3a190b', 4, q * 10 + lx, -27 - (b < 0 ? -b * 7 : 0) - Math.max(0, b) * 5, q * 28 + lx, -27 + (b < 0 ? -b * 4 : -b * 6)); }
        c.lineWidth = 4.6; c.strokeStyle = c.fillStyle = '#3a190b'; c.lineCap = 'round'; const w = 20 + Math.abs(v) * 5, my = 22 - v * 5, op = clamp((v - 0.35) * 26, 0, 17); c.beginPath(); c.moveTo(-w, my); c.quadraticCurveTo(0, my + v * 22, w, my); if (op > 1) { c.quadraticCurveTo(0, my + v * 22 + op * 1.6, -w, my); c.fill(); c.stroke(); c.save(); c.clip(); oval(c, 0, my + 25, 13, 9, '#ff5a4a'); c.restore(); } else c.stroke();
        if (v < -0.5) { tear = (tear + dt * 0.7) % 1; c.globalAlpha = Math.min(1, (1 - tear) * 2); at(c, -20 + lx, 4 + tear * 40, 0, () => { disc(c, 0, 0, 4.4, '#dff1ff'); poly(c, '#dff1ff', -3.8, -2, 3.8, -2, 0, -10); }); c.globalAlpha = 1; } });
      pill(c, 0, 66, 168, 10, 5, '#5b101820'); const g = c.createLinearGradient(-84, 0, 84, 0); g.addColorStop(0, s.p.sad); g.addColorStop(1, s.p.glad); c.fillStyle = g; c.beginPath(); c.roundRect(-84, 61, 8 + (k.x * 156), 10, 5); c.fill(); ball(c, -78 + k.x * 156, 66, r.held ? 14 : 12, col); return true;
    });
    return r.api;
  },
});
`;export{e as default};