var e=`import { arc, at, color, disc, element, say, tint, wire, words } from 'tachyscope';

export default element({
  id: 'record-sleeve', kind: 'card', name: 'Record sleeve', line: 'The record slides out and starts turning. Leave and it puts itself back.', paper: '#ffd9a0',
  sample: '<article tabindex="0" aria-label="Slow Mornings, by the Kettle Trio"></article>',
  params: { sleeve: color('#0f8a7e', 'Sleeve'), shape: color('#ff5a4a', 'Shapes'), label: color('#ffd45c', 'Label'), title: words('Slow Mornings', 'Title') },
  setup(s) {
    const p = s.picture(270, 200), o = s.spring(0, 70, 11), sp = s.spring(0, 14, 7); let a = 0; const go = (v: boolean) => { s.to(o, v ? 1 : 0); s.to(sp, v ? 1 : 0); }; s.press((w) => { if (w === 'over') go(true); if (w === 'out') go(false); if (w === 'down') go(o.target === 0 || s.over); });
    s.loop((dt) => {
      a += dt * sp.x * 3.5; const c = p.wipe(), x = -40 + o.x * 82, R = 78; disc(c, x + 3, 5, R, '#8d5a1b33'); disc(c, x, 0, R, '#17131f'); for (let i = 0; i < 17; i++) arc(c, x, 0, 32 + i * 2.6, 0, 7, i % 5 ? '#2b2430' : '#3b3444', 0.8); for (const q of [0, Math.PI]) { const g = c.createConicGradient(q - 0.9, x, 0); g.addColorStop(0, '#fff0'); g.addColorStop(0.08, '#ffffff3a'); g.addColorStop(0.16, '#fff0'); g.addColorStop(1, '#fff0'); c.fillStyle = g; c.beginPath(); c.arc(x, 0, R - 2, 0, 7); c.fill(); } at(c, x, 0, a, () => { disc(c, 0, 0, 27, s.p.label); c.fillStyle = s.p.shape; c.beginPath(); c.arc(0, 0, 27, 0, Math.PI); c.fill(); for (let i = 0; i < 3; i++) wire(c, '#5b1018', 1.4, -12 + i * 2, -10 - i * 4, 12 - i * 2, -10 - i * 4); disc(c, 0, 0, 3.4, '#ffd9a0'); });
      const S = 164, lx = -40 - S / 2 + 2, bulge = o.x * 3; c.fillStyle = '#8d5a1b33'; c.fillRect(lx + 4, -S / 2 + 6, S, S); c.fillStyle = tint(s.p.sleeve, -0.3); c.beginPath(); c.moveTo(lx, -S / 2); c.lineTo(lx + S, -S / 2); c.quadraticCurveTo(lx + S + bulge, 0, lx + S, S / 2); c.lineTo(lx, S / 2); c.fill(); c.save(); c.beginPath(); c.rect(lx, -S / 2, S - 2, S - 1.4); c.clip(); c.fillStyle = s.p.sleeve; c.fillRect(lx, -S / 2, S, S); for (let i = 0; i < 6; i++) { const y = 62 - i * 15; disc(c, lx + 62 + Math.sin(i * 1.1 + o.x * 2.6) * 24, y, 44 - i * 4.4, [s.p.shape, s.p.label, '#fff3df'][i % 3]); } say(c, s.p.title, lx + 82, -60, 20, '#fff3df', '1px Shrikhand, Georgia, serif'); c.fillStyle = '#ffffff1a'; c.fillRect(lx, -S / 2, 7, S); c.restore(); return Math.abs(sp.x) > 0.01;
    });
  },
});
`;export{e as default};