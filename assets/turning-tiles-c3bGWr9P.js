var e=`import { clamp, color, disc, element, range, reveal, tint } from 'tachyscope';

export default element({
  id: 'turning-tiles', kind: 'reveal', name: 'Turning tiles', line: 'Glazed tiles flip over one by one in a wave that starts where you clicked.', paper: '#fff3df',
  sample: '<section style="background:#ff8f5c;color:#5b1018;padding:32px 34px;width:250px;border-radius:10px"><h3 style="font:400 34px/1 Shrikhand,Georgia,serif;margin:0 0 10px">Casa Azul</h3><p style="margin:0;font-weight:600">Three rooms, one lemon tree.</p></section>',
  params: { one: color('#25408f', 'Tile'), two: color('#ffd45c', 'Pattern'), size: range(34, 16, 80, 'Size', 'Size of a tile.', 'px'), time: range(1.7, 0.4, 5, 'Time', 'Seconds for the whole wave.', 's') },
  setup(s) {
    const p = s.pen({ pad: 12 }); let fx = -0.5, fy = -0.5; s.press((w) => { if (w === 'down') { fx = s.x / 2; fy = s.y / 2; } });
    return reveal(s, () => s.p.time, (u) => {
      const c = p.wipe(); if (u >= 1) return; const nx = Math.max(1, Math.round(s.w / s.p.size)), ny = Math.max(1, Math.round(s.h / s.p.size)), gx = s.w / nx, gy = s.h / ny, D = Math.hypot(nx, ny); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = (i + 0.5 - nx / 2) * gx, y = (j + 0.5 - ny / 2) * gy, d = Math.hypot(i + 0.5 - (fx + 0.5) * nx, j + 0.5 - (fy + 0.5) * ny) / D, e = clamp((u - d * 0.66) / 0.3, 0, 1); if (e >= 1) continue; const a = e * Math.PI * 0.5, lift = Math.sin(e * Math.PI) * 0.18, q = Math.cos(a) * (1 + lift); c.save(); c.translate(x, y - lift * 30); if (e > 0) { c.fillStyle = '#0003'; c.fillRect((-gx / 2) * q + 4, -gy / 2 + 6 + lift * 30, gx * q, gy); } c.transform(q, Math.sin(a) * 0.22 * (i % 2 ? 1 : -1), 0, 1 + lift, 0, 0); c.fillStyle = tint(s.p.one, e * 0.35); c.fillRect(-gx / 2, -gy / 2, gx + 0.5, gy + 0.5); c.save(); c.beginPath(); c.rect(-gx / 2, -gy / 2, gx, gy); c.clip(); const r = Math.min(gx, gy) / 2, sx = i % 2 ? 1 : -1, sy = j % 2 ? 1 : -1; c.strokeStyle = s.p.two; c.lineWidth = r * 0.28; c.beginPath(); c.arc((sx * gx) / 2, (sy * gy) / 2, r * 1.1, 0, 7); c.stroke(); disc(c, (-sx * gx) / 2, (-sy * gy) / 2, r * 0.62, '#fff3df'); disc(c, (-sx * gx) / 2, (-sy * gy) / 2, r * 0.3, '#c3202f'); c.restore(); c.fillStyle = '#ffffff33'; c.fillRect(-gx / 2 + 1.5, -gy / 2 + 1.5, gx - 3, 2); c.strokeStyle = '#00000033'; c.lineWidth = 1; c.strokeRect(-gx / 2, -gy / 2, gx, gy); c.restore(); }
    }, 0.6);
  },
});
`;export{e as default};