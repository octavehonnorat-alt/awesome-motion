var e=`import { color, element, range } from 'tachyscope';

export default element({
  id: 'misprint', kind: 'type', name: 'Misprint', line: 'Three inks that never line up. Move across to push the plates around.', paper: '#fffaf0', wide: true,
  sample: '<h2>Overprint</h2>',
  params: { one: color('#ff4f6d', 'First ink'), two: color('#22b8c9', 'Second ink'), three: color('#ffd23b', 'Third ink'), slip: range(1, 0, 3, 'Slip', 'How far apart they drift.') },
  setup(s) {
    s.css('&{position:relative}& .p{position:absolute;inset:0;mix-blend-mode:multiply;will-change:transform;white-space:inherit}& .p::before{content:attr(data-t)}& .plates{position:relative;display:inline-block}& .plates>span:first-child{visibility:hidden}');
    const root = s.redraw(); root.className += ' plates'; root.innerHTML = '<span></span><span class="p"></span><span class="p"></span><span class="p"></span>'; root.firstElementChild!.textContent = s.text; const P = [...root.querySelectorAll<HTMLElement>('.p')].map((n, i) => { n.dataset.t = s.text; return { n, x: s.spring(0, 90 - i * 22, 7), y: s.spring(0, 90 - i * 22, 7), a: s.spring(0, 60, 6) }; }), base = [[-0.028, 0.012], [0.026, -0.016], [0.004, 0.034]]; let t0 = 0;
    const put = () => P.forEach((p, i) => { const k = s.p.slip; s.to(p.x, (base[i][0] + (s.over ? s.x * (i - 1) * 0.075 : 0)) * k); s.to(p.y, (base[i][1] + (s.over ? s.y * (1 - i) * 0.05 : 0)) * k); s.to(p.a, (i - 1) * (s.over ? s.x * 1.4 : 0.35) * k); }); s.press(put); s.on('click', () => { for (const p of P) { p.x.v += (s.rnd() - 0.5) * 3; p.y.v += (s.rnd() - 0.5) * 3; } s.wake(); }); put();
    s.loop(() => { if (t0 !== s.p.slip) { t0 = s.p.slip; put(); } P.forEach((p, i) => { p.n.style.color = [s.p.one, s.p.two, s.p.three][i]; p.n.style.transform = \`translate(\${p.x.x.toFixed(4)}em,\${p.y.x.toFixed(4)}em) rotate(\${p.a.x.toFixed(2)}deg)\`; }); return false; });
  },
});
`;export{e as default};