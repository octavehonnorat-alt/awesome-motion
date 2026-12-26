var e=`import { at, clamp, color, disc, element, pill, poly, switchable, tint, wire } from 'tachyscope';

export default element({
  id: 'breaker', kind: 'toggle', name: 'Circuit breaker', line: 'A heavy lever with two real rest positions. Drag it halfway and it chooses.', paper: '#dfe3ea',
  sample: '<button type="button" aria-label="Main power"></button>',
  params: { handle: color('#c3202f', 'Handle'), box: color('#f5cf4a', 'Box') },
  setup(s) {
    s.css('&{width:110px;height:170px;touch-action:none}'); const p = s.pen({ box: [110, 170] }), k = s.spring(0, 300, 16), shake = s.spring(0, 900, 14); let y0 = 0, k0 = 0, drag = false, moved = false; const sw = switchable(s, (v) => { s.to(k, v ? 1 : 0, v ? 5 : -5); s.after(130, () => s.to(shake, 0, 60)); }, false);
    s.press((w) => { if (w === 'down') { drag = true; moved = false; y0 = s.y; k0 = k.x; } if (w === 'move' && drag) { const d = (y0 - s.y) * 0.85; if (Math.abs(d) > 0.06) moved = true; if (moved) { k.x = clamp(k0 + d, 0, 1); k.target = k.x; k.v = 0; } } if (w === 'up' && drag) { drag = false; if (moved) { sw.set(k.x > 0.5, true); s.to(k, sw.on ? 1 : 0); } } }); s.on('click', () => { if (!moved) sw.set(!sw.on, true); moved = false; });
    s.loop(() => {
      const c = p.wipe(); c.save(); c.translate(shake.x * 0.6, 0); const B = s.p.box, a = 1 - 2 * k.x; pill(c, 3, 6, 96, 156, 9, '#3a415733'); pill(c, 0, 2, 96, 156, 9, tint(B, -0.3)); pill(c, 0, 0, 96, 154, 9, B); for (const [x, y] of [[-40, -69], [40, -69], [-40, 69], [40, 69]]) at(c, x, y, x + y, () => { disc(c, 0, 0, 3.6, '#8b93a5'); wire(c, '#3a4157', 1.2, -2, 0, 2, 0); }); pill(c, 0, 0, 34, 112, 6, '#17131f'); pill(c, 0, -58 + 3, 34, 4, 2, '#000');
      for (const [y, on, col] of [[-50, k.x > 0.75, '#35c67a'], [50, k.x < 0.25, '#c3202f']] as const) { disc(c, -33, y, 5.4, tint(B, -0.4)); disc(c, -33, y, 4, on ? col : '#5b4a10'); if (on) { c.globalAlpha = 0.35; disc(c, -33, y, 9, col); c.globalAlpha = 1; } } for (let i = 0; i < 4; i++) poly(c, '#2b2430', 26 + i * 0, 36 + i * 9, 40, 30 + i * 9, 40, 34.5 + i * 9, 26, 40.5 + i * 9);
      const y = a * 34, H = s.p.handle, len = Math.abs(Math.cos(a * 1.1)); pill(c, 5, y + 12, 58, 26, 7, '#0005'); wire(c, '#8b93a5', 11, 0, 0, 0, y * 0.8); wire(c, '#dfe3ea', 5, -2, 0, -2, y * 0.8); pill(c, 0, y + 6 + len * 3, 62, 25, 8, tint(H, -0.4)); pill(c, 0, y, 62, 25, 8, H); pill(c, 0, y - 7.5, 52, 3, 1.5, '#ffffff70'); for (const q of [-14, -7, 0, 7, 14]) wire(c, tint(H, -0.25), 2, q, y - 3, q, y + 6); c.restore(); return drag;
    });
    return sw.api;
  },
});
`;export{e as default};