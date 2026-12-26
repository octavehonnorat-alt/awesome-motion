var e=`import { at, ball, clamp, color, disc, element, oval } from 'tachyscope';

export default element({
  id: 'bowling', kind: 'button', name: 'Bowling', line: 'Every letter is a pin. Click for a strike; the machine puts them back.', paper: '#f2b8a4',
  sample: '<button type="button">Let’s go</button>',
  params: { lane: color('#e8b56f', 'Lane'), ball: color('#25408f', 'Ball'), ink: color('#5b1018', 'Letters') },
  setup(s) {
    s.css('&{color:var(--ink);font:400 27px/1 Shrikhand,Georgia,serif;letter-spacing:.05em;padding:26px 40px 24px 62px;border-radius:12px;background:linear-gradient(#ffffff70 0 3px,#fff0 3px),repeating-linear-gradient(#0000 0 11px,#7c4f2730 11px 12.4px),var(--lane);box-shadow:0 7px 0 #9c6a34;transition:translate .1s,box-shadow .1s}&:active{translate:0 4px;box-shadow:0 3px 0 #9c6a34}& .c{will-change:transform}');
    const L = s.split('c'), p = s.pen({ pad: 46 }), B = L.map(() => ({ x: 0, y: 0, a: 0, u: 0, v: 0, w: 0, hit: false })), lean = s.spring(0, 180, 9); let X = 0, V = 0, roll = 0, mode = 0, T = 0; const X0 = () => -s.w / 2 + 34, at0 = L.map(() => 0); s.press((w) => { if (mode) return; if (w === 'over') s.to(lean, 1); if (w === 'out') s.to(lean, 0); });
    s.on('click', () => { if (mode || s.calm) return; L.forEach((n, i) => { at0[i] = n.offsetLeft + n.offsetWidth / 2; }); const r = s.el.getBoundingClientRect(), k = r.width / (s.w || 1); L.forEach((n, i) => { const q = n.getBoundingClientRect(); at0[i] = (q.left + q.width / 2 - r.left) / k - s.w / 2; }); mode = 1; T = 0; X = X0(); V = 150; s.to(lean, 0); s.wake(); });
    s.loop((dt) => {
      const c = p.wipe(); let x = X0() + lean.x * 7, y = 3; if (mode === 1) { T += dt; V = Math.min(760, V + 2300 * dt); X += V * dt; x = X; B.forEach((b, i) => { if (!b.hit && X + 15 > at0[i] - 5) { b.hit = true; b.u = 120 + s.rnd() * 230; b.v = -210 - s.rnd() * 210; b.w = (s.rnd() - 0.3) * 17; } if (b.hit) { b.v += 900 * dt; b.x += b.u * dt; b.y += b.v * dt; b.a += b.w * dt; } }); if (T > 1.25) { mode = 2; T = 0; B.forEach((b) => { b.x = 0; b.y = -s.h - 40; b.a = 0; b.v = 0; b.hit = false; }); } } else if (mode === 2) { T += dt; x = X0() - 90 * (1 - clamp((T - 0.35) / 0.4, 0, 1)) ** 2; B.forEach((b, i) => { if (T < i * 0.045) return; b.v += 1900 * dt; b.y += b.v * dt; if (b.y > 0) { b.y = 0; b.v *= -0.32; if (Math.abs(b.v) < 30) b.v = 0; } }); if (T > 1.1) { mode = 0; B.forEach((b) => { b.x = b.y = b.a = 0; }); } } roll = x / 14; L.forEach((n, i) => { const b = B[i], o = b.hit ? clamp(1 - (b.y - 30) / 60, 0, 1) : mode === 2 ? clamp(1 + (b.y + 24) / 26, 0, 1) : 1; n.style.transform = \`translate(\${b.x.toFixed(1)}px,\${b.y.toFixed(1)}px) rotate(\${b.a.toFixed(2)}rad)\`; n.style.opacity = o.toFixed(2); });
      const fade = clamp((s.w / 2 + 40 - x) / 26, 0, 1); if (x > -s.w / 2 - 20 && fade > 0) { c.globalAlpha = fade * clamp((x + s.w / 2 + 14) / 20, 0, 1); oval(c, x + 1, y + 15, 14, 3.4, '#5b101850'); ball(c, x, y, 15, s.p.ball); at(c, x, y, roll, () => { for (const [a, b] of [[3, -7], [8, -3], [2, -1]]) disc(c, a, b, 1.9, '#0b1533'); }); c.globalAlpha = 1; } return mode > 0;
    });
  },
});
`;export{e as default};