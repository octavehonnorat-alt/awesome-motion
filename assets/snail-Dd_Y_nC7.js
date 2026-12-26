var e=`import { arc, at, clamp, color, disc, element, oval, pill, ranged, tint, veil, wire } from 'tachyscope';

export default element({
  id: 'snail', kind: 'slider', name: 'Snail', line: 'It gets there. It stretches to catch up with you and leaves a shiny track.', paper: '#b9d3a4',
  sample: '<div><input type="range" aria-label="Progress" value="30"></div>',
  params: { body: color('#ffe2b0', 'Snail'), shell: color('#c3202f', 'Shell'), track: color('#ffffff', 'Track') },
  setup(s) {
    const p = s.picture(280, 110), x = s.spring(0, 22, 9), eye = s.spring(0, 180, 9), r = ranged(s, p, (X) => (X + 106) / 212, (u) => { s.to(x, u); s.to(eye, 0, 4); }); x.x = x.target;
    s.loop((_, t) => {
      const c = p.wipe(), X = -106 + x.x * 212, v = x.v, lag = clamp((r.u - x.x) * 60, -26, 26), dir = Math.abs(lag) > 1.5 ? Math.sign(lag) : 1, st = Math.abs(lag), step = Math.sin(t * 9) * Math.min(1, Math.abs(v) * 8); pill(c, 0, 40, 260, 9, 4.5, '#5f8a4a'); pill(c, 0, 38, 260, 6, 3, '#7fae62'); c.save(); c.beginPath(); c.roundRect(-130, 34, X + 130, 6, 3); c.clip(); pill(c, 0, 37, 260, 5, 2.5, veil(s.p.track, 0.75)); for (let i = 0; i < 30; i++) if (Math.sin(t * 2 + i * 2.4) > 0.4) disc(c, -126 + i * 8.8, 36.4, 1, '#fff'); c.restore(); pill(c, -130 + (r.u * 212 + 24), 38, 2, 14, 1, '#3a5a2a55');
      c.save(); c.translate(X, 34); c.scale(dir, 1); const B = s.p.body, L = 26 + st * 0.8; c.fillStyle = tint(B, -0.2); c.beginPath(); c.moveTo(-24, 2); c.quadraticCurveTo(-10, -9 - step, 4, -8); c.quadraticCurveTo(L - 8, -10, L - 5, -24); c.quadraticCurveTo(L + 1, -33, L + 7, -24); c.quadraticCurveTo(L + 9, -8, L - 1, 2); c.closePath(); c.fill(); c.save(); c.translate(-0.6, -1.6); c.fillStyle = B; c.fill(); c.restore(); for (const q of [0, 1]) { const ex = L + 1 + q * 8 + eye.x * (q ? 3 : -2), ey = -42 - q * 2 + Math.sin(t * 2 + q) * 1.4 - st * 0.1; wire(c, B, 2.8, L + q * 4 - 2, -26, ex, ey); disc(c, ex, ey, 3.6, '#fff'); disc(c, ex + 1.2, ey, 1.7, '#2b2430'); } arc(c, L + 3, -20, 4, 0.4, 2, '#8d5a2b', 1.6);
      at(c, -4, -20, -0.12 + step * 0.05 - lag * dir * 0.006, () => { const C = s.p.shell; disc(c, 0, 0, 20, tint(C, -0.3)); disc(c, -1.4, -1.8, 18, C); c.strokeStyle = tint(C, -0.35); c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 70; i++) { const q = i * 0.2 + x.x * 5, R = 1 + i * 0.235; c.lineTo(Math.cos(q) * R, Math.sin(q) * R); } c.stroke(); oval(c, -8, -10, 5, 3, '#ffffff90', -0.7); }); c.restore(); return true;
    });
    return r.api;
  },
});
`;export{e as default};