var e=`import { clamp, color, easeInOut, element, poly } from 'tachyscope';

export default element({
  id: 'marker-link', kind: 'button', name: 'Marker link', line: 'A felt-tip highlight that has a hand behind it: uneven, overlapping, in a hurry.', paper: '#ffffff',
  sample: '<a href="#top">worth underlining</a>',
  params: { ink: color('#ffd93b', 'Marker'), text: color('#2b2430', 'Text') },
  setup(s) {
    s.css('&{color:var(--text);font-weight:700;display:inline-block;padding:.1em .3em;font-size:1.35em}'); const pen = s.pen({ pad: 16, under: true }), n = Array.from({ length: 40 }, () => s.rnd() - 0.5); let f = 0, go = 0; s.press((w) => { if (w === 'over') go = 1; if (w === 'out') go = 0; });
    s.loop((dt) => {
      f = clamp(f + (go ? dt * 1.9 : -dt * 2.8), 0, 1); if (s.calm) f = go; const c = pen.wipe(), W = s.w / 2 + 5, H = s.h / 2; c.globalCompositeOperation = 'multiply';
      const pass = (k: number, y: number, th: number, d: number, seed: number) => { if (k <= 0) return; const N = 18, m = Math.ceil(N * k), up: number[] = [], lo: number[] = []; for (let i = 0; i <= m; i++) { const u = Math.min(i / N, k), x = d * (-W + u * W * 2), s1 = n[(i + seed) % 40], s2 = n[(i * 3 + seed) % 40]; up.push(x + (i === 0 ? s1 * 6 : 0), y - th / 2 + s1 * 2.4 - u * 3 * d); lo.unshift(x + (i === m ? 5 * d : 0) + (i === 0 ? s2 * 9 : 0), y + th / 2 + s2 * 2.4 - u * 3 * d); } const p: number[] = [...up]; for (let i = 0; i < lo.length; i += 2) p.push(lo[i], lo[i + 1]); const q: number[] = []; for (let i = m; i >= 0; i--) { const u = Math.min(i / N, k), s2 = n[(i * 3 + seed) % 40]; q.push(d * (-W + u * W * 2) + (i === m ? 5 * d : 0) + (i === 0 ? s2 * 9 : 0), y + th / 2 + s2 * 2.4 - u * 3 * d); } poly(c, s.p.ink, ...up, ...q); };
      c.globalAlpha = 0.95; pass(easeInOut(clamp(f * 1.8, 0, 1)), -H * 0.2, H * 1.0, 1, 3); pass(easeInOut(clamp(f * 1.8 - 0.8, 0, 1)), H * 0.42, H * 0.92, -1, 17); c.globalCompositeOperation = 'source-over'; if (f < 0.04) { c.globalAlpha = 1; pass(1, H * 0.72, 3.4, 1, 9); } c.globalAlpha = 1; return go ? f < 1 : f > 0;
    });
  },
});
`;export{e as default};