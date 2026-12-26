var e=`import { at, clamp, color, disc, element, pill, poly, range, tint, wire } from 'tachyscope';

export default element({
  id: 'galton-board', kind: 'number', name: 'Galton board', line: 'Every ball decides left or right eleven times, and together they always draw the same hill. Move sideways to tilt the board and spoil the odds.', paper: '#0b6b62',
  sample: '<div role="img" aria-label="Two hundred and forty balls falling into a bell curve"></div>',
  params: { one: color('#ffd45c', 'First ball'), two: color('#ff8f5c', 'Second ball'), three: color('#fff3df', 'Third ball'), wood: color('#8a4b22', 'Frame'), balls: range(240, 60, 320, 'Balls', 'How many fall before it starts again.') },
  setup(s) {
    const p = s.picture(320, 380), R = 11, G = 22, Y0 = -138, DY = 13.4, F = 172, bins: number[][] = Array.from({ length: R + 1 }, () => []), live: { i: number; k: number; d: number; t: number; c: number; y: number; v: number }[] = [], tilt = s.spring(0, 70, 11); let sent = 0, due = 0, rest = 0, drop = 0; const pick = () => +(s.rnd() < clamp(0.5 + tilt.x * 1.5, 0.05, 0.95)), again = () => { if (!drop) drop = 0.001; s.wake(); }; s.press((w) => { if (w === 'move' || w === 'over') s.to(tilt, clamp(s.x, -1, 1) * 0.16); if (w === 'out') s.to(tilt, 0); }); s.on('click', again);
    if (s.calm) for (let i = 0; i < s.p.balls; i++) { let k = 0; for (let r = 0; r < R; r++) k += +(s.rnd() < 0.5); bins[k].push(i % 3); sent++; } const X = (r: number, k: number) => (k - r / 2) * G, spot = (k: number, n: number): [number, number] => [X(R, k) + ((n % 3) - 1) * 6.7 + (Math.floor(n / 3) % 2 ? 0.7 : -0.7), F - 4 - Math.floor(n / 3) * 6];
    s.loop((dt) => {
      if (!s.calm) { if (drop) { drop += dt; if (drop > 0.95) { drop = 0; bins.forEach((b) => (b.length = 0)); live.length = 0; sent = 0; rest = 0; } } else if (sent < s.p.balls) { due += dt * 34; while (due > 1 && sent < s.p.balls) { due--; live.push({ i: 0, k: 0, d: pick(), t: 0, c: sent++ % 3, y: 0, v: 0 }); } } else if (!live.length && (rest += dt) > 3.2) drop = 0.001; }
      const c = p.wipe(), C = [s.p.one, s.p.two, s.p.three], N = s.p.balls, W = s.p.wood;
      at(c, 0, 0, tilt.x * 0.55, () => {
        pill(c, 2, 5, 300, 362, 20, '#04302c70'); pill(c, 0, 0, 300, 362, 20, tint(W, -0.3)); pill(c, -1, -2, 296, 358, 18, W); pill(c, 0, 0, 276, 342, 10, '#063f3a'); c.save(); c.beginPath(); c.roundRect(-138, -171, 276, 342, 10); c.clip(); poly(c, tint(W, 0.1), -138, -171, -7, -152, -7, -146, -138, -146); poly(c, tint(W, 0.1), 138, -171, 7, -152, 7, -146, 138, -146); for (let i = 0; i < Math.min(30, N - sent); i++) disc(c, ((i * 7.3) % 40) - 20 + (i % 2), -160 - Math.floor(i / 6) * 5, 3.2, C[i % 3]);
        for (let k = 0; k <= R + 1; k++) wire(c, '#0f8a7e', 2.4, X(R, k) - G / 2, 14, X(R, k) - G / 2, F); const g = drop ? 900 * drop * drop : 0; bins.forEach((b, k) => b.forEach((q, n) => { const [x, y] = spot(k, n); disc(c, x, y + g * (1 + (n % 5) * 0.12), 3.3, C[q]); })); if (!drop) { c.strokeStyle = '#ffffff90'; c.lineWidth = 2; c.setLineDash([1, 6]); c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 60; i++) { const u = (i / 60) * R, h = 0.2405 * Math.exp(-((u - 5.5) ** 2) / 5.5); c.lineTo(X(R, u), F - 10 - ((h * N) / 3) * 6); } c.stroke(); c.setLineDash([]); }
        for (let r = 0; r < R; r++) for (let k = 0; k <= r; k++) { disc(c, X(r, k) + 0.8, Y0 + r * DY + 1.4, 3, '#032a27'); disc(c, X(r, k), Y0 + r * DY, 2.6, '#dfe3ea'); }
        for (let i = live.length; i--;) { const b = live[i]; if (b.i < R) { b.t += dt / 0.105; if (b.t >= 1) { b.t -= 1; b.k += b.d; b.i++; b.d = pick(); if (b.i >= R) { b.y = Y0 + R * DY - 6; b.v = 60; } } } if (b.i < R) { const u = b.t, a = X(b.i, b.k), e = X(b.i + 1, b.k + b.d); disc(c, a + (e - a) * u, Y0 + b.i * DY - 6 + DY * u * u - Math.sin(u * Math.PI) * 3.6, 3.3, C[b.c]); } else { const [x, y] = spot(b.k, bins[b.k].length); b.v += 900 * dt; b.y += b.v * dt; if (b.y >= y) { bins[b.k].push(b.c); live.splice(i, 1); disc(c, x, y, 3.3, C[b.c]); } else disc(c, X(R, b.k) + (x - X(R, b.k)) * clamp((b.y - 20) / 60, 0, 1), b.y, 3.3, C[b.c]); } }
        c.restore(); pill(c, -128, 0, 3, 320, 1.5, '#ffffff16');
      }); return !s.calm;
    });
    return { again, get counts() { return bins.map((b) => b.length); } };
  },
});
`;export{e as default};