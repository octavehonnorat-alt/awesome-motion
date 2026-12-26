var e=`import { at, clamp, color, element, oval, poly, tint } from 'tachyscope';

export default element({
  id: 'heart-balloon', kind: 'button', name: 'Heart balloon', line: 'Each like blows up a heart and lets it go.', paper: '#ffc7d1',
  sample: '<button type="button">Like <b>128</b></button>',
  params: { heart: color('#e0304a', 'Heart'), face: color('#ffffff', 'Face'), ink: color('#5b1018', 'Label') },
  setup(s) {
    s.css('&{color:var(--ink);font-weight:800;line-height:1;padding:1.25em 1.9em 1.25em 4.1em;background:var(--face);border-radius:99em;box-shadow:0 6px 0 #e79aab,0 14px 22px #b0425a33;transition:transform .12s,box-shadow .12s}&:active{transform:translateY(4px);box-shadow:0 2px 0 #e79aab,0 6px 10px #b0425a33}& b{display:inline-block;font-variant-numeric:tabular-nums;margin-left:.35em;color:var(--heart)}');
    const pen = s.pen({ pad: 150 }), n = s.el.querySelector('b'), shape = new Path2D('M0 15C-20 1-17-14-8.5-14C-3.5-14-1-11 0-8C1-11 3.5-14 8.5-14C17-14 20 1 0 15Z'), grow = s.spring(1, 300, 11), up: { t: number; x: number; a: number }[] = []; let start = -1;
    const heart = (c: CanvasRenderingContext2D, x: number, y: number, k: number, a: number, tail: boolean) => at(c, x, y, a, () => { c.fillStyle = tint(s.p.heart, -0.2); c.fill(shape); c.save(); c.clip(shape); c.translate(-1.2, -1.8); c.fillStyle = s.p.heart; c.fill(shape); c.restore(); oval(c, -8, -7.5, 3.2, 2, '#ffffffc8', -0.7); if (tail) poly(c, tint(s.p.heart, -0.25), -2.4, 18, 2.4, 18, 0, 14); }, k);
    s.press((w) => { if (w === 'over') s.to(grow, 1.14); if (w === 'out') s.to(grow, 1); });
    s.on('click', () => { if (n) { const v = parseInt(n.textContent || '0', 10) + 1; n.textContent = String(v); void s.play(n, [{ transform: 'translateY(.7em)', opacity: 0 }, { transform: 'translateY(-.15em)', opacity: 1, offset: 0.6 }, { transform: 'none' }], 320); } start = 0; s.wake(); });
    s.loop((dt) => {
      const c = pen.wipe(), em = s.h * 0.29, X = -s.w / 2 + em * 2.2; let puff = 0; if (start >= 0) { start += dt; puff = clamp(start / 0.34, 0, 1); if (puff === 1) { up.push({ t: 0, x: s.rnd() * 6, a: 0.8 + s.rnd() * 0.5 }); start = -1; s.to(grow, 1, 9); grow.x = 0.2; } }
      for (let i = up.length; i--;) { const b = up[i]; b.t += dt; if (b.t > 2.4) { up.splice(i, 1); continue; } const y = -14 - 62 * b.t - 10 * b.t * b.t, x = X + Math.sin(b.t * 2.4 * b.a + b.x) * 15 - Math.sin(b.x) * 15, k = 1.75 + 0.12 * Math.sin(b.t * 14) * Math.exp(-b.t * 3); c.globalAlpha = 1 - clamp((b.t - 1.8) / 0.6, 0, 1); c.strokeStyle = tint(s.p.heart, -0.45); c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y + 30); c.bezierCurveTo(x - 7 * Math.sin(b.t * 5), y + 46, x + 9 * Math.sin(b.t * 5 + 1), y + 60, x + 3 * Math.sin(b.t * 4), y + 76); c.stroke(); heart(c, x, y, k, 0.16 * Math.cos(b.t * 2.4 * b.a + b.x), true); c.globalAlpha = 1; }
      heart(c, X, -14 * puff, (em / 15) * grow.x + puff * 0.8, 0, puff > 0.3); return up.length > 0 || start >= 0;
    });
  },
});
`;export{e as default};