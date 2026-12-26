var e=`import { TAU, along, color, element, range } from 'tachyscope';

export default element({
  id: 'matchsticks', kind: 'type', name: 'Matchsticks', line: 'Laid out in matches. One strike and the flame walks the whole word.', paper: '#1f2b4d', wide: true,
  sample: '<h2>Ignite</h2>',
  params: { wood: color('#f0cf9a', 'Wood'), head: color('#e0383e', 'Head'), pace: range(1, 0.4, 2.5, 'Pace', 'How fast the fire moves.') },
  setup(s) {
    const t = s.writing({ step: 2, tracking: 30 }), m: { x: number; y: number; a: number; l: number; at: number; r: number }[] = [];
    let n = 0;
    for (const k of t.line.strokes) { const c = Math.max(1, Math.round(k.length / 27)), g = k.length / c; for (let i = 0; i < c; i++) { const [x, y] = along(k, i * g + 1), [u, v] = along(k, (i + 1) * g - 1); m.push({ x: (x + u) / 2, y: (y + v) / 2, a: Math.atan2(v - y, u - x) + (s.rnd() - 0.5) * 0.09, l: Math.min(30, g + 1.5), at: n++ * 0.16, r: s.rnd() }); } }
    const total = n * 0.16; let now = -1.2, lit = true;
    s.on('click', () => { now = -0.1; lit = true; s.wake(); });
    s.loop((dt) => {
      now += dt * s.p.pace; if (now > total + 5.2) { now = -2.2; }
      const c = t.ink(), relay = (now - total - 3.4) / 1.6; c.lineCap = 'round';
      for (const k of m) {
        const age = now - k.at, burnt = Math.max(0, Math.min(1, age / 1.5)), back = relay > 0 ? Math.max(0, Math.min(1, relay * 2.4 - k.at / total * 1.4)) : 0, b = back > 0 ? 0 : burnt;
        c.save(); c.translate(k.x, k.y + (back > 0 && back < 1 ? -(1 - back) * 16 : 0)); c.rotate(k.a); c.globalAlpha = back > 0 ? back : relay > 0 ? Math.max(0.0, 1 - relay * 3) : 1;
        const L = k.l / 2, curl = b * (k.r - 0.5) * 7;
        c.strokeStyle = '#0a102466'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(-L + 1.5, 2.4); c.lineTo(L - 0.5, 2.4); c.stroke();
        c.lineWidth = 3.2 - b * 1.1; c.strokeStyle = s.p.wood; c.beginPath(); c.moveTo(-L + 1.5, 0); c.quadraticCurveTo(0, 0, L - 1.5, curl); c.stroke();
        if (b > 0) { c.strokeStyle = '#15110f'; c.beginPath(); c.moveTo(-L + 1.5, 0); const e = -L + 1.5 + (2 * L - 3) * Math.min(1, b * 1.1); c.quadraticCurveTo((e - L) / 2, 0, e, curl * b); c.stroke(); if (b < 1) { c.strokeStyle = '#ff8a2b'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(e, curl * b); c.lineTo(e - 2, curl * b); c.stroke(); } }
        else { c.strokeStyle = '#ffffff55'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-L + 4, -0.8); c.lineTo(L - 2, -0.8); c.stroke(); }
        c.fillStyle = b > 0.05 ? '#0e0b0a' : s.p.head; c.beginPath(); c.ellipse(-L + 1.8, 0, 3.9 - b * 1.2, 2.9 - b * 0.8, 0, 0, TAU); c.fill(); if (b <= 0.05) { c.fillStyle = '#ffffff70'; c.beginPath(); c.ellipse(-L + 1, -1, 1.2, 0.8, 0, 0, TAU); c.fill(); }
        c.restore(); c.globalAlpha = 1;
      }
      c.globalCompositeOperation = 'lighter';
      for (const k of m) { const age = now - k.at; if (age < 0 || age > 1.75 || !lit) continue;
        const u = age / 1.75, L = k.l / 2, f = -L + 1.8 + (2 * L - 4) * Math.min(1, u * 1.2), x = k.x + Math.cos(k.a) * f, y = k.y + Math.sin(k.a) * f, h = (u < 0.12 ? 34 * (u / 0.12) : 25 * (1 - ((u - 0.12) / 0.88) ** 3)) * (0.9 + 0.14 * Math.sin(s.time * 23 + k.r * 40)), w = h * 0.24, sway = Math.sin(s.time * 6 + k.x * 0.05) * 2.4;
        for (const [q, col] of [[1, '#ff5a1f66'], [0.7, '#ffab2ecc'], [0.4, '#fff0b8']] as const) { c.fillStyle = col; c.beginPath(); c.moveTo(x + sway * q * 1.6, y - h * q); c.bezierCurveTo(x + w * q * 0.6 + sway * q, y - h * q * 0.55, x + w * q * 1.25, y + 1, x, y + 2.4); c.bezierCurveTo(x - w * q * 1.25, y + 1, x - w * q * 0.6 + sway * q, y - h * q * 0.55, x + sway * q * 1.6, y - h * q); c.fill(); }
        const g = c.createRadialGradient(x, y - h * 0.3, 0, x, y - h * 0.3, 30); g.addColorStop(0, '#ff8a2b3c'); g.addColorStop(1, '#ff8a2b00'); c.fillStyle = g; c.fillRect(x - 30, y - 42, 60, 60); }
      c.globalCompositeOperation = 'source-over';
      return true;
    });
  },
});
`;export{e as default};