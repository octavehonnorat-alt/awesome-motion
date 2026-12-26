var e=`import { arc, at, ball, color, disc, element, pill, say, tint, wire } from 'tachyscope';

export default element({
  id: 'brass-bell', kind: 'feedback', name: 'Brass bell', line: 'A notification you cannot miss. The clapper is a separate weight, so it rings like a bell rings.', paper: '#25408f',
  sample: '<button type="button" aria-label="Notifications">3</button>',
  params: { brass: color('#f0b63e', 'Brass'), badge: color('#ff5a4a', 'Badge') },
  setup(s) {
    const p = s.picture(150, 160, { pad: 40 }); let n = parseInt(s.text) || 0, a = 0, v = 0, b = 0, w = 0; const R: number[] = [], pop = s.spring(1, 420, 10); s.label('ts-sr'); const ring = (k = 1) => { v += 9 * k; s.wake(); }; s.press((q) => { if (q === 'over') ring(0.4); }); s.on('click', () => { n++; s.el.querySelector('.ts-sr')!.textContent = String(n); s.to(pop, 1, 10); ring(); }); s.after(500, () => ring(0.8));
    s.loop((dt) => {
      const h = dt / 2; for (let i = 0; i < 2; i++) { v += (-Math.sin(a) * 150 - v * 1.7) * h; a += v * h; w += (-Math.sin(b) * 95 - w * 0.9 - v * 14 * h * 8) * h; b += w * h; const d = b - a; if (Math.abs(d) > 0.42) { b = a + 0.42 * Math.sign(d); if (Math.abs(w - v) > 2.4) R.push(0); const m = w; w = v * 0.8 - (m - v) * 0.3; v += (m - v) * 0.12; } } const c = p.wipe(), B = s.p.brass; for (let i = R.length; i--;) { R[i] += dt * 2.4; if (R[i] > 1) { R.splice(i, 1); continue; } c.globalAlpha = 1 - R[i]; for (const q of [-1, 1]) arc(c, 0, 8, 52 + R[i] * 20, q > 0 ? -0.5 : 2.64, q > 0 ? 0.5 : 3.64, '#fff3df', 3); } c.globalAlpha = 1; pill(c, 0, -70, 60, 8, 4, '#0a1645'); at(c, 0, -62, 0, () => { arc(c, 0, 2, 7, 0, 7, tint(B, -0.3), 5); at(c, 0, 4, b, () => { wire(c, '#5b1018', 3, 0, 30, 0, 82); ball(c, 0, 90, 10, '#c3202f'); }); at(c, 0, 4, a, () => { const body = new Path2D('M-9 6C-34 12-32 40-36 58C-39 70-50 72-50 80Q-50 84-45 84H45Q50 84 50 80C50 72 39 70 36 58C32 40 34 12 9 6Z'); c.fillStyle = tint(B, -0.32); c.fill(body); c.save(); c.clip(body); c.save(); c.translate(-5, -2); c.fillStyle = B; c.fill(body); c.restore(); pill(c, -22, 44, 8, 60, 4, '#ffffff88'); wire(c, tint(B, -0.25), 3, -50, 66, 50, 66); c.restore(); pill(c, 0, 82, 104, 9, 4.5, tint(B, -0.12)); disc(c, 0, 5, 8, B); }); }); if (n) at(c, 40, -34, 0, () => { disc(c, 1, 2, 17, '#0a164566'); disc(c, 0, 0, 17, s.p.badge); say(c, n > 99 ? '99+' : String(n), 0, 1, n > 99 ? 12 : 17, '#fff', '800 1px ui-sans-serif, system-ui, sans-serif'); }, pop.x); return Math.abs(v) + Math.abs(w) > 0.06 || Math.abs(a) > 0.01 || R.length > 0;
    });
    return { ring, get count() { return n; }, set count(q: number) { n = q; s.to(pop, 1, 10); ring(); } };
  },
});
`;export{e as default};