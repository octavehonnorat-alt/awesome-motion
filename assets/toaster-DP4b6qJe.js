var e=`import { blend, at, clamp, color, disc, easeInOut, element, oval, pill, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'toaster', kind: 'loader', name: 'Toaster', line: 'Two slices go down pale and come up golden.', paper: '#8fc9c0', sample: '<div></div>',
  params: { body: color('#c3202f', 'Toaster'), bread: color('#f3cf94', 'Bread'), speed },
  setup(s) {
    const p = s.picture(200, 160), loaf = new Path2D('M-20 24V-10C-30-14-28-30-10-30H10C28-30 30-14 20-10V24Z'); let T = 0;
    s.loop((dt, t) => {
      T = (T + dt * s.p.speed) % 4.2; const c = p.wipe(), hot = clamp((T - 0.5) / 2.4, 0, 1), up = T > 3 ? T - 3 : 0, y = T < 0.5 ? -20 + 44 * easeInOut(T / 0.5) : up ? 24 - (up < 0.62 ? 4 * 66 * (up / 0.62) * (1 - (up / 0.62) * 0.78) * 0.62 : 38 + 6 * Math.exp(-(up - 0.62) * 6) * Math.cos((up - 0.62) * 20)) : 24, done = T > 3 || T < 0.05, shake = T > 0.5 && T < 3 ? Math.sin(t * 60) * 0.35 * hot : 0;
      oval(c, 0, 72, 74, 5, '#0f3f3a33'); for (const x of [-46, 46]) pill(c, x, 69, 18, 8, 3, '#3a4157');
      for (const x of [-25, 25]) at(c, x + shake, y + 2, up ? Math.sin(up * 5 + x) * 0.05 : 0, () => { const k = done ? 1 : hot; c.fillStyle = '#9b5a22'; c.fill(loaf); at(c, 0, 0, 0, () => { c.fillStyle = blend(s.p.bread, '#c97a2c', 0.62 * k); c.fill(loaf); }, 0.87); if (k > 0.3) { c.globalAlpha = (k - 0.3) * 0.5; wire(c, '#8a4a17', 3, -8, -16, -8, 14); wire(c, '#8a4a17', 3, 0, -18, 0, 14); wire(c, '#8a4a17', 3, 8, -16, 8, 14); c.globalAlpha = 1; } });
      const b = s.p.body; c.save(); c.translate(shake, 0); pill(c, 0, 36, 136, 66, 18, tint(b, -0.3)); pill(c, 0, 33, 136, 64, 18, b); pill(c, 0, 4.4, 112, 6, 3, '#3a0a10'); const g = c.createLinearGradient(0, 0, 0, 12); g.addColorStop(0, \`rgba(255,140,50,\${0.9 * hot * (up ? Math.max(0, 1 - up * 3) : 1)})\`); g.addColorStop(1, '#ff8c3200'); c.fillStyle = g; c.fillRect(-54, 1, 108, 5); pill(c, -8, 14, 96, 4, 2, '#ffffff50');
      const ly = T < 0.5 ? 18 + 28 * easeInOut(T / 0.5) : up ? 46 - 28 * Math.min(1, up * 9) : 46; pill(c, 68, 34, 5, 40, 2, '#3a0a10'); pill(c, 73, ly, 16, 9, 4, '#fff3df'); disc(c, -40, 42, 9, tint(b, -0.35)); disc(c, -40, 41, 8, '#fff3df'); wire(c, '#5b1018', 2, -40, 41, -40 + 6 * Math.sin(hot * 5 - 2.4), 41 - 6 * Math.cos(hot * 5 - 2.4)); disc(c, -18, 42, 3, T > 0.5 && T < 3 ? '#ffd45c' : tint(b, -0.4)); c.restore(); return true;
    });
  },
});
`;export{e as default};