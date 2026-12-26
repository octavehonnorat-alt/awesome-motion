var e=`import { arc, at, clamp, color, disc, element, oval, poly, tint } from 'tachyscope';

export default element({
  id: 'shy-owl', kind: 'field', name: 'Shy owl', line: 'It reads along while you type your name and covers its eyes for the password.', paper: '#c9b6e4',
  sample: '<form onsubmit="return false"><input type="text" placeholder="Name" aria-label="Name" autocomplete="off"><input type="password" placeholder="Password" aria-label="Password" autocomplete="off"></form>',
  params: { owl: color('#8d5a2b', 'Owl'), belly: color('#ffe2b0', 'Belly'), ink: color('#3a2a5c', 'Fields') },
  setup(s) {
    s.css('&{width:250px;padding-top:118px;margin:0;display:grid;gap:10px}& input{box-sizing:border-box;width:100%;font:inherit;font-size:16px;font-weight:600;color:var(--ink);background:#fff;border:0;border-radius:12px;padding:13px 16px;outline:0;box-shadow:0 0 0 2.5px var(--ink)}& input:focus{box-shadow:0 0 0 4px var(--ink)}& input::placeholder{color:var(--ink);opacity:.55}& canvas{height:122px!important}');
    const host = s.art('<div style="position:absolute;left:0;right:0;top:0;height:122px"></div>', true), p = s.pen({ host, box: [250, 122] }), hide = s.spring(0, 170, 15), lx = s.spring(0, 200, 18), ly = s.spring(0, 200, 18), up = s.spring(0, 120, 11); const look = () => { const a = document.activeElement, i = a instanceof HTMLInputElement && s.el.contains(a) ? a : null; s.to(hide, i?.type === 'password' ? 1 : 0); s.to(up, i ? 1 : 0); s.to(lx, i ? clamp((i.selectionStart ?? i.value.length) / 13 - 1, -1, 1) : 0); s.to(ly, i ? 1 : 0); }; for (const e of ['focusin', 'focusout', 'input', 'keyup', 'click']) s.on(e, () => setTimeout(() => { if (s.alive) look(); }, 0));
    s.loop((_, t) => {
      const c = p.wipe(), O = s.p.owl, y = 22 - up.x * 8, H = hide.x; c.save(); c.beginPath(); c.rect(-125, -70, 250, 128); c.clip(); for (const q of [-1, 1]) poly(c, tint(O, -0.15), q * 40, y - 32, q * 46, y - 62, q * 16, y - 48); c.fillStyle = O; c.beginPath(); c.roundRect(-46, y - 52, 92, 130, 44); c.fill(); oval(c, 0, y + 46, 30, 36, s.p.belly); for (let r = 0; r < 3; r++) for (let i = -2; i <= 2; i++) arc(c, i * 11 + (r % 2) * 5.5, y + 22 + r * 9, 5, 0.3, 2.84, tint(O, 0.12), 2);
      for (const q of [-1, 1]) { disc(c, q * 20, y - 20, 21, s.p.belly); disc(c, q * 20, y - 20, 15.5, '#fff'); const bl = Math.sin(t * 1.4) > 0.985 ? 0.1 : 1; oval(c, q * 20 + lx.x * 6, y - 20 + ly.x * 5, 8, 8 * bl, '#2b2430'); disc(c, q * 20 + lx.x * 6 - 2.4, y - 23 + ly.x * 5, 2.4, '#fff'); } poly(c, '#ffb03a', -6, y - 10, 6, y - 10, 0, y + 3);
      for (const q of [-1, 1]) at(c, q * (50 - H * 29), y + 34 - H * 52, q * (0.12 - H * 0.35), () => { oval(c, 0, 0, 17 + H * 5, 34 - H * 8, tint(O, -0.28)); for (let i = 0; i < 3; i++) arc(c, 0, -12 + i * 12, 11, 0.4, 2.74, tint(O, -0.05), 2.6); }); if (H > 0.6) { const peek = Math.max(0, Math.sin(t * 0.9) - 0.93) * 14; if (peek > 0) { c.save(); c.beginPath(); c.rect(1, y - 30, 14, 20); c.clip(); disc(c, 14, y - 20, 9 * peek, '#fff'); disc(c, 11, y - 19, 4 * peek, '#2b2430'); c.restore(); } } c.restore(); return true;
    });
  },
});
`;export{e as default};