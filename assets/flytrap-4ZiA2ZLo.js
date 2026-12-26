var e=`import { at, clamp, color, disc, element, oval, pill, poly, switchable, tint, wire } from 'tachyscope';

export default element({
  id: 'flytrap', kind: 'toggle', name: 'Flytrap', line: 'It waits with its mouth open. Click and it snaps. Click again and the fly gets away.', paper: '#ffc7d1',
  sample: '<button type="button" aria-label="Spam filter"></button>',
  params: { leaf: color('#2f8f5b', 'Plant'), mouth: color('#c3202f', 'Mouth'), pot: color('#25408f', 'Pot') },
  setup(s) {
    s.css('&{width:180px;height:190px}'); const p = s.pen({ box: [200, 210], pad: 10 }), open = s.spring(1, 420, 13), mad = s.spring(0, 200, 5), flee = s.spring(0, 9, 6); const sw = switchable(s, (v) => { if (v) { s.to(open, 0, -16); s.after(160, () => s.to(mad, 0, 14)); s.after(900, () => s.to(mad, 0, 8)); } else { s.to(open, 1.06); flee.x = 0; flee.v = 0; s.to(flee, 1); } }); flee.x = flee.target = 1; s.press((w) => { if (w === 'over' && !sw.on) s.to(open, 1.22); if (w === 'out' && !sw.on) s.to(open, 1); if (w === 'over' && sw.on) s.to(mad, 0, 7); });
    s.loop((_, t) => {
      const c = p.wipe(), L = s.p.leaf, sway = Math.sin(t * 1.4) * 2.4 + mad.x * 1.8, hx = -26 + sway, hy = -22 + Math.abs(mad.x) * 0.8, a = clamp(open.x, -0.05, 1.4) * 0.56; oval(c, 0, 92, 40, 5, '#a0405033'); c.strokeStyle = tint(L, -0.15); c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(2, 50); c.bezierCurveTo(10, 24, -34, 22, hx - 4, hy + 4); c.stroke(); for (const [q, r] of [[-1, 0.5], [1, 0.3]]) at(c, 2, 46, 0, () => { c.scale(q, 1); c.rotate(-r + Math.sin(t * 1.2 + q) * 0.03); c.fillStyle = L; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(22, -22, 52, -6); c.quadraticCurveTo(26, 10, 0, 0); c.fill(); wire(c, tint(L, -0.25), 1.6, 4, -1, 44, -6); });
      const jaw = (q: number) => at(c, hx, hy, -0.16 + q * a, () => { c.scale(1, q); c.fillStyle = tint(L, q > 0 ? -0.16 : 0); c.beginPath(); c.moveTo(-8, 0); c.bezierCurveTo(-6, 42, 74, 46, 86, 0); c.closePath(); c.fill(); c.fillStyle = s.p.mouth; c.beginPath(); c.moveTo(4, 0); c.bezierCurveTo(8, 25 * (0.3 + a), 66, 27 * (0.3 + a), 78, 0); c.closePath(); c.fill(); for (let i = 0; i < 7; i++) { const x = 16 + i * 10.4 + (q > 0 ? 5 : 0); c.strokeStyle = tint(L, 0.35); c.lineWidth = 3; c.beginPath(); c.moveTo(x, 1); c.quadraticCurveTo(x + 3, -8, x + 1, -15); c.stroke(); } });
      const fly = (x: number, y: number, z = 1) => at(c, x, y, Math.sin(t * 7) * 0.2, () => { for (const q of [-1, 1]) oval(c, q * 5, -5 + Math.sin(t * 90) * 1.5, 6, 3.6, '#ffffffd0', q * -0.6); oval(c, 0, 0, 6.4, 4.8, '#2b2430'); disc(c, 5, -1.4, 2.6, '#8a2030'); }, z); jaw(1); if (!sw.on) { const g = 1 - clamp(flee.x, 0, 1), r = 1 - g; fly(hx + 46 + Math.sin(t * 2.3) * 20 * r + g * 0, hy - 6 + Math.sin(t * 3.7) * 13 * r - Math.sin(flee.x * Math.PI) * 34); } jaw(-1); if (sw.on && Math.abs(mad.x) > 0.12) { const q = Math.abs(mad.x); for (let i = 0; i < 3; i++) wire(c, '#5b1018', 2.6, hx + 24 + i * 16, hy - 42 - q * 3, hx + 21 + i * 19, hy - 50 - q * 6); }
      const P = s.p.pot; oval(c, 0, 52, 32, 7, '#4a2413'); poly(c, tint(P, -0.25), -32, 56, 32, 56, 24, 92, -24, 92); poly(c, P, -32, 56, 14, 56, 9, 92, -24, 92); pill(c, 0, 56, 76, 14, 5, tint(P, -0.3)); pill(c, 0, 54, 76, 13, 5, P); return !s.calm && (!sw.on || s.over);
    });
    return sw.api;
  },
});
`;export{e as default};