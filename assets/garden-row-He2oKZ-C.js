var e=`import { TAU, arc, at, color, disc, element, oval, pill, poly, ranged, tint, wire } from 'tachyscope';

export default element({
  id: 'garden-row', kind: 'slider', name: 'Garden row', line: 'The knob is a watering can. Every flower it has passed stands up.', paper: '#bfe3f2',
  sample: '<div><input type="range" aria-label="Water" value="55"></div>',
  params: { petal: color('#c3202f', 'Petals'), second: color('#ffb3c4', 'Second petals'), soil: color('#7a4a2a', 'Soil'), can: color('#25408f', 'Can') },
  setup(s) {
    const p = s.picture(280, 150), N = 9, g = Array.from({ length: N }, (_, i) => s.spring(0, 60 + i * 5, 8)), x = s.spring(0, 260, 22), tip = s.spring(0, 160, 13), drops: number[][] = [], r = ranged(s, p, (X) => (X + 118) / 236, (u) => { s.to(x, u); g.forEach((q, i) => s.to(q, (i + 0.5) / N <= u ? 1 : 0)); }); x.x = x.target;
    s.loop((dt, t) => {
      const c = p.wipe(), pour = r.held || Math.abs(x.v) > 0.05; tip.target = pour ? 1 : 0.15;
      g.forEach((q, i) => { const X = -118 + ((i + 0.5) / N) * 236, k = q.x, h = 8 + k * (40 + ((i * 7) % 5) * 4), sway = Math.sin(t * 1.4 + i) * 3 * k + q.v * 1.2, hx = X + sway, hy = 48 - h; c.strokeStyle = '#2f8a4a'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(X, 50); c.quadraticCurveTo(X, 50 - h * 0.6, hx, hy); c.stroke(); if (k > 0.05) { at(c, X, 50 - h * 0.4, -0.6, () => oval(c, 7 * k, 0, 7 * k, 3 * k, '#3da55b')); at(c, X, 50 - h * 0.28, -2.5, () => oval(c, 7 * k, 0, 7 * k, 3 * k, '#2f8a4a')); } const n = 7, col = i % 2 ? s.p.second : s.p.petal, R = 2 + 7.5 * Math.max(0, k); for (let j = 0; j < n; j++) at(c, hx, hy, (j / n) * TAU + sway * 0.03, () => oval(c, R * 0.85, 0, R * 0.75, R * 0.42, j % 2 ? col : tint(col, -0.1))); disc(c, hx, hy, 1 + 3.6 * Math.max(0, k), '#ffd45c'); });
      c.fillStyle = s.p.soil; c.beginPath(); c.roundRect(-128, 48, 256, 17, 8); c.fill(); for (let i = 0; i < 26; i++) disc(c, -122 + ((i * 47) % 244), 53 + ((i * 13) % 9), 1.2, tint(s.p.soil, i % 2 ? 0.2 : -0.25));
      const X = -118 + x.x * 236, Y = -42 + Math.sin(t * 2) * 1.2, a = tip.x * 0.5; at(c, X, Y, a, () => { const C = s.p.can; arc(c, -15, 0, 11, 1.9, 4.6, tint(C, -0.2), 4); wire(c, tint(C, -0.2), 6, 10, 6, 28, -8); poly(c, tint(C, 0.2), 25, -14, 34, -9, 28, -2); pill(c, 0, 0, 30, 27, 5, C); pill(c, -7, 0, 5, 20, 2.5, '#ffffff55'); pill(c, 0, -13, 24, 5, 2, tint(C, -0.35)); }); if (pour && drops.length < 60) drops.push([X + 30 * Math.cos(a) + 6, Y + 6, 14 + s.rnd() * 22, 12, 0]);
      for (let i = drops.length; i--;) { const q = drops[i]; q[3] += 420 * dt; q[0] += q[2] * dt; q[1] += q[3] * dt; if (q[1] > 50) drops.splice(i, 1); else wire(c, '#3f8fd6', 2, q[0], q[1], q[0] + q[2] * 0.02, q[1] + q[3] * 0.025); } return true;
    });
    return r.api;
  },
});
`;export{e as default};