var e=`import { along, color, element, range } from 'tachyscope';

export default element({
  id: 'domino-run', kind: 'type', name: 'Domino run', line: 'Every stroke is a line of dominoes. Tip the first one, then watch them stand back up.', paper: '#0b6b62', wide: true,
  sample: '<h2>Topple</h2>',
  params: { tile: color('#fff3df', 'Tile'), side: color('#e5b98a', 'Edge'), pace: range(1, 0.4, 2, 'Pace', 'Speed of the fall.') },
  setup(s) {
    const t = s.writing({ step: 2, tracking: 38, pad: 34 }), gap = 6.4, d: { x: number; y: number; a: number; at: number; i: number }[] = []; let T = 0;
    for (const k of t.line.strokes) { const n = Math.max(2, Math.round(k.length / gap)); for (let i = 0; i <= n - (k.closed ? 1 : 0); i++) { const [x, y, a] = along(k, (i / n) * k.length); d.push({ x, y, a, at: T, i }); T += 0.026; } T += 0.05; }
    const order = [...d].sort((a, b) => a.y - b.y || a.x - b.x), H = 15, W = 5.6, TH = 1.5; let now = -1.4;
    s.on('click', () => { now = 0; s.wake(); });
    s.loop((dt) => {
      now += dt * s.p.pace; const end = T + 1.6; if (now > end + T * 0.5 + 2.4) now = -1.4;
      const c = t.ink(), up = now - end;
      c.lineJoin = 'round';
      const lean = (q: typeof d[0]) => { const f = Math.max(0, now - q.at), g = Math.min(1, (f / 0.3) ** 2), fall = 1.2 * g - (f > 0.3 ? 0.07 * Math.exp(-(f - 0.3) * 9) * Math.sin((f - 0.3) * 32) : 0); const r = Math.max(0, up - (T - q.at) * 0.5); return fall * (up > 0 ? Math.max(0, 1 - (r / 0.34) ** 1.4 * 1) : 1); };
      c.fillStyle = '#03312c55'; for (const q of order) { const l = lean(q), n = Math.sin(l) * H, ca = Math.cos(q.a), sa = Math.sin(q.a), px = -sa * W, py = ca * W, ex = ca * n + 5 * Math.cos(l), ey = sa * n + 3.4 * Math.cos(l); c.beginPath(); c.moveTo(q.x + px, q.y + py * 0.8); c.lineTo(q.x + px + ex, q.y + py * 0.8 + ey); c.lineTo(q.x - px + ex, q.y - py * 0.8 + ey); c.lineTo(q.x - px, q.y - py * 0.8); c.fill(); }
      for (const q of order) {
        const l = lean(q), ca = Math.cos(q.a), sa = Math.sin(q.a), px = -sa * W, py = ca * W * 0.8, tx = ca * Math.sin(l) * H, ty = sa * Math.sin(l) * H * 0.8 - Math.cos(l) * H, ox = ca * Math.cos(l) * TH, oy = sa * Math.cos(l) * TH * 0.8 + Math.sin(l) * TH;
        const quad = (a: number, b: number, col: string) => { c.fillStyle = col; c.beginPath(); c.moveTo(q.x + px + a, q.y + py + b); c.lineTo(q.x + px + tx + a, q.y + py + ty + b); c.lineTo(q.x - px + tx + a, q.y - py + ty + b); c.lineTo(q.x - px + a, q.y - py + b); c.closePath(); c.fill(); };
        const front = oy >= 0 ? 1 : -1; quad(-ox * front, -oy * front, s.p.side);
        c.fillStyle = s.p.side; for (const e of [1, -1]) { c.beginPath(); c.moveTo(q.x + px * e - ox, q.y + py * e - oy); c.lineTo(q.x + px * e + tx - ox, q.y + py * e + ty - oy); c.lineTo(q.x + px * e + tx + ox, q.y + py * e + ty + oy); c.lineTo(q.x + px * e + ox, q.y + py * e + oy); c.fill(); }
        c.beginPath(); c.moveTo(q.x + px + tx - ox, q.y + py + ty - oy); c.lineTo(q.x - px + tx - ox, q.y - py + ty - oy); c.lineTo(q.x - px + tx + ox, q.y - py + ty + oy); c.lineTo(q.x + px + tx + ox, q.y + py + ty + oy); c.fillStyle = '#fff'; c.fill();
        quad(ox * front, oy * front, s.p.tile); c.strokeStyle = '#0b3a3540'; c.lineWidth = 0.35; c.stroke();
        c.strokeStyle = '#5b1018'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(q.x + px * 0.72 + tx * 0.5 + ox * front, q.y + py * 0.72 + ty * 0.5 + oy * front); c.lineTo(q.x - px * 0.72 + tx * 0.5 + ox * front, q.y - py * 0.72 + ty * 0.5 + oy * front); c.stroke();
      }
      return true;
    });
  },
});
`;export{e as default};