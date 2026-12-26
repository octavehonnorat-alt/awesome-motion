var e=`import { TAU, arc, at, clamp, color, disc, element, oval, pill, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'escapement', kind: 'loader', name: 'Escapement', line: 'The part of a clock that says tick. The wheel wants to run, the anchor lets one tooth go at a time.', paper: '#8fc9c0', sample: '<div></div>',
  params: { brass: color('#e3b04b', 'Wheel'), steel: color('#4a5168', 'Anchor'), bob: color('#c3202f', 'Weight'), speed },
  setup(s) {
    const p = s.picture(200, 290), N = 15; let T = 0;
    s.loop((dt) => {
      T += dt * s.p.speed * 0.62; const c = p.wipe(), a = Math.sin(T * TAU) * 0.2, ticks = T * 2 + 0.36, k = Math.floor(ticks), f = clamp((ticks - k) * 5.5, 0, 1), e = f < 1 ? 1 - (1 - f) ** 3 + Math.sin(f * Math.PI * 3) * 0.12 * (1 - f) : 1, w = ((k + e) * Math.PI) / N, G = s.p.brass, S = s.p.steel, R = 52, cy = -22, py = -112; oval(c, 0, 138, 46, 5, '#2c5f5838'); pill(c, 0, py + 2, 74, 17, 8, tint('#7c4a24', -0.2)); pill(c, 0, py, 74, 15, 7, '#7c4a24');
      at(c, 0, py, a, () => { pill(c, 1, 116, 6, 206, 3, tint(S, -0.3)); pill(c, 0, 116, 4.4, 206, 2, '#dfe3ea'); disc(c, 1, 223, 23, tint(s.p.bob, -0.32)); disc(c, 0, 221, 22, s.p.bob); arc(c, 0, 221, 15.5, 3.4, 4.6, '#ffffff90', 4); disc(c, 0, 221, 5, G); });
      const wheel = (o: number, col: string) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < N; i++) { const t = (i * TAU) / N + w, P = (r: number, q: number) => c.lineTo(Math.cos(t + q) * r + o * 0.5, cy + Math.sin(t + q) * r + o); P(R - 13, -0.17); P(R, 0.045); P(R - 1, 0.075); P(R - 12, 0.1); } c.closePath(); c.fill(); }; wheel(2.4, tint(G, -0.4)); wheel(0, G); disc(c, 0, cy, 33, '#8fc9c0'); arc(c, 0, cy, 33, 0, TAU, tint(G, -0.3), 1.4); for (let i = 0; i < 5; i++) at(c, 0, cy, (i * TAU) / 5 + w, () => { wire(c, tint(G, -0.35), 7, 0, 1, 34, 1); wire(c, G, 5, 0, 0, 35, 0); }); disc(c, 0, cy + 1, 11, tint(G, -0.35)); disc(c, 0, cy, 10, G); disc(c, 0, cy, 4, '#c3202f'); disc(c, -1.2, cy - 1.2, 1.4, '#ffb0a0');
      at(c, 0, py, a, () => { const arm = (o: number, col: string) => { c.fillStyle = col; c.beginPath(); c.moveTo(-7, -4 + o); c.lineTo(7, -4 + o); c.quadraticCurveTo(40, 14 + o, 47, 52 + o); c.lineTo(33, 59 + o); c.lineTo(35, 49 + o); c.quadraticCurveTo(27, 24 + o, 0, 16 + o); c.quadraticCurveTo(-27, 24 + o, -37, 48 + o); c.lineTo(-30, 57 + o); c.lineTo(-46, 57 + o); c.quadraticCurveTo(-42, 15 + o, -7, -4 + o); c.fill(); }; arm(2.6, tint(S, -0.4)); arm(0, S); wire(c, '#ffffff55', 2, -34, 22, -18, 9, -5, 3); }); disc(c, 0, py, 7, tint(G, -0.3)); disc(c, -0.6, py - 0.8, 6, G); wire(c, tint(G, -0.5), 1.8, -3, py - 1, 2.4, py); return true;
    });
  },
});
`;export{e as default};