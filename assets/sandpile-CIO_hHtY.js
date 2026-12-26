var e=`import { clamp, color, element, range } from 'tachyscope';

export default element({
  id: 'sandpile', kind: 'surface', name: 'Sandpile', line: 'One rule: four grains on a square and it topples onto its neighbours. Nobody drew this carpet.', paper: '#5b1018', wide: true,
  sample: '<div role="img" aria-label="A pattern made by toppling sand"></div>',
  params: { none: color('#4a0811', 'No grain'), one: color('#c3202f', 'One grain'), two: color('#ffb38a', 'Two grains'), three: color('#fff3df', 'Three grains'), pace: range(260, 20, 1200, 'Pace', 'Grains per second.') },
  setup(s) {
    s.css('&{min-height:220px;background:var(--none);touch-action:pan-y;cursor:crosshair}'); const p = s.pen({ under: true }), R = 58; let Z = 3, W = 0, H = 0, G = new Int32Array(0), img: ImageData | null = null, px = new Uint32Array(0), M = document.createElement('canvas'), m = M.getContext('2d')!, load = 0, todo: number[] = []; s.press(); const word = (h: string) => { const v = parseInt(h.slice(1), 16); return (255 << 24) | ((v & 255) << 16) | (v & 0xff00) | (v >> 16); };
    const drop = (x: number, y: number, k: number) => { const i = clamp(Math.round(y), 1, H - 2) * W + clamp(Math.round(x), 1, W - 2); G[i] += k; if (G[i] > 3) todo.push(i); }; const settle = (most: number) => { while (todo.length && most > 0) { const list = todo; todo = []; for (const i of list) { const q = G[i] >> 2; if (!q) continue; most--; G[i] -= q << 2; const x = i % W, y = (i / W) | 0; if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) { G[i] = 0; continue; } for (const j of [i - 1, i + 1, i - W, i + W]) { const was = G[j]; G[j] += q; if (was < 4 && G[j] > 3) todo.push(j); } } } };
    s.on('click', () => { drop(((s.x + 1) / 2) * W, ((s.y + 1) / 2) * H, 900); s.wake(); });
    s.loop((dt) => {
      Z = Math.max(1.5, Math.min(p.w, p.h) / (R * 2.4)); const c = p.wipe(), w = Math.max(20, Math.ceil(p.w / Z)) | 1, h = Math.max(20, Math.ceil(p.h / Z)) | 1; if (w !== W || h !== H) { W = w; H = h; G = new Int32Array(W * H); todo = []; load = 0; M = document.createElement('canvas'); m = M.getContext('2d')!; M.width = W; M.height = H; img = m.createImageData(W, H); px = new Uint32Array(img.data.buffer); drop((W - 1) / 2, (H - 1) / 2, Math.round(2.1 * Math.PI * R * R)); settle(4e6); } load += dt * s.p.pace; const k = Math.floor(load); load -= k; if (k) { if (s.over) drop(((s.x + 1) / 2) * W, ((s.y + 1) / 2) * H, k * 2); else drop((W - 1) / 2, (H - 1) / 2, k); } settle(26000); const C = [s.p.none, s.p.one, s.p.two, s.p.three].map(word); for (let i = 0; i < G.length; i++) px[i] = C[G[i] > 3 ? 3 : G[i]]; m.putImageData(img!, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(M, (-W * Z) / 2, (-H * Z) / 2, W * Z, H * Z); return !s.calm;
    });
  },
});
`;export{e as default};