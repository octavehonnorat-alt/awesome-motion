var e=`import { TAU, color, element, range, words } from 'tachyscope';

export default element({
  id: 'fuse', kind: 'button', name: 'Fuse', line: 'Hold to burn the fuse all the way round. Let go early and it goes out.', paper: '#23262e',
  sample: '<button type="button">Hold to delete</button>',
  params: { cord: color('#e9d9b8', 'Cord'), spark: color('#ffb52e', 'Spark'), face: color('#c3202f', 'Button'), time: range(1.7, 0.6, 4, 'Time', 'How long to hold.', 's'), done: words('Boom', 'Answer', 'Label after the bang.') },
  setup(s) {
    s.css(\`&{color:#fff6e6;font-weight:800;line-height:1;padding:1.45em 2.6em;border-radius:99px!important;outline-offset:14px!important}& .face{position:absolute;inset:0;border-radius:99px;background:var(--face);box-shadow:inset 0 2px 0 #ffffff4d,inset 0 -5px 0 #0003;z-index:-1}\`);
    const label = s.label(), face = s.art('<span class="face"></span>', true), pen = s.pen({ pad: 60 });
    interface Bit { x: number; y: number; vx: number; vy: number; t: number; life: number; smoke: boolean; r: number }
    let burn = 0, over = 0, bits: Bit[] = [], auto = false;
    const at = (f: number): [number, number] => { const g = 9, r = s.h / 2 + g, a = s.w / 2 - s.h / 2, L = 4 * a + TAU * r; let d = ((f % 1) + 1) % 1 * L; if (d < a) return [d, -r]; d -= a; if (d < Math.PI * r) return [a + Math.sin(d / r) * r, -Math.cos(d / r) * r]; d -= Math.PI * r; if (d < 2 * a) return [a - d, r]; d -= 2 * a; if (d < Math.PI * r) return [-a - Math.sin(d / r) * r, Math.cos(d / r) * r]; return [-a + d - Math.PI * r, -r]; };
    s.press((w) => { if (w === 'down') s.wake(); });
    s.on<MouseEvent>('click', (e) => { if (e.detail === 0 && burn < 0.05 && !over) { auto = true; s.wake(); } }); // screen readers and switches click without holding
    s.loop((dt) => {
      const holding = (s.down || auto) && !over, was = burn;
      burn = holding ? Math.min(1, burn + dt / s.p.time) : over ? burn : Math.max(0, burn - dt * 1.6);
      const [hx, hy] = at(burn);
      if (holding) for (let i = 0; i < 4; i++) { const a = s.rnd() * TAU, v = 40 + s.rnd() * 190; bits.push({ x: hx, y: hy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, t: 0, life: 0.14 + s.rnd() * 0.3, smoke: false, r: 1 + s.rnd() }); }
      if ((holding && s.rnd() < 0.4) || (!holding && was > burn && was - burn < was && s.rnd() < 0.25)) bits.push({ x: hx, y: hy, vx: (s.rnd() - 0.5) * 14, vy: -28 - s.rnd() * 26, t: 0, life: 0.9 + s.rnd() * 0.5, smoke: true, r: 3 + s.rnd() * 3 });
      if (burn >= 1 && !over) {
        over = 1.9; auto = false; s.fire(); label.textContent = s.p.done; face.style.background = '#3a3d47';
        for (let i = 0; i < 90; i++) { const a = s.rnd() * TAU, v = 90 + s.rnd() * 330; bits.push({ x: Math.cos(a) * s.w * 0.3, y: Math.sin(a) * s.h * 0.3, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.7, t: 0, life: 0.3 + s.rnd() * 0.5, smoke: i % 4 === 0, r: i % 4 === 0 ? 7 + s.rnd() * 8 : 1.4 + s.rnd() * 1.2 }); }
        void s.play(s.el, [{ transform: 'scale(1)' }, { transform: 'scale(1.09) rotate(-1.4deg)' }, { transform: 'scale(.96) rotate(1deg)' }, { transform: 'scale(1.01)' }, { transform: 'none' }], 420);
      }
      if (over) { over = Math.max(0, over - dt); if (!over) { burn = 0; label.replaceChildren(s.text); face.style.background = ''; } }
      const c = pen.wipe(), N = 150, cut = over ? 1 : burn;
      c.lineCap = 'round'; c.lineJoin = 'round';
      const cord = (a: number, b: number) => { c.beginPath(); for (let i = 0; i <= N; i++) { const [x, y] = at(a + (b - a) * (i / N)); c[i ? 'lineTo' : 'moveTo'](x, y); } };
      if (cut > 0.002) { cord(0, cut); c.strokeStyle = '#4b4e58'; c.lineWidth = 1.6; c.setLineDash([3, 4]); c.stroke(); c.setLineDash([]); }
      if (cut < 1) { cord(cut, 0.985); c.strokeStyle = s.p.cord; c.lineWidth = 5; c.stroke(); c.strokeStyle = '#a3182a'; c.lineWidth = 5; c.lineCap = 'butt'; c.setLineDash([2.4, 7]); c.stroke(); c.setLineDash([]); c.strokeStyle = '#0002'; c.lineWidth = 1.2; c.stroke(); }
      if (cut > 0.002 && cut < 1) { const k = holding ? 1 : 0.35; c.globalCompositeOperation = 'lighter'; c.fillStyle = s.p.spark; for (const [r, a] of [[13, 0.16], [7, 0.4], [3.2, 1]]) { c.globalAlpha = a * k * (0.8 + 0.2 * s.rnd()); c.beginPath(); c.arc(hx, hy, r, 0, TAU); c.fill(); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
      bits = bits.filter((b) => (b.t += dt) < b.life);
      for (const b of bits) { const u = b.t / b.life; b.x += b.vx * dt; b.y += b.vy * dt; if (b.smoke) { b.vx *= 0.96; b.vy *= 0.97; c.globalAlpha = 0.22 * (1 - u); c.fillStyle = '#c8ccd6'; c.beginPath(); c.arc(b.x, b.y, b.r * (1 + u * 1.6), 0, TAU); c.fill(); } else { b.vy += 300 * dt; c.globalAlpha = 1 - u; c.strokeStyle = u < 0.35 ? '#fff3c4' : s.p.spark; c.lineWidth = b.r; c.lineCap = 'round'; c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(b.x - b.vx * 0.022, b.y - b.vy * 0.022); c.stroke(); } }
      c.globalAlpha = 1;
      return holding || burn > 0 || over > 0 || bits.length > 0;
    });
  },
});
`;export{e as default};