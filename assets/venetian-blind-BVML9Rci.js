var e=`import { clamp, color, element, range, reveal, tint, wire } from 'tachyscope';

export default element({
  id: 'venetian-blind', kind: 'reveal', name: 'Venetian blind', line: 'Slats tilt, then gather and go up on their cords. Works over any content.', paper: '#ffb38a',
  sample: '<section style="background:#25408f;color:#fff3df;padding:32px 34px;width:250px;border-radius:10px"><h3 style="font:400 34px/1 Shrikhand,Georgia,serif;margin:0 0 10px">Good morning</h3><p style="margin:0;font-weight:600">Coffee is on the left, the news can wait.</p></section>',
  params: { slat: color('#fff3df', 'Slats'), slats: range(11, 5, 24, 'Slats', 'How many slats.'), time: range(1.8, 0.5, 5, 'Time', 'Seconds to open.', 's') },
  setup(s) {
    const p = s.pen({ pad: 3 });
    return reveal(s, () => s.p.time, (u) => {
      const c = p.wipe(); if (u >= 1) return; const n = Math.round(s.p.slats), W = s.w + 4, H = s.h + 4, h = H / n, tilt = clamp(u / 0.32, 0, 1), up = clamp((u - 0.24) / 0.76, 0, 1), e = up * up * (3 - 2 * up), S = s.p.slat; const a = tilt * 1.15, th = Math.max(2.4, h * 1.12 * Math.cos(a)); const bottom = H * (1 - e) - h * 0.5; for (const q of [-0.32, 0.32]) wire(c, tint(S, -0.35), 1.4, W * q, -H / 2, W * q, -H / 2 + Math.max(6, bottom));
      for (let i = n - 1; i >= 0; i--) { const free = h * (i + 0.5), packed = bottom - (n - 1 - i) * 3.4, y = -H / 2 + Math.max(Math.min(free, packed), i * 0.4 - e * e * 60); const g = c.createLinearGradient(0, y - th / 2, 0, y + th / 2); g.addColorStop(0, tint(S, 0.2 - tilt * 0.1)); g.addColorStop(0.55, S); g.addColorStop(1, tint(S, -0.22 - tilt * 0.12)); c.fillStyle = '#0002'; c.fillRect(-W / 2 + 3, y - th / 2 + 4, W - 4, th); c.fillStyle = g; c.fillRect(-W / 2, y - th / 2, W, th + (tilt < 0.02 ? 0.6 : 0)); }
    });
  },
});
`;export{e as default};