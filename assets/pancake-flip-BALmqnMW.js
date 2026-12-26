var e=`import { TAU, at, clamp, color, element, oval, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'pancake-flip', kind: 'loader', name: 'Pancake', line: 'Up, round, and back in the pan. It never lands butter side down.', paper: '#8fd0ff', sample: '<div></div>',
  params: { pancake: color('#f0b45a', 'Pancake'), pan: color('#2b2430', 'Pan'), speed },
  setup(s) {
    const p = s.picture(230, 230); let T = 0;
    s.loop((dt, t) => {
      const P = 1.7; T = (T + dt * s.p.speed) % P; const c = p.wipe(), wind = 0.42, air = clamp((T - wind) / 0.86, 0, 1), up = T > wind && air < 1, land = T >= wind + 0.86 ? (T - wind - 0.86) * 1 : 9, tilt = T < wind ? -0.17 * Math.sin((T / wind) * Math.PI * 0.5) ** 2 : land < 1 ? 0.07 * Math.exp(-land * 9) * Math.cos(land * 32) : 0.2 * Math.exp(-air * 9), py = 62 + (T < wind ? 12 * Math.sin((T / wind) * Math.PI * 0.5) : land < 1 ? 9 * Math.exp(-land * 10) : -10 * Math.exp(-air * 8)), h = 4 * air * (1 - air) * 126, C = s.p.pancake; oval(c, -8, 106, 66 - h * 0.1, 6, '#2f6fa033');
      const cake = (y: number, a: number, sq: number) => at(c, -22, y, 0, () => { const f = Math.cos(a), th = 7, R = 47 * (1 + sq * 0.12), ry = Math.max(3, Math.abs(f) * (up ? 24 : 10)); oval(c, 0, th * 0.6, R, ry, tint(C, -0.34)); c.fillStyle = tint(C, -0.34); c.fillRect(-R, -th * 0.4, R * 2, th); oval(c, 0, -th * 0.4, R, ry, tint(C, f > 0 ? 0.14 : -0.1)); if (Math.abs(f) > 0.12) { oval(c, 0, -th * 0.4, R * 0.86, ry * 0.84, f > 0 ? C : tint(C, -0.2)); if (f > 0) for (const [q, g, z] of [[-20, 0.2, 5], [8, -0.4, 4], [18, 0.4, 6], [-4, 0.45, 3.6]]) oval(c, q, -th * 0.4 + g * ry, z, z * (ry / R) * 1.2 + 0.6, tint(C, -0.18)); } });
      at(c, -22, py, tilt, () => { wire(c, tint(s.p.pan, 0.1), 13, 58, -4, 128, -16); wire(c, '#c3202f', 13, 86, -9, 128, -16); wire(c, '#ffffff50', 2.4, 88, -12, 124, -18); c.fillStyle = s.p.pan; c.beginPath(); c.moveTo(-64, -10); c.quadraticCurveTo(-54, 18, -36, 18); c.lineTo(36, 18); c.quadraticCurveTo(54, 18, 64, -10); c.fill(); oval(c, 0, -10, 64, 13, tint(s.p.pan, 0.18)); oval(c, 0, -8.6, 57, 10, tint(s.p.pan, -0.3)); }); const rest = py - 11; if (up) { cake(rest - h, air * TAU * 1.5 + (Math.floor(t / P) % 2 ? 0 : 0), 0); for (const q of [-1, 1]) for (let i = 0; i < 2; i++) wire(c, \`rgba(255,255,255,\${0.7 * (1 - air)})\`, 3, -22 + q * (62 + i * 9), rest - h + 14 + i * 8, -22 + q * (62 + i * 9), rest - h + 34 - i * 2); } else at(c, 0, 0, 0, () => cake(rest, T < wind ? 0 : Math.PI * 3, land < 1 ? Math.exp(-land * 8) * Math.cos(land * 26) : 0)); return true;
    });
  },
});
`;export{e as default};