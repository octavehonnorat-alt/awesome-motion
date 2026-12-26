var e=`import { arc, clamp, color, element, pill, range, tint, wire, words } from 'tachyscope';

export default element({
  id: 'hold-to-fill', kind: 'button', name: 'Hold to fill', line: 'Keep it pressed and it fills to the brim. Let go too early and it drains.', paper: '#0b6b62',
  sample: '<button type="button">Hold to confirm</button>',
  params: { glass: color('#fff3df', 'Glass'), liquid: color('#ff5a4a', 'Liquid'), seconds: range(1.1, 0.4, 3, 'Time', 'How long to hold.', 's'), done: words('Confirmed', 'Answer') },
  setup(s) {
    s.css('&{color:#0b3a35;font-weight:800;line-height:1;padding:1.5em 2.4em;transition:transform .2s cubic-bezier(.2,1.8,.4,1)}&:active{transform:scale(.96)}& .ts-twin{color:#fff}');
    const pen = s.pen({ pad: 16, under: true }), label = s.label(), twin = s.twin(), slosh = s.spring(0, 60, 3); let f = 0, t = 0, done = 0; const bub = Array.from({ length: 9 }, () => [s.rnd(), s.rnd(), 0.5 + s.rnd()]);
    s.press((w) => { if (w === 'down') s.to(slosh, 0, 26); if (w === 'up') s.to(slosh, 0, -18); });
    s.loop((dt) => {
      t += dt; if (done) { if ((done -= dt) <= 0) { done = 0; s.swap(label); twin.textContent = s.text; } } else { f = clamp(f + (s.down ? dt / s.p.seconds : -dt * 1.6), 0, 1.12); if (s.calm && s.down) f = 1.12; if (f >= 1.12) { done = 1.9; s.swap(label, s.p.done); twin.textContent = s.p.done; s.fire(); s.to(slosh, 0, 40); } }
      const c = pen.wipe(), W = s.w / 2, H = s.h / 2, level = done ? 1.12 : f, top = H - level * H * 2, A = Math.sin(Math.min(1, level) * Math.PI) * 3 + Math.abs(slosh.x) * 0.5;
      pill(c, 0, 5, W * 2, H * 2, H, '#03312c80'); pill(c, 0, 0, W * 2, H * 2, H, s.p.glass); c.save(); c.beginPath(); c.roundRect(-W, -H, W * 2, H * 2, H); c.clip();
      if (level > 0) { for (const [o, k] of [[1.7, 0.3], [0, 0]]) { c.fillStyle = tint(s.p.liquid, k); c.beginPath(); c.moveTo(-W, H + 2); for (let x = -W; x <= W + 6; x += 6) c.lineTo(x, top + A * Math.sin(x * 0.045 + t * 7 + o) + (slosh.x * x) / W - k * 8); c.lineTo(W, H + 2); c.fill(); } for (const [x, y, r] of bub) { const q = (y + t * 0.7 * r) % 1; if (H - q * level * 2 * H > top + 3) arc(c, (x * 2 - 1) * W * 0.9 + 2 * Math.sin(t * 5 + y * 9), H - q * level * 2 * H, 1.3 + r, 0, 7, '#ffffff90', 1); } }
      c.restore(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.roundRect(-W + 1, -H + 1, W * 2 - 2, H * 2 - 2, H); c.stroke(); wire(c, '#ffffffc0', 3, -W + H * 0.9, -H + 7, W * 0.2, -H + 7);
      twin.style.clipPath = \`inset(\${clamp(((top + H) / (H * 2)) * 100, 0, 100).toFixed(1)}% 0 0 0)\`; return s.down || f > 0 || done > 0;
    });
  },
});
`;export{e as default};