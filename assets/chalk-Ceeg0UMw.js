var e=`import { along, at, color, element, pill, range, tint } from 'tachyscope';

export default element({
  id: 'chalk', kind: 'type', name: 'Chalk', line: 'Written on the board with real dust, then wiped with a dirty cloth.', paper: '#24453c', wide: true,
  sample: '<h2>Lesson 1</h2>',
  params: { chalk: color('#fff6e6', 'Chalk'), second: color('#ffc65c', 'Second colour', 'Colour of digits.'), pace: range(300, 80, 900, 'Pace', 'Writing speed.') },
  setup(s) {
    const t = s.writing({ step: 2, tracking: 34, pad: 40 }), K = t.line.strokes, L = t.line.length, mem = document.createElement('canvas'), m = mem.getContext('2d')!; let d = -60, done = 0, key = ''; const chars = [...s.text];
    s.on('click', () => { d = L + s.p.pace * 2.6; s.wake(); });
    s.loop((dt) => {
      if (key !== \`\${t.c.canvas.width}\`) { key = \`\${t.c.canvas.width}\`; mem.width = t.c.canvas.width; mem.height = t.c.canvas.height; done = 0; d = Math.min(d, 0); } const old = d; d += dt * s.p.pace; if (s.calm) d = L; m.setTransform(t.k, 0, 0, t.k, 40 * t.k, 40 * t.k); const c = t.ink(); let tip: number[] | null = null;
      while (done < Math.min(d, L)) { const k = K.find((q) => done >= q.start && done <= q.start + q.length); if (k) { const [x, y, a] = along(k, done - k.start), press = 0.75 + 0.25 * Math.sin(done * 0.13); m.fillStyle = /\\d/.test(chars[k.glyph] ?? '') ? s.p.second : s.p.chalk; for (let i = 0; i < 9; i++) { const o = (s.rnd() + s.rnd() - 1) * 4.4, r = 0.3 + s.rnd() * 0.75; m.globalAlpha = (0.25 + 0.75 * s.rnd()) * press * (1 - Math.abs(o) / 6); m.fillRect(x - Math.sin(a) * o + (s.rnd() - 0.5) * 1.4, y + Math.cos(a) * o + (s.rnd() - 0.5) * 1.4, r * 1.7, r * 1.7); } if (s.rnd() < 0.12) { m.globalAlpha = 0.35; m.fillRect(x + (s.rnd() - 0.5) * 16, y + s.rnd() * 22, 0.7, 0.7); } } done += 0.62; }
      if (d < L) { const k = K.find((q) => d >= q.start && d <= q.start + q.length); if (k) tip = [...along(k, d - k.start)]; } const wipe = (d - L - s.p.pace * 2.6) / (s.p.pace * 1.5);
      if (wipe > 0) { const was = Math.max(0, (old - L - s.p.pace * 2.6) / (s.p.pace * 1.5)), W = t.width + 80; m.globalCompositeOperation = 'destination-out'; m.globalAlpha = 0.86; for (let q = was; q < wipe; q += 0.004) { const x = -40 + W * q, y = 50 + 46 * Math.sin(q * 44); m.beginPath(); m.ellipse(x, y, 26, 34, 0.3, 0, 7); m.fill(); } m.globalCompositeOperation = 'source-over'; if (wipe > 1.05) { m.clearRect(-40, -40, t.width + 80, 180); d = -40; done = 0; } }
      c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(mem, 0, 0); c.setTransform(t.k, 0, 0, t.k, 40 * t.k, 40 * t.k);
      if (tip) at(c, tip[0], tip[1], -0.85, () => { pill(c, 18, 2.4, 34, 8, 2, '#0004'); pill(c, 17, 0, 34, 8, 2, tint(s.p.chalk, -0.14)); pill(c, 17, -1.6, 34, 4.4, 2, s.p.chalk); }); if (wipe > 0 && wipe < 1) { const x = -40 + (t.width + 80) * wipe, y = 50 + 46 * Math.sin(wipe * 44); at(c, x, y, 0.2 * Math.sin(wipe * 44), () => { pill(c, 2, 5, 40, 58, 5, '#0005'); pill(c, 0, 0, 40, 58, 5, '#8d3b1b'); pill(c, -15, 0, 10, 58, 3, '#e9dcc4'); }); }
      return true;
    });
  },
});
`;export{e as default};