var e=`import { TAU, at, clamp, color, easeInOut, easeOut, element, oval, poly, tint, wire } from 'tachyscope';

export default element({
  id: 'crumple', kind: 'button', name: 'Crumple', line: 'Screwed up into a ball and thrown in the bin. A fresh one unfolds.', paper: '#a9c9dc',
  sample: '<button type="button">Discard</button>',
  params: { paper: color('#fff6e6', 'Paper'), ink: color('#5b1018', 'Label'), bin: color('#c3202f', 'Bin') },
  setup(s) {
    s.css('&{color:var(--ink);font-weight:800;line-height:1;padding:1.35em 2.4em;transition:transform .15s}&:active{transform:scale(.97)}& .ts-label{display:inline-block;transition:opacity .16s,transform .2s}');
    const pen = s.pen({ pad: 120, under: true }), label = s.label(), N = 44, R = Array.from({ length: N }, () => 0.85 + s.rnd() * 0.24), folds = Array.from({ length: 13 }, () => [s.rnd() * TAU, s.rnd() * TAU, s.rnd(), s.rnd()]); let t = -1;
    s.on('click', () => { if (t >= 0) return; t = 0; label.style.opacity = '0'; label.style.transform = 'scale(.5) rotate(-8deg)'; s.after(1900, () => { label.style.opacity = label.style.transform = ''; s.fire(); }); s.wake(); });
    s.loop((dt) => {
      const c = pen.wipe(), W = s.w / 2, H = s.h / 2, P = s.p.paper; if (t >= 0) t += dt;
      const f = t < 0 ? 0 : t < 1.6 ? easeInOut(clamp(t / 0.34, 0, 1)) : 1 - easeOut(clamp((t - 1.6) / 0.4, 0, 1)), u = clamp((t - 0.42) / 0.62, 0, 1), fall = t > 0.42 && t < 1.6, bx = W * 0.55 + 26, by = H + 62, x = fall ? bx * u : 0, y = fall ? -4 * 74 * u * (1 - u) + by * u * u : 0, gone = t > 1.02 && t < 1.6, spin = fall ? u * 5 : 0;
      const bin = t < 0.2 ? 0 : t < 1.5 ? easeOut(clamp((t - 0.2) / 0.22, 0, 1)) : 1 - clamp((t - 1.5) / 0.25, 0, 1), hit = t > 1.02 ? 5 * Math.exp(-(t - 1.02) * 9) * Math.sin((t - 1.02) * 40) : 0, B = (front: boolean) => { if (bin <= 0) return; at(c, bx, by + 24, hit * 0.02, () => { if (!front) { oval(c, 0, -22, 21, 5, tint(s.p.bin, -0.5)); return; } c.fillStyle = s.p.bin; c.beginPath(); c.moveTo(-21, -22); c.quadraticCurveTo(0, -14, 21, -22); c.lineTo(16, 20); c.quadraticCurveTo(0, 25, -16, 20); c.fill(); for (const q of [-9, 0, 9]) wire(c, tint(s.p.bin, -0.25), 2, q, -12, q * 0.8, 15); }, bin, bin); };
      B(false);
      if (!gone) at(c, x, y, spin, () => {
        const pts: number[] = []; for (let i = 0; i < N; i++) { const a = (i / N) * TAU - Math.PI * 0.75, C = Math.cos(a), Z = Math.sin(a), k = 1 / Math.max(Math.abs(C), Math.abs(Z)), r = 17 * R[i], w = Math.sin(f * Math.PI) * 9 * (R[i] - 0.95); pts.push(C * k * W * (1 - f) + C * (r + w) * f, Z * k * H * (1 - f) + Z * (r + w) * f); }
        c.save(); c.translate(0, 4 + f * 3); poly(c, '#24465a33', ...pts); c.restore(); poly(c, P, ...pts); if (f > 0.02) { c.save(); c.beginPath(); for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.clip(); const X = W * (1 - f) + 18 * f, Y = H * (1 - f) + 18 * f; c.globalAlpha = Math.min(1, f * 2); for (const [a, b, r, q] of folds) poly(c, q > 0.5 ? '#ffffffb0' : tint(P, -0.1 - r * 0.2), Math.cos(a) * X, Math.sin(a) * Y, Math.cos(b) * X * r, Math.sin(b) * Y * r, Math.cos(a + 1.1) * X * q, Math.sin(a + 1.1) * Y); c.restore(); c.globalAlpha = 1; }
      });
      B(true); if (t > 2.05) t = -1; return t >= 0;
    });
  },
});
`;export{e as default};