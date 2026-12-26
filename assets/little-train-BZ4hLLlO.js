var e=`import { TAU, along, color, element, range } from 'tachyscope';

export default element({
  id: 'little-train', kind: 'type', name: 'Little train', line: 'Your word becomes the railway, with one very punctual train.', paper: '#b9d3a4', wide: true,
  sample: '<h2>Departures</h2>',
  params: { engine: color('#c3202f', 'Engine'), wagon: color('#25408f', 'Wagons'), rail: color('#4a3b33', 'Rails'), speed: range(70, 20, 200, 'Speed', 'Units per second.') },
  setup(s) {
    const t = s.writing({ step: 2, tracking: 34, pad: 26 }), K = t.line.strokes, puffs: { x: number; y: number; t: number }[] = []; let d = 0, puff = 0;
    const base = document.createElement('canvas'), track = () => { const n = t.c.canvas, b = base.getContext('2d')!; base.width = n.width; base.height = n.height; b.setTransform(t.k, 0, 0, t.k, 26 * t.k, 26 * t.k); b.lineCap = 'butt';
      for (const k of K) { const m = Math.max(1, Math.round(k.length / 6.4)); for (let i = 0; i <= m; i++) { const [x, y, a] = along(k, (i / m) * k.length); b.save(); b.translate(x, y); b.rotate(a); b.fillStyle = '#7d5a3c'; b.fillRect(-1.15, -6.4, 2.3, 12.8); b.restore(); } }
      for (const o of [-3.7, 3.7]) for (const k of K) { b.beginPath(); const n2 = k.pts.length / 2; for (let i = 0; i < n2; i++) { const [x, y, a] = along(k, (i / (n2 - 1)) * k.length); b[i ? 'lineTo' : 'moveTo'](x - Math.sin(a) * o, y + Math.cos(a) * o); } b.strokeStyle = s.p.rail; b.lineWidth = 1.7; b.stroke(); b.strokeStyle = '#fff6'; b.lineWidth = 0.5; b.stroke(); } };
    s.loop((dt) => {
      if (base.width !== t.c.canvas.width) track();
      d = (d + s.p.speed * dt * (t.near ? 1.9 : 1)) % (t.line.length + 90);
      const c = t.ink(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(base, 0, 0); c.setTransform(t.k, 0, 0, t.k, 26 * t.k, 26 * t.k);
      const place = (q: number, draw: () => void) => { const k = K.find((z) => q >= z.start && q <= z.start + z.length); if (!k) return; const u = q - k.start, [x, y, a] = along(k, u), edge = k.closed ? 9 : Math.min(u, k.length - u), z = Math.max(0, Math.min(1, edge / 5)); c.save(); c.translate(x, y); c.rotate(a); c.scale(z, z); draw(); c.restore(); return [x, y, a] as const; };
      for (let i = 3; i >= 1; i--) place(d - i * 17.5, () => { c.fillStyle = '#0003'; c.beginPath(); c.roundRect(-7, -4.4, 14.5, 11.6, 2); c.fill(); c.fillStyle = '#2a2320'; c.fillRect(6, -0.8, 5, 1.6); c.fillStyle = i === 2 ? '#ffd45c' : s.p.wagon; c.beginPath(); c.roundRect(-7.4, -5.6, 14.8, 11.2, 1.8); c.fill(); c.fillStyle = '#ffffff40'; c.fillRect(-7.4, -5.2, 14.8, 2); c.fillStyle = '#0002'; for (let w = -4.6; w < 6; w += 4.6) c.fillRect(w, -5.6, 0.7, 11.2); });
      const e = place(d, () => { c.fillStyle = '#0003'; c.beginPath(); c.roundRect(-8, -4.4, 18, 11.6, 3); c.fill(); c.fillStyle = s.p.engine; c.beginPath(); c.roundRect(-8.4, -5.8, 8.4, 11.6, 1.4); c.fill(); c.beginPath(); c.roundRect(-1, -4.3, 11, 8.6, 4); c.fill(); c.fillStyle = '#ffffff55'; c.fillRect(-0.4, -3.2, 8.6, 1.5); c.fillStyle = '#5b1018'; c.fillRect(-7, -4.4, 5, 8.8); c.fillStyle = '#23262e'; c.beginPath(); c.arc(5.8, 0, 2.5, 0, TAU); c.fill(); c.fillStyle = '#ffd45c'; c.fillRect(1.8, -4.3, 1.2, 8.6); c.beginPath(); c.arc(10, 0, 1.1, 0, TAU); c.fill(); });
      if (e && (puff -= dt) < 0) { puff = 0.13; puffs.push({ x: e[0] + Math.cos(e[2]) * 5.8, y: e[1] + Math.sin(e[2]) * 5.8, t: 0 }); }
      for (let i = puffs.length; i--;) { const p = puffs[i]; p.t += dt; if (p.t > 1.1) { puffs.splice(i, 1); continue; } c.globalAlpha = 0.85 * (1 - p.t / 1.1); c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x + p.t * 5, p.y - p.t * 15, 2 + p.t * 5.5, 0, TAU); c.fill(); } c.globalAlpha = 1;
      return true;
    });
  },
});
`;export{e as default};