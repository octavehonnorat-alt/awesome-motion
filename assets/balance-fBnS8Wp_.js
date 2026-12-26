var e=`import { arc, at, clamp, color, disc, element, oval, pill, say, tint, wire } from 'tachyscope';

export default element({
  id: 'balance', kind: 'number', name: 'Balance', line: 'Two numbers, compared the old way. The bigger one goes down.', paper: '#c9b6e4',
  sample: '<div><data value="64">Tea</data><data value="41">Coffee</data></div>',
  params: { one: color('#c3202f', 'Left'), two: color('#25408f', 'Right'), brass: color('#d9a441', 'Brass') },
  setup(s) {
    const D = [...s.el.querySelectorAll('data')], p = s.picture(290, 210, { pad: 30 }); s.label('ts-sr'); const V = () => D.map((d) => +d.value || 0), a = s.spring(0, 16, 1.7), sw = [s.spring(0, 30, 2), s.spring(0, 30, 2)]; const weigh = () => { const [l, r] = V(); s.to(a, clamp(((r - l) / Math.max(l + r, 1)) * 1.5, -0.42, 0.42)); }; s.after(300, weigh); s.press((w) => { if (w === 'over') { a.v += (s.x > 0 ? 1 : -1) * 0.5; } }); s.on('click', () => { a.v += s.x > 0 ? 2 : -2; s.wake(); });
    s.loop(() => {
      const c = p.wipe(), B = s.p.brass, [l, r] = V(), top = -66, bar = (col: string, w: number, ...q: number[]) => { wire(c, tint(col, -0.35), w, ...q); c.save(); c.translate(-0.6, -w * 0.16); wire(c, col, w * 0.62, ...q); c.restore(); }; oval(c, 0, 94, 62, 7, '#3a2a5c33'); pill(c, 0, 86, 108, 14, 7, tint(B, -0.35)); pill(c, 0, 84, 106, 11, 6, B); bar(B, 9, 0, 80, 0, top); disc(c, 0, top - 14, 8, tint(B, -0.3)); disc(c, -1, top - 15, 6, B);
      const k = a.x, ex = Math.cos(k) * 98, ey = Math.sin(k) * 98; bar(B, 8, -ex, top - ey, 0, top - 4, ex, top + ey); disc(c, 0, top, 9, tint(B, -0.35)); disc(c, -0.6, top - 1, 6.6, tint(B, 0.3)); at(c, 0, top, k, () => wire(c, '#5b1018', 2.6, 0, 6, 0, 34)); arc(c, 0, top, 38, 1.2, 1.95, '#5b1018', 2);
      for (const q of [-1, 1]) { const i = q < 0 ? 0 : 1, hx = q * ex, hy = top + q * ey; s.to(sw[i], -a.v * 0.12 * q); const w = [l, r][i], R = 13 + Math.sqrt(w / Math.max(l, r, 1)) * 14; at(c, hx, hy, sw[i].x, () => { wire(c, '#5b1018', 1.6, 0, 0, -36, 74); wire(c, '#5b1018', 1.6, 0, 0, 36, 74); disc(c, 0, 0, 4, tint(B, -0.2)); const col = i ? s.p.two : s.p.one; c.fillStyle = tint(col, -0.3); c.beginPath(); c.roundRect(-R, 74 - R * 1.9, R * 2, R * 1.9, 5); c.fill(); c.fillStyle = col; c.beginPath(); c.roundRect(-R, 74 - R * 1.9, R * 2 - 4, R * 1.9, 5); c.fill(); pill(c, -1, 74 - R * 1.9 - 4, R * 0.8, 9, 4, tint(col, -0.15)); say(c, String(w), -1, 74 - R * 0.9, 9 + R * 0.42, '#fff3df', '800 1px ui-sans-serif, system-ui, sans-serif'); c.fillStyle = tint(B, -0.3); c.beginPath(); c.moveTo(-42, 73); c.quadraticCurveTo(0, 102, 42, 73); c.fill(); c.fillStyle = B; c.beginPath(); c.moveTo(-42, 73); c.quadraticCurveTo(-4, 95, 40, 74); c.fill(); say(c, D[i]?.textContent ?? '', 0, 106, 13, '#3a2a5c', '800 1px ui-sans-serif, system-ui, sans-serif'); }); } return Math.abs(a.v) > 0.004;
    });
    return { weigh };
  },
});
`;export{e as default};