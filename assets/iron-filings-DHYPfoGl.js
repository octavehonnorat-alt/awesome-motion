var e=`import { TAU, clamp, color, element, range } from 'tachyscope';

export default element({
  id: 'iron-filings', kind: 'button', name: 'Iron filings', line: 'Your pointer is a magnet. The filings around the edge show its field.', paper: '#f6efe2',
  sample: '<button type="button">Attract</button>',
  params: { iron: color('#2b2a33', 'Filings'), pole: color('#c3202f', 'Near the pole'), pull: range(1, 0.2, 2, 'Pull', 'Strength of the magnet.') },
  setup(s) {
    s.css('&{color:var(--iron);font-weight:800;line-height:1;padding:1.7em 2.9em}&:active{transform:scale(.98)}');
    const pen = s.pen({ pad: 26 }), pull = s.spring(0, 120, 14), hit = s.spring(0, 200, 9); let bits: { u: number; o: number; l: number; a: number; r: number }[] = Array.from({ length: 520 }, () => ({ u: s.rnd(), o: (s.rnd() + s.rnd() + s.rnd()) / 1.5 - 1, l: 4 + s.rnd() * 5, a: s.rnd() * TAU, r: s.rnd() }));
    s.press((w) => { if (w === 'over') s.to(pull, 1); if (w === 'out') s.to(pull, 0); if (w === 'down') s.to(hit, 0, 14); }); let mx = 0, my = 0;
    s.loop((dt) => {
      const c = pen.wipe(), W = s.w / 2 - 6, H = s.h / 2 - 6, P = 4 * (W + H), k = Math.min(1, dt * 14); if (s.over) { mx += (s.x * s.w * 0.5 - mx) * k; my += (s.y * s.h * 0.5 - my) * k; } let moving = 0; c.lineCap = 'round';
      for (const near of [0, 1]) { c.beginPath(); for (const b of bits) {
        let d = b.u * P, x, y, t; if (d < 2 * W) { x = -W + d; y = -H; t = 0; } else if ((d -= 2 * W) < 2 * H) { x = W; y = -H + d; t = Math.PI / 2; } else if ((d -= 2 * H) < 2 * W) { x = W - d; y = H; t = 0; } else { x = -W; y = H - (d - 2 * W); t = Math.PI / 2; }
        const th = 7 + 3 * Math.sin(b.u * 40), nx = t ? Math.sign(x) : 0, ny = t ? 0 : Math.sign(y); x += nx * b.o * th; y += ny * b.o * th; const dx = x - mx, dy = y - my, r = Math.hypot(dx, dy) + 1, g = clamp((70 * s.p.pull) / r, 0, 1) ** 1.5 * pull.x, q = Math.min(1, g * 1.1) * 7; x -= (dx / r) * q * (0.5 + b.r); y -= (dy / r) * q * (0.5 + b.r);
        const la = Math.atan2(dy, dx), field = 2 * la - 0.5, rest = t + (b.r - 0.5) * 1.5, want = rest + Math.atan2(Math.sin(2 * (field - rest)), Math.cos(2 * (field - rest))) * 0.5 * Math.min(1, g * 2.4); if (!near) { let e = want - b.a; e = Math.atan2(Math.sin(2 * e), Math.cos(2 * e)) / 2; b.a += e * Math.min(1, dt * 16); moving = Math.max(moving, Math.abs(e)); }
        if ((g > 0.55 ? 1 : 0) !== near) continue; const j = hit.x * (b.r - 0.5) * 9, C = (Math.cos(b.a) * b.l) / 2, Z = (Math.sin(b.a) * b.l) / 2; c.moveTo(x - C, y - Z + j); c.lineTo(x + C, y + Z + j); } c.strokeStyle = near ? s.p.pole : s.p.iron; c.lineWidth = 1.35; c.stroke(); }
      return s.over || moving > 0.01;
    });
  },
});
`;export{e as default};