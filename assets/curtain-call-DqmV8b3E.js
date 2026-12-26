var e=`import { arc, clamp, color, element, pill, tint, words } from 'tachyscope';

export default element({
  id: 'curtain-call', kind: 'button', name: 'Curtain call', line: 'Velvet curtains part on a lit stage with a second message.', paper: '#25408f',
  sample: '<button type="button">Tonight only</button>',
  params: { velvet: color('#b3172b', 'Velvet'), stage: color('#ffd45c', 'Stage light'), behind: words('Get seats', 'Behind the curtain') },
  setup(s) {
    s.css('&{color:#fff3df;font-weight:800;line-height:1;padding:1.8em 3em 1.5em;text-shadow:0 1px 3px #4a0811}& .ts-label{display:inline-block;transition:opacity .25s .1s}& .on{color:#4a0811;text-shadow:none}');
    const pen = s.pen({ pad: 14, under: true }), label = s.label(), twin = s.twin(s.p.behind, 'on'), open = s.spring(0, 70, 9.5); twin.style.opacity = '0'; twin.style.paddingTop = '.3em';
    s.press((w) => { if (w === 'over' || w === 'out') { s.to(open, s.over ? 1 : 0); label.style.opacity = s.over ? '0' : ''; } if (w === 'down') s.to(open, 1, 3); });
    s.loop((_, t) => {
      const c = pen.wipe(), W = s.w / 2, H = s.h / 2, o = clamp(open.x, 0, 1.12), V = s.p.velvet; if (twin.textContent !== s.p.behind) twin.textContent = s.p.behind; twin.style.opacity = String(clamp(o * 1.6 - 0.6, 0, 1));
      pill(c, 0, 4, W * 2 + 8, H * 2 + 6, 5, '#0a164577'); c.save(); c.beginPath(); c.rect(-W, -H, W * 2, H * 2); c.clip(); const g = c.createRadialGradient(0, H * 0.4, 0, 0, 0, W); g.addColorStop(0, '#fff6cf'); g.addColorStop(0.45, s.p.stage); g.addColorStop(1, tint(s.p.stage, -0.5)); c.fillStyle = g; c.fillRect(-W, -H, W * 2, H * 2);
      const n = 11, span = W * (1 - o * 0.8); for (const d of [-1, 1]) for (let i = 0; i < n; i++) { const wob = Math.sin(t * 7 + i * 0.8) * open.v * 0.5, x = d * (W - (span * i) / n), X = d * (W - (span * (i + 1)) / n) - d * 0.6, tie = o * 0.35 * W * (i / n), G = c.createLinearGradient(x, 0, X, 0); G.addColorStop(0, tint(V, -0.5)); G.addColorStop(0.45, tint(V, 0.1)); G.addColorStop(1, tint(V, -0.32)); c.fillStyle = G; c.beginPath(); c.moveTo(x, -H); c.lineTo(X, -H); c.quadraticCurveTo(X + d * tie * 0.1, 0, X + d * tie * 0.6 + wob, H - 1); c.lineTo(x + d * tie * 0.55 + wob, H - 1); c.quadraticCurveTo(x + d * tie * 0.1, 0, x, -H); c.fill(); }
      c.restore(); const m = 9; for (let i = 0; i < m; i++) { const x = -W + ((i + 0.5) * W * 2) / m, r = W / m + 0.6; c.fillStyle = i % 2 ? tint(V, -0.06) : tint(V, 0.05); c.beginPath(); c.arc(x, -H + 4, r, 0, Math.PI); c.rect(x - r, -H - 3, r * 2, 8); c.fill(); arc(c, x, -H + 4, r - 1.4, 0.15, Math.PI - 0.15, '#ffd45c', 1.6); } pill(c, 0, -H - 3, W * 2 + 14, 7, 3.5, '#d9a441'); pill(c, 0, -H - 4.4, W * 2 + 8, 1.6, 1, '#ffffff80'); return Math.abs(open.v) > 0.02;
    });
  },
});
`;export{e as default};