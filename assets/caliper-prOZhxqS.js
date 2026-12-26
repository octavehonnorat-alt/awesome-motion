var e=`import { arc, ball, color, disc, element, oval, pill, ranged, say, tint, wire, words } from 'tachyscope';

export default element({
  id: 'caliper', kind: 'slider', name: 'Caliper', line: 'Two steel jaws and a reading. Whatever is between them gets squeezed.', paper: '#ff8f5c',
  sample: '<div><input type="range" aria-label="Width" min="0" max="150" value="60"></div>',
  params: { steel: color('#dfe3ea', 'Steel'), soft: color('#c3202f', 'Soft thing'), unit: words('mm', 'Unit') },
  setup(s) {
    const p = s.picture(300, 140), x = s.spring(0, 420, 26), sq = s.spring(1, 260, 9), r = ranged(s, p, (X) => (X + 74) / 190, (u) => s.to(x, u)); x.x = x.target;
    s.loop(() => {
      const c = p.wipe(), St = s.p.steel, d = Math.max(0, x.x) * 190, L = -104, J = L + 14 + d; const plate = (f: () => void, dy = 3) => { c.save(); c.translate(1.5, dy); c.fillStyle = '#8a3a1455'; f(); c.restore(); c.save(); c.translate(0, 1.4); c.fillStyle = tint(St, -0.35); f(); c.restore(); c.fillStyle = St; f(); };
      const full = 62, w = Math.min(full, Math.max(9, d - 1)), h = 44 * Math.min(1.9, (full / w) ** 0.55); if (sq.target !== h) s.to(sq, h); if (d > 3) { const X = d > full ? L + 14 + full / 2 : L + 14 + d / 2; c.save(); c.translate(X, 30); c.fillStyle = tint(s.p.soft, -0.28); c.beginPath(); c.roundRect(-w / 2, -sq.x / 2, w, sq.x, Math.min(w, sq.x) * 0.42); c.fill(); c.fillStyle = s.p.soft; c.beginPath(); c.roundRect(-w / 2 + 1, -sq.x / 2, w - 4, sq.x - 5, Math.min(w, sq.x) * 0.4); c.fill(); const wide = w / full; for (const q of [-1, 1]) { oval(c, q * w * 0.18, -4, 2.6, (wide < 0.6 ? 5 : 3.6), '#fff'); disc(c, q * w * 0.18, -3.4, 1.5, '#2b2430'); } if (wide < 0.6) oval(c, 0, 8, 2.6, 4, '#5b1018'); else arc(c, 0, 4, 5, 0.3, 2.8, '#5b1018', 2); c.restore(); }
      plate(() => { c.beginPath(); c.roundRect(L - 6, -34, 244, 22, 4); c.fill(); c.beginPath(); c.moveTo(L - 6, -20); c.lineTo(L + 14, -20); c.lineTo(L + 14, 56); c.lineTo(L + 9, 56); c.lineTo(L - 6, 10); c.closePath(); c.fill(); }); for (let i = 0; i <= 38; i++) wire(c, '#3a4157', 1, L + 14 + i * 5, -14, L + 14 + i * 5, i % 5 ? -18 : -23); for (let i = 0; i < 7; i++) say(c, String(i * 2), L + 14 + i * 25, -28, 7, '#3a4157');
      plate(() => { c.beginPath(); c.moveTo(J, -40); c.lineTo(J + 58, -40); c.lineTo(J + 58, -6); c.lineTo(J + 20, -6); c.lineTo(J + 20, 10); c.lineTo(J + 5, 56); c.lineTo(J, 56); c.closePath(); c.fill(); }); pill(c, J + 29, -23, 46, 22, 3, '#2b2430'); say(c, \`\${r.api.value} \${s.p.unit}\`, J + 29, -22, 11, '#b9f2c4'); ball(c, J + 48, -44, 6, '#8b93a5'); return r.held;
    });
    return r.api;
  },
});
`;export{e as default};