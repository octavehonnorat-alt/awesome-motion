var e=`import { clamp, color, element, range } from 'tachyscope';

export default element({
  id: 'singing-plate', kind: 'surface', name: 'Singing plate', line: 'Sand on a metal plate that hums. It gathers wherever the plate stays still. Move across to change the note.', paper: '#25408f', wide: true,
  sample: '<div></div>',
  params: { plate: color('#1d2f6b', 'Plate'), sand: color('#ffe2b0', 'Sand'), grains: range(5200, 1500, 9000, 'Grains', 'How much sand.') },
  setup(s) {
    s.css('&{min-height:220px;background:var(--plate);touch-action:pan-y}'); const p = s.pen({ under: true }), MODES = [[1, 2], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [1, 6], [3, 7], [5, 6]], N = 128; s.press(); let X = new Float32Array(0), n = 0, k = 3, mix = 1, auto = 0, asp = 0, img: ImageData | null = null, px = new Uint32Array(0); const plates = new Map<number, Float32Array>(); let was = 3;
    /** How far each spot of the plate moves on one note: worked out once, then looked up for every grain. */
    const plate = (i: number) => { let g = plates.get(i); if (g) return g; const [a, b] = MODES[i], P = Math.PI / 2; g = new Float32Array(N * N); for (let v = 0; v < N; v++) for (let u = 0; u < N; u++) { const x = ((u + 0.5) / N * 2 - 1) * asp, y = (v + 0.5) / N * 2 - 1; g[v * N + u] = Math.cos(a * P * x) * Math.cos(b * P * y) - Math.cos(b * P * x) * Math.cos(a * P * y); } plates.set(i, g); return g; };
    const set = (i: number) => { i = clamp(i, 0, MODES.length - 1); if (i === k) return; was = k; k = i; mix = 0; s.wake(); }; s.on('pointermove', () => set(Math.floor(((s.x + 1) / 2) * MODES.length))); s.on('click', () => { for (let i = 0; i < n * 2; i++) X[i] = s.rnd() * 2 - 1; s.wake(); });
    s.loop((dt) => {
      const want = Math.round(s.p.grains); if (want !== n) { const Y = new Float32Array(want * 2); for (let i = 0; i < want * 2; i++) Y[i] = i < n * 2 ? X[i] : s.rnd() * 2 - 1; X = Y; n = want; } if (!s.over && !s.calm) { auto += dt; if (auto > 4.6) { auto = 0; set((k + 1) % MODES.length); } } mix = Math.min(1, mix + dt * 2); const c = p.wipe(), H = p.h, W = p.w; if (asp !== W / H) { asp = W / H; plates.clear(); } const A = plate(k), B = plate(was), g = 0.075 * Math.min(2, dt * 60), M = N * N - 1;
      for (let r = s.calm ? 110 : 1; r--;) for (let i = 0; i < n * 2; i += 2) { const q = Math.min(M, (((X[i + 1] + 1) * N) >> 1) * N + (((X[i] + 1) * N) >> 1)), j = Math.abs(A[q] * mix + B[q] * (1 - mix)) * g; let x = X[i] + ((s.rnd() - 0.5) * j) / asp, y = X[i + 1] + (s.rnd() - 0.5) * j; if (x > 1) x = 2 - x; else if (x < -1) x = -2 - x; if (y > 1) y = 2 - y; else if (y < -1) y = -2 - y; X[i] = x; X[i + 1] = y; }
      const w = c.canvas.width, h = c.canvas.height; if (!w || !h) return !s.calm; if (!img || img.width !== w || img.height !== h) { img = c.createImageData(w, h); px = new Uint32Array(img.data.buffer); } px.fill(0); const v = parseInt(s.p.sand.slice(1), 16), ink = (255 << 24) | ((v & 255) << 16) | (v & 0xff00) | (v >> 16), z = Math.max(1, Math.round((1.4 * w) / W)); for (let i = 0; i < n * 2; i += 2) { const a = Math.min(w - z, ((X[i] + 1) * w) >> 1), b = Math.min(h - z, ((X[i + 1] + 1) * h) >> 1); for (let e = 0; e < z; e++) { const o = (b + e) * w + a; px.fill(ink, o, o + z); } } c.putImageData(img, 0, 0); return !s.calm;
    });
    return { note: set };
  },
});
`;export{e as default};