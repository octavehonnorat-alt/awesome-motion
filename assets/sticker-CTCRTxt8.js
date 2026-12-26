var e=`import { color, element, range } from 'tachyscope';

export default element({
  id: 'sticker', kind: 'button', name: 'Sticker', line: 'A corner lifts to meet your finger. Click and it peels right off, then sticks back.', paper: '#0b6b62',
  sample: '<button type="button">Fresh today</button>',
  params: { sticker: color('#ff7a3d', 'Sticker'), ink: color('#3b0a12', 'Ink'), back: color('#f3ede2', 'Back'), angle: range(38, 10, 80, 'Angle', 'Direction the corner peels from, in degrees.') },
  setup(s) {
    s.css(\`&{color:var(--ink);font-weight:800;line-height:1;font-size:1.12em}& .ts-label{display:block;padding:1.35em 2em;background:var(--sticker);border-radius:9px;box-shadow:inset 0 0 0 .3em #fff5}& .ghost{position:absolute;inset:2px;border:2px dashed #ffffff59;border-radius:8px;z-index:-1}
& .shade,& .flap{position:absolute;inset:0;overflow:visible}& .shade{filter:blur(5px);opacity:.45}& .shade i,& .flap i{position:absolute;inset:-100%;background:#04231f}& .flap i{background:var(--back)}\`);
    const face = s.label(), shade = s.art('<span class="shade"><i></i></span>', true).firstElementChild as HTMLElement; s.art('<span class="ghost"></span>', true);
    const flap = s.art('<span class="flap"><i></i></span>').firstElementChild as HTMLElement, peel = s.spring(0, 120, 17);
    let off = false;
    s.press(() => { if (!off) s.to(peel, s.down ? 0.34 : s.over ? 0.22 : 0); });
    s.on('click', () => { if (off) return; off = true; peel.stiffness = 46; peel.damping = 11; s.to(peel, 1.25, 1); s.fire(); s.after(1250, () => { peel.stiffness = 60; peel.damping = 14; s.to(peel, 0); s.after(700, () => { off = false; peel.stiffness = 120; peel.damping = 17; s.to(peel, s.over ? 0.22 : 0); }); }); });
    s.loop(() => {
      const w = s.w, h = s.h, a = (s.p.angle * Math.PI) / 180, nx = Math.cos(a), ny = Math.sin(a), far = w * nx + h * ny, c = far * (1 - Math.max(0, peel.x)), rect = [[0, 0], [w, 0], [w, h], [0, h]];
      const cut = (keep: number) => { const o: number[][] = []; rect.forEach((p, i) => { const q = rect[(i + 1) % 4], d = (p[0] * nx + p[1] * ny - c) * keep, e = (q[0] * nx + q[1] * ny - c) * keep; if (d <= 0) o.push(p); if (d * e < 0) { const t = d / (d - e); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); return o; };
      const poly = (l: number[][], dx = 0, dy = 0) => l.length ? \`polygon(\${l.map((p) => \`\${(p[0] + dx).toFixed(1)}px \${(p[1] + dy).toFixed(1)}px\`).join()})\` : 'polygon(0 0,0 0,0 0)';
      const turned = cut(-1).map(([x, y]) => { const d = 2 * (x * nx + y * ny - c); return [x - d * nx * 0.92, y - d * ny * 0.92]; });
      const flat = peel.x < 0.004; face.style.clipPath = flat ? '' : poly(cut(1)); flap.style.clipPath = flat ? poly([]) : poly(turned, w, h); shade.style.clipPath = flat ? poly([]) : poly(turned, w + 5, h + 8);
      const g = c + w * nx + h * ny; // the bend: light on the roll, dark where it meets the sheet
      flap.style.backgroundImage = \`linear-gradient(\${90 + s.p.angle}deg,#0000 \${(g - far * 0.5 - 40).toFixed(0)}px)\`; flap.style.boxShadow = 'none';
      const roll = Math.min(34, far * peel.x * 0.55), L = 3 * w * Math.abs(nx) + 3 * h * Math.abs(ny), mid = L / 2 + (c - (w * nx + h * ny) / 2);
      flap.style.backgroundImage = \`linear-gradient(\${90 + s.p.angle}deg,#0000 \${mid - roll}px,#fffc \${mid - roll * 0.62}px,#0000 \${mid - roll * 0.4}px,#00000038 \${mid}px)\`;
      s.el.style.setProperty('--off', String(peel.x)); const o = Math.max(0, Math.min(1, (1.2 - peel.x) * 5)); flap.parentElement!.style.opacity = String(o); shade.parentElement!.style.opacity = String(0.45 * o);
    });
  },
});
`;export{e as default};