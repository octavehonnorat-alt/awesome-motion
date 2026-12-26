var e=`import { TAU, at, blend, clamp, color, disc, element, oval, pill, say, veil, wire, words } from 'tachyscope';

export default element({
  id: 'bank-card', kind: 'card', name: 'Bank card', line: 'Engraved lines and a foil patch that only shines at the right angle. Tilt it.', paper: '#ffd45c',
  sample: '<article><p>Mina Okafor</p></article>',
  params: { card: color('#5b1018', 'Card'), line: color('#ff8f5c', 'Engraving'), digits: words('4000 0000 0000 0002', 'Number', 'A test number is shown by default.') },
  setup(s) {
    s.css('&{width:300px;height:188px;perspective:900px;touch-action:pan-y}& .ts-in{position:absolute;inset:0;border-radius:16px;overflow:hidden;background:var(--card);box-shadow:0 1px 0 #fff5 inset;will-change:transform}& .ts-name{position:absolute;left:22px;bottom:17px;color:#fff3df;font:700 14px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.05em}& .ts-name p{margin:0}');
    const name = s.label('ts-name'), body = document.createElement('div'); body.className = 'ts-in'; s.el.append(body); const p = s.pen({ host: body, box: [300, 188] }); body.append(name); const X = s.spring(0, 120, 10), Y = s.spring(0, 120, 10); s.press((w) => { s.to(X, w === 'out' ? 0 : s.x); s.to(Y, w === 'out' ? 0 : s.y); }); let idle = 0;
    s.loop((dt) => {
      idle += dt; const x = X.x + (s.over ? 0 : Math.sin(idle * 0.8) * 0.4), y = Y.x + (s.over ? 0 : Math.cos(idle * 0.6) * 0.3), c = p.wipe(); body.style.transform = \`rotateX(\${(-y * 15).toFixed(2)}deg) rotateY(\${(x * 19).toFixed(2)}deg)\`; s.el.style.filter = \`drop-shadow(\${(-x * 14).toFixed(1)}px \${(12 - y * 8).toFixed(1)}px 9px #0004)\`;
      c.lineWidth = 0.9; for (let i = 0; i < 26; i++) { const q = i / 26, lit = Math.max(0, Math.cos((q - 0.5) * 5 + x * 3 + y * 2)) ** 3; c.strokeStyle = veil(s.p.line, 0.2 + 0.75 * lit); c.beginPath(); for (let j = 0; j <= 120; j++) { const a = (j / 120) * TAU, R = 60 + i * 5.4 + 13 * Math.sin(a * 6 + i * 0.24); c.lineTo(72 + Math.cos(a) * R, 26 + Math.sin(a) * R * 0.8); } c.stroke(); }
      c.save(); c.translate(-110, -22); pill(c, 0, 0, 42, 32, 6, '#d9a441'); pill(c, 0, 0, 40, 30, 5, blend('#d9a441', '#fff3c4', clamp(0.35 + x * 0.6, 0, 1))); for (const q of [-7, 7]) wire(c, '#8d5a1b', 1, -20, q, 20, q); wire(c, '#8d5a1b', 1, -7, -15, -7, 15); wire(c, '#8d5a1b', 1, 7, -15, 7, 15); pill(c, 0, 0, 15, 17, 4, '#e6c06a'); c.restore();
      c.save(); c.translate(105, 52); c.beginPath(); c.roundRect(-26, -18, 52, 36, 6); c.clip(); const ang = x * 5 + y * 3; for (let i = 0; i < 14; i++) { const h = ((i * 26 + ang * 160) % 360 + 360) % 360; c.fillStyle = \`hsl(\${h} 90% \${66 + 14 * Math.sin(i + ang * 3)}%)\`; at(c, -34 + i * 5.4, 0, 0.5, () => c.fillRect(-3.2, -40, 6.6, 80)); } c.globalAlpha = 0.85; for (let i = 0; i < 6; i++) at(c, 0, 0, i * 1.047 + ang * 0.4, () => oval(c, 8, 0, 9, 4, '#ffffff66')); disc(c, 0, 0, 5, '#fff'); c.restore();
      c.font = '700 19px ui-monospace, Menlo, monospace'; c.textAlign = 'left'; c.textBaseline = 'middle'; for (const [d, col] of [[-1, '#ffffff66'], [1, '#00000077'], [0, '#fff3df']] as const) { c.fillStyle = col; c.fillText(s.p.digits, -128, 26 + d); } say(c, 'tachyscope', -84, -66, 17, '#fff3df', '1px Shrikhand, Georgia, serif'); const g = c.createLinearGradient(x * 300 - 90, -94, x * 300 + 90, 94); g.addColorStop(0, '#fff0'); g.addColorStop(0.5, '#ffffff33'); g.addColorStop(1, '#fff0'); c.fillStyle = g; c.fillRect(-150, -94, 300, 188); return !s.over;
    });
  },
});
`;export{e as default};