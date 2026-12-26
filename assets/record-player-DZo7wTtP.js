var e=`import { TAU, at, color, disc, element, pill, range, tint, wire } from 'tachyscope';

export default element({
  id: 'record-player', kind: 'loader', name: 'Record player', line: 'Slightly warped record. The arm follows the groove. Drag it to scratch.', paper: '#ff8f5c', sample: '<div></div>',
  params: { label: color('#ffd45c', 'Label'), deck: color('#fff3df', 'Deck'), rpm: range(33, 16, 78, 'Speed', 'Turns per minute.') },
  setup(s) {
    const p = s.picture(), spin = s.spring(0, 40, 9); let a = 0, prev = 0, hold = false; s.css('&{touch-action:none;cursor:grab}');
    s.press((w) => { const q = Math.atan2(s.y * s.h, s.x * s.w + s.w * 0.14); if (w === 'down') { hold = true; prev = q; } if (w === 'move' && hold) { let d = q - prev; d = Math.atan2(Math.sin(d), Math.cos(d)); a += d; prev = q; } if (w === 'up') { hold = false; spin.v = 3; } });
    s.loop((dt, t) => {
      if (!hold) a += dt * s.p.rpm * 0.105 * 1.6; const c = p.wipe();
      pill(c, 3, 5, 176, 124, 12, '#9a3d1a55'); pill(c, 0, 0, 176, 124, 12, tint(s.p.deck, -0.18)); pill(c, 0, -2, 176, 122, 12, s.p.deck); disc(c, -14, 1, 54, '#0002');
      at(c, -14, -1, 0, () => { disc(c, 0, 0, 52, '#1c1520'); at(c, 0, 0, a, () => { for (let r = 22; r < 51; r += 3.1) { c.strokeStyle = '#ffffff12'; c.lineWidth = 0.8; c.beginPath(); c.ellipse(0, 0, r, r * 0.985, 0.4, 0, TAU); c.stroke(); } disc(c, 0, 0, 18, s.p.label); c.fillStyle = '#c3202f'; c.beginPath(); c.arc(0, 0, 18, -0.5, 1.1); c.lineTo(0, 0); c.fill(); disc(c, 0, 0, 2.6, '#1c1520'); });
        for (const q of [0.6, 0.6 + Math.PI]) { const g = c.createConicGradient(q - 0.35 + Math.sin(a) * 0.05, 0, 0); g.addColorStop(0, '#fff0'); g.addColorStop(0.055, '#ffffff38'); g.addColorStop(0.11, '#fff0'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 51, 0, TAU); c.arc(0, 0, 19, 0, TAU, true); c.fill(); } });
      at(c, 66, -42, 0.36 + 0.13 * ((t * 0.05) % 1) + 0.012 * Math.sin(a * 2), () => { wire(c, '#0003', 4, 4, 4, 0, 60, -14, 78); wire(c, '#5b6275', 4, 0, -10, 0, 58, -14, 76); wire(c, '#dfe3ea', 1.6, -0.6, -8, -0.6, 57, -13, 74); at(c, -15, 78, 0.65, () => pill(c, 0, 0, 9, 14, 2, '#c3202f')); disc(c, 0, 0, 10, '#5b6275'); disc(c, -1, -1.5, 7, '#dfe3ea'); });
      disc(c, 70, 44, 6, '#c3202f'); disc(c, 69, 43, 3, '#ff8a80'); return true;
    });
  },
});
`;export{e as default};