var e=`import { clamp, color, element, pill, poly, say, tint, veil, wire, words } from 'tachyscope';

export default element({
  id: 'tear-off-calendar', kind: 'card', name: 'Tear-off calendar', line: 'Tear a day off. It comes away along the holes and floats down.', paper: '#25408f',
  sample: '<button type="button" aria-label="Tear off today">14</button>',
  params: { band: color('#c3202f', 'Band'), sheet: color('#fffaf0', 'Paper'), month: words('June', 'Month') },
  setup(s) {
    const p = s.picture(190, 220, { pad: 60 }), S: { n: number; a: number; r: number; v: number; x: number; y: number; w: number; free: boolean }[] = [], hint = s.spring(0, 220, 12); let day = parseInt(s.text) || 1; s.label('ts-sr'); s.press((w) => { if (w === 'over') s.to(hint, 1); if (w === 'out') s.to(hint, 0); if (w === 'down') s.to(hint, 2); }); s.on('click', () => { S.push({ n: day, a: 0, r: 0, v: 0, x: 0, y: 0, w: (s.rnd() - 0.5) * 2, free: false }); day = (day % 31) + 1; s.el.querySelector('.ts-sr')!.textContent = String(day); s.to(hint, s.over ? 1 : 0); s.fire('change', day); s.wake(); });
    const page = (c: CanvasRenderingContext2D, n: number, curl: number) => { const P = s.p.sheet, w = 76; c.fillStyle = tint(P, -0.14); c.fillRect(-w, 0, w * 2, 122); c.fillStyle = P; c.beginPath(); c.moveTo(-w, 0); c.lineTo(w, 0); c.lineTo(w, 120 - curl * 34); c.lineTo(w - curl * 34, 120); c.lineTo(-w, 120); c.closePath(); c.fill(); say(c, String(n), 0, 62, 76, '#5b1018', '1px Shrikhand, Georgia, serif'); wire(c, veil('#5b1018', 0.25), 1, -w + 12, 106, 20, 106); if (curl > 0.01) { poly(c, tint(P, -0.1), w, 120 - curl * 34, w - curl * 34, 120, w - curl * 30, 120 - curl * 30); } };
    s.loop((dt) => {
      const c = p.wipe(); pill(c, 4, 12, 168, 180, 8, '#0a164555'); pill(c, 0, 8, 166, 182, 8, tint(s.p.band, -0.35)); for (let i = 4; i > 0; i--) { c.fillStyle = tint(s.p.sheet, -0.06 * i); c.fillRect(-76 + i * 0.4, -44, 152, 122 + i * 3); } c.save(); c.translate(0, -44); page(c, day, S.some((q) => !q.free) ? 0 : clamp(hint.x, 0, 2) * 0.5); c.restore();
      for (let i = S.length; i--;) { const q = S[i]; if (!q.free) { q.a += dt * 5.2; if (q.a >= 1) { q.free = true; q.v = -90; } } else { q.v += 330 * dt; q.y += q.v * dt; q.x += (q.w * 90 + Math.sin(q.y * 0.03) * 60) * dt; q.r += q.w * dt * 0.9; } if (q.y > 230) { S.splice(i, 1); continue; } c.save(); c.globalAlpha = clamp((230 - q.y) / 70, 0, 1); if (!q.free) { c.translate(-76, -44); c.rotate(q.a * 0.2); c.translate(76, 0); c.transform(1, 0, 0, 1 - q.a * 0.05, 0, 0); } else { c.translate(-76 + q.x, -44 + q.y); c.rotate(0.2 + q.r); c.translate(76, 0); c.scale(1, 0.95 - 0.25 * Math.abs(Math.sin(q.y * 0.02))); } page(c, q.n, 0.3); c.restore(); }
      pill(c, 0, -62, 166, 44, 7, s.p.band); c.fillStyle = s.p.band; c.fillRect(-83, -56, 166, 16); say(c, s.p.month, 0, -61, 21, '#fff3df'); c.setLineDash([2, 4]); wire(c, '#0005', 1.6, -78, -42, 78, -42); c.setLineDash([]); for (const q of [-44, 44]) { pill(c, q, -83, 8, 24, 4, '#8b93a5'); pill(c, q - 1, -84, 5, 22, 2.5, '#e8ebf2'); } return S.length > 0;
    });
  },
});
`;export{e as default};