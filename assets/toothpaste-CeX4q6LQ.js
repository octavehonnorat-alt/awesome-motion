var e=`import { along, at, clamp, color, disc, element, pill, poly, range, tint, wire } from 'tachyscope';

export default element({
  id: 'toothpaste', kind: 'type', name: 'Toothpaste', line: 'Three stripes squeezed out of a tube, one letter after the next.', paper: '#25408f', wide: true,
  sample: '<h2>Fresh</h2>',
  params: { base: color('#ffffff', 'Paste'), one: color('#ff5a4a', 'First stripe'), two: color('#2fb5a4', 'Second stripe'), size: range(17, 9, 24, 'Thickness', 'Width of the paste.'), pace: range(260, 80, 700, 'Pace', 'Units squeezed per second.') },
  setup(s) {
    const t = s.writing({ step: 2.2, tracking: 38, pad: 60 }), K = t.line.strokes, L = t.line.length; let d = -40; s.on('click', () => { d = -20; s.wake(); });
    s.loop((dt) => {
      d += dt * s.p.pace; if (d > L + s.p.pace * 4.5) d = -60; if (s.calm) d = L; const c = t.ink(), R = s.p.size; c.lineCap = c.lineJoin = 'round'; let head: number[] | null = null;
      const trace = (k: typeof K[0], u: number, o: number, w: number, col: string, dy = 0) => { const n = Math.min(k.pts.length / 2 - 1, Math.floor(u / k.step)); if (n < 1) return; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let i = 0; i <= n; i++) { const [x, y, a] = along(k, i * k.step), wob = 1 + 0.07 * Math.sin((k.start + i * k.step) * 0.33); c.lineTo(x - Math.sin(a) * o * wob, y + Math.cos(a) * o * wob + dy); } c.stroke(); };
      for (const k of K) { const u = clamp(d - k.start, 0, k.length); if (u > 0) trace(k, u, 0, R, '#0a164555', 5); }
      for (const k of K) { const u = clamp(d - k.start, 0, k.length); if (u <= 0) continue; trace(k, u, 0, R, tint(s.p.base, -0.2), 0.8); trace(k, u, 0, R * 0.9, s.p.base, -0.4); trace(k, u, -R * 0.25, R * 0.17, s.p.one); trace(k, u, R * 0.25, R * 0.17, s.p.two); trace(k, u, -R * 0.03, R * 0.1, '#ffffffd0', -R * 0.24); if (u < k.length) head = [...along(k, u)]; }
      if (head && d < L) at(c, head[0], head[1], -0.9, () => { disc(c, 0, 0, R * 0.5, s.p.base); pill(c, 12, 0, 20, R * 0.95, 3, '#e8ebf2'); for (let i = 0; i < 4; i++) wire(c, '#aab1c0', 1.2, 5 + i * 4.4, -R * 0.42, 5 + i * 4.4, R * 0.42); poly(c, tint(s.p.two, -0.1), 22, -R * 0.45, 78, -R * 0.95, 78, R * 0.95, 22, R * 0.45); poly(c, s.p.two, 22, -R * 0.45, 78, -R * 0.95, 78, R * 0.4, 22, R * 0.2); pill(c, 79, 0, 6, R * 2, 1.5, s.p.one); });
      return true;
    });
  },
});
`;export{e as default};