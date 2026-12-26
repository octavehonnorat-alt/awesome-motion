var e=`import { clamp, color, disc, element, oval, pill, tint } from 'tachyscope';

export default element({
  id: 'dictaphone', kind: 'button', name: 'Dictaphone', line: 'Press to record. The tape shows your voice; feed it real levels with level(0 to 1).', paper: '#fff3df',
  sample: '<button type="button">Record</button>',
  params: { face: color('#2b2430', 'Case'), light: color('#ff4d3d', 'Light'), wave: color('#ffd9a0', 'Voice') },
  setup(s) {
    s.css('&{color:#fff3df;font-weight:800;line-height:1;padding:1.5em 2em 1.5em 4.2em;min-width:13em;text-align:left;font-variant-numeric:tabular-nums;transition:transform .12s}&:active{transform:translateY(2px)}');
    const pen = s.pen({ pad: 16, under: true }), label = s.label(), dot = s.spring(0, 300, 16), bars: number[] = Array(64).fill(0); let on = false, t = 0, step = 0, given = -1; s.attr('aria-pressed', 'false');
    s.on('click', () => { on = !on; t = 0; s.el.setAttribute('aria-pressed', String(on)); s.to(dot, on ? 1 : 0); if (!on) { label.textContent = s.text; bars.fill(0); } s.wake(); });
    s.loop((dt) => {
      const c = pen.wipe(), W = s.w / 2, H = s.h / 2, X = -W + H, F = s.p.face; if (on) { t += dt; label.textContent = \`0:\${String(Math.floor(t) % 60).padStart(2, '0')}\`; if ((step += dt) > 0.045) { step = 0; const v = given >= 0 ? given : Math.max(0.06, Math.abs(Math.sin(t * 2.1) * Math.sin(t * 7.3)) * (0.5 + 0.5 * s.rnd()) * (Math.sin(t * 0.9) > -0.5 ? 1 : 0.08)); bars.push(v); bars.shift(); } }
      pill(c, 0, 6, W * 2, H * 2, H, '#2b243030'); pill(c, 0, 3, W * 2, H * 2, H, tint(F, -0.5)); pill(c, 0, 0, W * 2, H * 2, H, F); disc(c, X, 0, H - 9, tint(F, -0.4)); const k = dot.x, r = (H - 15) * (1 - 0.32 * k); if (on) { c.globalAlpha = 0.3 + 0.2 * Math.sin(t * 6); disc(c, X, 0, H - 10, s.p.light); c.globalAlpha = 1; } c.fillStyle = s.p.light; c.beginPath(); c.roundRect(X - r, -r, r * 2, r * 2, r * (1 - 0.7 * k)); c.fill(); oval(c, X - r * 0.35, -r * 0.45, r * 0.3, r * 0.16, '#ffffff90', -0.5);
      if (on) { const x0 = -W + H * 2 + 44, x1 = W - H * 0.6, n = Math.floor((x1 - x0) / 5); for (let i = 0; i < n; i++) { const v = bars[64 - n + i] ?? 0, h = 3 + v * (H * 2 - 26); c.globalAlpha = 0.25 + 0.75 * (i / n); pill(c, x0 + i * 5 + 5 * (1 - step / 0.045), 0, 2.8, h, 1.4, s.p.wave); } c.globalAlpha = 1; } return on;
    });
    return { level(v: number) { given = clamp(v, 0, 1); }, get recording() { return on; } };
  },
});
`;export{e as default};