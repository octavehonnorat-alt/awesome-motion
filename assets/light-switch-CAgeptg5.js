var e=`import { arc, at, ball, blend, clamp, color, element, pill, switchable, tint, wire } from 'tachyscope';

export default element({
  id: 'light-switch', kind: 'toggle', name: 'Light bulb', line: 'Pull the cord. The bulb warms up, swings a little, and lights its own shadow.', paper: '#25408f',
  sample: '<button type="button" aria-label="Light"></button>',
  params: { glow: color('#ffdf8a', 'Light'), cap: color('#d9a441', 'Fitting') },
  setup(s) {
    s.css('&{width:120px;height:170px}'); const p = s.pen({ box: [300, 350], pad: 90 }), on = s.spring(0, 60, 11), cord = s.spring(0, 380, 11), sw = s.spring(0, 26, 1.5); const sw_ = switchable(s, (v) => { s.to(on, v ? 1 : 0); s.to(cord, 0, 260); s.to(sw, 0, 2.2 * (s.x < 0 ? -1 : 1)); });
    s.press((w) => { if (w === 'down') s.to(cord, 14); if (w === 'up') s.to(cord, 0); if (w === 'over') s.to(sw, 0, 0.6); });
    s.loop((_, t) => {
      const c = p.wipe(), k = clamp(on.x, 0, 1.2), f = sw_.on && k < 0.7 ? 0.7 + 0.3 * Math.sin(t * 60) : 1, L = k * f; wire(c, '#0a1645', 4, -16, -100, 16, -100);
      at(c, 0, -104, sw.x * 0.22, () => { wire(c, '#0a1645', 2.4, 0, 0, 0, 46); if (L > 0.01) { const g = c.createRadialGradient(0, 82, 4, 0, 82, 96); g.addColorStop(0, s.p.glow); g.addColorStop(1, s.p.glow + '00'); c.globalAlpha = 0.75 * L; c.fillStyle = g; c.beginPath(); c.arc(0, 82, 96, 0, 7); c.fill(); c.globalAlpha = 1; }
        const b = new Path2D('M-11 60C-13 70-30 76-30 96A30 30 0 0 0 30 96C30 76 13 70 11 60Z'); c.fillStyle = blend('#8fa3d6', s.p.glow, clamp(L, 0, 1)); c.fill(b); c.save(); c.clip(b); c.globalAlpha = L; const g2 = c.createRadialGradient(0, 94, 0, 0, 94, 30); g2.addColorStop(0, '#fff'); g2.addColorStop(1, s.p.glow + '00'); c.fillStyle = g2; c.fillRect(-32, 56, 64, 74); c.globalAlpha = 1; c.restore(); wire(c, blend('#2b3a75', '#ff7a2b', clamp(L, 0, 1)), 1.8, -6, 66, -9, 88, -4, 82, 0, 89, 4, 82, 9, 88, 6, 66); arc(c, 0, 96, 24, 3.5, 4.4, '#ffffffc0', 3); pill(c, 0, 52, 24, 20, 3, tint(s.p.cap, -0.25)); pill(c, -1.5, 52, 21, 20, 3, s.p.cap); for (const y of [47, 53, 59]) wire(c, tint(s.p.cap, -0.35), 1.6, -11, y + 1, 11, y - 1);
        const y = 74 + cord.x; wire(c, '#fff3df', 1.6, 22, 50, 40, 56, 44, y); wire(c, '#fff3df', 1.6, 11, 48, 22, 50); ball(c, 44, y + 6, 6, '#c3202f'); }); return sw_.on && k < 0.7;
    });
    return sw_.api;
  },
});
`;export{e as default};