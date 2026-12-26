var e=`import { at, clamp, color, disc, easeInOut, element, pill, poly, tint, wire, words } from 'tachyscope';

export default element({
  id: 'send-plane', kind: 'button', name: 'Send', line: 'The button folds itself into a paper plane and leaves.', paper: '#ffd45c',
  sample: '<button type="button">Send</button>',
  params: { face: color('#25408f', 'Face'), ink: color('#ffffff', 'Label'), done: words('Sent', 'Answer', 'Word shown once it has left.') },
  setup(s) {
    s.css('&{color:var(--ink);font-weight:800;line-height:1;padding:1.35em 2.6em}& .ts-label{display:inline-block;transition:opacity .15s,transform .3s cubic-bezier(.2,1.6,.4,1)}');
    const pen = s.pen({ pad: 130, under: true }), label = s.label(), press = s.spring(0, 700, 30); let t = -1, back = 0;
    s.press((w) => { if (w === 'down') s.to(press, 1); if (w === 'up') s.to(press, 0); });
    s.on('click', () => { if (t >= 0) return; t = 0; label.style.opacity = '0'; label.style.transform = 'scale(.8)'; s.after(1500, () => { s.swap(label, s.p.done); label.style.opacity = label.style.transform = ''; s.fire(); }); s.after(3200, () => s.swap(label)); s.wake(); });
    s.loop((dt) => {
      const c = pen.wipe(), W = s.w / 2, H = s.h / 2, F = s.p.face; if (t >= 0) t += dt;
      const slab = (k: number, y: number) => { pill(c, 0, y + 5, W * 2 * k, H * 2 * k, 7, tint(F, -0.4)); pill(c, 0, y + press.x * 4, W * 2 * k, H * 2 * k, 7, F); };
      if (t < 0) slab(1, 0); else {
        const f = easeInOut(clamp(t / 0.42, 0, 1)), u = clamp((t - 0.42) / 0.95, 0, 1), m = (a: number, b: number) => a + (b - a) * f, e = u * u * (1.8 - 0.8 * u), q = -0.6 + e * 6.6;
        const x = u ? -26 * Math.sin(Math.min(1, u * 5) * Math.PI) + e * (W + 110) : 0, y = u ? -46 * Math.sin(e * 5.2) * e - e * 70 : 0, a = u ? clamp(Math.sin(e * 5.2 + 0.4) * -0.75 * Math.min(1, u * 6), -1, 1) : 0; void q;
        c.globalAlpha = 1 - clamp((u - 0.82) / 0.18, 0, 1); if (u > 0.02) for (let i = 1; i < 6; i++) { const z = Math.max(0, u - i * 0.035), g = z * z * (1.8 - 0.8 * z); c.globalAlpha *= 0.72; disc(c, g * (W + 110) - 26, -46 * Math.sin(g * 5.2) * g - g * 70, 2.2, F); } c.globalAlpha = 1 - clamp((u - 0.82) / 0.18, 0, 1);
        at(c, x, y, a, () => { poly(c, tint(F, -0.3), m(-W, -28), m(H, 15), m(W, 30), m(H, 0), m(W, 30), 0, m(-W, -19), 0); poly(c, tint(F, 0.12), m(-W, -28), m(-H, -21), m(W, 30), m(-H, 0), m(W, 30), 0, m(-W, -17), m(0, 3)); if (f > 0.5) wire(c, tint(F, -0.45), 1.2, 28, 0, -17, 2); });
        c.globalAlpha = 1; if (t > 1.45) { const k = clamp((t - 1.45) / 0.35, 0, 1), z = 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2; slab(z, 0); if (k === 1) { t = -1; back = 0; } }
      }
      return t >= 0 || back > 0;
    });
  },
});
`;export{e as default};