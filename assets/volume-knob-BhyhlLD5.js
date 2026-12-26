var e=`import { TAU, at, clamp, color, disc, element, pill, ranged, say, tint } from 'tachyscope';

export default element({
  id: 'volume-knob', kind: 'slider', name: 'Volume knob', line: 'Turn it round. It clicks past every mark, and past ten the cone starts to jump.', paper: '#2b2430',
  sample: '<div><input type="range" aria-label="Volume" min="0" max="11" step="1" value="4"></div>',
  params: { cap: color('#c3202f', 'Knob'), light: color('#ffd45c', 'Lights') },
  setup(s) {
    const p = s.picture(190, 190), a = s.spring(0, 520, 17), A = -2.36, W = 4.72, r = ranged(s, p, (x, y) => { let q = Math.atan2(x, -y); if (r_ && Math.abs(q - (A + r_.u * W)) > 3) q = r_.u > 0.5 ? 2.36 : -2.36; return (clamp(q, -2.36, 2.36) + 2.36) / W; }, (u) => s.to(a, u, 1.5)); const r_: { u: number } | undefined = r; a.x = a.target; const n = +(r.input.max || 100) - +(r.input.min || 0), N = Math.min(24, Math.max(4, Math.round(n / (+r.input.step || 1)) || 11));
    s.loop((_, t) => {
      const c = p.wipe(), loud = clamp((r.u - 0.88) * 8, 0, 1), jx = loud * Math.sin(t * 90) * 1.6; for (let i = 0; i <= N; i++) { const q = A + (i / N) * W, on = i / N <= a.x + 0.01, x = Math.sin(q), y = -Math.cos(q); if (on) { c.globalAlpha = 0.28; disc(c, x * 78, y * 78, 10, i > N * 0.88 ? '#ff5a3c' : s.p.light); c.globalAlpha = 1; } disc(c, x * 78, y * 78, 4.6, on ? (i > N * 0.88 ? '#ff5a3c' : s.p.light) : '#4a4152'); } c.save(); c.translate(jx, 0); disc(c, 4, 9, 60, '#0006'); disc(c, 0, 3, 59, '#17131f'); disc(c, 0, 0, 58, tint(s.p.cap, -0.35));
      at(c, 0, 0, A + a.x * W, () => { for (let i = 0; i < 30; i++) at(c, 0, 0, (i / 30) * TAU, () => pill(c, 55, 0, 8, 5.4, 2.4, tint(s.p.cap, -0.12))); disc(c, 0, 0, 47, s.p.cap); }); const g = c.createLinearGradient(-30, -40, 30, 40); g.addColorStop(0, '#ffffff66'); g.addColorStop(0.5, '#ffffff00'); g.addColorStop(1, '#00000055'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 47, 0, 7); c.fill(); disc(c, 0, 0, 38, tint(s.p.cap, 0.08)); at(c, 0, 0, A + a.x * W, () => { pill(c, 0, -30, 6, 20, 3, '#fff3df'); }); say(c, String(r.api.value), 0, 5, 26, '#fff3df', '800 1px ui-sans-serif, system-ui, sans-serif'); c.restore(); return loud > 0;
    });
    return r.api;
  },
});
`;export{e as default};