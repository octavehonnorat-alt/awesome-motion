import { color, element, range } from 'tachyscope';

export default element({
  id: 'ransom-note', kind: 'type', name: 'Ransom note', line: 'Cut from magazines and re-glued twelve times a second, like stop motion.', paper: '#c9b6e4', wide: true,
  sample: '<h2>Pay attention</h2>',
  params: { one: color('#c3202f', 'First paper'), two: color('#ffd45c', 'Second paper'), three: color('#ffffff', 'Third paper'), four: color('#25408f', 'Fourth paper'), fps: range(6, 1, 14, 'Frames', 'Frames per second.') },
  setup(s) {
    s.css('&{font-size:.82em;line-height:1.35}& .c{padding:.06em .13em;margin:0 -.015em;filter:drop-shadow(.01em .03em .02em #0005);will-change:transform}& .c b{display:inline-block;padding:.04em .15em .06em;font-weight:inherit}'); const fonts = ['Georgia,serif', '"Helvetica Neue",Arial,sans-serif', 'inherit', '"Courier New",monospace', 'Impact,"Arial Narrow",sans-serif'];
    const C = s.split().map((n, i) => { const b = document.createElement('b'); b.textContent = s.rnd() < 0.35 ? n.dataset.c!.toUpperCase() : n.dataset.c!; n.replaceChildren(b); b.style.fontFamily = fonts[Math.floor(s.rnd() * 5)]; b.style.fontSize = `${(0.84 + s.rnd() * 0.4).toFixed(2)}em`; b.style.lineHeight = '1.05'; return { n, b, k: (i * 3 + Math.floor(s.rnd() * 2)) % 4, a: (s.rnd() - 0.5) * 11 }; }); let t = 1;
    s.loop((dt) => { if ((t += dt) * s.p.fps > 1) { t = 0; const P = [s.p.one, s.p.two, s.p.three, s.p.four], ink = ['#fff3df', '#2b2430', '#c3202f', '#ffd45c']; for (const c of C) { const j = () => (s.rnd() - 0.5) * 9; c.b.style.background = P[c.k]; c.b.style.color = ink[c.k]; c.b.style.clipPath = `polygon(${j() + 4}% ${j() + 3}%,${96 + j() * 0.6}% ${4 + j()}%,${97 + j() * 0.5}% ${96 + j() * 0.6}%,${50 + j()}% ${98 + j() * 0.3}%,${3 + j() * 0.5}% ${95 + j() * 0.6}%)`; c.n.style.transform = `rotate(${(c.a + (s.rnd() - 0.5) * 3).toFixed(1)}deg) translateY(${((s.rnd() - 0.5) * 0.03).toFixed(3)}em)`; } } return true; });
  },
});
