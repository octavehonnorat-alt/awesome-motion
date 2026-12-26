var e=`import { color, element, words } from 'tachyscope';

export default element({
  id: 'trapdoor', kind: 'button', name: 'Trapdoor', line: 'The floor gives way, the letters drop, and new ones land.', paper: '#c9b6e4',
  sample: '<button type="button">Delete</button>',
  params: { room: color('#2c1b4d', 'Room'), floor: color('#ffb38a', 'Floor'), done: words('Gone', 'Answer', 'Word that lands after the click.') },
  setup(s) {
    s.css(\`&{color:#fff4e2;font-weight:800;line-height:1;padding:1.35em 0;min-width:11em;font-size:1.2em}& .room{position:absolute;inset:0 0 .34em;background:var(--room);border-radius:8px 8px 0 0;box-shadow:inset 0 9px 14px -6px #0009;z-index:-1}
& .pit{position:absolute;inset:0 0 -9em;overflow:hidden;clip-path:inset(0 -4em 0 -4em);overflow:clip;overflow-clip-margin:4em}& .pit b{position:absolute;left:50%;top:0;will-change:transform;font-weight:inherit}
& .door{position:absolute;bottom:0;height:.34em;width:50%;background:var(--floor);box-shadow:0 3px 0 -1px #0002}& .l{left:0;transform-origin:0 0;border-radius:0 0 0 5px}& .r{right:0;transform-origin:100% 0;border-radius:0 0 5px 0}\`);
    s.label('ts-sr'); s.art('<span class="room"></span>', true);
    const pit = s.art('<span class="pit"></span>'), l = s.art('<span class="door l"></span>'), r = s.art('<span class="door r"></span>'), door = s.spring(0, 420, 17);
    interface Bit { n: HTMLElement; x: number; y: number; v: number; a: number; w: number; wait: number; home: number }
    let bits: Bit[] = [], falling = false, word = s.text;
    const set = (t: string, from: number) => {
      pit.replaceChildren(); bits = [];
      const widths: number[] = [];
      for (const ch of t) { const n = document.createElement('b'); n.textContent = ch === ' ' ? '\\u00a0' : ch; pit.append(n); widths.push(n.offsetWidth); bits.push({ n, x: 0, y: from, v: 0, a: 0, w: 0, wait: from ? 0.05 * bits.length + 0.05 * s.rnd() : 0, home: 0 }); }
      let x = -widths.reduce((a, b) => a + b, 0) / 2; bits.forEach((b, i) => { b.x = x; x += widths[i]; });
    };
    set(word, 0);
    const base = () => s.h - parseFloat(getComputedStyle(s.el).fontSize) * 1.66;
    const go = (next: string, then?: () => void) => {
      if (falling) return; falling = true; s.to(door, 1, 14);
      bits.forEach((b, i) => { b.home = 9999; b.wait = 0.03 + 0.28 * Math.abs(i / Math.max(1, bits.length - 1) - 0.5); b.w = (s.rnd() - 0.5) * 9; });
      s.after(480, () => { s.to(door, 0); set(next, -70); s.after(700, () => { falling = false; then?.(); }); s.wake(); });
    };
    s.on('click', () => { word = s.p.done; go(word, () => { s.fire(); s.after(900, () => go(s.text)); }); });
    s.loop((dt) => {
      let live = false; const g = base();
      for (const b of bits) {
        if ((b.wait -= dt) > 0) { live = true; if (b.y > -60 || b.home) { b.n.style.transform = \`translate(\${b.x}px,\${g + b.y}px)\`; continue; } }
        else if (b.y !== b.home || b.v) { b.v += 2300 * dt; b.y += b.v * dt; b.a += b.w * dt; live = true; if (b.home === 0 && b.y > 0) { b.y = 0; b.v = b.v > 130 ? -b.v * 0.34 : 0; } }
        b.n.style.transform = \`translate(\${b.x.toFixed(1)}px,\${(g + b.y).toFixed(1)}px) rotate(\${b.a.toFixed(2)}rad)\`; b.n.style.opacity = b.y > 60 ? String(Math.max(0, 1 - (b.y - 60) / 90)) : '1';
      }
      const d = Math.max(0, door.x) * 82; l.style.transform = \`rotate(\${d}deg)\`; r.style.transform = \`rotate(\${-d}deg)\`;
      return live && !(s.calm && s.time > 60);
    });
  },
});
`;export{e as default};