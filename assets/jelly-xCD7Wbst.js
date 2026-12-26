var e=`import { TAU, color, element, range } from 'tachyscope';

export default element({
  id: 'jelly', kind: 'button', name: 'Jelly', line: 'A soft body with weight: poke one side and the other side answers.', paper: '#ffe0d2',
  sample: '<button type="button">Wobble</button>',
  params: { jelly: color('#e23b4e', 'Jelly'), stiffness: range(1, 0.4, 2.2, 'Firmness', 'Low is custard, high is rubber.') },
  setup(s) {
    s.css(\`&{color:#fff;font-weight:800;line-height:1;padding:1.7em 3.3em;outline-offset:16px!important}& .ts-label{display:inline-block;will-change:transform;text-shadow:0 1px 0 #7d0c1688}\`);
    const pen = s.pen({ pad: 36, under: true }), label = s.label(), N = 56, q = new Float32Array(N * 4);
    const rest = (i: number): [number, number] => { const a = (i / N) * TAU, x = Math.cos(a), y = Math.sin(a), e = 0.7; return [Math.sign(x) * Math.abs(x) ** e * s.w / 2, Math.sign(y) * Math.abs(y) ** e * s.h / 2]; };
    s.press((w) => { if (w === 'over' || w === 'down') { const k = w === 'down' ? 260 : 130; for (let i = 0; i < N; i++) { const [rx, ry] = rest(i), dx = rx - s.x * s.w / 2, dy = ry - s.y * s.h / 2, d = Math.hypot(dx, dy) + 14; q[i * 4 + 2] += (dx / d) * k * Math.exp(-d / 90); q[i * 4 + 3] += (dy / d) * k * Math.exp(-d / 90); } } });
    s.loop((dt) => {
      let live = 0, mx = 0, my = 0, tilt = 0;
      const steps = 4, h = dt / steps, K = 300 * s.p.stiffness;
      for (let n = 0; n < steps; n++) for (let i = 0; i < N; i++) {
        const o = i * 4, a = ((i + N - 1) % N) * 4, b = ((i + 1) % N) * 4, [rx, ry] = rest(i);
        let fx = -q[o] * K + (q[a] + q[b] - 2 * q[o]) * 2400, fy = -q[o + 1] * K + (q[a + 1] + q[b + 1] - 2 * q[o + 1]) * 2400;
        if (s.down) { const dx = s.x * s.w / 2 - rx, dy = s.y * s.h / 2 - ry, g = Math.exp(-(dx * dx + dy * dy) / 5200) * 5200; fy += g * 0.9 * Math.sign(-ry || 1) * (ry < 0 ? 1 : 0.4); fx += Math.sign(rx) * g * 0.35; }
        fx += (q[a + 2] + q[b + 2] - 2 * q[o + 2]) * 46; fy += (q[a + 3] + q[b + 3] - 2 * q[o + 3]) * 46; q[o + 2] += (fx - q[o + 2] * 5.2) * h; q[o + 3] += (fy - q[o + 3] * 5.2) * h;
      }
      for (let i = 0; i < N; i++) { const o = i * 4; q[o] += q[o + 2] * dt; q[o + 1] += q[o + 3] * dt; live = Math.max(live, Math.abs(q[o + 2]), Math.abs(q[o + 3])); mx += q[o]; my += q[o + 1]; tilt += q[o + 1] * Math.cos((i / N) * TAU); }
      const c = pen.wipe(), path = (k: number, dx: number, dy: number) => { c.beginPath(); for (let i = 0; i <= N; i++) { const j = (i % N) * 4, m = ((i + 1) % N) * 4, [ax, ay] = rest(i % N), [bx, by] = rest((i + 1) % N), X = (ax + q[j]) * k + dx, Y = (ay + q[j + 1]) * k + dy, U = (bx + q[m]) * k + dx, V = (by + q[m + 1]) * k + dy; if (i) c.quadraticCurveTo(X, Y, (X + U) / 2, (Y + V) / 2); else c.moveTo((X + U) / 2, (Y + V) / 2); } };
      c.globalAlpha = 0.28; c.fillStyle = '#7d0c16'; c.filter = 'blur(7px)'; path(0.95, 2, 14); c.fill(); c.filter = 'none'; c.globalAlpha = 1;
      path(1, 0, 0); c.fillStyle = s.p.jelly; c.fill(); c.save(); c.clip();
      c.globalCompositeOperation = 'multiply'; c.strokeStyle = '#d98a94'; c.lineWidth = 13; c.filter = 'blur(6px)'; path(1.0, 0, -5); c.stroke();
      c.globalCompositeOperation = 'screen'; c.strokeStyle = '#ff9a80'; c.lineWidth = 9; path(0.98, 0, 7); c.globalAlpha = 0.55; c.stroke(); c.restore();
      c.save(); c.lineCap = 'round'; c.strokeStyle = '#fffd'; c.lineWidth = 4.2; c.beginPath(); const A = Math.round(N * 0.60), B = Math.round(N * 0.70); for (let i = A; i <= B; i++) { const [ax, ay] = rest(i); c[i === A ? 'moveTo' : 'lineTo']((ax + q[i * 4]) * 0.9 + 3, (ay + q[i * 4 + 1]) * 0.76 + 1); } c.stroke(); c.lineWidth = 3.6; c.beginPath(); { const i = Math.round(N * 0.735), [ax, ay] = rest(i); c.moveTo((ax + q[i * 4]) * 0.9 + 4, (ay + q[i * 4 + 1]) * 0.76 + 1); c.lineTo((ax + q[i * 4]) * 0.9 + 9, (ay + q[i * 4 + 1]) * 0.76 + 1); } c.stroke(); c.restore();
      label.style.transform = \`translate(\${(mx / N * 2).toFixed(2)}px,\${(my / N * 2 + (s.down ? 1.5 : 0)).toFixed(2)}px) rotate(\${(tilt / N * 0.5).toFixed(2)}deg)\`;
      return live > 0.6 || s.down;
    });
  },
});
`;export{e as default};