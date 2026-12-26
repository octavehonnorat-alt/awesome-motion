var e=`import { clamp, color, element } from 'tachyscope';

export default element({
  id: 'label-maker', kind: 'type', name: 'Label maker', line: 'Embossed plastic tape, fed out click by click and cut at the end.', paper: '#f5cf4a', wide: true,
  sample: '<h2>DO NOT EAT</h2>',
  params: { tape: color('#c3202f', 'Tape'), ink: color('#ffffff', 'Letters') },
  setup(s) {
    s.css(\`&{font-size:.62em;line-height:1}& .tape{position:relative;display:inline-flex;background:linear-gradient(#ffffff38,#fff0 18% 78%,#0003),var(--tape);color:var(--ink);padding:.28em .5em;font:800 1em/1.1 ui-sans-serif,"Helvetica Neue",Arial,sans-serif;text-transform:uppercase;border-radius:.04em;box-shadow:0 .1em .14em #0004;clip-path:inset(-1em calc(100% - var(--cut,100%)) -1em -1em)}
& .tape b{display:inline-block;min-width:.82em;text-align:center;font-weight:800;text-shadow:0 .012em 0 #0007,.02em .03em .03em #0009,-.012em -.016em 0 #fff8;transform:translateY(calc(var(--j)*.05em)) rotate(calc(var(--j)*1.6deg))}\`);
    const root = s.redraw(); root.innerHTML = '<span class="tape"></span>'; const tape = root.firstElementChild as HTMLElement; for (const ch of s.text) { const b = document.createElement('b'); b.textContent = ch === ' ' ? '\\u00a0' : ch; b.style.setProperty('--j', ((s.rnd() - 0.5) * 2).toFixed(2)); tape.append(b); }
    const n = s.text.length; let i = 0, t = 0, busy = true; const start = () => { i = 0; t = 0; busy = true; s.wake(); }; s.on('click', start);
    s.loop((dt) => { if (!busy) return false; if (s.calm) { tape.style.setProperty('--cut', '110%'); busy = false; return false; } t += dt; const step = 0.17, u = clamp((t - i * step) / 0.07, 0, 1), W = tape.offsetWidth, k = (j: number) => { const b = tape.children[Math.min(j, n) - 1] as HTMLElement | undefined; return j <= 0 ? 0 : j > n ? W : (b!.offsetLeft + b!.offsetWidth); }, a = k(i), b = k(i + 1); tape.style.setProperty('--cut', \`\${(a + (b - a) * u).toFixed(1)}px\`); tape.style.transform = \`translateY(\${u < 1 ? 1 : 0}px)\`; if (t > (i + 1) * step) i++; if (i > n) { busy = false; tape.style.setProperty('--cut', '110%'); void s.play(tape, [{ transform: 'none' }, { transform: 'rotate(-2.4deg) translateY(-.05em)', offset: 0.4 }, { transform: 'rotate(-1.2deg)' }], { duration: 420, fill: 'forwards', easing: 'cubic-bezier(.3,1.6,.5,1)' }); s.fire(); } return true; });
  },
});
`;export{e as default};