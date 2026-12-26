var e=`import { TAU, at, clamp, color, element, oval, pill, tint } from 'tachyscope';

export default element({
  id: 'coin-slot', kind: 'button', name: 'Coin slot', line: 'Costs one coin. It drops, rattles, and the machine lights up.', paper: '#c3202f',
  sample: '<button type="button">Insert coin</button>',
  params: { face: color('#2b2430', 'Machine'), coin: color('#f5c542', 'Coin'), lamp: color('#8bf0c0', 'Lamp') },
  setup(s) {
    s.css('&{color:#fff3df;font-weight:800;line-height:1;padding:1.7em 5.2em 1.7em 2.3em}& .ts-label{display:inline-block;transition:color .2s,text-shadow .2s}');
    const pen = s.pen({ pad: 100, under: true }), label = s.label(), shake = s.spring(0, 900, 16); let t = -1, lit = 0;
    s.on('click', () => { if (t < 0) { t = 0; s.wake(); } });
    s.loop((dt) => {
      if (t >= 0) t += dt; const c = pen.wipe(), W = s.w / 2, H = s.h / 2, X = W - 40, F = s.p.face, slot = -9; if (t > 0.62 && t - dt <= 0.62) { s.to(shake, 0, 60); lit = 1.5; s.fire(); } if (lit > 0) lit -= dt; const on = lit > 0 && (lit < 1.2 || Math.sin(lit * 60) > 0); label.style.color = on ? s.p.lamp : ''; label.style.textShadow = on ? \`0 0 14px \${s.p.lamp}\` : '';
      const coin = (x: number, y: number, k: number, a: number) => at(c, x, y, a, () => { oval(c, k < 0.3 ? 1.6 : 1, 1.2, 15 * Math.max(k, 0.14), 15, tint(s.p.coin, -0.4)); oval(c, 0, 0, 15 * Math.max(k, 0.12), 15, s.p.coin); if (k > 0.3) { c.strokeStyle = tint(s.p.coin, -0.25); c.lineWidth = 1.6; c.beginPath(); c.ellipse(0, 0, 11 * k, 11, 0, 0, TAU); c.stroke(); oval(c, -4 * k, -5, 3 * k, 2, '#fffb', -0.6); } });
      c.save(); c.translate(0, shake.x); pill(c, 0, 7, W * 2, H * 2, 12, '#5b101877'); pill(c, 0, 4, W * 2, H * 2, 12, tint(F, -0.5)); pill(c, 0, 0, W * 2, H * 2, 12, F); pill(c, 0, -H + 5, W * 2 - 20, 2, 1, '#ffffff30'); pill(c, X, 0, 34, H * 2 - 18, 6, '#8b93a5'); pill(c, X, -1.4, 34, H * 2 - 20, 6, '#dfe3ea'); pill(c, X, 0, 7, 38, 3.5, '#17131f'); pill(c, X + 2.4, 0, 1.2, 34, 1, '#ffffff80');
      if (t >= 0 && t < 0.7) { const u = t < 0.3 ? 0 : (t - 0.3) / 0.32, y = t < 0.3 ? -H - 42 + 6 * Math.sin((t / 0.3) * Math.PI) * -1 : -H - 42 + u * u * (H + 42 + 6), k = t < 0.3 ? Math.abs(Math.cos((t / 0.3) * Math.PI * 0.5)) : 0.12; c.save(); c.beginPath(); c.rect(-W - 100, -H - 100, W * 2 + 200, H + 100 + slot + 26 - clamp((t - 0.5) / 0.14, 0, 1) * 34); c.clip(); coin(X, y, k, 0); c.restore(); } c.restore();
      if (t > 1.6) t = -1; return t >= 0 || lit > 0;
    });
  },
});
`;export{e as default};