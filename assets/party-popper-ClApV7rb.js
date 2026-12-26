var e=`import { color, element, range, tint } from 'tachyscope';

export default element({
  id: 'party-popper', kind: 'button', name: 'Party popper', line: 'Paper streamers that uncurl, twist and fall. Never confetti dots.', paper: '#bcebd7',
  sample: '<button type="button">Celebrate</button>',
  params: { face: color('#22212c', 'Face'), one: color('#25408f', 'Streamer'), two: color('#0b6b62', 'Second streamer'), three: color('#ff8f5c', 'Third streamer'), count: range(16, 4, 40, 'Streamers', 'How many per click.') },
  setup(s) {
    s.css('&{color:#fff;font-weight:800;line-height:1;padding:1.35em 2.5em;background:var(--face);border-radius:99em;box-shadow:0 5px 0 color-mix(in srgb,var(--face) 65%,#000);transition:transform .1s,box-shadow .1s}&:active{transform:translateY(4px);box-shadow:0 1px 0 color-mix(in srgb,var(--face) 65%,#000)}');
    interface R { x: number; y: number; vx: number; vy: number; t: number; k: number; col: string; h: number[]; w: number; life: number } const pen = s.pen({ pad: 170 }), live: R[] = [];
    s.on('click', () => { const cols = [s.p.one, s.p.two, s.p.three, s.p.face]; for (let i = 0; i < s.p.count; i++) { const side = i % 2 ? 1 : -1, a = -Math.PI / 2 + side * (0.12 + s.rnd() * 0.75), v = 420 + s.rnd() * 330; live.push({ x: side * s.w * 0.36, y: -s.h * 0.3, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: -s.rnd() * 0.08, k: s.rnd() * 9, col: cols[i % 4], h: [], w: 5 + s.rnd() * 3, life: 1.7 + s.rnd() * 0.9 }); } s.fire(); s.wake(); });
    s.loop((dt) => {
      const c = pen.wipe(); for (let i = live.length; i--;) { const r = live[i]; if ((r.t += dt) < 0) continue; if (r.t > r.life) { live.splice(i, 1); continue; } const drag = Math.exp(-dt * 3.4); r.vx = r.vx * drag + Math.sin(r.t * 7 + r.k) * 60 * dt * 8; r.vy = r.vy * drag + 330 * dt; r.x += r.vx * dt; r.y += r.vy * dt; const sp = Math.hypot(r.vx, r.vy) || 1, k = Math.min(1, dt * 7); r.h[0] = (r.h[0] ?? r.vx / sp) * (1 - k) + (r.vx / sp) * k; r.h[1] = (r.h[1] ?? r.vy / sp) * (1 - k) + (r.vy / sp - 0.35) * k; c.globalAlpha = Math.min(1, (r.life - r.t) * 3);
        const n = 26, L = Math.min(1, r.t * 4) * 3.1, amp = 6.5 * (1 - Math.exp(-r.t * 3)), P = (j: number) => { const u = j * 0.55 + r.k - r.t * 6, bend = Math.sin(j * 0.12 + r.k + r.t * 3) * j * 0.35; return [r.x - r.h[0] * j * L + Math.sin(u) * amp - r.h[1] * bend, r.y - r.h[1] * j * L + Math.cos(u) * amp * 0.55 + r.h[0] * bend, u]; };
        const wx = Math.sin(r.k) * r.w * 0.5, wy = Math.max(0.35, Math.abs(Math.cos(r.k))) * r.w; for (const back of [1, 0]) for (let j = 1; j < n; j++) { const [ax, ay, u] = P(j - 1), [bx, by] = P(j); if ((Math.sin(u) > 0 ? 1 : 0) !== back) continue; c.fillStyle = back ? tint(r.col, 0.4) : r.col; c.strokeStyle = c.fillStyle; c.lineWidth = 0.7; c.beginPath(); c.moveTo(ax - wx, ay - wy); c.lineTo(bx - wx, by - wy); c.lineTo(bx + wx, by + wy); c.lineTo(ax + wx, ay + wy); c.closePath(); c.fill(); c.stroke(); } }
      c.globalAlpha = 1; return live.length > 0;
    });
  },
});
`;export{e as default};