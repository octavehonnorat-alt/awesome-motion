var e=`import { TAU, color, disc, element, oval, pill, speed, wire } from 'tachyscope';

export default element({
  id: 'pendulum-wave', kind: 'loader', name: 'Pendulum wave', line: 'Fifteen pendulums, each a little slower than the last. They fall out of step, then find it again.', paper: '#1d1a2b', sample: '<div></div>',
  params: { near: color('#ff6a4d', 'First'), far: color('#ffd45c', 'Last'), speed },
  setup(s) {
    const p = s.picture(200, 140), N = 15, hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); let T = 0;
    s.loop((dt) => {
      T += dt * s.p.speed; const c = p.wipe(), A = hex(s.p.near), B = hex(s.p.far);
      for (let i = N - 1; i >= 0; i--) { const z = i / N, q = 1.05 - z * 0.45, a = 0.62 * Math.cos((TAU * T * (18 - i * 0.62)) / 26), L = 118 - i * 3.4, y0 = -66 + i * 1.1, x = Math.sin(a) * L * q, y = y0 + Math.cos(a) * L * q; wire(c, \`rgba(255,255,255,\${0.32 - z * 0.2})\`, 0.8, 0, y0, x, y); const col = A.map((v, k) => Math.round(v + (B[k] - v) * z)), r = 7.4 * q; disc(c, x, y, r, \`rgb(\${col.map((v) => Math.round(v * (1 - z * 0.45))).join()})\`); oval(c, x - r * 0.32, y - r * 0.4, r * 0.28, r * 0.18, '#ffffffb0', -0.6); }
      pill(c, 0, -67, 34, 5, 2.5, '#fff3df'); return true;
    });
  },
});
`;export{e as default};