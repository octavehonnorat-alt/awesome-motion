var e=`import { TAU, at, color, disc, element, poly, speed, tint, wire, clamp } from 'tachyscope';

export default element({
  id: 'pigeons-typing', kind: 'feedback', name: 'Three pigeons', line: 'Somebody is typing: three dots, but alive and on a wire. Clap and they leave for a moment.', paper: '#ffb38a',
  sample: '<div role="status" aria-label="Sam is typing"></div>',
  params: { bird: color('#6b7a99', 'Pigeon'), neck: color('#2f8f7f', 'Neck'), speed },
  setup(s) {
    const p = s.picture(210, 130, { pad: 40 }), B = [0, 1, 2].map(() => ({ f: 0, fly: 0, vx: 0, vy: 0, x: 0, y: 0 })); s.el.style.cursor = 'pointer'; s.on('click', () => B.forEach((b, i) => { if (!b.fly) s.after(i * 90, () => { b.fly = 0.001; b.vx = (i - 1) * 60 + (s.rnd() - 0.5) * 40; b.vy = -150; s.wake(); }); })); const wireY = s.spring(0, 90, 3);
    s.loop((dt, t) => {
      const c = p.wipe(), T = t * s.p.speed, Y = (x: number) => 34 + 12 * (1 - (x / 145) ** 2) + wireY.x * Math.cos(x * 0.011); c.strokeStyle = '#5b1018'; c.lineWidth = 3; c.beginPath(); for (let x = -145; x <= 145; x += 10) c.lineTo(x, Y(x)); c.stroke();
      B.forEach((b, i) => {
        const X = -58 + i * 58; if (b.fly) { b.fly += dt; if (b.fly < 1.6) { b.vy -= 60 * dt; b.x += b.vx * dt; b.y += b.vy * dt; } else { const k = Math.min(1, (b.fly - 1.6) / 0.9); b.x = (1 - k) ** 2 * (i - 1 || 0.6) * 130; b.y = -((1 - k) ** 2) * 130; if (k === 1) { b.fly = b.x = b.y = 0; s.to(wireY, 0, 34); } } } const air = b.fly > 0, ph = ((T * 0.8 - i * 0.22) % 1 + 1) % 1, nod = air ? 0 : Math.max(0, Math.sin(ph * TAU * 1)) ** 2, C = s.p.bird; c.globalAlpha = air ? 1 - clamp((-b.y - 40) / 45, 0, 1) : 1; at(c, X + b.x, Y(X) + b.y, air ? -0.3 : 0, () => {
          for (const q of [-4, 4]) if (!air) wire(c, '#d9594a', 2.4, q, -8, q, 1, q + 4, 1); poly(c, tint(C, -0.3), -14, -16, -36, -6 + nod * 3, -33, -14, -12, -26); c.fillStyle = C; c.beginPath(); c.moveTo(-24, -16); c.bezierCurveTo(-14, -2, 14, -3, 18, -18); c.bezierCurveTo(20, -32, 4, -36, -6, -30); c.closePath(); c.fill(); if (air) { const w = Math.sin(t * 34 + i) * 26; poly(c, tint(C, -0.15), -10, -24, 8, -26, -12, -30 - w); poly(c, tint(C, 0.25), -8, -22, 6, -24, -18, -26 - w * 0.8); } else { c.fillStyle = tint(C, 0.28); c.beginPath(); c.moveTo(-22, -16); c.quadraticCurveTo(-6, -32, 6, -22); c.quadraticCurveTo(0, -8, -22, -16); c.fill(); for (const q of [0, 6]) wire(c, tint(C, -0.35), 2.4, -10 + q, -20, -6 + q, -12); }
          const hx = 13 + nod * 7, hy = -44 + nod * 9; c.strokeStyle = s.p.neck; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(9, -26); c.quadraticCurveTo(14, -34, hx, hy + 5); c.stroke(); c.strokeStyle = '#a46bb0'; c.lineWidth = 4; c.beginPath(); c.moveTo(14, -28); c.lineTo(hx + 3, hy + 11); c.stroke(); disc(c, hx, hy, 9, C); poly(c, '#3b3450', hx + 7, hy - 2, hx + 17, hy + 2 + nod * 2, hx + 7, hy + 4); disc(c, hx + 7, hy - 2, 2.2, '#fff'); disc(c, hx + 2, hy - 2, 3.2, '#ff8f3d'); disc(c, hx + 2.4, hy - 2, 1.6, '#17131f');
        }); c.globalAlpha = 1;
      }); return true;
    });
  },
});
`;export{e as default};