var e=`import { arc, at, clamp, color, disc, element, pill, poly, range, switchable, tint, wire } from 'tachyscope';

export default element({
  id: 'tightrope', kind: 'toggle', name: 'Tightrope', line: 'The knob is a small circus person who has to walk across.', paper: '#c3202f',
  sample: '<button type="button" aria-label="Across"></button>',
  params: { suit: color('#ffd45c', 'Suit'), rope: color('#fff3df', 'Rope'), brave: range(1, 0.4, 2.5, 'Courage', 'Walking speed.') },
  setup(s) {
    s.css('&{width:200px;height:110px}'); const p = s.pen({ box: [200, 110] }), wob = s.spring(0, 40, 2.2); let x = 0; const sw = switchable(s, () => { s.wake(); s.to(wob, 0, 3); }); s.press((w) => { if (w === 'over') s.to(wob, 0, 1.4); });
    s.loop((dt, t) => {
      const to = sw.on ? 1 : 0, go = Math.abs(to - x) > 0.002; if (go) { x += clamp(to - x, -dt * 0.95 * s.p.brave, dt * 0.95 * s.p.brave); if (s.calm) x = to; } const c = p.wipe(), X = -62 + x * 124, mid = Math.sin(x * Math.PI), dip = 5 + 11 * mid, y = 22 + dip * (1 - ((X / 74) ** 2) * 0.2) - 5; for (const q of [-1, 1]) { wire(c, tint('#c3202f', -0.4), 6, q * 78, 52, q * 78, 6); pill(c, q * 78, 16, 34, 6, 2, '#fff3df'); poly(c, s.p.suit, q * 78, 5, q * 78 + 15, 0, q * 78, -5); wire(c, '#5b1018', 2, q * 78, 16, q * 78, -5); }
      c.strokeStyle = s.p.rope; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-78, 13); c.quadraticCurveTo((-78 + X) / 2, 13 + dip * 0.6, X, y + 3); c.quadraticCurveTo((78 + X) / 2, 13 + dip * 0.6, 78, 13); c.stroke();
      const a = wob.x * 0.3 + (go ? Math.sin(t * 9) * 0.1 * mid : Math.sin(t * 1.8) * 0.03), st = go ? Math.sin(t * 13) : 0, d = sw.on ? 1 : -1; at(c, X, y + 3, a, () => { wire(c, '#fff3df', 2, -34, -19 + 5 * Math.sin(t * 3), 0, -23, 34, -19 - 5 * Math.sin(t * 3)); disc(c, -34, -19 + 5 * Math.sin(t * 3), 2.6, '#25408f'); disc(c, 34, -19 - 5 * Math.sin(t * 3), 2.6, '#25408f'); wire(c, '#5b1018', 4, 0, -13, st * 6, -1.5); wire(c, '#5b1018', 4, 0, -13, -st * 6 + (go ? 0 : 3), -1.5); pill(c, 0, -20, 12, 17, 5, s.p.suit); wire(c, '#c3202f', 1.4, -5, -21, 5, -17); disc(c, 0, -34, 6.6, '#f2b8a4'); arc(c, 0, -35, 6, Math.PI, 0, '#5b1018', 3.4); disc(c, d * 3, -34, 1, '#2b2430'); }); return go || mid > 0.02 || Math.abs(wob.v) > 0.05;
    });
    return sw.api;
  },
});
`;export{e as default};