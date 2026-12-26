var e=`import { TAU, arc, at, clamp, color, disc, element, oval, pill, poly, range, roam, say, tint, veil } from 'tachyscope';

export default element({
  id: 'audience', kind: 'cursor', name: 'Audience', line: 'A full house, and you are the show. Everybody watches you, except the ones who are asleep. Click for applause.', paper: '#5b1018', wide: true,
  sample: '<div></div>',
  params: { seat: color('#c3202f', 'Seats'), one: color('#0f8a7e', 'First coat'), two: color('#25408f', 'Second coat'), three: color('#f5cf4a', 'Third coat'), size: range(62, 40, 110, 'Size', 'Width of a seat.', 'px') },
  setup(s) {
    s.css('&{min-height:200px;touch-action:pan-y;overflow:hidden}'); const p = s.pen({ under: true }), m = roam(s, 0.36), R = Array.from({ length: 397 }, () => [s.rnd(), s.rnd(), s.rnd(), s.rnd()]), SK = ['#f3c7a0', '#d99a6c', '#8d5a3b', '#f7d9bd', '#5f3a28'], HA = ['#2b2430', '#7c4a24', '#d9a441', '#e8e2d8', '#a03a1c']; let clap = 0; s.press((w) => { if (w === 'down') { clap = 2.8; s.wake(); } });
    s.loop((dt, t) => {
      m.step(dt, t); clap = Math.max(0, clap - dt); const c = p.wipe(), Z = s.p.size, z = Z / 62, cols = Math.ceil(p.w / Z) + 2, rows = Math.ceil(p.h / (Z * 0.92)) + 1, C = [s.p.one, s.p.two, s.p.three, '#fff3df', '#ff8f5c'];
      for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
        const k = R[(r * 53 + q * 7) % 397], x = (q - (cols - 1) / 2 + (r % 2 ? 0.25 : -0.25)) * Z, y = -p.h / 2 + Z * 0.62 + r * Z * 0.92, dx = m.x - x, dy = m.y - y, d = Math.hypot(dx, dy), n = 1 / (d + 46), sleep = k[3] > 0.955 && !clap, lx = sleep ? 0 : dx * n, ly = sleep ? 0.5 : dy * n, on = clap > k[1] * 0.5 && clap > 0, hop = on ? Math.abs(Math.sin(t * 9 + k[0] * 6)) * 5 * Math.min(1, clap) : 0, skin = SK[Math.floor(k[0] * 5)], hair = HA[Math.floor(k[1] * 5)], kind = Math.floor(k[2] * 5), coat = C[(r * 3 + q * 2 + Math.floor(k[3] * 2)) % 5], near = clamp(1 - d / (Z * 1.3), 0, 1);
        at(c, x, y, 0, () => {
          pill(c, 0, 24, 58, 66, 17, tint(s.p.seat, -0.34)); pill(c, 0, 21, 54, 62, 15, s.p.seat); pill(c, 0, -5, 38, 4, 2, '#ffffff38'); const by = 38 - hop, hx = lx * 5, hy = by - 36 + ly * 3; if (kind === 3) pill(c, hx * 0.5, hy + 7, 37, 40, 16, hair); pill(c, 0, by + 4, 45, 40, 15, tint(coat, -0.2)); pill(c, -2, by + 3, 40, 38, 14, coat); poly(c, tint(coat, -0.3), -7, by - 15, 7, by - 15, 0, by - 2); pill(c, 0, by - 17, 12, 12, 4, tint(skin, -0.14));
          at(c, hx, hy, sleep ? 0.34 : lx * 0.16, () => {
            if (kind === 1) disc(c, -lx * 4, -20, 7, hair); oval(c, 0, 0, 14.6, 16.6, skin); c.fillStyle = hair; if (kind !== 2) { c.beginPath(); c.ellipse(-lx * 2, -4 - ly * 2, 15.8, 15.6, 0, Math.PI * 1.02, TAU - 0.06); c.quadraticCurveTo(2, -9 - ly * 4, -15.6 - lx * 2, -4 - ly * 2); c.fill(); } else for (const e of [-1, 1]) oval(c, e * 14 - lx * 2, 0, 3.4, 7, hair); if (kind === 4) { pill(c, -lx * 2, -11 - ly * 2, 38, 5, 2.5, '#2b2430'); pill(c, -lx * 2, -19 - ly * 2, 24, 14, 4, '#2b2430'); pill(c, -lx * 2, -14.6 - ly * 2, 24, 3.4, 0, s.p.seat); }
            const ex = lx * 6, ey = -1 + ly * 5; if (near > 0) for (const e of [-1, 1]) oval(c, e * 9 + ex * 0.7, ey + 6, 3.6, 2.4, veil('#ff5a4a', near * 0.5)); for (const e of [-6, 6]) if (sleep) arc(c, e + ex, ey, 3, 0.2, 2.9, '#2b2430', 1.6); else { oval(c, e + ex, ey, 3.9, 4.4, '#fff'); disc(c, e + ex + lx * 1.8, ey + ly * 1.9, 2.2, '#17131f'); } if (on) { c.fillStyle = '#5b1018'; c.beginPath(); c.arc(ex * 0.8, ey + 7, 4.6, 0, Math.PI); c.fill(); } else if (sleep) disc(c, ex, ey + 9, 1.8 + Math.sin(t * 2) * 0.6, '#5b1018'); else arc(c, ex * 0.8, ey + 5.6, 3.6, 0.4, 2.74, '#5b1018', 1.5);
          }); if (sleep) for (let i = 0; i < 2; i++) { const u = (t * 0.4 + i * 0.5) % 1; say(c, 'z', 15 + u * 9, -2 - u * 24, 9 + u * 7, \`rgba(255,243,223,\${(1 - u).toFixed(2)})\`); } if (on) { const g = 2.5 + Math.abs(Math.sin(t * 15 + k[0] * 9)) * 8; for (const e of [-1, 1]) at(c, e * g, by + 1, e * 0.32, () => { oval(c, 0, 0, 4.6, 8, tint(skin, -0.12)); oval(c, 0, -0.8, 4, 7.2, skin); }); }
        }, z);
      } return !s.calm;
    });
  },
});
`;export{e as default};