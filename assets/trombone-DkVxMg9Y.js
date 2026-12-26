var e=`import { arc, at, ball, clamp, color, element, oval, pill, ranged, tint, wire } from 'tachyscope';

export default element({
  id: 'trombone', kind: 'slider', name: 'Trombone', line: 'Slide out for a lower note. Move it and you can see the sound leave the bell.', paper: '#c9b6e4',
  sample: '<div><input type="range" aria-label="Pitch" value="45"></div>',
  params: { brass: color('#e0a53a', 'Brass'), sound: color('#5b1018', 'Sound') },
  setup(s) {
    const p = s.picture(300, 130), x = s.spring(0, 260, 21), blow = s.spring(0, 40, 9), W: number[] = []; let last = 0; const r = ranged(s, p, (X) => (X - 10) / 116, (u) => { s.to(x, u); blow.v += 2.4; s.wake(); }); x.x = x.target;
    s.loop((dt, t) => {
      const c = p.wipe(), B = s.p.brass, b = clamp(blow.x * 2 + (r.held ? 0.5 : 0), 0, 1), e = 18 + x.x * 116, tube = (w: number, col: string, ...q: number[]) => { wire(c, tint(col, -0.35), w, ...q); c.save(); c.translate(0, -w * 0.12); wire(c, col, w * 0.68, ...q); c.translate(0, -w * 0.16); wire(c, '#ffffffa0', w * 0.18, ...q); c.restore(); };
      if (b > 0.1 && (last -= dt) < 0) { W.push(0); last = 0.12 + x.x * 0.12; } for (let i = W.length; i--;) { W[i] += dt * 1.25; if (W[i] > 1) { W.splice(i, 1); continue; } c.globalAlpha = 1 - W[i]; arc(c, -96, 24, 16 + W[i] * 40, 2.45, 3.85, s.p.sound, 3.4 * (1 - W[i]) + 0.6); } c.globalAlpha = 1; const sh = b * Math.sin(t * 70) * 0.7; c.save(); c.translate(0, sh);
      tube(8, B, -60, 24, 6, 24); c.fillStyle = tint(B, -0.3); c.beginPath(); c.moveTo(-40, 20); c.quadraticCurveTo(-80, 19, -100, -6); c.lineTo(-100, 54); c.quadraticCurveTo(-80, 29, -40, 28); c.fill(); c.fillStyle = B; c.beginPath(); c.moveTo(-40, 21); c.quadraticCurveTo(-78, 20, -98, -3); c.lineTo(-98, 40); c.quadraticCurveTo(-78, 26, -40, 26); c.fill(); oval(c, -100, 24, 6, 31, tint(B, -0.45)); oval(c, -101, 24, 3.4, 28, '#3a190b'); c.strokeStyle = tint(B, -0.35); c.lineWidth = 8; c.beginPath(); c.arc(6, 4, 20, -Math.PI / 2, Math.PI / 2); c.stroke(); c.strokeStyle = B; c.lineWidth = 5; c.stroke();
      tube(5, '#dfe3ea', -52, -16, 44 + 6, -16); tube(5, '#dfe3ea', -52, -38, 50, -38); wire(c, tint(B, -0.2), 5, -52, -16, -52, -38); at(c, -58, -38, 0, () => { pill(c, -6, 0, 12, 7, 2, '#dfe3ea'); pill(c, -13, 0, 4, 13, 2, '#aab1c0'); }); wire(c, tint(B, -0.2), 5, -14, -16, -14, 22); tube(8, B, e - 30, -38, e, -38); tube(8, B, e - 30, -16, e, -16); c.strokeStyle = tint(B, -0.35); c.lineWidth = 8; c.beginPath(); c.arc(e, -27, 11, -Math.PI / 2, Math.PI / 2); c.stroke(); c.strokeStyle = B; c.lineWidth = 5.2; c.stroke(); wire(c, tint(B, -0.2), 5, e - 24, -38, e - 24, -16); ball(c, e + 12, -27, 4.6, s.p.sound); c.restore(); return W.length > 0 || r.held;
    });
    return r.api;
  },
});
`;export{e as default};