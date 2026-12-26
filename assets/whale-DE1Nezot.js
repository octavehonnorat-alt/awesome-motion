var e=`import { arc, at, color, disc, element, oval, switchable, tint, veil, wire } from 'tachyscope';

export default element({
  id: 'whale', kind: 'toggle', name: 'Whale', line: 'Up it comes, and says so with a fountain. Switch it off and it dives.', paper: '#8fd0ff',
  sample: '<button type="button" aria-label="Notifications"></button>',
  params: { skin: color('#25408f', 'Whale'), sea: color('#0f8a7e', 'Sea') },
  setup(s) {
    s.css('&{width:190px;height:170px}'); const p = s.pen({ box: [210, 190], pad: 10 }), up = s.spring(0, 46, 8), tail = s.spring(0, 90, 6), D: { x: number; y: number; u: number; v: number; r: number }[] = []; let jet = 0; const sw = switchable(s, (v) => { s.to(up, v ? 1 : 0); s.to(tail, 0, v ? 5 : -9); jet = 0; if (v) s.after(430, () => { jet = 1.1; s.wake(); }); }); s.press((w) => { if (sw.on) { if (w === 'over') { jet = Math.max(jet, 0.35); s.wake(); } } else if (w === 'over') s.to(up, 0.24); else if (w === 'out') s.to(up, 0); });
    s.loop((dt, t) => {
      const c = p.wipe(), B = s.p.skin, Y = 74 - up.x * 46, wave = (x: number, o: number) => 34 + Math.sin(x * 0.075 + t * 2 + o) * 3 + up.v * 1.4 * Math.cos(x * 0.05), sea = (o: number, col: string, dy: number) => { c.fillStyle = col; c.beginPath(); c.moveTo(-90, 74); for (let x = -90; x <= 90; x += 5) c.lineTo(x, wave(x, o) + dy); c.lineTo(90, 74); c.quadraticCurveTo(90, 86, 78, 86); c.lineTo(-78, 86); c.quadraticCurveTo(-90, 86, -90, 74); c.fill(); }; if (jet > 0) { jet -= dt; for (let i = 0; i < 5; i++) D.push({ x: -22, y: Y - 38, u: (s.rnd() - 0.5) * 92, v: -165 - s.rnd() * 60, r: 2 + s.rnd() * 3.4 }); }
      sea(2, tint(s.p.sea, 0.3), -5); c.save(); c.beginPath(); c.rect(-105, -95, 210, 178); c.clip(); at(c, -8, Y, -0.05 + up.v * 0.03 + Math.sin(t * 1.4) * 0.015, () => { at(c, 68, -10, -0.5 + tail.x * 0.4, () => { oval(c, 12, -13, 18, 8, tint(B, -0.2), -0.7); oval(c, 18, 2, 18, 8, B, 0.35); }); c.fillStyle = B; c.beginPath(); c.moveTo(-66, 2); c.bezierCurveTo(-68, -46, 8, -54, 40, -20); c.quadraticCurveTo(56, -4, 76, -14); c.quadraticCurveTo(70, 22, 30, 30); c.bezierCurveTo(-10, 38, -64, 34, -66, 2); c.fill(); c.save(); c.clip(); oval(c, -26, 30, 62, 22, '#fff3df'); for (let i = 0; i < 6; i++) wire(c, '#d8c7ad', 1.6, -58 + i * 14, 14, -50 + i * 14, 34); oval(c, -30, -36, 26, 7, '#ffffff40', -0.1); c.restore(); oval(c, 6, 18, 9, 20, tint(B, -0.2), 0.6); disc(c, -44, -3, 5, '#fff'); disc(c, -45, -2.4, 2.8, '#17131f'); arc(c, -56, 1, 10, 0.5, 1.5, '#17131f', 2); oval(c, -14, -39, 6, 2, tint(B, -0.4)); }); c.restore();
      sea(0, veil(s.p.sea, 0.9), 2); wire(c, '#ffffffb0', 2.4, ...Array.from({ length: 13 }, (_, i) => [-84 + i * 14, wave(-84 + i * 14, 0) + 2]).flat()); for (let i = D.length; i--;) { const q = D[i]; q.v += 330 * dt; q.x += q.u * dt; q.y += q.v * dt; if (q.y > 40) { D.splice(i, 1); continue; } oval(c, q.x, q.y, q.r, q.r * (1 + Math.min(0.7, Math.abs(q.v) / 300)), i % 3 ? '#ffffff' : '#dff2ff'); } return D.length > 0 || jet > 0 || (sw.on && !s.calm) || s.over;
    });
    return sw.api;
  },
});
`;export{e as default};