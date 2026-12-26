var e=`import { at, ball, blend, clamp, color, disc, element, oval, pill, poly, range, switchable, tint } from 'tachyscope';

export default element({
  id: 'cat-box', kind: 'toggle', name: 'Do not touch', line: 'You switch it on. Someone comes out of the box and switches it off.', paper: '#8fc9c0',
  sample: '<button type="button" aria-label="Do not touch"></button>',
  params: { cat: color('#2b2430', 'Cat'), box: color('#d99a55', 'Box'), patience: range(0.9, 0.1, 4, 'Patience', 'Seconds before it comes out.', 's') },
  setup(s) {
    s.css('&{width:190px;height:120px}'); const p = s.pen({ box: [230, 160], pad: 20 }), k = s.spring(0, 330, 19), lid = s.spring(0, 120, 11), paw = s.spring(0, 95, 12), eyes = s.spring(0, 90, 12); let n = 0; const sw = switchable(s, (v) => { s.to(k, v ? 1 : 0, v ? 6 : -9); if (!v) return; const id = ++n, d = s.p.patience * 1000 / Math.min(3, 1 + n * 0.12); s.after(d, () => { if (id !== n) return; s.to(lid, 1); s.to(eyes, 1); }); s.after(d + 420, () => { if (id !== n) return; s.to(paw, 1); }); s.after(d + 720, () => { if (id !== n || !sw.on) return; sw.set(false); s.after(110, () => s.to(paw, 0)); s.after(420, () => { s.to(lid, 0); s.to(eyes, 0); }); }); }); s.press();
    s.loop((_, t) => {
      const c = p.wipe(), C = s.p.cat, B = s.p.box, L = lid.x; oval(c, 0, 55, 88, 4, '#0f3f3a30'); if (eyes.x > 0.02) { const y = 2 - eyes.x * 20; oval(c, 58, y + 14, 23, 18, C); poly(c, C, 40, y + 6, 42, y - 13, 54, y - 1); poly(c, C, 76, y + 6, 74, y - 13, 62, y - 1); const blink = Math.sin(t * 1.7) > 0.96 ? 0.15 : 1; for (const x of [50, 66]) { oval(c, x, y + 8, 5, 5 * blink, '#ffe08a'); oval(c, x - 1.4, y + 8, 1.4, 4.2 * blink, '#17131f'); } }
      pill(c, -28, 34, 92, 40, 20, '#0b5c53'); pill(c, -28, 32, 92, 40, 20, blend('#e9dcc4', '#ff8f5c', clamp(k.x, 0, 1))); pill(c, -28, 18, 60, 3, 1.5, '#0000001c'); const x = -54 + k.x * 52; disc(c, x, 34.5, 16, '#0004'); ball(c, x, 32, 16, '#fff6e6');
      if (paw.x > 0.02) { const px = 40 - paw.x * 22 - (sw.on ? 0 : 10 * paw.x), py = -4 + Math.sin(paw.x * 2.4) * 22; c.strokeStyle = C; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(56, 14); c.quadraticCurveTo(38, -20 * paw.x, px, py); c.stroke(); oval(c, px - 2, py + 3, 9.5, 8, C); for (const q of [-5, 0, 5]) disc(c, px - 4 + q, py + 9, 1.6, '#f2b8a4'); }
      c.fillStyle = tint(B, -0.2); c.fillRect(28, 12, 60, 42); c.fillStyle = B; c.fillRect(28, 14, 54, 40); c.fillStyle = '#c3202f'; c.fillRect(50, 14, 9, 12); at(c, 28, 13, -L * 1.9, () => { c.fillStyle = tint(B, 0.16); c.fillRect(0, -4, 30, 4); }); at(c, 88, 13, L * 1.9, () => { c.fillStyle = tint(B, 0.05); c.fillRect(-30, -4, 30, 4); }); return eyes.x > 0.5;
    });
    return sw.api;
  },
});
`;export{e as default};