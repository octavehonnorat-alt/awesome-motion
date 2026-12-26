var e=`import { blend, clamp, color, disc, element, pill, switchable, tint, veil, wire } from 'tachyscope';

export default element({
  id: 'plug', kind: 'toggle', name: 'Plug', line: 'Pushes itself into the socket with a spark. The cable follows, because cables do.', paper: '#ffd9a0',
  sample: '<button type="button" aria-label="Power"></button>',
  params: { plug: color('#c3202f', 'Plug'), socket: color('#ffffff', 'Socket'), light: color('#35c67a', 'Light') },
  setup(s) {
    s.css('&{width:200px;height:90px}'); const p = s.pen({ box: [240, 130], pad: 20 }), k = s.spring(0, 210, 14), sparks: number[][] = []; let was = 0; const sw = switchable(s, (v) => s.to(k, v ? 1 : 0, v ? 3 : -5)); s.press((w) => { if (w === 'over' && !sw.on) s.to(k, 0.12); if (w === 'out' && !sw.on) s.to(k, 0); });
    s.loop((dt) => {
      const c = p.wipe(), x = -34 + k.x * 50, P = s.p.plug; if (sw.on && k.x > 0.96 && was <= 0.96) for (let i = 0; i < 12; i++) sparks.push([34, (s.rnd() - 0.5) * 26, -60 - s.rnd() * 170, (s.rnd() - 0.5) * 260, 0]); was = k.x;
      pill(c, 67, 4, 66, 78, 13, '#8d5a1b33'); pill(c, 67, 0, 66, 78, 13, tint(s.p.socket, -0.14)); pill(c, 65, -1, 62, 76, 12, s.p.socket); pill(c, 48, 0, 26, 50, 7, tint(s.p.socket, -0.1)); for (const y of [-11, 11]) pill(c, 42, y, 15, 5.4, 2.6, '#2b2430'); const L = clamp(sw.on ? k.x : 0, 0, 1); disc(c, 84, 0, 5, blend('#c9bfb2', s.p.light, L)); if (L > 0.1) { c.globalAlpha = 0.3 * L; disc(c, 84, 0, 11, s.p.light); c.globalAlpha = 1; }
      const far = c.createLinearGradient(-116, 0, -84, 0); far.addColorStop(0, veil(tint(P, -0.45), 0)); far.addColorStop(1, tint(P, -0.45)); c.strokeStyle = far; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 28, 0); const sag = 24 - k.x * 18; c.bezierCurveTo(x - 58, sag * 0.4, -84, sag + 16, -112, 8); c.stroke(); for (const y of [-11, 11]) { pill(c, x + 18, y + 1, 24, 5, 2, '#8b93a5'); pill(c, x + 18, y, 24, 4, 2, '#e8ebf2'); }
      c.fillStyle = tint(P, -0.3); c.beginPath(); c.roundRect(x - 26, -18, 36, 40, [16, 6, 6, 16]); c.fill(); c.fillStyle = P; c.beginPath(); c.roundRect(x - 26, -20, 36, 39, [16, 6, 6, 16]); c.fill(); pill(c, x - 5, -13, 22, 3, 1.5, '#ffffff66'); for (const q of [-12, -6, 0]) wire(c, tint(P, -0.25), 2, x + q, -4, x + q, 10);
      c.globalAlpha = 1; for (let i = sparks.length; i--;) { const q = sparks[i]; q[4] += dt; if (q[4] > 0.32) { sparks.splice(i, 1); continue; } const X = q[0], Y = q[1]; q[0] += q[2] * dt; q[1] += q[3] * dt; q[3] += 500 * dt; wire(c, '#ffc22e', 2.4, X, Y, q[0] + q[2] * 0.02, q[1] + q[3] * 0.02); } return sparks.length > 0;
    });
    return sw.api;
  },
});
`;export{e as default};