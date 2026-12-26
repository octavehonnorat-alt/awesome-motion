var e=`import { clamp, color, disc, element, pill, range, say, tint } from 'tachyscope';

export default element({
  id: 'tape-measure', kind: 'number', name: 'Tape measure', line: 'Pulls itself out to the number. Click and it snaps back, then measures again.', paper: '#f2b8a4', wide: true,
  sample: '<span>24 cm</span>',
  params: { body: color('#25408f', 'Case'), tape: color('#ffd45c', 'Tape'), most: range(30, 5, 400, 'Full length', 'Number at the very end.') },
  setup(s) {
    const p = s.picture(360, 120), v = parseFloat(s.text) || 0, unit = s.text.replace(/^[\\d.,\\s]+/, ''), x = s.spring(0, 28, 9), jolt = s.spring(0, 420, 9); let val = v; s.label('ts-sr'); const out = () => s.to(x, val); s.after(350, out); s.on('click', () => { x.stiffness = 260; s.to(x, 0, -60); s.after(330, () => s.to(jolt, 0, -11)); s.after(620, () => { x.stiffness = 28; out(); }); }); s.press();
    s.loop(() => {
      const c = p.wipe(), L = 232, u = clamp(x.x / s.p.most, 0, 1.03) * L, X = -84 + jolt.x, y = 30, T = s.p.tape; c.save(); c.translate(X, 0); pill(c, u / 2, y + 5, u + 4, 6, 1, '#a34a3a44'); c.fillStyle = tint(T, -0.25); c.fillRect(-6, y - 12, u + 6, 16); c.fillStyle = T; c.fillRect(-6, y - 14, u + 6, 14); c.save(); c.beginPath(); c.rect(-6, y - 16, u + 6, 22); c.clip(); const per = L / s.p.most, st = per > 5 ? 1 : per > 1 ? 5 : 20; for (let i = 0; i * st <= s.p.most; i++) { const q = u - (x.x - i * st) * per; const big = i % 5 === 0; c.fillStyle = big ? '#c3202f' : '#2b2430'; c.fillRect(u - i * st * per, y - 14, big ? 1.8 : 1, big ? 9 : 5); void q; } c.restore(); c.fillStyle = '#8b93a5'; c.fillRect(u - 1, y - 17, 4, 24);
      const B = s.p.body; c.fillStyle = tint(B, -0.4); c.beginPath(); c.roundRect(-88, -44, 86, 82, [30, 16, 6, 14]); c.fill(); c.fillStyle = B; c.beginPath(); c.roundRect(-88, -46, 84, 80, [30, 16, 6, 14]); c.fill(); disc(c, -47, -6, 27, tint(B, 0.14)); disc(c, -47, -6, 24, '#fff3df'); say(c, String(Math.round(Math.max(0, x.x))), -47, -9, 22, '#5b1018', '1px Shrikhand, Georgia, serif'); say(c, unit, -47, 8, 9, '#5b1018'); pill(c, -26, -50, 22, 9, 3, '#ffd45c'); c.restore(); return Math.abs(x.v) > 0.05;
    });
    return { get value() { return val; }, set value(q: number) { val = q; out(); } };
  },
});
`;export{e as default};