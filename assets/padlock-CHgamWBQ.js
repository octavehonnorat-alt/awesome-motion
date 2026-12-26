var e=`import { arc, at, color, disc, element, oval, pill, switchable, tint, wire } from 'tachyscope';

export default element({
  id: 'padlock', kind: 'toggle', name: 'Padlock', line: 'The key turns, the shackle jumps. Again and it snaps shut.', paper: '#f2b8a4',
  sample: '<button type="button" aria-label="Unlocked"></button>',
  params: { body: color('#d9a441', 'Lock'), key: color('#25408f', 'Key') },
  setup(s) {
    s.css('&{width:120px;height:130px}'); const p = s.pen({ box: [130, 140], pad: 4 }), k = s.spring(0, 260, 11), turn = s.spring(0, 210, 17), sh = s.spring(0, 700, 12); const sw = switchable(s, (v) => { if (v) { s.to(turn, 1); s.after(190, () => s.to(k, 1, 7)); } else { s.to(k, 0, -9); s.after(120, () => { s.to(turn, 0); s.to(sh, 0, 40); }); } }); s.press((w) => { if (w === 'over') s.to(turn, sw.on ? 0.88 : 0.1); if (w === 'out') s.to(turn, sw.on ? 1 : 0); });
    s.loop(() => {
      const c = p.wipe(), B = s.p.body, y = -14 - k.x * 15; c.save(); c.translate(0, 6 + sh.x * 0.4); oval(c, 0, 58, 44, 5, '#9a4a3a33'); at(c, -21, y, -k.x * 0.16, () => { c.lineCap = 'butt'; for (const [col, w, o] of [['#6f7789', 13, 0], ['#dfe3ea', 9, -0.6], ['#ffffff', 2.4, -3]] as const) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(o, 24); c.lineTo(o, -8); c.arc(21, -8, 21 - o, Math.PI, 0); c.lineTo(42 - o, k.x > 0.2 ? 6 : 24); c.stroke(); } });
      pill(c, 0, 30, 82, 62, 12, tint(B, -0.35)); pill(c, 0, 27, 82, 60, 12, B); pill(c, 0, 2, 66, 3, 1.5, '#ffffff80'); for (const q of [11, 43]) wire(c, tint(B, -0.2), 1.6, -34, q, 34, q); disc(c, 0, 27, 13, tint(B, -0.3)); disc(c, 0, 26, 11.4, tint(B, 0.25)); at(c, 0, 26, turn.x * 1.57, () => { pill(c, 0, 0, 3.6, 13, 1.6, '#3a2a10'); pill(c, 0, 0, 7, 17, 3, tint(s.p.key, -0.3)); pill(c, 0, -0.6, 5.4, 16, 2.6, s.p.key); disc(c, 0, 0, 2, '#ffffff90'); arc(c, 0, 17, 7, 0, 7, s.p.key, 4); arc(c, 0, -17, 7, 0, 7, s.p.key, 4); }); c.restore(); return false;
    });
    return sw.api;
  },
});
`;export{e as default};