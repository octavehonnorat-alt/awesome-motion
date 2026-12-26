var e=`import { TAU, arc, at, color, disc, element, oval, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'popcorn', kind: 'loader', name: 'Popcorn', line: 'Kernels shiver, then burst out of the pan one after the other.', paper: '#ff5a4a', sample: '<div></div>',
  params: { pan: color('#2b2430', 'Pan'), corn: color('#fff6dd', 'Popcorn'), speed },
  setup(s) {
    const p = s.picture(200, 170), K = Array.from({ length: 13 }, (_, i) => ({ x: -34 + (i % 7) * 11.3 + (i > 6 ? 5 : 0), y: i > 6 ? 38 : 44, wait: 0.4 + s.rnd() * 3.2, t: 0, vx: (s.rnd() - 0.5) * 80, vy: 210 + s.rnd() * 70, a: s.rnd() * 6, va: (s.rnd() - 0.5) * 12, r: 7 + s.rnd() * 2.4 }));
    s.loop((dt, t) => {
      const c = p.wipe(), h = dt * s.p.speed; oval(c, 4, 77, 70, 4, '#7a0f0f44'); for (let i = 0; i < 5; i++) { const x = -28 + i * 14, f = 9 + 4 * Math.sin(t * 11 + i * 2); c.fillStyle = '#ffd45c'; c.beginPath(); c.moveTo(x - 5, 76); c.quadraticCurveTo(x - 5, 70 - f * 0.3, x + Math.sin(t * 9 + i) * 2, 73 - f); c.quadraticCurveTo(x + 5, 70 - f * 0.3, x + 5, 76); c.fill(); }
      const pop = (q: typeof K[0], x: number, y: number) => at(c, x, y, q.a, () => { const r = q.r; for (const [u, v, k] of [[-0.6, 0.1, 0.62], [0.55, 0.25, 0.6], [0, -0.55, 0.66], [0.1, 0.55, 0.5]]) disc(c, u * r + 0.8, v * r + 1.3, k * r, tint(s.p.corn, -0.2)); for (const [u, v, k] of [[-0.6, 0.1, 0.62], [0.55, 0.25, 0.6], [0, -0.55, 0.66], [0.1, 0.55, 0.5]]) disc(c, u * r, v * r, k * r, s.p.corn); disc(c, 0, 0.1 * r, r * 0.24, '#e0a63c'); });
      const back: (() => void)[] = []; for (const q of K) { q.t += h; const u = q.t - q.wait; if (u < 0) { const j = Math.min(1, q.t / q.wait) ** 3 * 1.8; back.push(() => oval(c, q.x + (s.rnd() - 0.5) * j, q.y + (s.rnd() - 0.5) * j, 4.4, 3.4, '#f0a92e', q.a)); } else { const x = q.x + q.vx * u, y = q.y - q.vy * u + 210 * u * u; q.a += q.va * h; back.push(() => { if (u < 0.1) { c.globalAlpha = 1 - u * 10; arc(c, q.x, q.y - 6, 6 + u * 120, 0, TAU, '#fff', 1.6); c.globalAlpha = 1; } pop(q, x, y); }); if (u > 0.5 && y > 95) { q.t = 0; q.wait = 0.6 + s.rnd() * 2.6; q.vx = (s.rnd() - 0.5) * 90; q.vy = 205 + s.rnd() * 80; } } }
      oval(c, 0, 30, 52, 8, tint(s.p.pan, -0.4)); back.forEach((f) => f()); c.fillStyle = s.p.pan; c.beginPath(); c.moveTo(-54, 30); c.quadraticCurveTo(0, 48, 54, 30); c.lineTo(46, 60); c.quadraticCurveTo(0, 72, -46, 60); c.fill(); arc(c, 0, -44, 92, 0.98, 2.16, '#ffffff30', 2); wire(c, tint(s.p.pan, 0.15), 8, 56, 37, 94, 26); wire(c, '#c3202f', 8, 74, 32, 94, 26); return true;
    });
  },
});
`;export{e as default};