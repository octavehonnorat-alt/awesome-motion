var e=`import { TAU, along, color, element, range } from 'tachyscope';

export default element({
  id: 'beads', kind: 'type', name: 'Beads', line: 'Glass beads threaded on wire. Push them along with your finger and they knock together.', paper: '#ffd9a0', wide: true,
  sample: '<h2>Bonjour</h2>',
  params: { one: color('#c3202f', 'First'), two: color('#0b6b62', 'Second'), three: color('#ffffff', 'Third'), size: range(9.5, 6, 14, 'Size', 'Diameter of a bead.') },
  setup(s) {
    const t = s.writing({ step: 3, tracking: 32 }); let sprites: HTMLCanvasElement[] = [], made = '';
    const rows = t.line.strokes.map((k, j) => { const gap = s.p.size, n = Math.max(1, Math.floor((k.length + (k.closed ? 0 : gap * 0.6)) / gap)); return { k, x: Array.from({ length: n }, (_, i) => -i * gap - 60 - j * 26), v: new Float32Array(n), n }; });
    const ball = (hex: string) => { const n = document.createElement('canvas'), c = n.getContext('2d')!; n.width = n.height = 96; c.translate(48, 48); c.fillStyle = hex; c.beginPath(); c.arc(0, 0, 46, 0, TAU); c.fill(); c.save(); c.clip(); let g = c.createRadialGradient(-14, -18, 6, 0, 0, 50); g.addColorStop(0, '#fff8'); g.addColorStop(0.45, '#fff0'); g.addColorStop(0.72, '#0000'); g.addColorStop(1, '#0007'); c.fillStyle = g; c.fillRect(-48, -48, 96, 96); g = c.createRadialGradient(8, 26, 2, 8, 26, 26); g.addColorStop(0, '#ffffff70'); g.addColorStop(1, '#fff0'); c.fillStyle = g; c.fillRect(-48, -48, 96, 96); c.restore(); c.fillStyle = '#fffe'; c.beginPath(); c.ellipse(-15, -21, 9, 5.5, -0.6, 0, TAU); c.fill(); return n; };
    s.loop((dt) => {
      const key = s.p.one + s.p.two + s.p.three; if (key !== made) { made = key; sprites = [s.p.one, s.p.two, s.p.three].map(ball); }
      const c = t.ink(), D = s.p.size, h = dt / 3; let live = false;
      for (const r of rows) {
        const L = r.k.length, pad = Math.max(0, L - (r.n - 1) * D) / 2;
        for (let q = 0; q < 3; q++) for (let i = 0; i < r.n; i++) {
          const home = L - pad - i * D; let f = (home - r.x[i]) * 42 - r.v[i] * 6.2; const p = along(r.k, r.x[i]), d = Math.hypot(p[0] - t.x, p[1] - t.y);
          if (d < 20 && r.x[i] > 0) f += (20 - d) * 260 * Math.sign((p[0] - t.x) * Math.cos(p[2]) + (p[1] - t.y) * Math.sin(p[2]) || 1);
          r.v[i] += f * h; r.x[i] += r.v[i] * h;
          if (i && r.x[i - 1] - r.x[i] < D) { const o = (D - (r.x[i - 1] - r.x[i])) / 2; r.x[i - 1] += o; r.x[i] -= o; const a = r.v[i - 1], b = r.v[i]; r.v[i - 1] = b * 0.85 + a * 0.1; r.v[i] = a * 0.85 + b * 0.1; }
          if (Math.abs(r.v[i]) > 0.6) live = true;
        }
      }
      if (s.calm) for (const r of rows) for (let i = 0; i < r.n; i++) r.x[i] = r.k.length - Math.max(0, r.k.length - (r.n - 1) * D) / 2 - i * D;
      c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#7a4a1c'; c.lineWidth = 1.5; for (const r of rows) c.stroke(new Path2D(r.k.d));
      c.fillStyle = '#5b2a0830'; for (const r of rows) for (let i = 0; i < r.n; i++) if (r.x[i] > -D) { const [x, y] = along(r.k, r.x[i]); c.beginPath(); c.arc(x + 1.6, y + 3.2, D / 2, 0, TAU); c.fill(); }
      rows.forEach((r, j) => { for (let i = 0; i < r.n; i++) if (r.x[i] > -D * 0.6 && r.x[i] < r.k.length + D) { const [x, y] = along(r.k, r.x[i]); c.drawImage(sprites[(i + j) % 5 === 0 ? 1 : (i + j) % 2 ? 2 : 0], x - D / 2 - 0.25, y - D / 2 - 0.25, D + 0.5, D + 0.5); } });
      return live;
    });
  },
});
`;export{e as default};