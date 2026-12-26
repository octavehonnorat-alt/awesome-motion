var e=`import { along, color, element, range } from 'tachyscope';

export default element({
  id: 'ribbon', kind: 'type', name: 'Gymnast ribbon', line: 'Satin ribbon that twists over itself as it runs through the letters.', paper: '#f1d5cf', wide: true,
  sample: '<h2>Encore</h2>',
  params: { front: color('#c3202f', 'Front'), back: color('#ff9d8a', 'Back'), size: range(17, 8, 26, 'Width', 'Width of the ribbon.'), turns: range(1, 0.3, 2.5, 'Twist', 'How often it turns over.') },
  setup(s) {
    const t = s.writing({ step: 1.6, tracking: 34, pad: 34 }); let grow = 0, spin = 0;
    s.press();
    s.loop((dt) => {
      const c = t.ink(), hx = [Math.cos(-0.5), Math.sin(-0.5)]; grow = Math.min(1, grow + dt / 1.7); spin += dt * (s.over ? 2.6 : 0.75);
      if (s.calm) grow = 1;
      const upto = (1 - (1 - grow) ** 2.2) * t.line.length;
      for (const pass of [0, 1]) for (const k of t.line.strokes) {
        const n = k.pts.length / 2, len = Math.max(0, Math.min(k.length, upto - k.start)); if (len <= 0) continue; const m = Math.max(2, Math.floor((n - 1) * (len / k.length)));
        let px = 0, py = 0, qx = 0, qy = 0;
        for (let i = 0; i <= m; i++) {
          const u = i / (n - 1), [x, y, a] = along(k, u * k.length), tw = u * k.length * 0.034 * s.p.turns - spin + k.start * 0.01, w = Math.cos(tw), W = (s.p.size / 2) * (Math.abs(w) * 0.93 + 0.07) * (k.closed ? 1 : Math.min(1, 0.55 + i * 0.12, 0.55 + (m - i) * 0.12)), nx = -Math.sin(a), ny = Math.cos(a), dir = 0.55 * nx + 0.83 * ny, off = Math.sin(tw) * 2.2, ax = x + nx * W * 0.85 + dir * W * 0.3 - off * 0.4, ay = y + ny * W + off * 0.4, bx = x - nx * W * 0.85 - off * 0.4, by = y - ny * W + off * 0.4;
          if (i) {
            c.beginPath(); c.moveTo(px, py); c.lineTo(ax, ay); c.lineTo(bx, by); c.lineTo(qx, qy); c.closePath();
            if (!pass) { c.save(); c.translate(3, 6); c.fillStyle = '#5b101812'; c.fill(); c.restore(); }
            else { const g = 0.5 + 0.5 * Math.sin(tw + a * 1.0 + 0.6), hi = Math.max(0, Math.cos(tw * 1 + a - hx[0])) ** 10; c.fillStyle = w > 0 ? s.p.front : s.p.back; c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 0.6; c.stroke(); c.fillStyle = \`rgba(60,4,12,\${(0.38 * g * (w > 0 ? 1 : 0.7)).toFixed(3)})\`; c.fill(); if (hi > 0.03) { c.fillStyle = \`rgba(255,255,255,\${(hi * 0.5).toFixed(3)})\`; c.fill(); } }
          }
          px = ax; py = ay; qx = bx; qy = by;
        }
      }
      return true;
    });
  },
});
`;export{e as default};