var e=`import { TAU, at, clamp, color, easeInOut, element, speed, tint } from 'tachyscope';

export default element({
  id: 'slinky', kind: 'loader', name: 'Slinky', line: 'Walks down the stairs forever. The stairs do not mind.', paper: '#ffc7d1', sample: '<div></div>',
  params: { one: color('#25408f', 'Spring'), two: color('#ff5a4a', 'Other end'), stair: color('#fff3df', 'Stairs'), speed },
  setup(s) {
    const p = s.picture(); let T = 0;
    s.loop((dt) => {
      T += dt * s.p.speed * 1.05; const c = p.wipe(), u = T % 1, W = 46, H = 22, e = easeInOut(u), n = 26, ox = -e * W, oy = -e * H;
      c.save(); c.beginPath(); c.roundRect(-96, -68, 192, 136, 10); c.clip(); for (let i = -3; i < 5; i++) { const x = i * W - 12 + ox, y = i * H + 12 + oy; c.fillStyle = tint(s.p.stair, -0.16 - 0.04 * (i & 1)); c.fillRect(x - W / 2, y, W + 90, 100); c.fillStyle = s.p.stair; c.fillRect(x - W / 2, y, W + 90, 6); }
      const a = clamp(u / 0.62, 0, 1), b = clamp((u - 0.38) / 0.62, 0, 1), sx = -12 + ox, sy = 11 + oy;
      for (let i = 0; i <= n; i++) { const f = i / n, top = (n - i) * 0.95, lead = f; const g = clamp((lead * 0.0 + a * 1.35 - (1 - f) * 0.35) / 1, 0, 1), k = clamp(b * 1.3 - (1 - f) * 0.3 + (f - 1) * 0.0, 0, 1), m = clamp(g * (0.35 + 0.65 * f) + k * (0.65 - 0.65 * f), 0, 1), q = m * Math.PI; const x = sx + (W / 2) * (1 - Math.cos(q)), h0 = 2 + (i * 0.95), h1 = 2 + top * 1, y = sy - (h0 * (1 - m) + h1 * m) + m * H - Math.sin(q) * (22 + 13 * f), tilt = q; at(c, x, y, tilt, () => { c.strokeStyle = i % 2 ? tint(i > n / 2 ? s.p.two : s.p.one, 0.16) : i > n / 2 ? s.p.two : s.p.one; c.lineWidth = 1.7; c.beginPath(); c.ellipse(0, 0, 15, 4.4, 0, 0, TAU); c.stroke(); }); }
      c.restore(); return true;
    });
  },
});
`;export{e as default};