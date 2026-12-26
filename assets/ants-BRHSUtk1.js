var e=`import { TAU, along, color, element, range } from 'tachyscope';

export default element({
  id: 'ants', kind: 'type', name: 'Ant trail', line: 'A few hundred ants that know how to spell. Wave at them and they scatter.', paper: '#f6efe2', wide: true,
  sample: '<h2>Picnic</h2>',
  params: { ant: color('#3a1a14', 'Ants'), size: range(1, 0.6, 1.8, 'Size', 'Size of one ant.'), pace: range(13, 4, 40, 'Pace', 'Walking speed.') },
  setup(s) {
    const t = s.writing({ step: 2, tracking: 34, pad: 40 }), ants = t.line.strokes.flatMap((k) => Array.from({ length: Math.max(1, Math.round(k.length / 7.6)) }, (_, i) => ({ k, d: (i + 0.3 * s.rnd()) * 7.6, side: (s.rnd() - 0.5) * 4.6, x: s.rnd() * t.width, y: s.rnd() < 0.5 ? -40 : 140, a: 0, v: 0.8 + s.rnd() * 0.4, f: s.rnd() * 9, panic: 0 })));
    s.loop((dt) => {
      const c = t.ink(), z = s.p.size;
      c.lineCap = 'round';
      for (const q of ants) {
        q.d += s.p.pace * q.v * dt; if (q.d > q.k.length) q.d -= q.k.length;
        const [x, y, a] = along(q.k, q.d), e = q.k.closed ? 1 : 1, gx = x - Math.sin(a) * q.side * e, gy = y + Math.cos(a) * q.side * e; let vx = (gx - q.x) * 3.2, vy = (gy - q.y) * 3.2; const px = q.x - t.x, py = q.y - t.y, d = Math.hypot(px, py);
        if (d < 34) { q.panic = 1; vx = (px / (d + 1)) * 150 + (s.rnd() - 0.5) * 90; vy = (py / (d + 1)) * 150 + (s.rnd() - 0.5) * 90; } else q.panic = Math.max(0, q.panic - dt * 1.3);
        const sp = Math.hypot(vx, vy), cap = 70 + 60 * q.panic; if (sp > cap) { vx *= cap / sp; vy *= cap / sp; }
        const far = Math.hypot(gx - q.x, gy - q.y); if (s.calm) { q.x = gx; q.y = gy; q.a = a; } else { q.x += vx * dt; q.y += vy * dt; }
        const want = far < 3 && !q.panic ? a : Math.atan2(vy, vx); let da = want - q.a; da = Math.atan2(Math.sin(da), Math.cos(da)); q.a += da * Math.min(1, dt * 14); q.f += dt * (9 + Math.min(sp, cap) * 0.45);
        const ca = Math.cos(q.a) * z, sa = Math.sin(q.a) * z; c.setTransform(t.k * ca, t.k * sa, -t.k * sa, t.k * ca, (q.x + 40) * t.k, (q.y + 40) * t.k);
        const w = Math.sin(q.f) * 0.8; c.strokeStyle = s.p.ant; c.lineWidth = 0.42; c.beginPath(); for (const [o, g] of [[-0.9, 1], [0.1, -1], [1.0, 1]]) { c.moveTo(o, 0); c.lineTo(o + w * g + (o - 0.1) * 0.9, 2.5); c.moveTo(o, 0); c.lineTo(o - w * g + (o - 0.1) * 0.9, -2.5); } c.moveTo(2.4, 0.3); c.lineTo(4.0, 1.2 + w * 0.3); c.moveTo(2.4, -0.3); c.lineTo(4.0, -1.2 + w * 0.3); c.stroke();
        c.fillStyle = s.p.ant; c.beginPath(); c.ellipse(-2.1, 0, 1.75, 1.2, 0, 0, TAU); c.ellipse(0.1, 0, 1, 0.72, 0, 0, TAU); c.ellipse(2.1, 0, 0.98, 0.9, 0, 0, TAU); c.fill(); c.fillStyle = '#ffffff50'; c.beginPath(); c.ellipse(-2.4, -0.4, 0.6, 0.28, 0, 0, TAU); c.fill();
      }
      return true;
    });
  },
});
`;export{e as default};