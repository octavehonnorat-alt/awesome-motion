var e=`import { clamp, color, element } from 'tachyscope';

export default element({
  id: 'pop-up', kind: 'type', name: 'Pop-up letters', line: 'Letters cut in the page that lift off as you pass and lie back down behind you.', paper: '#ffc7d1', wide: true,
  sample: '<h2>Stand up</h2>',
  params: { page: color('#ffc7d1', 'Page'), ink: color('#0b6b62', 'Letters'), hole: color('#e79aab', 'Hole') },
  setup(s) {
    s.css('&{perspective:5em;perspective-origin:50% 40%}& .c{position:relative;transform-style:preserve-3d;color:var(--hole)}& .c b{position:absolute;inset:0;font-weight:inherit;color:var(--ink);transform-origin:50% 84%;will-change:transform}& .c u{position:absolute;inset:0;text-decoration:none;color:#5b101855;transform-origin:50% 84%;filter:blur(.03em);will-change:transform}'); const C = s.split().map((n, i) => { const u = document.createElement('u'), b = document.createElement('b'); u.textContent = b.textContent = n.dataset.c!; n.append(u, b); return { n, b, u, a: s.spring(0, 150, 9), i, x: 0 }; }); const meas = () => { for (const c of C) c.x = c.n.offsetLeft + c.n.offsetWidth / 2; }; meas(); s.onSize(meas); s.press(); let idle = 0;
    s.loop((dt) => { idle += dt; const px = ((s.x + 1) / 2) * s.w, wave = ((idle * 0.42) % 1.5) * (C.length + 6) - 3; for (const c of C) { const up = s.over ? clamp(1.25 - Math.abs(c.x - px) / (s.h * 0.95), 0, 1) : clamp(1.3 - Math.abs(c.i - wave) / 2.2, 0, 1); c.a.target = up; const a = c.a.x; c.b.style.transform = \`rotateX(\${(a * -56).toFixed(1)}deg)\`; c.b.style.filter = \`brightness(\${(1 + 0.35 * a).toFixed(2)})\`; c.u.style.transform = \`skewX(\${(-34 * a).toFixed(1)}deg) scaleY(\${(1 - 0.34 * a).toFixed(2)})\`; c.u.style.opacity = a.toFixed(2); } return true; });
  },
});
`;export{e as default};