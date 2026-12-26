var e=`import { clamp, color, element, range } from 'tachyscope';

export default element({
  id: 'flip-dots', kind: 'type', name: 'Flip dots', line: 'The bus sign: little discs with a dark side and a bright side, flipped by a passing magnet.', paper: '#17131f', wide: true,
  sample: '<h2>LINE 12</h2>',
  params: { on: color('#e9f03c', 'Bright side'), off: color('#2f2a3a', 'Dark side'), rows: range(17, 9, 30, 'Rows', 'Dots from top to bottom.') },
  setup(s) {
    s.css('&{line-height:1}& .d{position:relative;display:inline-block;color:#0000;padding:0 .1em}'); const root = s.redraw(); root.className += ' d'; root.textContent = s.text; const pen = s.pen({ host: root }); let want = new Uint8Array(0), f = new Float32Array(0), v = new Float32Array(0), cols = 0, rows = 0, key = '', sweep = -1, mx = -99, my = -99;
    const read = () => { rows = Math.round(s.p.rows); const g = pen.h / rows; cols = Math.max(1, Math.floor(pen.w / g)); const o = document.createElement('canvas'); o.width = cols * 4; o.height = rows * 4; const c = o.getContext('2d', { willReadFrequently: true })!, st = getComputedStyle(s.el); c.font = \`\${st.fontWeight} \${parseFloat(st.fontSize) * ((rows * 4) / pen.h)}px \${st.fontFamily}\`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s.text, o.width / 2, o.height * 0.53); const d = c.getImageData(0, 0, o.width, o.height).data; want = new Uint8Array(cols * rows); f = new Float32Array(cols * rows); v = new Float32Array(cols * rows); for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { let a = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) a += d[((y * 4 + j) * o.width + x * 4 + i) * 4 + 3]; want[y * cols + x] = a > 1900 ? 1 : 0; } sweep = -2; };
    s.on<PointerEvent>('pointermove', (e) => { const r = root.getBoundingClientRect(); mx = ((e.clientX - r.left) / r.width) * cols; my = ((e.clientY - r.top) / r.height) * rows; s.wake(); }); s.on('pointerleave', () => { mx = my = -99; s.wake(); }); s.on('click', () => { f.fill(0); sweep = -2; s.wake(); });
    s.loop((dt) => {
      const st = getComputedStyle(s.el), k = \`\${pen.w | 0},\${pen.h | 0},\${s.p.rows | 0},\${st.fontFamily},\${document.fonts.status}\`; if (k !== key) { key = k; read(); } if (sweep < cols + 2) sweep += dt * 46; if (s.calm) sweep = cols + 2; const c = pen.wipe(), g = pen.h / rows, x0 = -(cols * g) / 2 + g / 2, y0 = -pen.h / 2 + g / 2; let live = sweep < cols + 2;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const i = y * cols + x, near = Math.hypot(x - mx, y - my) < 2.6, to = x > sweep ? 0 : near ? 1 - want[i] : want[i]; if (f[i] !== to) { f[i] = clamp(f[i] + Math.sign(to - f[i]) * dt * 9, 0, 1); live = true; if (s.calm) f[i] = to; } const q = Math.cos(f[i] * Math.PI), X = x0 + x * g, Y = y0 + y * g, R = g * 0.43; c.fillStyle = '#00000059'; c.beginPath(); c.arc(X, Y + 0.6, R, 0, 7); c.fill(); c.fillStyle = q < 0 ? s.p.on : s.p.off; c.beginPath(); c.ellipse(X, Y, R, R * Math.max(0.12, Math.abs(q)), -0.78, 0, 7); c.fill(); } void v; return live;
    });
  },
});
`;export{e as default};