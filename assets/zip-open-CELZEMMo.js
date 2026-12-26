var e=`import { at, clamp, color, element, pill, tint, wire, words } from 'tachyscope';

export default element({
  id: 'zip-open', kind: 'button', name: 'Zip', line: 'The pull follows your pointer and the two halves come apart behind it.', paper: '#f5cf4a',
  sample: '<button type="button">Open up</button>',
  params: { cloth: color('#0b6b62', 'Cloth'), lining: color('#ff8f5c', 'Lining'), metal: color('#e8ebf2', 'Zip'), inside: words('Come in', 'Inside') },
  setup(s) {
    s.css('&{color:#fff3df;font-weight:800;line-height:1;padding:1.9em 3.2em}& .ts-label{visibility:hidden}& .half{transform:translateY(-.5em)}& .in{color:#5b1018;position:absolute;inset:0;display:grid;place-content:center}');
    const under = s.pen({ pad: 12, under: true }), pull = s.spring(0, 150, 19); s.label(); const mid = s.twin(s.p.inside, 'in'), a = s.twin(s.text, 'half'), top = s.pen({ pad: 12 }); mid.style.zIndex = a.style.zIndex = '-1'; s.press((w) => { if (w === 'move' || w === 'over') s.to(pull, s.over ? clamp((s.x + 1) / 2, 0, 1) : 0); if (w === 'out') s.to(pull, 0); if (w === 'down') s.to(pull, 1); });
    s.loop(() => {
      const c = under.wipe(), d = top.wipe(), W = s.w / 2, H = s.h / 2, X = -W + 12 + clamp(pull.x, 0, 1) * (W * 2 - 24), open = (x: number) => (x < X ? H * 0.62 * Math.sin(Math.min(1, (X - x) / 70) * Math.PI * 0.5) * Math.min(1, (x + W) / 26 + 0.02) ** 0.5 : 0), C = s.p.cloth, Z = H * 0.4, edge = (q: number, x: number) => Z + q * open(x) * (q < 0 ? 1.62 : 0.55); mid.textContent = s.p.inside;
      pill(c, 0, 5, W * 2, H * 2, 9, '#7a4b0040'); pill(c, 0, 0, W * 2, H * 2, 9, s.p.lining); c.save(); c.beginPath(); c.roundRect(-W, -H, W * 2, H * 2, 9); c.clip(); for (let x = -W; x < W; x += 9) wire(c, '#ffffff22', 3, x, -H, x - 14, H);
      for (const q of [-1, 1]) { c.fillStyle = C; c.shadowColor = '#0006'; c.shadowBlur = 9; c.beginPath(); c.moveTo(-W - 4, q * (H + 4)); for (let x = -W - 4; x <= W + 4; x += 4) c.lineTo(x, edge(q, x)); c.lineTo(W + 4, q * (H + 4)); c.fill(); c.shadowBlur = 0; c.setLineDash([5, 4]); c.strokeStyle = '#ffffff66'; c.lineWidth = 1.2; c.beginPath(); for (let x = -W; x <= W; x += 5) c.lineTo(x, edge(q, x) + q * 9); c.stroke(); c.setLineDash([]); } c.restore();
      const pts: string[] = []; for (let i = 18; i >= 0; i--) pts.push(\`\${((i / 18) * 100).toFixed(1)}% \${((edge(-1, -W + (i / 18) * W * 2) / H) * 50 + 50 + 14).toFixed(1)}%\`); a.style.clipPath = \`polygon(0 -60%,100% -60%,\${pts.join()})\`; mid.style.opacity = String(clamp(open(0) / (H * 0.45) - 0.3, 0, 1));
      for (let x = -W + 5, i = 0; x < W - 2; x += 4.2, i++) { const q = i % 2 ? 1 : -1, y = open(x); at(d, x, edge(q, x) + (y ? q * 1.2 : 0), 0, () => { pill(d, 0, 0.8, 2.9, 6.6, 1.2, '#0005'); pill(d, 0, 0, 2.9, 6.6, 1.2, s.p.metal); }); }
      at(d, X, Z, 0, () => { pill(d, 1, 2.5, 17, 15, 4, '#0005'); pill(d, 0, 0, 17, 15, 4, tint(s.p.metal, -0.18)); pill(d, -0.5, -1.4, 14, 10, 3, s.p.metal); at(d, 5, 0, 0.5 + pull.v * 0.12, () => { pill(d, 12, 1.4, 22, 9, 4, '#0004'); pill(d, 12, 0, 22, 9, 4, tint(s.p.metal, -0.1)); pill(d, 16, 0, 9, 3.6, 1.8, C); }); }); return false;
    });
  },
});
`;export{e as default};