import { at, clamp, color, disc, element, pill, poly, switchable, tint, wire } from 'tachyscope';

export default element({
  id: 'drawbridge', kind: 'toggle', name: 'Drawbridge', line: 'Open for the boat, closed for the car. Everybody waits for everybody.', paper: '#ffd9a0',
  sample: '<button type="button" aria-label="Let the boat through"></button>',
  params: { stone: color('#8d6a52', 'Towers'), boat: color('#c3202f', 'Boat'), car: color('#0f8a7e', 'Car') },
  setup(s) {
    s.css('&{width:240px;height:160px}'); const p = s.pen({ box: [260, 180], pad: 10 }), up = s.spring(0, 34, 9), sail = s.spring(0, 5, 4.6), car = s.spring(-88, 11, 6.4); let side = -1; const sw = switchable(s, (v) => { if (v) { s.to(up, 1); s.after(420, () => s.to(sail, 1)); } else { s.to(sail, 0); s.after(420, () => s.to(up, 0, -2)); s.after(1100, () => { if (!sw.on) { side = -side; s.to(car, side * 88); } }); } }); s.press((w) => { if (w === 'over') s.to(up, sw.on ? 0.92 : 0.1); if (w === 'out') s.to(up, sw.on ? 1 : 0); });
    s.loop((_, t) => {
      const c = p.wipe(), K = s.p.stone, a = clamp(up.x, -0.02, 1.15) * 1.08, z = 0.42 + sail.x * 0.62; pill(c, 0, 56, 226, 38, 10, '#3f8fc4'); for (let i = 0; i < 7; i++) wire(c, '#ffffff70', 2, -96 + i * 30 + Math.sin(t * 1.4 + i) * 4, 48 + (i % 3) * 8, -82 + i * 30 + Math.sin(t * 1.4 + i) * 4, 48 + (i % 3) * 8);
      at(c, Math.sin(t) * 1.5, 40 + sail.x * 16, Math.sin(t * 1.7) * 0.04, () => { wire(c, '#5b1018', 3, 0, 0, 0, -86); poly(c, '#fffaf0', 3, -82, 3, -18, 34, -18); poly(c, '#ffe2b0', -3, -74, -3, -18, -26, -18); poly(c, '#ffd45c', 0, -88, 0, -78, 14, -83); c.fillStyle = s.p.boat; c.beginPath(); c.moveTo(-34, -10); c.lineTo(36, -10); c.quadraticCurveTo(28, 14, 12, 14); c.lineTo(-14, 14); c.quadraticCurveTo(-30, 12, -34, -10); c.fill(); wire(c, '#fff3df', 3, -32, -6, 34, -6); }, z);
      for (const q of [-1, 1]) { c.fillStyle = '#7fae62'; c.beginPath(); c.roundRect(q < 0 ? -122 : 60, 20, 62, 56, 8); c.fill(); c.fillStyle = tint(K, -0.25); c.fillRect(q < 0 ? -122 : 60, 14, 62, 9); } for (const q of [-1, 1]) { const px = q * 56, ex = px - q * 54 * Math.cos(a), ey = 18 - 54 * Math.sin(a); wire(c, '#4a4358', 2, px, -44, ex, ey); at(c, px, 18, 0, () => { c.scale(-q, 1); c.rotate(-a); c.fillStyle = tint('#a9713c', -0.25); c.fillRect(0, -3, 55.5, 8); c.fillStyle = '#a9713c'; c.fillRect(0, -4, 55.5, 5); for (let i = 1; i < 6; i++) { c.fillStyle = '#7c4f27'; c.fillRect(i * 9.4, -4, 1.4, 8); } }); }
      const X = car.x, dir = car.v ? Math.sign(car.v) : -side, jig = Math.min(1, Math.abs(car.v) / 40) * Math.sin(t * 34) * 0.8; at(c, X, 4 + jig, 0, () => { c.scale(dir, 1); c.fillStyle = tint(s.p.car, 0.12); c.beginPath(); c.roundRect(-10, -14, 20, 13, [7, 7, 0, 0]); c.fill(); pill(c, 0, 0, 34, 11, 5, s.p.car); pill(c, 4, -7.6, 7, 7, 2, '#dff2ff'); pill(c, -4.6, -7.6, 7, 7, 2, '#dff2ff'); disc(c, 16, 0, 2.2, '#ffd45c'); for (const w of [-9, 9]) { disc(c, w, 6, 4.6, '#2b2430'); disc(c, w, 6, 1.8, '#dfe3ea'); } });
      for (const q of [-1, 1]) { const x = q * 62; c.fillStyle = tint(K, -0.2); c.fillRect(x - 11, -50, 22, 124); c.fillStyle = K; c.fillRect(x - 11, -50, 16, 124); for (let i = 0; i < 3; i++) { c.fillStyle = K; c.fillRect(x - 14 + i * 10.4, -58, 7.4, 10); } pill(c, x, -30, 6, 13, 3, '#3a2a10'); for (let i = 0; i < 4; i++) pill(c, x + (i % 2 ? 4 : -4), -10 + i * 20, 8, 3.4, 1, tint(K, -0.32)); wire(c, '#5b1018', 1.8, x, -56, x, -76); poly(c, s.p.boat, x, -76, x, -65, x + 15 + Math.sin(t * 5 + q) * 1.6, -70 + Math.sin(t * 4 + q)); } return !s.calm && (sw.on || s.over);
    });
    return sw.api;
  },
});
