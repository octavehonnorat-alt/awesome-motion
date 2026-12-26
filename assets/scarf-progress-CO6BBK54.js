var e=`import { at, ball, clamp, color, element, pill, tint, wire } from 'tachyscope';

export default element({
  id: 'scarf-progress', kind: 'feedback', name: 'Scarf progress', line: 'A progress bar being knitted. When it is finished it gets its fringe.', paper: '#ffd9a0', wide: true,
  sample: '<div><progress max="100" value="64" aria-label="Upload"></progress></div>',
  params: { one: color('#c3202f', 'Wool'), two: color('#fff3df', 'Stripe'), needle: color('#8d5a2b', 'Needles') },
  setup(s) {
    const bar = s.el.querySelector('progress'), p = s.picture(350, 100), x = s.spring(0, 22, 9); if (bar) s.attr('class', \`\${bar.className} ts-sr\`.trim(), bar); const read = () => s.to(x, bar ? bar.value / (bar.max || 1) : 0.5); if (bar) { const m = new MutationObserver(read); m.observe(bar, { attributes: true, attributeFilter: ['value', 'max'] }); s.onDispose(() => m.disconnect()); } read(); s.on('click', () => { x.x = 0; s.wake(); }); let busy = 0;
    s.loop((dt, t) => {
      busy += ((x.target < 0.999 ? 1 : 0) - busy) * Math.min(1, dt * 4); const c = p.wipe(), N = 38, R = 7, W = 7.4, L = -146, k = clamp(x.x, 0, 1) * N, full = Math.floor(k), st = (i: number, r: number, g: number) => { const X = L + i * W, Y = -27 + r * 9 + (r * 0), col = Math.floor(i / 4) % 3 === 2 ? s.p.two : s.p.one; for (const q of [-1, 1]) at(c, X + W / 2, Y + 4 + q * 2.1, q * 0.5, () => { pill(c, 0, 0.7, 8.6 * g, 4.5, 2.2, tint(col, -0.32)); pill(c, 0, 0, 8.2 * g, 3.8, 1.9, col); }); }; pill(c, 0, 5, N * W + 14, 72, 10, '#8d5a1b1c'); for (let i = 0; i < full; i++) for (let r = 0; r < R; r++) st(i, r, 1); for (let r = 0; r < Math.floor((k - full) * R); r++) st(full, r, 1);
      const X = L + k * W, wob = Math.sin(t * 9) * busy; if (x.x < 0.995) { for (const q of [0, 1]) at(c, X + 3 + q * 4, -4, 0.12 + q * 0.2 + wob * (q ? 0.14 : 0.05), () => { wire(c, tint(s.p.needle, -0.3), 4.6, 0, 40, 0, -40); wire(c, s.p.needle, 3, -0.6, 40, -0.6, -40); ball(c, 0, 42, 5, '#0b6b62'); }); c.strokeStyle = s.p.one; c.lineWidth = 2.6; c.beginPath(); c.moveTo(X + 6, -30); c.bezierCurveTo(X + 30, -46 + wob * 3, X + 26, 34, Math.max(X + 40, 150), 34); c.stroke(); } if (x.x > 0.97) for (const q of [-1, 1]) for (let r = 0; r < 9; r++) { const X0 = q < 0 ? L : L + N * W, Y0 = -26 + r * 7.4; c.strokeStyle = r % 2 ? s.p.two : s.p.one; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(X0, Y0); c.quadraticCurveTo(X0 + q * 8, Y0 + Math.sin(t * 2 + r) * 2, X0 + q * 14, Y0 + 2 + Math.sin(t * 2 + r + 1) * 3); c.stroke(); } return true;
    });
  },
});
`;export{e as default};