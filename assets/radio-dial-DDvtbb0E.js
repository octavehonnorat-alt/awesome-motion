var e=`import { at, color, disc, element, pill, ranged, say, tint, veil, wire } from 'tachyscope';

export default element({
  id: 'radio-dial', kind: 'slider', name: 'Radio dial', line: 'Static everywhere, except at four stations. The wave turns clean when you hit one.', paper: '#8d3b1b',
  sample: '<div><input type="range" aria-label="Frequency" min="88" max="108" step="0.1" value="93.4"></div>',
  params: { body: color('#ffe2b0', 'Panel'), needle: color('#c3202f', 'Needle'), light: color('#ffb03a', 'Light') },
  setup(s) {
    const p = s.picture(290, 130), x = s.spring(0, 320, 20), r = ranged(s, p, (X) => (X + 112) / 224, (u) => s.to(x, u)), ST = [0.12, 0.36, 0.62, 0.88]; x.x = x.target; let tune = 0; const z = Array.from({ length: 90 }, () => 0);
    s.loop((dt, t) => {
      const c = p.wipe(), near = Math.max(...ST.map((q) => 1 - Math.min(1, Math.abs(q - x.x) / 0.035))); tune += (near - tune) * Math.min(1, dt * 9); pill(c, 0, 5, 278, 116, 16, '#2a0d0455'); pill(c, 0, 0, 278, 116, 16, tint(s.p.body, -0.18)); pill(c, 0, -2, 274, 110, 14, s.p.body); pill(c, 0, -16, 252, 62, 7, '#2a1410'); const g = c.createLinearGradient(0, -46, 0, 14); g.addColorStop(0, veil(s.p.light, 0.75)); g.addColorStop(1, veil(s.p.light, 0.28)); c.fillStyle = g; c.beginPath(); c.roundRect(-126, -47, 252, 62, 7); c.fill();
      for (let i = 0; i <= 40; i++) wire(c, '#2a1410', i % 10 ? 1 : 2, -112 + i * 5.6, -42, -112 + i * 5.6, i % 10 ? (i % 5 ? -37 : -34) : -31); for (let i = 0; i <= 4; i++) say(c, String(88 + i * 5), -112 + i * 56, -23, 10, '#2a1410'); ST.forEach((q, i) => { const X = -112 + q * 224, on = Math.abs(q - x.x) < 0.02; disc(c, X, 4, 3.4, on ? '#fff' : '#2a141066'); void i; });
      c.strokeStyle = '#2a1410'; c.lineWidth = 1.8; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < 90; i++) { const env = Math.sin((i / 89) * Math.PI), clean = Math.sin(i * 0.42 - t * 11) * 8 * (0.7 + 0.3 * Math.sin(t * 2.3)); z[i] += ((s.rnd() - 0.5) * 21 - z[i]) * 0.5; c.lineTo(-112 + i * 2.517, -7 + env * (clean * tune + z[i] * (1 - tune))); } c.stroke();
      const X = -112 + x.x * 224; c.fillStyle = '#0003'; c.fillRect(X + 1.5, -46, 3, 60); c.fillStyle = s.p.needle; c.fillRect(X - 1.4, -47, 2.8, 62); at(c, -98, 36, x.x * 9, () => { disc(c, 0, 1.5, 15, '#2a0d0455'); disc(c, 0, 0, 14, '#5b2a14'); for (let i = 0; i < 18; i++) at(c, 0, 0, i * 0.349, () => pill(c, 13, 0, 2.4, 2, 0.6, '#3a190b')); disc(c, 0, 0, 10, '#d9a441'); pill(c, 6, 0, 6, 2, 1, '#5b2a14'); }); for (let j = 0; j < 4; j++) for (let i = 0; i < 24; i++) disc(c, -64 + i * 6, 27 + j * 5.4, 1.5, '#5b2a14aa'); disc(c, 104, 36, 9, '#5b2a14'); disc(c, 104, 36, 6.6, tune > 0.6 ? '#ff5a3c' : '#7a2a1c'); if (tune > 0.6) disc(c, 104, 36, 13, '#ff5a3c44'); return true;
    });
    return r.api;
  },
});
`;export{e as default};