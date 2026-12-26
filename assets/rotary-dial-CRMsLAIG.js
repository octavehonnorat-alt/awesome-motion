var e=`import { TAU, arc, at, color, disc, element, pill, say, tint } from 'tachyscope';

export default element({
  id: 'rotary-dial', kind: 'menu', name: 'Rotary dial', line: 'Choose a page the way you used to call your aunt. The dial turns to the stop and whirrs back.', paper: '#f2b8a4',
  sample: '<nav><a href="#top">Home</a><a href="#top">Work</a><a href="#top">Shop</a><a href="#top">News</a><a href="#top">Call</a></nav>',
  params: { body: color('#5b1018', 'Telephone'), wheel: color('#dfe3ea', 'Dial'), card: color('#fff3df', 'Card') },
  setup(s) {
    s.css('&{width:270px;height:270px}& a{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;display:grid;place-items:center;color:#5b1018;font-weight:800;font-size:14px;text-decoration:none;will-change:transform}& a:focus-visible{outline:3px solid #25408f;outline-offset:-1px}');
    const p = s.pen({ box: [270, 270], under: true }), A = [...s.el.querySelectorAll('a')], n = A.length, th = (i: number) => -2.95 + i * (3.3 / Math.max(1, n - 1)), STOP = 1.02; let r = 0, goal = 0, back = false, hot = -1;
    A.forEach((a, i) => { s.on('pointerenter', () => { hot = i; s.wake(); }, a); s.on('pointerleave', () => { hot = -1; s.wake(); }, a); s.on('focus', () => { hot = i; s.wake(); }, a); s.on('blur', () => { hot = -1; s.wake(); }, a); s.on('click', () => { goal = STOP - th(i); back = false; s.wake(); }, a); }); s.press();
    s.loop((dt) => {
      if (s.calm) { r = 0; goal = 0; } else if (goal) { r += Math.min(goal - r, dt * 6.5); if (r >= goal - 0.001) { goal = 0; back = true; } } else if (back) { r = Math.max(0, r - dt * 3.1); if (!r) back = false; }
      const c = p.wipe(), B = s.p.body, W = s.p.wheel; disc(c, 0, 7, 128, tint(B, -0.45)); disc(c, 0, 0, 128, B); arc(c, 0, 0, 121, 3.5, 5.6, '#ffffff38', 3); disc(c, 0, 0, 112, s.p.card); for (let i = 0; i < n; i++) disc(c, Math.cos(th(i)) * 78, Math.sin(th(i)) * 78, 3, '#5b101840');
      c.save(); c.rotate(r); c.fillStyle = '#00000030'; const plate = () => { c.beginPath(); c.arc(0, 0, 110, 0, TAU); for (let i = 0; i < n; i++) { const x = Math.cos(th(i)) * 78, y = Math.sin(th(i)) * 78; c.moveTo(x + 27, y); c.arc(x, y, 27, 0, TAU, true); } c.moveTo(38, 0); c.arc(0, 0, 38, 0, TAU, true); }; c.translate(0, 0); plate(); c.save(); c.setTransform(c.getTransform().translate(0, 0)); c.shadowColor = '#3a081070'; c.shadowBlur = 8; c.shadowOffsetY = 5; c.fillStyle = W; c.fill(); c.restore(); for (let i = 0; i < n; i++) { const x = Math.cos(th(i)) * 78, y = Math.sin(th(i)) * 78; arc(c, x, y, 28, 0, TAU, tint(W, -0.22), 2); arc(c, x, y, 28, 0.3 - r, 2.6 - r, '#ffffff', 2); } arc(c, 0, 0, 107, -r + 3.4, -r + 5.4, '#ffffff', 3); c.restore();
      disc(c, 0, 3, 36, '#5b101830'); disc(c, 0, 0, 35, s.p.card); const t = (hot >= 0 ? A[hot] : A.find((a) => a.hasAttribute('aria-current')) ?? A[0]).textContent!.trim(); say(c, t, 0, 1, Math.min(17, 88 / t.length), '#c3202f', '400 1px Shrikhand, Georgia, serif'); at(c, Math.cos(STOP) * 104, Math.sin(STOP) * 104, STOP, () => { pill(c, 0, 2, 40, 9, 4, '#3a081060'); pill(c, 0, 0, 40, 9, 4, '#d9a441'); pill(c, 0, -2, 34, 2, 1, '#ffffff90'); });
      A.forEach((a, i) => { const x = Math.cos(th(i) + r) * 78, y = Math.sin(th(i) + r) * 78; a.style.transform = \`translate(\${(x * p.k).toFixed(1)}px,\${(y * p.k).toFixed(1)}px)\`; a.style.color = hot === i ? '#c3202f' : ''; }); return goal > 0 || back;
    });
  },
});
`;export{e as default};