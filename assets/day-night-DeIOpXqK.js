var e=`import { at, blend, clamp, color, disc, element, oval, pill, switchable, tint, wire } from 'tachyscope';

export default element({
  id: 'day-night', kind: 'toggle', name: 'Day and night', line: 'The sun rolls down behind the hills and the moon rolls up. Sheep fall asleep.', paper: '#fff3df',
  sample: '<button type="button" aria-label="Night"></button>',
  params: { day: color('#8fd0ff', 'Day sky'), night: color('#1b2350', 'Night sky'), hill: color('#5fae5b', 'Hills') },
  setup(s) {
    s.css('&{width:168px;height:76px;border-radius:38px;transition:transform .15s}&:active{transform:scale(.97)}'); const p = s.pen({ box: [168, 76] }), k = s.spring(0, 46, 9), sw = switchable(s, (v) => s.to(k, v ? 1 : 0)); s.press();
    s.loop((_, t) => {
      const c = p.wipe(), n = clamp(k.x, 0, 1), dusk = Math.sin(n * Math.PI); c.save(); c.beginPath(); c.roundRect(-84, -38, 168, 76, 38); c.clip(); const g = c.createLinearGradient(0, -38, 0, 38), sky = blend(s.p.day, s.p.night, n); g.addColorStop(0, sky); g.addColorStop(1, dusk > 0.02 ? \`color-mix(in srgb,#ff8f5c \${(dusk * 75).toFixed(0)}%,\${sky})\` : sky); c.fillStyle = g; c.fillRect(-84, -38, 168, 76);
      for (let i = 0; i < 16; i++) { c.globalAlpha = n * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.7)); disc(c, -74 + ((i * 37) % 120), -30 + ((i * 23) % 34), 0.7 + (i % 3) * 0.35, '#fff'); } c.globalAlpha = 0.9 * (1 - n); for (const [x, y] of [[20, -16], [52, -4]]) { const q = x + 4 * Math.sin(t * 0.5 + x); disc(c, q, y, 7, '#fff'); disc(c, q + 9, y + 2, 5.4, '#fff'); disc(c, q - 8, y + 2.5, 4.8, '#fff'); } c.globalAlpha = 1;
      const A = -Math.PI / 2 - 0.86 + k.x * (Math.PI + 0.0), body = (a: number, moon: boolean) => { const x = -4 + Math.cos(a) * 62, y = 40 + Math.sin(a) * 60; if (moon) { disc(c, x, y, 21, '#fff3d022'); disc(c, x, y, 15, '#f3ead2'); disc(c, x - 5, y - 4, 3.6, '#d9cdb0'); disc(c, x + 5, y + 3, 2.6, '#d9cdb0'); disc(c, x + 1, y - 9, 1.8, '#d9cdb0'); } else { for (let i = 0; i < 12; i++) at(c, x, y, i * 0.5236 + t * 0.3, () => pill(c, 22, 0, 7, 2.6, 1.3, '#ffd45c')); disc(c, x, y, 16.5, '#ffc22e'); disc(c, x - 1, y - 1.4, 14.6, '#ffd95c'); } }; body(A, false); body(A + Math.PI + 1.72, true);
      const H = blend(s.p.hill, '#14294a', n * 0.8); oval(c, -52, 58, 74, 34, tint(H, -0.12)); oval(c, 50, 62, 84, 38, H); for (const [x, y] of [[28, 24], [50, 21], [66, 28]]) { const wool = blend('#ffffff', '#93a0cc', n), hop = n < 0.5 ? Math.max(0, Math.sin(t * 1.3 + x)) * 1.6 : 0; oval(c, x, y - hop, 5.4, 3.8, wool); disc(c, x - 3, y - 2.4 - hop, 2.4, wool); disc(c, x + 2, y - 2.8 - hop, 2.6, wool); disc(c, x - 6, y - 0.6 - hop + n * 1.6, 2, '#2b2430'); if (n < 0.6) { wire(c, '#2b2430', 1.1, x - 2, y + 3 - hop, x - 2, y + 6); wire(c, '#2b2430', 1.1, x + 2, y + 3 - hop, x + 2, y + 6); } } c.restore(); c.strokeStyle = '#0002'; c.lineWidth = 3; c.beginPath(); c.roundRect(-82.5, -36.5, 165, 73, 36.5); c.stroke(); return true;
    });
    return sw.api;
  },
});
`;export{e as default};