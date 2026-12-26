var e=`import { along, at, color, element, poly, range, tint } from 'tachyscope';

export default element({
  id: 'long-balloons', kind: 'type', name: 'Balloon letters', line: 'Long balloons blown up one after another. Click and they all let go.', paper: '#8fd0ff', wide: true,
  sample: '<h2>Hooray</h2>',
  params: { one: color('#ff5a4a', 'First'), two: color('#ffd45c', 'Second'), three: color('#0f8a7e', 'Third'), size: range(21, 12, 28, 'Size', 'Width when full.') },
  setup(s) {
    const t = s.writing({ step: 3, tracking: 46, pad: 60 }), K = t.line.strokes, B = K.map((_, i) => ({ f: s.spring(0, 90, 9), wait: 0.2 + i * 0.13, fly: 0, vx: 0, vy: 0, w: 0 })); s.press((w) => { if (w === 'over') B.forEach((b) => { b.f.v += 1.4; }); });
    s.on('click', () => { B.forEach((b, i) => { if (!b.fly) { b.fly = 0.001 + i * 0; b.vx = (s.rnd() - 0.5) * 420; b.vy = -160 - s.rnd() * 240; b.w = (s.rnd() - 0.5) * 16; } }); s.wake(); });
    s.loop((dt, tm) => {
      let live = false; const c = t.ink(), cols = [s.p.one, s.p.two, s.p.three]; c.lineCap = c.lineJoin = 'round';
      const draw = (i: number, under: boolean) => { const k = K[i], b = B[i], f = Math.max(0, b.f.x), R = Math.max(2, s.p.size * f), col = cols[i % 3], p = new Path2D(k.d); c.save(); if (b.fly) { const m = b.fly, z = [k.pts[0], k.pts[1]]; c.translate(z[0] + b.vx * m + 30 * Math.sin(m * 19 + i), z[1] + b.vy * m + 30 * Math.cos(m * 15 + i)); c.rotate(b.w * m); c.scale(1 - m * 0.4, 1 - m * 0.4); c.translate(-z[0], -z[1]); c.globalAlpha = Math.max(0, 1 - m * 1.1); } if (under) { c.translate(4, 9); c.strokeStyle = '#1b5a8a30'; c.lineWidth = R; c.stroke(p); c.restore(); return; }
        c.strokeStyle = tint(col, -0.28); c.lineWidth = R; c.stroke(p); c.save(); c.translate(-R * 0.045, -R * 0.07); c.strokeStyle = col; c.lineWidth = R * 0.84; c.stroke(p); c.restore(); c.save(); c.translate(R * 0.13, R * 0.24); c.globalAlpha *= 0.4; c.strokeStyle = tint(col, 0.45); c.lineWidth = R * 0.12; c.stroke(p); c.restore(); if (f > 0.4) { c.save(); c.translate(-R * 0.2, -R * 0.26); c.strokeStyle = '#ffffffd8'; c.lineWidth = R * 0.13; c.setLineDash([k.length * 0.3, k.length * 0.05, 1, k.length]); c.lineDashOffset = -k.length * 0.08; c.stroke(p); c.setLineDash([]); c.restore(); } const [x, y, a] = along(k, 0); if (!k.closed) at(c, x, y, a, () => poly(c, tint(col, -0.3), -R * 0.42, 0, -R * 0.42 - 7, -4.4, -R * 0.42 - 7, 4.4)); c.restore(); };
      B.forEach((b, i) => { if (b.fly) { b.fly += dt; b.f.x = Math.max(0.12, b.f.x - dt * 1.3); b.f.target = b.f.x; b.f.v = 0; live = true; if (b.fly > 1.3) { b.fly = 0; b.wait = 0.2 + i * 0.13; b.f.x = b.f.target = 0; } } else if (b.wait > 0) { live = true; if ((b.wait -= dt) <= 0) s.to(b.f, 1); } }); K.forEach((_, i) => draw(i, true)); K.forEach((_, i) => { if (!B[i].f.x && !B[i].fly) return; draw(i, false); }); void tm; return live;
    });
  },
});
`;export{e as default};