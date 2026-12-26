var e=`import { at, color, disc, element, oval, pill, tint, wire } from 'tachyscope';

export default element({
  id: 'nodding-dog', kind: 'feedback', name: 'Nodding dog', line: 'Says yes or no from the back shelf of a car. Click for a second opinion.', paper: '#8fd0ff',
  sample: '<button type="button" aria-label="Ask the dog"></button>',
  params: { fur: color('#c98a4b', 'Fur'), collar: color('#c3202f', 'Collar') },
  setup(s) {
    const p = s.picture(190, 180), ny = s.spring(0, 95, 1.9), nx = s.spring(0, 95, 1.9), brow = s.spring(0, 180, 14); let yes = false; const say_ = (v: boolean) => { yes = v; s.to(v ? ny : nx, 0, v ? 11 : 12); s.to(brow, v ? 1 : -1); s.attr('aria-label', v ? 'Yes' : 'No'); s.after(2200, () => s.to(brow, 0)); }; s.press((w) => { if (w === 'over') s.to(ny, 0, 3); }); s.on('click', () => say_(!yes)); s.after(500, () => s.to(ny, 0, 6));
    s.loop((_, t) => {
      const c = p.wipe(), F = s.p.fur, X = nx.x * 16, Y = ny.x * 13; pill(c, 0, 78, 170, 12, 6, '#2b5a8a55'); c.fillStyle = tint(F, -0.2); c.beginPath(); c.moveTo(-40, 74); c.bezierCurveTo(-52, 30, -30, 2, 0, 2); c.bezierCurveTo(30, 2, 52, 30, 40, 74); c.fill(); oval(c, 0, 50, 22, 25, tint(F, 0.35)); for (const q of [-1, 1]) { pill(c, q * 24, 68, 21, 18, 8, F); wire(c, tint(F, -0.3), 1.6, q * 24 - 4, 70, q * 24 - 4, 76); wire(c, tint(F, -0.3), 1.6, q * 24 + 4, 70, q * 24 + 4, 76); } pill(c, X * 0.15, 11, 44, 11, 5, s.p.collar); disc(c, X * 0.2, 19, 5, '#ffd45c');
      at(c, X, -26 + Y * 0.6, X * 0.012, () => { const sq = 1 + ny.x * 0.05; c.scale(1, sq); for (const q of [-1, 1]) at(c, q * 32, -20, q * (0.32 + Y * 0.02) - X * 0.012, () => { oval(c, q * 5, 20, 13, 27, tint(F, -0.32)); }); oval(c, 0, 0, 37, 35, F); oval(c, X * 0.35, 13 + Y * 0.45, 23, 18, tint(F, 0.4)); for (const q of [-1, 1]) { const b = Math.sin(t * 1.1) > 0.985 ? 0.12 : 1; oval(c, q * 14 + X * 0.3, -7 + Y * 0.35, 4.6, 5.6 * b, '#2b2430'); disc(c, q * 14 + X * 0.3 - 1.4, -9 + Y * 0.35, 1.5, '#fff'); wire(c, tint(F, -0.4), 3, q * 9 + X * 0.3, -19 + Y * 0.3 + (brow.x < 0 ? 2.5 : 0) * -brow.x, q * 19 + X * 0.3, -19 + Y * 0.3 - brow.x * 3); } oval(c, X * 0.5, 6 + Y * 0.6, 7, 5, '#2b2430'); oval(c, X * 0.5 - 2, 4.4 + Y * 0.6, 2, 1.2, '#fff'); c.strokeStyle = '#5b2a14'; c.lineWidth = 2.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(X * 0.5, 11 + Y * 0.6); c.quadraticCurveTo(X * 0.45 - 6, 20 + Y * 0.5 + brow.x * 2, X * 0.4 - 12, 15 + Y * 0.5); c.moveTo(X * 0.5, 11 + Y * 0.6); c.quadraticCurveTo(X * 0.45 + 6, 20 + Y * 0.5 + brow.x * 2, X * 0.4 + 12, 15 + Y * 0.5); c.stroke(); if (brow.x > 0.5) oval(c, X * 0.4, 21 + Y * 0.5, 4.4, 6, '#ff7a8f'); }); return false;
    });
    return { yes: () => say_(true), no: () => say_(false) };
  },
});
`;export{e as default};