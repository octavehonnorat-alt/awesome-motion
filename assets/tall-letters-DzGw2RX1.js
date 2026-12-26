var e=`import { clamp, color, element, range } from 'tachyscope';

export default element({
  id: 'tall-letters', kind: 'type', name: 'Tall letters', line: 'Letters stretch up to meet your pointer, like a crowd trying to see.', paper: '#c3202f', wide: true,
  sample: '<h2>Look here</h2>',
  params: { ink: color('#ffe2c4', 'Letters'), stretch: range(1.5, 0.3, 3, 'Stretch', 'How much they grow.'), reach: range(1.6, 0.5, 4, 'Reach', 'How many neighbours join in.') },
  setup(s) {
    s.css('&{color:var(--ink)}& .c{transform-origin:50% 82%;will-change:transform}'); const C = s.split().map((n, i) => ({ n, i, x: 0, k: s.spring(0, 210, 11) })); const meas = () => { for (const c of C) c.x = c.n.offsetLeft + c.n.offsetWidth / 2; }; meas(); s.onSize(meas); s.press(); let t = 0;
    s.loop((dt) => { t += dt; const px = ((s.x + 1) / 2) * s.w, near = s.over ? clamp(1 - (s.y + 0.2) * 0.5, 0.35, 1.3) : 0; for (const c of C) { const d = (c.x - px) / (s.h * 0.42 * s.p.reach), want = s.over ? Math.exp(-d * d) * near : 0.16 * Math.max(0, Math.sin(t * 2.2 - c.i * 0.55)); c.k.target = want; const k = c.k.x * s.p.stretch; c.n.style.transform = \`scale(\${(1 - k * 0.09).toFixed(3)},\${(1 + k).toFixed(3)}) skewX(\${(s.over ? clamp(d, -1, 1) * k * 5 : 0).toFixed(1)}deg)\`; } return true; });
  },
});
`;export{e as default};