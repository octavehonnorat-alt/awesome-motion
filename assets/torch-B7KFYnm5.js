var e=`import { clamp, color, element } from 'tachyscope';

export default element({
  id: 'torch', kind: 'button', name: 'Torch', line: 'A dark room with letters in it. Your pointer holds the torch, and the letters throw shadows.', paper: '#d9a441',
  sample: '<button type="button">Who is there</button>',
  params: { room: color('#17131f', 'Room'), light: color('#ffe7a8', 'Light') },
  setup(s) {
    s.css(\`&{font-weight:800;line-height:1;padding:1.6em 2.6em;font-size:1.1em;border-radius:10px;color:#3b3450;background:var(--room);overflow:hidden;box-shadow:inset 0 6px 18px #000c,0 2px 0 #ffffff50}& .ts-label{position:relative;z-index:1}
& .beam{position:absolute;inset:0;z-index:0;background:radial-gradient(circle 5.4em at var(--mx,50%) var(--my,50%),var(--light),color-mix(in srgb,var(--light) 42%,var(--room)) 38%,#0000 72%);opacity:var(--on,0)}&.lit .beam{background:var(--light)}\`);
    const label = s.label(); s.art('<span class="beam"></span>', true); const on = s.spring(0, 170, 18); let mx = 0, my = 0, flick = 0;
    s.press((w) => { if (w === 'over') { s.to(on, 1); mx = s.x; my = s.y; } if (w === 'out') s.to(on, 0); });
    s.on('click', () => { flick = 0.7; s.wake(); });
    s.loop((dt) => {
      if (s.over) { mx += (s.x - mx) * Math.min(1, dt * 18); my += (s.y - my) * Math.min(1, dt * 18); } if (flick > 0) flick -= dt; const f = flick > 0 && (flick < 0.4 || Math.sin(flick * 70) > 0); s.el.classList.toggle('lit', f);
      const o = clamp(f ? 1 : on.x, 0, 1), sh: string[] = []; for (let i = 1; i <= 9; i++) sh.push(\`\${(-mx * i * 1.5).toFixed(1)}px \${((f ? 1 : -my * 1.1 + 0.25) * i * 1.2).toFixed(1)}px \${(i * 0.32).toFixed(1)}px rgba(23,12,8,\${(0.42 * o * (1 - i / 11)).toFixed(3)})\`);
      s.el.style.setProperty('--mx', \`\${((mx + 1) * 50).toFixed(1)}%\`); s.el.style.setProperty('--my', \`\${((my + 1) * 50).toFixed(1)}%\`); s.el.style.setProperty('--on', o.toFixed(3)); label.style.textShadow = sh.join(); label.style.color = o > 0.02 ? \`color-mix(in srgb,#c3202f \${(o * 100).toFixed(0)}%,#3b3450)\` : ''; if (flick <= 0 && !s.over && on.x < 0.01) label.style.textShadow = ''; return s.over || flick > 0;
    });
    s.onDispose(() => s.el.classList.remove('lit'));
  },
});
`;export{e as default};