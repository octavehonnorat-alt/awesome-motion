var e=`import { arc, color, element, range, reveal, tint } from 'tachyscope';

export default element({
  id: 'unrolled-poster', kind: 'reveal', name: 'Unrolled poster', line: 'Comes in rolled up, opens downwards, and the bottom edge curls back once before it gives in.', paper: '#c9b6e4',
  sample: '<section style="background:#0f8a7e;color:#fff3df;padding:32px 34px;width:250px;border-radius:10px"><h3 style="font:400 34px/1 Shrikhand,Georgia,serif;margin:0 0 10px">Saturday</h3><p style="margin:0;font-weight:600">Doors at eight, band at nine, bed at three.</p></section>',
  params: { back: color('#fff3df', 'Back of the paper'), time: range(1.6, 0.4, 5, 'Time', 'Seconds to unroll.', 's') },
  setup(s) {
    const p = s.pen({ pad: 26 }); const old = s.el.style.clipPath; s.onDispose(() => { s.el.style.clipPath = old; });
    return reveal(s, () => s.p.time, (u) => {
      const c = p.wipe(); if (u >= 1) { s.el.style.clipPath = old; return; } const k = u < 0.72 ? 1 - (1 - u / 0.72) ** 2.4 : 1 - 0.1 * Math.sin(((u - 0.72) / 0.28) * Math.PI) * (1 - (u - 0.72) / 0.28), H = s.h, y = -H / 2 + H * k, r = 3 + 13 * Math.sqrt(Math.max(0, 1 - k)); s.el.style.clipPath = \`inset(-26px -26px \${(H * (1 - k) - r).toFixed(1)}px -26px)\`; c.clearRect(-s.w, y, s.w * 2, H); const W = s.w + 8, g = c.createLinearGradient(0, y - r, 0, y + r); g.addColorStop(0, tint(s.p.back, -0.1)); g.addColorStop(0.35, tint(s.p.back, 0.4)); g.addColorStop(1, tint(s.p.back, -0.4)); const sh = c.createLinearGradient(0, y - r - 22, 0, y - r); sh.addColorStop(0, '#0000'); sh.addColorStop(1, '#0004'); c.fillStyle = sh; c.fillRect(-s.w / 2, y - r - 22, s.w, 22); c.fillStyle = g; c.beginPath(); c.roundRect(-W / 2, y - r, W, r * 2, r); c.fill(); for (const q of [-1, 1]) for (let i = 0; i < 3; i++) arc(c, q * (W / 2 - r * 0.5), y, Math.max(0.5, r * (0.72 - i * 0.24)), 0, 7, tint(s.p.back, -0.45), 1);
    }, 0.45);
  },
});
`;export{e as default};