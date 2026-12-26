var e=`import { at, color, disc, element, oval, pill, poly, speed, tint } from 'tachyscope';

export default element({
  id: 'lighthouse', kind: 'loader', name: 'Lighthouse', line: 'The beam sweeps the night and catches a boat on the way.', paper: '#12233f', sample: '<div></div>',
  params: { tower: color('#ff5a4a', 'Stripes'), light: color('#ffe08a', 'Light'), sea: color('#1f4f7a', 'Sea'), speed },
  setup(s) {
    const p = s.picture(240, 160); let T = 0;
    s.loop((dt, t) => {
      T += dt * s.p.speed * 1.15; const c = p.wipe(), q = Math.cos(T), z = Math.sin(T), lx = -40, ly = -42; c.save(); c.beginPath(); c.roundRect(-120, -80, 240, 160, 12); c.clip(); c.fillStyle = '#0c1930'; c.fillRect(-120, -80, 240, 160); for (let i = 0; i < 26; i++) disc(c, ((i * 83) % 236) - 118, ((i * 47) % 90) - 76, 0.5 + 0.5 * Math.abs(Math.sin(t * 1.4 + i)), '#fff');
      const beam = () => { const w = 230 * q, W = 15 + 24 * Math.max(0, z) + 16 * Math.abs(q), g = c.createLinearGradient(lx, 0, lx + w, 0); g.addColorStop(0, s.p.light); g.addColorStop(1, s.p.light + '00'); c.globalAlpha = 0.62; poly(c, '#000', 0, 0); c.fillStyle = g; c.beginPath(); c.moveTo(lx, ly - 4); c.lineTo(lx + w, ly - W + z * 34); c.lineTo(lx + w, ly + W + z * 34); c.lineTo(lx, ly + 4); c.fill(); c.globalAlpha = 1; }; if (z < 0) beam();
      const bx = 62, hit = Math.exp(-((q - 0.9) ** 2) * 16) * (z > -0.4 ? 1 : 0), by = 26 + 1.6 * Math.sin(t * 1.8); at(c, bx, by, 0.05 * Math.sin(t * 1.4), () => { const k = 0.12 + 0.88 * hit; poly(c, \`rgba(255,243,223,\${k})\`, 0, -30, 0, -4, 17, -4); poly(c, \`rgba(255,212,92,\${k})\`, -2, -26, -2, -4, -13, -4); poly(c, \`rgba(195,32,47,\${0.25 + 0.75 * hit})\`, -18, -1, 20, -1, 13, 9, -12, 9); });
      for (let r = 0; r < 4; r++) { c.fillStyle = tint(s.p.sea, 0.1 - r * 0.16); c.beginPath(); c.moveTo(-122, 82); for (let x = -122; x <= 122; x += 6) c.lineTo(x, 34 + r * 12 + 2.4 * Math.sin(x * 0.07 + t * (1.3 + r * 0.4) + r * 2)); c.lineTo(122, 82); c.fill(); }
      oval(c, lx, 52, 40, 14, '#26304a'); oval(c, lx + 2, 47, 28, 9, '#35415f'); poly(c, '#fff3df', lx - 14, 46, lx - 8.4, -30, lx + 8.4, -30, lx + 14, 46); c.save(); c.beginPath(); c.moveTo(lx - 14, 46); c.lineTo(lx - 8.4, -30); c.lineTo(lx + 8.4, -30); c.lineTo(lx + 14, 46); c.clip(); for (let i = 0; i < 3; i++) poly(c, s.p.tower, lx - 20, -14 + i * 25, lx + 20, -20 + i * 25, lx + 20, -8 + i * 25, lx - 20, -2 + i * 25); c.fillStyle = '#0c193044'; c.fillRect(lx + 3, -40, 20, 100); c.restore(); pill(c, lx, -31, 25, 4, 1.5, '#5b1018'); pill(c, lx, -42, 13, 18, 2, s.p.light); poly(c, '#c3202f', lx - 10, -50, lx, -61, lx + 10, -50); disc(c, lx, -62, 2, '#ffd45c');
      const fl = Math.max(0, z) ** 6, g = c.createRadialGradient(lx, ly, 0, lx, ly, 60); g.addColorStop(0, s.p.light); g.addColorStop(1, s.p.light + '00'); c.globalAlpha = 0.25 + 0.7 * fl; c.fillStyle = g; c.fillRect(lx - 60, ly - 60, 120, 120); c.globalAlpha = 1; if (z >= 0) beam(); c.restore(); return true;
    });
  },
});
`;export{e as default};