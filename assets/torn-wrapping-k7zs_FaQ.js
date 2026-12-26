var e=`import { clamp, color, disc, element, range, reveal, tint } from 'tachyscope';

export default element({
  id: 'torn-wrapping', kind: 'reveal', name: 'Torn wrapping', line: 'Printed paper ripped down the middle, with the white core showing along the tear.', paper: '#0b6b62',
  sample: '<section style="background:#fff3df;color:#5b1018;padding:32px 34px;width:250px;border-radius:10px"><h3 style="font:400 34px/1 Shrikhand,Georgia,serif;margin:0 0 10px">For you</h3><p style="margin:0;font-weight:600">It is a jumper. Act surprised.</p></section>',
  params: { paper: color('#c3202f', 'Paper'), print: color('#ffd45c', 'Print'), time: range(1.7, 0.5, 5, 'Time', 'Seconds to open.', 's') },
  setup(s) {
    const p = s.pen({ pad: 60 }), N = 34; let J = Array.from({ length: N + 1 }, () => [s.rnd() - 0.5, s.rnd()]);
    return reveal(s, () => s.p.time, (u, dt) => {
      const c = p.wipe(); if (u >= 1) return; if (u === 0 && dt > 0.04) J = J.map(() => [s.rnd() - 0.5, s.rnd()]); const W = s.w / 2 + 4, H = s.h / 2 + 4, rip = clamp(u / 0.42, 0, 1), go = clamp((u - 0.3) / 0.7, 0, 1) ** 2, X = (i: number) => J[i][0] * 20 + Math.sin(i * 0.5) * 16, Y = (i: number) => -H + (i / N) * H * 2, open = (i: number) => clamp(rip * 1.25 - i / N, 0, 1) * 13;
      for (const q of [-1, 1]) { c.save(); c.translate(q * go * (W * 1.5 + 40), go * go * 90); c.rotate(q * go * 0.5); c.shadowColor = '#0006'; c.shadowBlur = 14; c.shadowOffsetY = 5; const path = (o: number) => { c.beginPath(); c.moveTo(q * W, -H); for (let i = 0; i <= N; i++) c.lineTo(X(i) + q * (open(i) + o * (0.4 + J[i][1])), Y(i)); c.lineTo(q * W, H); c.closePath(); }; path(0); c.fillStyle = '#fffaf0'; c.fill(); c.shadowColor = '#0000'; path(rip > 0 ? 7 * clamp(rip * 3, 0, 1) : 0); c.fillStyle = s.p.paper; c.fill(); c.clip(); for (let y = -7; y < 8; y++) for (let x = -9; x < 10; x++) { const a = x * 34 + (y % 2 ? 17 : 0), b = y * 30; if ((x + y) % 2) { c.fillStyle = s.p.print; c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 3 : 7.4, g = k * 0.628; c.lineTo(a + Math.sin(g) * r, b - Math.cos(g) * r); } c.fill(); } else disc(c, a, b, 2.2, tint(s.p.paper, 0.35)); } const g = c.createLinearGradient(q * 60, 0, 0, 0); g.addColorStop(0, '#0000'); g.addColorStop(1, \`rgba(0,0,0,\${(0.28 * rip).toFixed(2)})\`); c.fillStyle = g; c.fillRect(-W, -H, W * 2, H * 2); c.restore(); }
    });
  },
});
`;export{e as default};