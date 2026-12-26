var e=`import { clamp, color, disc, element, pill, reveal, tint } from 'tachyscope';

export default element({
  id: 'sticking-plaster', kind: 'feedback', name: 'Sticking plaster', line: 'An error message that says it is not so bad. It is smoothed down from one end to the other.', paper: '#25408f', wide: true,
  sample: '<div role="alert">That address has a typo in it.</div>',
  params: { plaster: color('#f0b48c', 'Plaster'), pad: color('#fbe3cd', 'Pad'), ink: color('#5b1018', 'Text') },
  setup(s) {
    s.css('&{width:350px;height:104px;display:grid;place-items:center;text-align:center;color:var(--ink);font-weight:800;font-size:16.5px;line-height:1.25;cursor:pointer;rotate:-2.5deg}& .ts-label{position:relative;z-index:1;width:206px;text-wrap:balance;will-change:clip-path}');
    const l = s.label(), p = s.pen({ box: [398, 152], pad: 24 }); s.el.append(l); const W = 334, H = 76, dots = Array.from({ length: 58 }, (_, i) => [(i % 2 ? 1 : -1) * (122 + ((i >> 1) % 4) * 11), -27 + Math.floor((i >> 1) / 4) * 9 + ((i >> 1) % 2) * 0.1]).filter((d) => Math.abs(d[1]) < 30);
    const r = reveal(s, () => 0.85, (u) => {
      const c = p.wipe(), e = u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, x = -W / 2 + W * (0.1 + 0.9 * e), curl = Math.min(W / 2 - x, 74) * (1 - e * 0.25); if (u > 0) { c.save(); c.beginPath(); c.rect(-W / 2 - 30, -90, x + W / 2 + 30, 180); c.clip(); c.shadowColor = '#0a1640a0'; c.shadowBlur = 5; c.shadowOffsetY = 3; pill(c, 0, 0, W, H, H / 2, s.p.plaster); c.shadowColor = '#0000'; const g = c.createLinearGradient(0, -H / 2, 0, H / 2); g.addColorStop(0, '#ffffff50'); g.addColorStop(0.3, '#ffffff00'); g.addColorStop(1, '#5b101822'); c.fillStyle = g; c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, H / 2); c.fill(); pill(c, 0, 1.5, 222, H - 10, 7, tint(s.p.plaster, -0.13)); pill(c, 0, 0, 220, H - 11, 7, s.p.pad); for (const [a, b] of dots) disc(c, a, b, 1.9, tint(s.p.plaster, -0.26)); c.restore(); if (curl > 1 && u < 1) { const h = H * (0.5 + 0.5 * Math.min(1, (W / 2 - x) / 40)); const q = c.createLinearGradient(x - curl, 0, x + 6, 0); q.addColorStop(0, tint(s.p.pad, -0.1)); q.addColorStop(0.7, '#ffffff'); q.addColorStop(1, tint(s.p.pad, -0.35)); c.save(); c.shadowColor = '#0a164080'; c.shadowBlur = 14; c.shadowOffsetX = -6; c.shadowOffsetY = 6; c.fillStyle = q; c.beginPath(); c.moveTo(x, -h / 2); c.lineTo(x - curl * 0.5, -h / 2 - 4); c.quadraticCurveTo(x - curl, -h / 2 - 3, x - curl, 0); c.quadraticCurveTo(x - curl, h / 2 - 3, x - curl * 0.5, h / 2 - 4); c.lineTo(x, h / 2); c.fill(); c.restore(); } }
      l.style.clipPath = u >= 1 ? '' : \`inset(-20px \${clamp(103 - (x - curl) , 0, 206).toFixed(1)}px -20px 0)\`; l.style.visibility = u > 0 ? '' : 'hidden';
    }, 0.4); return { show(t?: string) { if (t) l.textContent = t; r.replay(); } };
  },
});
`;export{e as default};