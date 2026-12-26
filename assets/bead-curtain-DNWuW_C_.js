var e=`import { clamp, color, disc, element, pill, range, reveal, tint } from 'tachyscope';

export default element({
  id: 'bead-curtain', kind: 'reveal', name: 'Bead curtain', line: 'Somebody walks through it, and the strings swing out of the way.', paper: '#ffd9a0',
  sample: '<section style="background:#0b6b62;color:#fff3df;padding:32px 34px;width:250px;border-radius:10px"><h3 style="font:400 34px/1 Shrikhand,Georgia,serif;margin:0 0 10px">Come in</h3><p style="margin:0;font-weight:600">The kitchen is at the back.</p></section>',
  params: { one: color('#c3202f', 'First bead'), two: color('#f5cf4a', 'Second bead'), three: color('#25408f', 'Third bead'), size: range(6, 4, 12, 'Bead', 'Radius of a bead.', 'px'), time: range(2.8, 1, 7, 'Time', 'Seconds until the way is clear.', 's') },
  setup(s) {
    const p = s.pen({ pad: 60 }); let N: { a: number; v: number; b: number; w: number }[] = []; let was = 0;
    return reveal(s, () => s.p.time, (u, dt) => {
      const c = p.wipe(), g = s.p.size, W = s.w + 14, n = Math.max(2, Math.round(W / (g * 1.9))), C = [s.p.one, s.p.two, s.p.three]; if (N.length !== n || u < was) N = Array.from({ length: n }, () => ({ a: 0, v: 0, b: 0, w: 0 })); was = u; if (u >= 1) return; const rows = Math.ceil((s.h + 18) / (g * 1.86)), top = -s.h / 2 - 12, open = clamp((u - 0.12) / 0.62, 0, 1), e = open * open * (3 - 2 * open), t = s.time;
      N.forEach((q, i) => { const x0 = -W / 2 + (W * (i + 0.5)) / n, d = x0 < 0 ? -1 : 1, near = 1 - Math.abs(x0) / (W / 2), push = u > 0.03 && u < 0.7 ? d * (0.24 + near * 0.62) * Math.sin(clamp((u - 0.03) / 0.5, 0, 1) * Math.PI) : 0, goal = push + Math.sin(t * 1.4 + i * 0.6) * 0.012; q.v += ((goal - q.a) * 62 - q.v * 4.4) * dt; q.a += q.v * dt; q.w += ((q.a - q.b) * 90 - q.w * 5) * dt; q.b += q.w * dt; const rail = d * (W / 2 + 12 + (1 - near) * 5 * 0 + (Math.abs(x0) / (W / 2)) * 30), x = x0 + (rail - x0) * e; c.globalAlpha = clamp((1 - u) * 6, 0, 1); let X = x, Y = top; c.strokeStyle = '#5b101880'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(X, Y); const P: number[] = []; for (let j = 0; j < rows; j++) { const a = q.a + (q.b - q.a) * (j / rows) * 1.9; X += Math.sin(a) * g * 1.86; Y += Math.cos(a) * g * 1.86; P.push(X, Y); c.lineTo(X, Y); } c.stroke(); for (let j = 0; j < rows; j++) { const m = (j + (Math.abs(i - (n - 1) / 2) | 0)) % 8, col = C[m < 3 ? 0 : m < 4 ? 1 : m < 7 ? 2 : 1], z = j === rows - 1 ? g * 1.3 : g; disc(c, P[j * 2], P[j * 2 + 1], z, tint(col, -0.25)); disc(c, P[j * 2] - z * 0.12, P[j * 2 + 1] - z * 0.14, z * 0.82, col); disc(c, P[j * 2] - z * 0.34, P[j * 2 + 1] - z * 0.38, z * 0.24, '#ffffffc0'); } });
      c.globalAlpha = clamp((1 - u) * 6, 0, 1); pill(c, 0, top - 2, W + 74, 9, 4.5, '#7c4f27'); pill(c, 0, top - 4, W + 70, 3, 1.5, '#ffffff40'); for (const q of [-1, 1]) disc(c, q * (W / 2 + 38), top - 2, 8, '#d9a441'); c.globalAlpha = 1;
    }, 0.6);
  },
});
`;export{e as default};