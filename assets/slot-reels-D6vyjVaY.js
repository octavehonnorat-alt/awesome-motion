var e=`import { clamp, color, element, range } from 'tachyscope';

export default element({
  id: 'slot-reels', kind: 'type', name: 'Slot reels', line: 'Every letter is a reel. They spin, slow down, and stop with a click from left to right.', paper: '#0b6b62', wide: true,
  sample: '<h2>JACKPOT</h2>',
  params: { reel: color('#fff3df', 'Reel'), ink: color('#c3202f', 'Letters'), turns: range(3, 1, 8, 'Turns', 'Letters that pass before the right one.') },
  setup(s) {
    s.css(\`&{font-size:.8em}& .r{position:relative;overflow:hidden;width:.98em;height:1.36em;margin:.04em;background:linear-gradient(#0008,#0000 28% 72%,#0008),var(--reel);border-radius:.1em;box-shadow:0 0 0 .035em #d9a441,0 .1em .16em #0006;color:var(--ink);text-align:center;vertical-align:top}& .r i{position:absolute;inset:0 0 auto;font-style:normal;line-height:1.36em;will-change:transform}& .r::after{content:"";position:absolute;inset:0;background:linear-gradient(#0007,#0000 26% 74%,#0007)}\`);
    const AZ = 'ABCDEFGHIJKLMNOPRSTUVWY7', R = s.split('r').map((n, i) => { const ch = n.dataset.c!, m = 6; n.textContent = ''; const letters = Array.from({ length: m }, () => { const e = document.createElement('i'); n.append(e); return e; }); return { letters, ch, i, x: 0, v: 0, end: 0, seq: [] as string[], hit: 0 }; }); let t = 0; const spin = () => { t = 0; for (const r of R) { const n = Math.round(s.p.turns * 5 + r.i * 3); r.seq = [r.x ? r.ch : AZ[Math.floor(s.rnd() * 24)], ...Array.from({ length: n }, () => AZ[Math.floor(s.rnd() * 24)]), r.ch, AZ[Math.floor(s.rnd() * 24)]]; r.end = n + 1; r.x = 0; r.hit = 0; } s.wake(); }; spin(); s.on('click', spin);
    s.loop((dt) => { t += dt; let live = false; for (const r of R) { const D = 0.75 + r.i * 0.19, u = clamp(t / D, 0, 1), e = u < 1 ? 1 - (1 - u) ** 2.1 : 1; r.x = r.end * e; if (u < 1) live = true; else { r.hit += dt; if (r.hit < 0.5) live = true; } const over = u === 1 ? 0.13 * Math.exp(-r.hit * 11) * Math.cos(r.hit * 34) : 0; const pos = s.calm ? r.end : r.x + over, b = Math.floor(pos); r.letters.forEach((e2, j) => { const k = b - 1 + j; e2.textContent = r.seq[k] ?? ''; const o = pos - k; e2.style.transform = \`translateY(\${(o * 1.05).toFixed(3)}em) scaleY(\${Math.max(0.1, 1 - Math.abs(o) * 0.22).toFixed(3)})\`; e2.style.opacity = Math.abs(o) > 1.6 ? '0' : '1'; }); } return live; });
    return { spin };
  },
});
`;export{e as default};