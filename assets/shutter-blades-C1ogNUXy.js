var e=`import { TAU, color, element, range, reveal, tint, veil, wire } from 'tachyscope';

export default element({
  id: 'shutter-blades', kind: 'reveal', name: 'Camera iris', line: 'Nine steel blades turn on their pins and leave a round opening that grows.', paper: '#ffd45c',
  sample: '<section style="background:#c3202f;color:#fff3df;padding:32px 34px;width:250px;border-radius:10px"><h3 style="font:400 34px/1 Shrikhand,Georgia,serif;margin:0 0 10px">Contact sheet</h3><p style="margin:0;font-weight:600">Thirty-six frames, one of them good.</p></section>',
  params: { blade: color('#2b2430', 'Blades'), blades: range(9, 5, 14, 'Number', 'How many blades.'), time: range(1.5, 0.4, 5, 'Time', 'Seconds to open.', 's') },
  setup(s) {
    const p = s.pen({ pad: 2 });
    return reveal(s, () => s.p.time, (u) => {
      const c = p.wipe(); if (u >= 1) return; const n = Math.round(s.p.blades), R = Math.hypot(s.w, s.h) / 2 + 4, e = u < 0.16 ? Math.sin((u / 0.16) * Math.PI) * -0.02 : ((u - 0.16) / 0.84) ** 1.7, r = R * 1.04 * Math.max(0, e), spin = e * 1.3, B = s.p.blade; c.save(); c.beginPath(); c.rect(-s.w / 2 - 2, -s.h / 2 - 2, s.w + 4, s.h + 4); c.clip();
      for (let i = 0; i <= n; i++) { const a = (i / n) * TAU + spin, a2 = a + TAU / n; if (i === n) { c.save(); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R * 3, a, a + Math.PI * 0.9); c.closePath(); c.clip(); } const x = Math.cos(a) * r, y = Math.sin(a) * r, dx = Math.cos(a2) * r - x, dy = Math.sin(a2) * r - y, l = Math.hypot(dx, dy) || 1, ux = r > 0.5 ? dx / l : -Math.sin(a), uy = r > 0.5 ? dy / l : Math.cos(a), nx = uy, ny = -ux; const g = c.createLinearGradient(x, y, x + nx * R, y + ny * R), k = 0.5 + 0.5 * Math.cos(a - 2.2); g.addColorStop(0, tint(B, 0.3 * k + 0.06)); g.addColorStop(1, tint(B, -0.3 + 0.35 * k)); c.save(); c.shadowColor = '#000a'; c.shadowBlur = 9; c.fillStyle = g; c.beginPath(); c.moveTo(x - ux * 0.5, y - uy * 0.5); c.lineTo(x + ux * R * 3, y + uy * R * 3); c.lineTo(x + ux * R * 3 + nx * R * 4, y + uy * R * 3 + ny * R * 4); c.lineTo(x - ux * R * 1.2 + nx * R * 4, y - uy * R * 1.2 + ny * R * 4); c.closePath(); c.fill(); c.restore(); wire(c, veil('#ffffff', 0.12 + 0.35 * k), 1.1, x, y, x + ux * R * 2.4, y + uy * R * 2.4); if (i === n) c.restore(); } c.restore();
    });
  },
});
`;export{e as default};