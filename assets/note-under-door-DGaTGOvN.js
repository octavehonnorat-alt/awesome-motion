var e=`import { ball, clamp, color, disc, element, pill, range, tint } from 'tachyscope';

export default element({
  id: 'note-under-door', kind: 'feedback', name: 'Note under the door', line: 'A toast message, slid under the door by someone who does not want to disturb.', paper: '#8d3b1b', wide: true,
  sample: '<div role="status">Saved. You can close the tab.</div>',
  params: { door: color('#0b6b62', 'Door'), note: color('#fff3df', 'Note'), hold: range(3.4, 0.5, 12, 'Hold', 'Seconds before it leaves.', 's') },
  setup(s) {
    s.css('&{width:330px;height:190px;overflow:hidden;cursor:pointer}& .ts-note{position:absolute;left:50%;bottom:16px;width:250px;margin-left:-125px;box-sizing:border-box;padding:14px 18px;background:repeating-linear-gradient(#0000 0 22px,#25408f1f 22px 23px),var(--note);color:#5b1018;font-weight:700;font-size:16px;line-height:23px;border-radius:2px;box-shadow:0 2px 4px #0004;will-change:transform;z-index:-1}'); const note = s.label('ts-note'), p = s.pen({ box: [330, 190] }), y = s.spring(0, 60, 12), feet = s.spring(0, 40, 9), r = s.spring(0, 90, 7); s.el.append(p.node); let phase = 0; const show = (t?: string) => { if (t) note.textContent = t; phase++; const id = phase; s.to(feet, 1); s.after(520, () => { if (id === phase) { s.to(y, 1, 1.5); s.to(r, 1); } }); s.after(1150, () => { if (id === phase) s.to(feet, 2); }); s.after(1300 + s.p.hold * 1000, () => { if (id === phase) { s.to(y, 0); s.to(r, 0); feet.x = feet.target = 0; } }); }; s.on('click', () => show()); s.after(400, () => show());
    s.loop(() => {
      const c = p.wipe(), D = s.p.door; c.fillStyle = '#5b2a14'; c.fillRect(-165, 28, 330, 5); c.fillStyle = '#3a190b'; c.fillRect(-122, 25, 244, 8); const lit = c.createLinearGradient(0, 26, 0, 32); lit.addColorStop(0, '#ffd45c'); lit.addColorStop(1, '#ff8f5c'); c.fillStyle = lit; c.fillRect(-118, 27, 236, 5); const f = feet.x; if (f > 0.02 && f < 1.98) for (const q of [-1, 1]) { const x = -150 + f * 150 + q * 16 + (f > 1 ? (f - 1) * 0 : 0); c.fillStyle = '#2a0d04'; c.beginPath(); c.roundRect(x - 11, 26, 22, 7, 3); c.fill(); }
      c.fillStyle = tint(D, -0.45); c.fillRect(-134, -95, 268, 122); c.fillStyle = tint(D, -0.2); c.fillRect(-122, -95, 244, 121); c.fillStyle = D; c.fillRect(-120, -95, 238, 118); for (const q of [-1, 1]) { pill(c, q * 58, -44, 92, 118, 4, tint(D, -0.25)); pill(c, q * 58, -45, 86, 112, 3, tint(D, 0.06)); } disc(c, 100, -20, 8, '#8d5a1b'); ball(c, 99, -22, 7, '#d9a441'); note.style.transform = \`translateY(\${(-92 * (1 - clamp(y.x, 0, 1.1)) - 0).toFixed(1)}px) rotate(\${((1 - r.x) * -4 - 2.2 * r.x).toFixed(2)}deg)\`; note.style.opacity = y.x < 0.03 ? '0' : '1'; return false;
    });
    return { show };
  },
});
`;export{e as default};