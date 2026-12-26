var e=`import { arc, at, color, disc, element, pill, range, ranged, say, tint } from 'tachyscope';

export default element({
  id: 'heavy-rope', kind: 'slider', name: 'Heavy rope', line: 'The weight grows with the value and the rope has to live with it.', paper: '#ffd45c',
  sample: '<div><input type="range" aria-label="Load" value="35"></div>',
  params: { iron: color('#3a4157', 'Weight'), rope: color('#8d3b1b', 'Rope'), max: range(100, 10, 999, 'Heaviest', 'Number written on the weight at the far end.') },
  setup(s) {
    const p = s.picture(280, 150), x = s.spring(0, 240, 20), bob = s.spring(0, 150, 7), sw = s.spring(0, 60, 4); let was = 0; const r = ranged(s, p, (X) => (X + 105) / 210, (u) => { s.to(x, u); s.to(bob, 0, (u - was) * 60); s.to(sw, 0, (was - u) * 26); was = u; }); x.x = x.target;
    s.loop(() => {
      const c = p.wipe(), u = x.x, X = -105 + u * 210, dip = (10 + u * 34) * (1 - ((X / 130) ** 2) * 0.75) + bob.x * 3, Y = -52 + dip, R = 12 + u * 14; for (const q of [-1, 1]) { pill(c, q * 124, 8, 9, 126, 4, tint(s.p.rope, -0.3)); pill(c, q * 124 - 1, 8, 6, 124, 3, tint(s.p.rope, 0.05)); disc(c, q * 124, -52, 7, '#d9a441'); }
      c.strokeStyle = '#0002'; c.lineWidth = 5; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(-124, -48); c.lineTo(X, Y + 5); c.lineTo(124, -48); c.stroke(); for (const [w, col, d] of [[5.4, s.p.rope, []], [2.6, tint(s.p.rope, 0.35), [3, 4]]] as [number, string, number[]][]) { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(d); c.lineCap = 'butt'; c.beginPath(); c.moveTo(-124, -52); c.lineTo(X, Y); c.lineTo(124, -52); c.stroke(); } c.setLineDash([]);
      at(c, X, Y, sw.x * 0.5, () => { disc(c, 0, 0, 5, '#d9a441'); arc(c, 0, 14, 7, -2.6, 2.4, '#8b93a5', 3.6); const y = 24, I = s.p.iron; c.fillStyle = tint(I, -0.35); c.beginPath(); c.moveTo(-R * 0.72, y); c.lineTo(R * 0.72, y); c.lineTo(R * 1.12, y + R * 1.75); c.lineTo(-R * 1.12, y + R * 1.75); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 6; c.strokeStyle = tint(I, -0.35); c.stroke(); c.fill(); c.save(); c.translate(-1.4, -1.6); c.fillStyle = c.strokeStyle = I; c.lineWidth = 3; c.stroke(); c.fill(); c.restore(); say(c, String(Math.round(r.u * s.p.max)), 0, y + R, 7 + R * 0.38, '#fff3df'); }); return r.held;
    });
    return r.api;
  },
});
`;export{e as default};