var e=`import { at, clamp, color, element, pill, range, say } from 'tachyscope';

export default element({
  id: 'odometer', kind: 'number', name: 'Odometer', line: 'Real wheels that carry over: the last one drags the next, and so on. Click to drive on.', paper: '#2b2430', wide: true,
  sample: '<span>048215</span>',
  params: { wheel: color('#fff3df', 'Wheels'), last: color('#c3202f', 'Last wheel'), ink: color('#2b2430', 'Digits'), step: range(37, 1, 999, 'Step', 'How far one click drives.') },
  setup(s) {
    const n = Math.max(1, s.text.replace(/\\D/g, '').length), p = s.picture(n * 50 + 24, 96), target = { v: +s.text.replace(/\\D/g, '') || 0 }, x = s.spring(Math.max(0, target.v - 28), 9, 6); s.label('ts-sr'); s.to(x, target.v); const go = (v: number) => { target.v = v; s.el.querySelector('.ts-sr')!.textContent = String(v).padStart(n, '0'); s.to(x, v); }; s.press(); s.on('click', () => go(target.v + s.p.step));
    s.loop(() => {
      const c = p.wipe(), W = n * 50; pill(c, 0, 3, W + 20, 90, 10, '#0008'); pill(c, 0, 0, W + 20, 88, 10, '#8b93a5'); pill(c, 0, 0, W + 14, 82, 8, '#dfe3ea'); pill(c, 0, 0, W + 4, 68, 4, '#0b080e'); c.save(); c.beginPath(); c.rect(-W / 2, -33, W, 66); c.clip();
      for (let i = 0; i < n; i++) { const pw = 10 ** (n - 1 - i), raw = Math.max(0, x.x) / pw, low = i === n - 1 ? raw : Math.floor(raw) + clamp(((raw % 1) - (1 - 1 / Math.max(10, pw))) * Math.max(10, pw), 0, 1), X = -W / 2 + 25 + i * 50, end = i === n - 1, base = end ? s.p.last : s.p.wheel; pill(c, X, 0, 47, 70, 0, base); for (let k = -2; k <= 2; k++) { const d = Math.floor(low) + k, o = (d - low) * 0.62; if (Math.abs(o) > 1.35) continue; const y = Math.sin(o) * 48, q = Math.cos(o); at(c, X, y, 0, () => say(c, String(((d % 10) + 10) % 10), 0, 2, 45, end ? '#fff3df' : s.p.ink, '800 1px ui-sans-serif, "Helvetica Neue", Arial, sans-serif'), 1, q); } }
      const g = c.createLinearGradient(0, -34, 0, 34); g.addColorStop(0, '#000c'); g.addColorStop(0.3, '#0000'); g.addColorStop(0.45, '#fff3'); g.addColorStop(0.7, '#0000'); g.addColorStop(1, '#000c'); c.fillStyle = g; c.fillRect(-W / 2, -34, W, 68); c.restore(); return false;
    });
    return { get value() { return target.v; }, set value(v: number) { go(v); } };
  },
});
`;export{e as default};