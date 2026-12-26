var e=`import { arc, at, clamp, color, disc, easeInOut, element, pill, poly, tint, wire, words } from 'tachyscope';

export default element({
  id: 'envelope', kind: 'button', name: 'Envelope', line: 'The flap opens, a letter slips in, and wax closes it.', paper: '#0b6b62',
  sample: '<button type="button">Subscribe</button>',
  params: { paper: color('#ffe2c4', 'Envelope'), letter: color('#ffffff', 'Letter'), wax: color('#c3202f', 'Wax'), done: words('Posted', 'Answer') },
  setup(s) {
    s.css('&{color:#5b1018;font-weight:800;line-height:1;padding:3.1em 3.4em 1.25em}& .ts-label{display:inline-block;position:relative;top:.45em;transition:opacity .2s}');
    const pen = s.pen({ pad: 90, under: true }), label = s.label(), flap = s.spring(0, 130, 13), seal = s.spring(0, 420, 15); let t = -1; s.press((w) => { if (t >= 0) return; if (w === 'over') s.to(flap, 0.16); if (w === 'out') s.to(flap, 0); });
    s.on('click', () => { if (t >= 0) return; t = 0; s.to(seal, 0); s.to(flap, 1); s.after(900, () => s.to(flap, 0)); s.after(1220, () => { s.to(seal, 1, 6); s.swap(label, s.p.done); s.fire(); }); s.after(3600, () => { s.to(seal, 0); s.swap(label); t = -1; }); s.wake(); });
    s.loop((dt) => {
      if (t >= 0) t += dt; const c = pen.wipe(), W = s.w / 2, H = s.h / 2, P = s.p.paper, f = flap.x, y = H * 0.06 - f * H * 1.6, bump = seal.x * 0; pill(c, 0, 7, W * 2, H * 2, 5, '#03312c66'); pill(c, 0, bump, W * 2, H * 2, 5, tint(P, -0.22));
      if (f > 0.5) poly(c, tint(P, -0.12), -W + 2, -H + 2, W - 2, -H + 2, 0, -H + (y + H)); if (t >= 0.28 && t < 1.05) { const u = easeInOut(clamp((t - 0.28) / 0.55, 0, 1)), L = -H - 78 + u * (78 + 9); pill(c, 0, L + H, W * 2 - 26, H * 2 - 12, 3, tint(s.p.letter, -0.08)); pill(c, 0, L + H - 1.5, W * 2 - 26, H * 2 - 12, 3, s.p.letter); for (let i = 0; i < 4; i++) wire(c, '#25408f55', 2, -W + 32, L + 16 + i * 9, (i === 3 ? 0 : W - 32) + (i % 2) * -12, L + 16 + i * 9); }
      c.save(); c.beginPath(); c.roundRect(-W, -H, W * 2, H * 2, 5); c.clip(); poly(c, tint(P, -0.07), -W, -H, 0, H * 0.32, -W, H); poly(c, tint(P, -0.07), W, -H, 0, H * 0.32, W, H); c.shadowColor = '#5b101840'; c.shadowBlur = 8; poly(c, P, -W - 4, H + 4, 0, -H * 0.02, W + 4, H + 4); c.shadowBlur = 0; c.restore();
      if (f <= 0.5) { c.shadowColor = '#5b101850'; c.shadowBlur = 7; c.shadowOffsetY = 4; poly(c, tint(P, 0.25 - f * 0.3), -W + 1, -H + 1, W - 1, -H + 1, 0, y); c.shadowColor = '#0000'; c.shadowBlur = c.shadowOffsetY = 0; }
      if (seal.x > 0.02) at(c, 0, y - 5, 0.3, () => { const w = s.p.wax; for (let i = 0; i < 9; i++) disc(c, Math.cos(i * 0.7) * 9.6 + 0.8, Math.sin(i * 0.7) * 9.6 + 1.6, 4.2, tint(w, -0.3)); for (let i = 0; i < 9; i++) disc(c, Math.cos(i * 0.7) * 9.6, Math.sin(i * 0.7) * 9.6, 4, w); disc(c, 0, 0, 10, w); arc(c, 0, 0, 7, 0, 7, tint(w, -0.25), 1.6); arc(c, 0, 0, 9.6, 3.4, 4.8, '#ffffff80', 1.8); wire(c, tint(w, -0.28), 2, -3, 0, -0.6, 3, 3.6, -3); }, seal.x); label.style.opacity = t > 0.1 && t < 1.2 ? '0' : ''; return t >= 0 && t < 1.8;
    });
  },
});
`;export{e as default};