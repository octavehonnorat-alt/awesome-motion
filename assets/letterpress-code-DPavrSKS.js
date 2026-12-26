var e=`import { at, clamp, color, element, pill, say, tint } from 'tachyscope';

export default element({
  id: 'letterpress-code', kind: 'field', name: 'Letterpress code', line: 'For one-time codes: each digit drops into the tray as a lead block. Paste works.', paper: '#8d3b1b',
  sample: '<label>Your code<input inputmode="numeric" autocomplete="one-time-code" maxlength="5"></label>',
  params: { block: color('#dfe3ea', 'Blocks'), tray: color('#5b2a14', 'Tray'), ink: color('#c3202f', 'Ink') },
  setup(s) {
    s.css('&{display:block;width:290px;height:104px;color:#fff3df;font-weight:700;font-size:14px}& input{position:absolute;inset:24px 0 0;width:100%;box-sizing:border-box;opacity:0;font-size:30px;letter-spacing:32px;cursor:text}'); const input = s.el.querySelector('input')!, N = Math.min(8, input.maxLength > 0 ? input.maxLength : 5), p = s.pen({ box: [310, 124], pad: 10 }), W = 50, X = (i: number) => (i - (N - 1) / 2) * (N > 5 ? 272 / N : 54), D = Array.from({ length: N }, () => ({ ch: '', y: s.spring(-1, 340, 15), r: s.rnd() * 0.1 - 0.05 })); let ok = 0;
    const read = () => { const v = input.value.slice(0, N); D.forEach((d, i) => { const ch = v[i] ?? ''; if (ch && ch !== d.ch) { d.ch = ch; d.y.x = -1; d.y.v = 0; s.after(i * 40 * (v.length > 1 && !D[0].ch ? 1 : 0), () => s.to(d.y, 0)); } else if (!ch && d.ch) { s.to(d.y, -1, -4); s.after(160, () => { if (!input.value[i]) d.ch = ''; }); } }); ok = v.length === N ? 1 : 0; if (ok) s.fire('done', v); s.wake(); }; s.on('input', read, input); s.on('focus', () => s.wake(), input); s.on('blur', () => s.wake(), input); read();
    s.loop((_, t) => {
      const c = p.wipe(), foc = document.activeElement === input, T = s.p.tray, B = s.p.block, w = Math.min(W, 272 / N - 5); pill(c, 0, 26, 302, 74, 8, '#2a0d0466'); pill(c, 0, 22, 302, 74, 8, T); pill(c, 0, 22, 290, 62, 5, tint(T, -0.45)); D.forEach((_d, i) => { const x = X(i); pill(c, x, 22, w, 54, 3, tint(T, -0.62)); if (foc && i === input.value.length) { c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 7); pill(c, x, 42, w - 16, 3, 1.5, '#ffd45c'); c.globalAlpha = 1; } });
      D.forEach((d, i) => { if (!d.ch) return; const x = X(i), k = clamp(-d.y.x, 0, 1), y = 22 - k * 74; c.globalAlpha = clamp((1 - k) * 4, 0, 1); at(c, x, y, d.r * k * 6, () => { pill(c, 0, 3, w, 54, 3, tint(B, -0.5)); pill(c, 0, 0, w, 52, 3, B); c.fillStyle = '#ffffff99'; c.fillRect(-w / 2 + 3, -24, w - 6, 2); say(c, d.ch, 0, 3, 40, tint(B, -0.45), '1px Shrikhand, Georgia, serif'); say(c, d.ch, 0, 1, 40, ok ? '#0b6b62' : s.p.ink, '1px Shrikhand, Georgia, serif'); }); c.globalAlpha = 1; }); if (foc) { c.strokeStyle = '#ffd45c'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(-153, -17, 306, 78, 9); c.stroke(); } return foc;
    });
  },
});
`;export{e as default};