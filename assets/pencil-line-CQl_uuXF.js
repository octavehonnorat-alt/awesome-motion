var e=`import { at, clamp, color, disc, element, pill, poly, tint, veil, wire } from 'tachyscope';

export default element({
  id: 'pencil-line', kind: 'field', name: 'Pencil line', line: 'A pencil underlines what you type, letter by letter. Delete and it turns round to rub out.', paper: '#fff3df',
  sample: '<label>First name<input type="text" autocomplete="off"></label>',
  params: { pencil: color('#ffc22e', 'Pencil'), ink: color('#5b1018', 'Text'), lead: color('#c3202f', 'Line') },
  setup(s) {
    s.css('&{display:block;width:270px;padding:26px 0 14px;color:var(--ink);font-weight:700;font-size:14px}& input{display:block;width:100%;box-sizing:border-box;background:none;border:0;outline:0;padding:4px 0;font:inherit;font-size:27px;color:inherit}'); const input = s.el.querySelector('input')!, p = s.pen({ pad: 34 }), x = s.spring(0, 170, 18), y = s.spring(14, 200, 15), flip = s.spring(0, 150, 14), m = document.createElement('canvas').getContext('2d')!; let len = 0, far = 0; const dust: number[][] = [];
    const read = () => { m.font = getComputedStyle(input).font; const w = Math.min(input.clientWidth, m.measureText(input.value).width); s.to(flip, w < len - 0.5 ? 1 : 0); len = w; s.to(x, !w && document.activeElement !== input ? s.w - 74 : w, 0); s.to(y, document.activeElement === input ? 0 : 13); }; s.on('input', () => { read(); s.to(y, 0, -46); }, input); s.on('focus', () => { read(); s.to(flip, 0); }, input); s.on('blur', () => { read(); s.to(flip, 0); }, input); read();
    s.loop((dt) => {
      const c = p.wipe(), L = -s.w / 2, Y = s.h / 2 - 12; far = len ? x.x : 0; wire(c, veil(s.p.ink, 0.16), 2, L, Y, -L, Y); c.strokeStyle = s.p.lead; for (const o of [0, 1.1]) { c.lineWidth = 2.2 - o; c.globalAlpha = 0.9 - o * 0.4; c.beginPath(); for (let i = 0; i <= far; i += 3) c.lineTo(L + i, Y + Math.sin(i * 0.19 + o) * 0.7 + Math.sin(i * 0.041) * 1.1 + o); c.stroke(); } c.globalAlpha = 1; const f = flip.x; if (f > 0.5 && Math.abs(x.v) > 20) dust.push([L + x.x, Y, (s.rnd() - 0.2) * 60, -s.rnd() * 40, 0]);
      at(c, L + x.x + 1, Y - y.x * 0.9 + Math.sin(x.x * 0.4) * 0.8, -0.95 + clamp(x.v * 0.0006, -0.3, 0.3), () => { c.translate(44, 0); c.rotate(f * Math.PI); c.translate(-44, 0); poly(c, '#f2d3a4', 0, 0, 12, -5.4, 12, 5.4); poly(c, s.p.lead, 0, 0, 4.4, -2, 4.4, 2); c.fillStyle = tint(s.p.pencil, -0.18); c.fillRect(12, -5.4, 58, 10.8); c.fillStyle = s.p.pencil; c.fillRect(12, -5.4, 58, 7); c.fillStyle = '#ffffff66'; c.fillRect(12, -3.6, 58, 1.6); c.fillStyle = '#c9ced9'; c.fillRect(70, -5.8, 7, 11.6); pill(c, 82, 0, 12, 11, 4, '#ff8fa6'); });
      for (let i = dust.length; i--;) { const q = dust[i]; q[4] += dt; q[3] += 300 * dt; q[0] += q[2] * dt; q[1] += q[3] * dt; if (q[4] > 0.6) dust.splice(i, 1); else disc(c, q[0], q[1], 1.6, '#ff8fa6'); } return dust.length > 0;
    });
  },
});
`;export{e as default};