var e=`import { clamp, color, disc, element, range } from 'tachyscope';

export default element({
  id: 'plucked-link', kind: 'button', name: 'Plucked link', line: 'The underline is a guitar string. Run across it.', paper: '#fff3df',
  sample: '<a href="#top">Read the whole story</a>',
  params: { string: color('#c3202f', 'String'), ink: color('#2b2430', 'Text'), ring: range(1, 0.3, 3, 'Ring', 'How long it rings.') },
  setup(s) {
    s.css('&{color:var(--ink);font-weight:700;display:inline-block;padding-bottom:.18em;font-size:1.35em}');
    const pen = s.pen({ pad: 18 }), a = [0, 0, 0, 0, 0]; let grab = 0, gx = 0, last = 0; const pluck = (x: number, k: number) => { const u = clamp((x + 1) / 2, 0.06, 0.94); for (let i = 0; i < 5; i++) a[i] += (k * Math.sin((i + 1) * Math.PI * u)) / (i + 1); s.wake(); };
    s.press((w) => { const y = s.y; if (w === 'move') { gx = s.x; if (y > 0.35) grab = clamp((y - 0.7) * 14, -9, 11); else if (grab) { pluck(gx, -grab * 1.3); grab = 0; } } if (w === 'out') { pluck(gx, grab ? -grab * 1.6 : (last < 0 ? 5 : 3)); grab = 0; } if (w === 'over') pluck(s.x, s.y > 0 ? -5 : 4); last = y; }); s.on('click', () => pluck(s.x, 12));
    s.loop((dt, t) => {
      const c = pen.wipe(), W = s.w / 2, Y = s.h / 2 - 1; let e = 0; for (let i = 0; i < 5; i++) { a[i] *= Math.exp((-dt * (2.1 + i * 1.3)) / s.p.ring); e += Math.abs(a[i]); }
      const wave = (x: number, q: number) => { const u = (x + W) / (W * 2); let y = 0; for (let i = 0; i < 5; i++) y += a[i] * Math.sin((i + 1) * Math.PI * u) * Math.cos(q * (i + 1) * 46); const g = (gx + 1) / 2; return y + grab * (u < g ? u / g : (1 - u) / (1 - g)); };
      for (const [o, al] of e > 0.4 ? [[0.009, 0.25], [0.018, 0.16], [0, 1]] : [[0, 1]]) { c.globalAlpha = al; c.strokeStyle = s.p.string; c.lineWidth = 2.2; c.lineCap = 'round'; c.beginPath(); for (let x = -W; x <= W; x += 3) c.lineTo(x, Y + wave(x, t - o)); c.lineTo(W, Y); c.stroke(); } c.globalAlpha = 1; disc(c, -W, Y, 2.8, s.p.string); disc(c, W, Y, 2.8, s.p.string); return e > 0.05 || grab !== 0;
    });
  },
});
`;export{e as default};