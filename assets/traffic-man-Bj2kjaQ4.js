var e=`import { blend, clamp, color, disc, element, pill, poly, range, switchable, wire } from 'tachyscope';

export default element({
  id: 'traffic-man', kind: 'toggle', name: 'Pedestrian light', line: 'Red stands, green walks. Ask nicely and wait your turn.', paper: '#f5cf4a',
  sample: '<button type="button" aria-label="Walk"></button>',
  params: { stop: color('#ff4d3d', 'Stop'), go: color('#3fd68a', 'Go'), wait: range(0.8, 0, 4, 'Wait', 'Seconds between asking and walking.', 's') },
  setup(s) {
    s.css('&{width:90px;height:170px}'); const p = s.pen({ box: [90, 170] }), lamp = s.spring(0, 200, 24); let ask = 0; const sw = switchable(s, (v) => { if (v) { ask = 1; s.after(s.p.wait * 1000, () => { ask = 0; if (sw.on) s.to(lamp, 1); }); } else { ask = 0; s.to(lamp, 0); } }); s.press();
    s.loop((_, t) => {
      const c = p.wipe(), g = clamp(lamp.x, 0, 1), R = 23; pill(c, 2, 5, 74, 160, 13, '#7a4b0044'); pill(c, 0, 0, 74, 158, 13, '#17131f'); pill(c, -2, -2, 68, 152, 11, '#2b2430');
      const lens = (y: number, col: string, l: number, f: (on: string) => void) => { if (l > 0.05) { const q = c.createRadialGradient(0, y, 0, 0, y, 44); q.addColorStop(0, col); q.addColorStop(1, col + '00'); c.globalAlpha = 0.4 * l; c.fillStyle = q; c.fillRect(-37, y - 44, 74, 88); c.globalAlpha = 1; } disc(c, 0, y, R + 2, '#0b080e'); c.save(); c.beginPath(); c.arc(0, y, R, 0, 7); c.clip(); c.fillStyle = '#17131f'; c.fillRect(-R, y - R, R * 2, R * 2); f(blend('#3b3444', col, l)); c.globalAlpha = 0.5; for (let i = -6; i < 7; i++) for (let j = -6; j < 7; j++) disc(c, i * 4 + 2, y + j * 4 + 2, 0.8, '#17131f'); c.globalAlpha = 1; c.restore(); poly(c, '#0b080e', -R - 3, y - 9, -R + 4, y - R - 3, R - 4, y - R - 3, R + 3, y - 9, R - 4, y - R + 3, -R + 4, y - R + 3); };
      lens(-44, s.p.stop, 1 - g, (on) => { disc(c, 0, -57, 4.6, on); wire(c, on, 9, 0, -48, 0, -39); wire(c, on, 4, -7, -47, -7.5, -36); wire(c, on, 4, 7, -47, 7.5, -36); wire(c, on, 5, -2.6, -38, -2.6, -27); wire(c, on, 5, 2.6, -38, 2.6, -27); });
      lens(12, s.p.go, g, (on) => { const q = t * 8 * g, a = Math.sin(q); disc(c, 1, -1, 4.6, on); wire(c, on, 8, 0, 8, -1, 16); wire(c, on, 3.8, 0, 7, a * 7, 13, a * 9 + 3, 17); wire(c, on, 3.8, 0, 7, -a * 7, 13, -a * 9 + 3, 17); wire(c, on, 4.6, -1, 17, a * 5 + 1, 23, a * 9 - (a > 0 ? 0 : 3), 29); wire(c, on, 4.6, -1, 17, -a * 5 + 1, 23, -a * 9 - (a < 0 ? 0 : 3), 29); }); const push = s.down ? 2 : 0; disc(c, 0, 57, 14, '#0b080e'); disc(c, 0, 55 + push, 12, '#d9a441'); disc(c, 0, 54 + push, 9.4, ask && Math.sin(t * 12) > 0 ? '#fff3c4' : '#f5cf4a'); return ask > 0 || g > 0.5;
    });
    return sw.api;
  },
});
`;export{e as default};