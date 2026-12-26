var e=`import { color, element, range } from 'tachyscope';

export default element({
  id: 'scissors', kind: 'button', name: 'Cut here', line: 'Scissors run round the dotted line, the coupon drops out, and a fresh one slides in.', paper: '#f5cf4a',
  sample: '<button type="button">Get 20% off</button>',
  params: { paper: color('#fffaf0', 'Paper'), ink: color('#5b1018', 'Ink'), blades: color('#25408f', 'Handles'), time: range(1.5, 0.6, 3, 'Time', 'How long the cut takes.', 's') },
  setup(s) {
    s.css(\`&{color:var(--ink);font-weight:800;line-height:1;padding:2em 2.9em}& .frame,& .coupon{position:absolute;background:var(--paper);z-index:-1}
& .frame{inset:0;filter:drop-shadow(0 6px 7px #7a55002e);background:none}& .frame::before{content:"";position:absolute;inset:0;padding:.8em;background:var(--paper);-webkit-mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
& .ts-label{display:inline-block}& .coupon{inset:.8em}& svg{position:absolute;overflow:visible;left:0;top:0;width:1px;height:1px}& .dash{fill:none;stroke:var(--ink);stroke-width:1.8;stroke-dasharray:6 5}& .slit{fill:none;stroke:var(--ink);stroke-width:1.3;opacity:.9}\`);
    const label = s.label(), coupon = s.art('<span class="coupon"></span>', true); s.art('<span class="frame"></span>', true);
    const svg = s.art('<svg><path class="dash"/><path class="slit"/><g class="tool"><g class="lo"><path d="M-2 0L24 -4.4Q28 -4 24 -1L0 3Z" fill="#8d95a6"/><path d="M-2 1C-10 6 -14 5 -20 10" stroke-width="4.4" fill="none"/><ellipse cx="-24" cy="11" rx="7.5" ry="5.6" transform="rotate(-18 -24 11)" fill="none" stroke-width="4"/></g><g class="hi"><path d="M-2 0L24 4.4Q28 4 24 1L0 -3Z" fill="#c9cfdb"/><path d="M-2 -1C-10 -6 -14 -5 -20 -10" stroke-width="4.4" fill="none"/><ellipse cx="-24" cy="-11" rx="7.5" ry="5.6" transform="rotate(18 -24 -11)" fill="none" stroke-width="4"/></g><circle r="2" fill="#4a5164"/></g></svg>') as unknown as SVGSVGElement;
    const dash = svg.querySelector<SVGPathElement>('.dash')!, slit = svg.querySelector<SVGPathElement>('.slit')!, tool = svg.querySelector<SVGGElement>('.tool')!, hi = svg.querySelector<SVGGElement>('.hi')!, lo = svg.querySelector<SVGGElement>('.lo')!, jaw = s.spring(0.5, 300, 18);
    let L = 0, t = -1, busy = false;
    const fit = () => { const e = parseFloat(getComputedStyle(s.el).fontSize) * 0.8, w = s.w - e, h = s.h - e, r = 5, d = \`M\${e + 14} \${e}H\${w - r}Q\${w} \${e} \${w} \${e + r}V\${h - r}Q\${w} \${h} \${w - r} \${h}H\${e + r}Q\${e} \${h} \${e} \${h - r}V\${e + r}Q\${e} \${e} \${e + r} \${e}Z\`; dash.setAttribute('d', d); slit.setAttribute('d', d); L = dash.getTotalLength(); };
    fit(); s.onSize(fit);
    s.press(() => s.to(jaw, s.over && !busy ? 0.95 : 0.5));
    s.on('click', () => { if (!busy) { busy = true; t = 0; s.wake(); } });
    s.loop((dt) => {
      let k = 0, open = jaw.x;
      if (t >= 0) {
        t = Math.min(1, t + dt / s.p.time); k = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2; open = 0.55 + 0.45 * Math.sin(t * s.p.time * 26);
        if (t === 1) {
          t = -1; const parts = [coupon, label], fall = [{ transform: 'none', opacity: 1, easing: 'cubic-bezier(.5,0,1,.6)' }, { transform: 'translate(6px,30px) rotate(7deg)', opacity: 1, offset: 0.4 }, { transform: 'translate(26px,170px) rotate(28deg)', opacity: 0 }];
          for (const n of parts) void s.play(n, fall, { duration: 720, fill: 'forwards' });
          s.after(860, () => { slit.style.opacity = '0'; for (const n of parts) void s.play(n, [{ transform: 'translateX(-22%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, fill: 'forwards', easing: 'cubic-bezier(.2,.9,.3,1)' }); s.after(420, () => { busy = false; k = 0; s.wake(); }); });
          dash.style.opacity = '0'; s.after(1050, () => { dash.style.opacity = '1'; });
          s.fire();
        }
      }
      if (busy || t >= 0 || k) slit.style.opacity = t < 0 && !busy ? '0' : '1';
      const at = t < 0 ? 0 : k * L, p = dash.getPointAtLength(at), q = dash.getPointAtLength((at + 1.5) % L);
      slit.style.strokeDasharray = \`\${busy && t < 0 ? 0 : at} \${L + 9}\`;
      tool.setAttribute('transform', \`translate(\${p.x.toFixed(1)} \${p.y.toFixed(1)}) rotate(\${((Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI).toFixed(1)}) translate(-13 0)\`);
      tool.setAttribute('stroke', s.p.blades); hi.setAttribute('transform', \`rotate(\${(-open * 15).toFixed(1)})\`); lo.setAttribute('transform', \`rotate(\${(open * 15).toFixed(1)})\`);
      for (const b of tool.querySelectorAll('path[fill^="#"],circle')) b.setAttribute('stroke', 'none');
      return t >= 0;
    });
  },
});
`;export{e as default};