var e=`import { TAU, arc, at, clamp, color, disc, element, oval, pill, ranged, tint, wire } from 'tachyscope';

export default element({
  id: 'telescope', kind: 'slider', name: 'Telescope', line: 'A zoom you pull out by hand. The further it goes, the closer Saturn comes.', paper: '#2b2147', wide: true,
  sample: '<div><input type="range" aria-label="Zoom" value="35"></div>',
  params: { brass: color('#d9a441', 'Brass'), leather: color('#8d3a1b', 'Leather'), planet: color('#ffb38a', 'Planet') },
  setup(s) {
    const p = s.picture(380, 210), x = s.spring(0, 150, 15), r = ranged(s, p, (X, Y) => (X * 0.95 - Y * 0.3 - 6) / 128, (u) => s.to(x, u)), St = Array.from({ length: 26 }, () => [s.rnd() * 360 - 180, s.rnd() * 180 - 95, 0.7 + s.rnd() * 1.4, s.rnd() * 6]); x.x = x.target;
    s.loop((_, t) => {
      const c = p.wipe(), u = clamp(x.x, -0.03, 1.05), B = s.p.brass; for (const [a, b, z, o] of St) disc(c, a, b, z * (0.75 + 0.35 * Math.sin(t * 2 + o)), '#fff3dfb0'); const vx = 116, vy = -36, R = 56; c.save(); c.beginPath(); c.arc(vx, vy, R, 0, TAU); c.fillStyle = '#17112e'; c.fill(); c.clip(); for (const [a, b, z] of St) disc(c, vx + a * 0.35 * (1 + u), vy + b * 0.7 * (1 + u), z, '#ffffffc0'); at(c, vx, vy, -0.36 + Math.sin(t * 0.7) * 0.02, () => { const q = 24, P = s.p.planet, ring = (a: number, b: number) => { for (const [w, col] of [[1.9, '#ffe2b0'], [1.62, '#c9a06a'], [2.12, '#fff3dfa0']] as const) { c.strokeStyle = col; c.lineWidth = w > 2 ? 1.4 : 4; c.beginPath(); c.ellipse(0, 0, q * w, q * w * 0.3, 0, a, b); c.stroke(); } }; ring(Math.PI, TAU); disc(c, 0, 0, q, tint(P, -0.3)); c.save(); c.beginPath(); c.arc(0, 0, q, 0, TAU); c.clip(); disc(c, -4, -4, q, P); for (const g of [-12, -3, 7]) pill(c, 0, g, q * 2.2, 3.6, 0, tint(P, g === -3 ? 0.25 : -0.14)); c.restore(); ring(0, Math.PI); }, 0.16 + u * 1.02); oval(c, vx - 20, vy - 32, 20, 9, '#ffffff1c', -0.5); c.restore(); arc(c, vx, vy, R + 3, 0, TAU, tint(B, -0.3), 7); arc(c, vx, vy, R + 2.4, 0, TAU, B, 4.4);
      at(c, -166, 74, -0.32, () => { const tube = (a: number, L: number, h: number, col: string, ring: boolean) => { const g = c.createLinearGradient(0, -h, 0, h); g.addColorStop(0, tint(col, 0.1)); g.addColorStop(0.24, tint(col, 0.55)); g.addColorStop(0.5, col); g.addColorStop(1, tint(col, -0.5)); c.fillStyle = g; c.fillRect(a, -h, L, h * 2); if (ring) { c.fillStyle = tint(col, -0.35); c.beginPath(); c.roundRect(a + L - 9, -h - 3, 11, h * 2 + 6, 3); c.fill(); c.fillStyle = tint(col, 0.3); c.fillRect(a + L - 7, -h - 3, 2.6, h * 2 + 6); } }; const e = u * 43; oval(c, 0, 0, 6, 12, '#17131f'); tube(0, 14, 13, B, true); tube(12, 26 + e, 9, B, true); tube(36 + e, 14 + e, 12.4, B, true); tube(48 + e * 2, 14 + e, 16, B, true); tube(60 + e * 3, 88, 21, s.p.leather, false); for (let i = 0; i < 9; i++) wire(c, tint(s.p.leather, -0.28), 1.2, 66 + e * 3 + i * 9, -20, 62 + e * 3 + i * 9, 20); tube(142 + e * 3, 14, 24, B, true); oval(c, 158 + e * 3, 0, 6, 23, '#9fd0ea'); oval(c, 157 + e * 3, -7, 2.6, 9, '#ffffffc0'); });
      return !s.calm;
    });
    return r.api;
  },
});
`;export{e as default};