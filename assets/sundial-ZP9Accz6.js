var e=`import { clamp, color, element, range } from 'tachyscope';

export default element({
  id: 'sundial', kind: 'type', name: 'Sundial', line: 'A long shadow that turns with the day. Your pointer is the sun.', paper: '#ff8f5c', wide: true,
  sample: '<h2>Midday</h2>',
  params: { ink: color('#fff3df', 'Letters'), shade: color('#c74a1f', 'Shadow'), length: range(34, 8, 70, 'Length', 'Length of the shadow.') },
  setup(s) {
    s.css('&{color:var(--ink)}'); const root = s.redraw(); root.textContent = s.text; let a = 0.7, k = 1; s.press();
    s.loop((dt, t) => { const want = s.over ? Math.atan2(-s.y - 0.001, -s.x) : t * 0.35 + 0.7; let d = want - a; d = Math.atan2(Math.sin(d), Math.cos(d)); a += s.over ? d * Math.min(1, dt * 7) : clamp(d, -dt * 2, dt * 2); k += ((s.over ? 0.45 + Math.min(1, Math.hypot(s.x, s.y)) * 0.8 : 1) - k) * Math.min(1, dt * 5); const n = Math.round(s.p.length), x = Math.cos(a), y = Math.sin(a), sh: string[] = []; for (let i = 1; i <= n; i++) sh.push(\`\${(x * i * 0.022 * k).toFixed(3)}em \${(y * i * 0.022 * k).toFixed(3)}em 0 color-mix(in srgb,\${s.p.shade} \${(100 - (i / n) ** 2 * 100).toFixed(0)}%,#0000)\`); root.style.textShadow = sh.join(); return true; });
  },
});
`;export{e as default};