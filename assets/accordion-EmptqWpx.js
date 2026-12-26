var e=`import { Spring, color, element, range } from 'tachyscope';

export default element({
  id: 'accordion', kind: 'button', name: 'Accordion', line: 'Fourteen pleats that breathe in under the pointer and squash where you press.', paper: '#ffd9a0',
  sample: '<button type="button">Squeeze</button>',
  params: { cloth: color('#c3202f', 'Bellows'), ink: color('#fff2dc', 'Ink'), pleats: range(14, 6, 24, 'Pleats', 'Number of folds.') },
  setup(s) {
    s.css(\`&{font-weight:800;line-height:1;font-size:1.5em;color:var(--ink);padding:1.15em 1.7em}& .ts-label{opacity:0}& .p{position:absolute;top:0;bottom:0;left:0;overflow:hidden;background:var(--cloth);transform-origin:0 50%;will-change:transform}& .p span{position:absolute;top:0;bottom:0;display:grid;place-content:center;white-space:nowrap}& .p::after{content:"";position:absolute;inset:0;background:#000;opacity:var(--d,0)}& .p::before{content:"";position:absolute;inset:.34em 0;border:solid #ffd45c;border-width:2px 0}
& .end{position:absolute;top:-.3em;bottom:-.3em;width:.42em;background:#5b1018;border-radius:4px;z-index:1;left:0;box-shadow:inset 2px 0 0 #ffffff2e}\`);
    s.label();
    let n = 0, f: Spring[] = [], parts: HTMLElement[] = [];
    const ends = [s.art('<i class="end"></i>'), s.art('<i class="end"></i>')], breath = 0.72;
    const build = () => {
      const m = Math.round(s.p.pleats / 2) * 2; if (m === n && parts.length) { parts.forEach((p, i) => { const w = s.w / n; p.style.width = \`\${w + 0.6}px\`; const t = p.firstElementChild as HTMLElement; t.style.width = \`\${s.w}px\`; t.style.left = \`\${-i * w}px\`; }); return; }
      n = m; for (const p of parts) p.remove(); f = [];
      parts = Array.from({ length: n }, (_, i) => { const p = s.art('<i class="p"><span></span></i>'), t = p.firstElementChild as HTMLElement, w = s.w / n; t.textContent = s.text; p.style.width = \`\${w + 0.6}px\`; t.style.width = \`\${s.w}px\`; t.style.left = \`\${-i * w}px\`; f.push(new Spring(breath, 230, 11)); return p; });
    };
    build(); s.onSize(build); s.press();
    s.loop((dt) => {
      if (Math.round(s.p.pleats / 2) * 2 !== n) build();
      let live = false, x = 0; const pos: number[] = [], W = s.w / n;
      f.forEach((k, i) => { const u = (i + 0.5) / n * 2 - 1, d = Math.abs(u - s.x); k.target = s.down ? 0.5 + 0.92 * Math.exp(-d * d * 7) : s.over ? 0.16 : breath; if (s.calm) k.x = k.target; else { const l = f[i - 1], r = f[i + 1]; if (l) k.v += (l.x - k.x) * 420 * dt; if (r) k.v += (r.x - k.x) * 420 * dt; k.step(dt); } if (!k.resting) live = true; pos.push(x); x += Math.cos(Math.max(-1.45, Math.min(1.45, k.x))) * W; });
      const left = (s.w - x) / 2;
      parts.forEach((p, i) => { const a = f[i].x, sgn = i % 2 ? -1 : 1; p.style.transform = \`translateX(\${(left + pos[i]).toFixed(2)}px) skewY(\${(sgn * a * 9).toFixed(2)}deg) scaleX(\${Math.cos(a).toFixed(4)})\`; p.style.setProperty('--d', (i % 2 ? 0.05 + 0.42 * Math.sin(Math.max(0, a)) : 0).toFixed(3)); });
      const z = parseFloat(getComputedStyle(ends[0]).width); ends[0].style.transform = \`translateX(\${(left - z * 0.7).toFixed(1)}px)\`; ends[1].style.transform = \`translateX(\${(left + x - z * 0.3).toFixed(1)}px)\`;
      return live;
    });
  },
});
`;export{e as default};