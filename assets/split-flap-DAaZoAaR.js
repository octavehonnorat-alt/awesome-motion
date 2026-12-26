var e=`import { color, element, words } from 'tachyscope';

export default element({
  id: 'split-flap', kind: 'type', name: 'Split flap', line: 'The departures board: every tile clatters through the alphabet to its letter.', paper: '#4a0811', wide: true,
  sample: '<h2>PARIS 18:42</h2>',
  params: { tile: color('#2b2430', 'Tile'), ink: color('#ffe2b0', 'Letters'), next: words('ON TIME', 'Next message', 'What it turns to on click or hover.') },
  setup(s) {
    s.css(\`&{letter-spacing:0;line-height:1;font-weight:700;font-size:.72em}& .f{position:relative;width:.86em;height:1.24em;margin:.03em;background:var(--tile);color:var(--ink);border-radius:.09em;text-align:center;line-height:1.24em;perspective:4em;font-size:1em;font-family:ui-sans-serif,"Helvetica Neue",Arial,sans-serif;box-shadow:0 .05em .1em #0008}
& .f i{position:absolute;left:0;right:0;height:50%;overflow:hidden;font-style:normal;background:linear-gradient(#ffffff14,#ffffff05),var(--tile);backface-visibility:hidden}& .f .a{top:0;border-radius:.09em .09em 0 0;box-shadow:inset 0 -.012em #000}& .f .b{bottom:0;border-radius:0 0 .09em .09em;background:linear-gradient(#0004,#0000 60%),var(--tile)}& .f .b span{display:block;margin-top:-.62em}& .f .m{transform-origin:50% 100%;z-index:2}& .f .n{transform-origin:50% 0;z-index:2}
& .f::after{content:"";position:absolute;z-index:3;left:0;right:0;top:50%;height:.022em;background:#0b080c}\`);
    const AZ = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.-&!?', clean = (t: string) => t.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toUpperCase(), n = Math.max(s.text.length, s.p.next.length), root = s.redraw(); root.style.whiteSpace = 'nowrap';
    const T = Array.from({ length: n }, () => { const f = document.createElement('span'); f.className = 'f'; f.style.display = 'inline-block'; f.style.verticalAlign = 'top'; f.innerHTML = '<i class="a"><span> </span></i><i class="b"><span> </span></i><i class="a m"><span> </span></i><i class="b n"><span> </span></i>'; root.append(f); return { q: [...f.querySelectorAll('i')], at: 0, to: 0, u: 1, wait: 0 }; });
    const show = (t: string) => { const w = clean(t).padEnd(n); T.forEach((k, i) => { k.to = Math.max(0, AZ.indexOf(w[i])); k.wait = i * 0.045 + s.rnd() * 0.05; }); s.wake(); }; let other = false; show(s.text); const turn = () => { other = !other; show(other ? s.p.next : s.text); }; s.on('click', turn); s.press((w) => { if (w === 'over' && !other) turn(); if (w === 'out' && other) turn(); });
    s.loop((dt) => { let live = false; for (const k of T) { if (k.u >= 1 && k.at === k.to) continue; live = true; if ((k.wait -= dt) > 0) continue; if (s.calm) { k.at = k.to; k.u = 1; } else if (k.u >= 1) { const old = AZ[k.at]; k.at = (k.at + 1) % AZ.length; k.u = 0; const now = AZ[k.at]; k.q[0].firstElementChild!.textContent = now; k.q[1].firstElementChild!.textContent = old; k.q[2].firstElementChild!.textContent = old; k.q[3].firstElementChild!.textContent = now; } k.u = Math.min(1, k.u + dt * 19); const a = k.u; k.q[2].style.transform = \`rotateX(\${(-Math.min(1, a * 2) * 90).toFixed(0)}deg)\`; k.q[3].style.transform = \`rotateX(\${((1 - Math.max(0, a * 2 - 1)) * 90).toFixed(0)}deg)\`; if (k.u >= 1) { const now = AZ[k.at]; for (const e of k.q) e.firstElementChild!.textContent = now; } } return live; });
    return { show };
  },
});
`;export{e as default};