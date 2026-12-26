var e=`import { TAU, color, element, range } from 'tachyscope';

export default element({
  id: 'neon', kind: 'type', name: 'Neon tube', line: 'Bent glass that takes a few tries to light. Touch a letter and it shorts.', paper: '#17131f', wide: true,
  sample: '<h2>Open late</h2>',
  params: { gas: color('#ff4d5e', 'Gas'), second: color('#4de1ff', 'Second gas', 'Colour of every other word.'), glow: range(1, 0.2, 1.6, 'Glow', 'Light thrown on the wall.') },
  setup(s) {
    const t = s.writing({ step: 3, tracking: 34, pad: 46 }), G = t.line.glyphs, on = Array.from({ length: G }, (_, i) => -0.3 - i * 0.11 - s.rnd() * 0.5), level = new Float32Array(G), words: number[] = []; let w = 0;
    [...s.text].forEach((ch, i) => { if (ch === ' ') w++; words[i] = w; });
    const wall = t.line.strokes.map((k) => new Path2D(k.d));
    s.loop((dt) => {
      let live = false;
      t.line.strokes.forEach((k) => { if (Math.hypot(k.pts[0] - t.x, 0) < 9e9 && t.near) for (let i = 0; i < k.pts.length; i += 6) if (Math.hypot(k.pts[i] - t.x, k.pts[i + 1] - t.y) < 9 && on[k.glyph] > 1.2) { on[k.glyph] = -0.05; } });
      for (let i = 0; i < G; i++) { on[i] += dt; const a = on[i], strike = a > 1 ? 1 : a < 0 ? 0 : Math.sin(a * 91 + i) * Math.sin(a * 47 + i * 3) > 0.25 - a * 0.9 ? 0.35 + 0.65 * a : 0.04; level[i] = a > 1 ? 1 - 0.05 * Math.max(0, Math.sin(s.time * 37 + i)) * (i % 5 === 2 ? 1 : 0) : strike; if (a < 1.05) live = true; }
      const c = t.ink(); c.lineCap = 'round'; c.lineJoin = 'round';
      const each = (f: (p: Path2D, l: number, col: string) => void) => t.line.strokes.forEach((k, i) => f(wall[i], level[k.glyph], words[k.glyph] % 2 ? s.p.second : s.p.gas));
      c.save(); c.translate(3, 6); each((p, l) => { c.strokeStyle = \`rgba(0,0,0,\${0.5 - 0.3 * l})\`; c.lineWidth = 6; c.stroke(p); }); c.restore();
      c.globalCompositeOperation = 'lighter';
      for (const [wd, a] of [[60, 0.028], [40, 0.045], [25, 0.075], [15, 0.14]]) each((p, l, col) => { c.globalAlpha = a * l * s.p.glow; c.strokeStyle = col; c.lineWidth = wd; c.stroke(p); });
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
      each((p, l, col) => { c.strokeStyle = '#4a4356'; c.lineWidth = 7; c.stroke(p); c.globalAlpha = 0.25 + 0.75 * l; c.strokeStyle = col; c.lineWidth = 6.2; c.stroke(p); c.globalAlpha = l; c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(p); c.globalAlpha = 0.55 * (1 - l * 0.6); c.save(); c.translate(-1.2, -1.4); c.strokeStyle = '#fff'; c.lineWidth = 0.9; c.stroke(p); c.restore(); c.globalAlpha = 1; });
      for (const k of t.line.strokes) if (!k.closed) for (const e of [0, k.pts.length - 2]) { c.fillStyle = '#0c0a10'; c.beginPath(); c.arc(k.pts[e], k.pts[e + 1], 4.6, 0, TAU); c.fill(); c.strokeStyle = '#6d6580'; c.lineWidth = 1; c.stroke(); }
      return live || G > 4 && s.time % 7 < 0.4;
    });
  },
});
`;export{e as default};