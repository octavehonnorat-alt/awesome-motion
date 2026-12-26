var e=`import { at, clamp, color, easeInOut, element, pill, tint, wire } from 'tachyscope';

export default element({
  id: 'paint-roller', kind: 'button', name: 'Paint roller', line: 'A roller runs across on hover and leaves a wet coat. Leave, and it paints it back.', paper: '#dfe3ea',
  sample: '<button type="button">New coat</button>',
  params: { wall: color('#ffffff', 'Wall'), paint: color('#ff5a4a', 'Paint'), ink: color('#25408f', 'Label') },
  setup(s) {
    s.css('&{color:var(--ink);font-weight:800;line-height:1;padding:1.5em 2.7em;transition:transform .15s}&:active{transform:scale(.97)}& .ts-twin{color:#fff}');
    const pen = s.pen({ pad: 44, under: true }), top = s.pen({ pad: 44 }), twin = s.twin(), rough = Array.from({ length: 30 }, () => s.rnd()); s.label(); let f = 0, go = 0, spin = 0; s.press((w) => { if (w === 'over') go = 1; if (w === 'out') go = 0; });
    s.loop((dt) => {
      const old = f; f = go ? Math.min(1, f + dt * 2.3) : Math.max(0, f - dt * 2.3); if (s.calm) f = go; const e = easeInOut(f), W = s.w / 2, H = s.h / 2, c = pen.wipe(), x = -W - 14 + e * (W * 2 + 28), moving = f > 0 && f < 1; spin += (f - old) * 34;
      pill(c, 0, 4, W * 2, H * 2, 6, '#8b93a555'); pill(c, 0, 0, W * 2, H * 2, 6, s.p.wall); c.save(); c.beginPath(); c.roundRect(-W, -H, W * 2, H * 2, 6); c.clip(); c.fillStyle = s.p.paint; c.beginPath(); c.moveTo(-W - 20, -H); for (let i = 0; i < 30; i++) c.lineTo(x - (moving ? rough[i] * 2 : 0), -H + (i / 29) * H * 2); c.lineTo(-W - 20, H); c.fill(); for (let i = 0; i < 6; i++) { c.globalAlpha = 0.16; wire(c, i % 2 ? '#fff' : tint(s.p.paint, -0.4), 1.6, -W, -H + (i + 0.7) * (H / 3), x - 10 - rough[i] * 40, -H + (i + 0.7) * (H / 3)); } c.globalAlpha = 1; c.restore();
      const d = top.wipe(); if (moving) at(d, x, 0, 0, () => { wire(d, '#8b93a5', 3.4, 0, H + 6, 0, H + 15, 24, H + 15, 24, H + 24); wire(d, '#c3202f', 8, 24, H + 28, 24, H + 42); pill(d, 0, 2, 22, H * 2 + 12, 5, tint(s.p.paint, -0.35)); pill(d, 0, 0, 22, H * 2 + 12, 5, tint(s.p.paint, -0.08)); d.save(); d.beginPath(); d.roundRect(-11, -H - 6, 22, H * 2 + 12, 5); d.clip(); for (let i = 0; i < 5; i++) { const q = ((i * 6 + spin * 6) % 30 + 30) % 30 - 15; wire(d, '#ffffff30', 2, q, -H - 6, q - 3, H + 6); } d.restore(); pill(d, -4, 0, 4, H * 2 + 4, 2, '#ffffff50'); });
      twin.style.clipPath = \`inset(0 \${clamp(100 - ((x + W) / (W * 2)) * 100, 0, 100).toFixed(1)}% 0 0)\`; return moving || (go ? f < 1 : f > 0);
    });
  },
});
`;export{e as default};