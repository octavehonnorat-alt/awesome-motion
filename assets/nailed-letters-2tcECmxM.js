var e=`import { clamp, color, element, range } from 'tachyscope';

export default element({
  id: 'nailed-letters', kind: 'type', name: 'Nailed letters', line: 'Each letter hangs from one nail. Brush past and they swing.', paper: '#dfe3ea', wide: true,
  sample: '<h2>Loose</h2>',
  params: { ink: color('#c3202f', 'Letters'), nail: color('#3a4157', 'Nail'), damp: range(1, 0.3, 3, 'Friction', 'How soon they settle.') },
  setup(s) {
    s.css('&{color:var(--ink)}& .c{position:relative;transform-origin:22% 22%;will-change:transform}& .c::after{content:"";position:absolute;left:calc(22% - .045em);top:calc(22% - .045em);width:.09em;height:.09em;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,var(--nail) 45%)}');
    const C = s.split().map((n) => ({ n, a: 0, v: 0, L: 0.8 + s.rnd() * 0.5 })); let px = 0; s.after(300, () => { C.forEach((c, i) => { c.v = 5 * (i % 2 ? 1 : -1); }); s.wake(); });
    s.on<PointerEvent>('pointermove', (e) => { const dx = clamp(e.clientX - px, -30, 30); px = e.clientX; for (const c of C) { const r = c.n.getBoundingClientRect(); if (e.clientX > r.left - 4 && e.clientX < r.right + 4) c.v -= dx * 0.32; } s.wake(); }); s.on('click', () => { for (const c of C) c.v += (s.rnd() - 0.5) * 34; s.wake(); });
    s.loop((dt) => { let live = false; for (const c of C) { for (let i = 0; i < 2; i++) { c.v += (-Math.sin(c.a - 0.06) * 62 / c.L - c.v * 1.25 * s.p.damp) * dt * 0.5; c.a += c.v * dt * 0.5; } if (Math.abs(c.v) > 0.03 || Math.abs(c.a - 0.06) > 0.01) live = true; if (s.calm) c.a = 0.06; c.n.style.transform = \`rotate(\${c.a.toFixed(3)}rad)\`; } return live && !s.calm; });
  },
});
`;export{e as default};