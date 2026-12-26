var e=`import { TAU, arc, ball, color, disc, element, oval, pill, speed } from 'tachyscope';

export default element({
  id: 'juggler', kind: 'loader', name: 'Juggler', line: 'A real three-ball cascade. Click to throw in one more, up to seven.', paper: '#c3202f', sample: '<div></div>',
  params: { one: color('#ffd45c', 'First ball'), two: color('#fff3df', 'Second ball'), three: color('#8fd0ff', 'Third ball'), speed },
  setup(s) {
    const p = s.picture(200, 170); let T = 0, n = 3; s.on('click', () => { n = n >= 7 ? 3 : n + 2; s.wake(); });
    s.loop((dt) => {
      T += dt * s.p.speed * 2.5; const c = p.wipe(), hold = 0.55, beat = 1, hands: [number, number][] = [[-34, 48], [34, 48]], H = 62 + (n - 3) * 17, cols = [s.p.one, s.p.two, s.p.three];
      const hand = (i: number) => { const q = ((T + i) % 2) / 2 * TAU, d = i ? -1 : 1; return [hands[i][0] + d * Math.cos(q) * 13 - d * 2, hands[i][1] + Math.sin(q) * 7]; };
      const L = hand(0), R = hand(1); oval(c, 0, 81, 48, 3, '#5b101855'); pill(c, 0, 76, 42, 40, 16, '#5b1018'); disc(c, 0, 34, 13, '#f2b8a4'); arc(c, 0, 33, 13, 3.3, 6.1, '#5b1018', 6); disc(c, -4.5, 33, 1.5, '#4a0811'); disc(c, 4.5, 33, 1.5, '#4a0811'); arc(c, 0, 37, 4, 0.3, 2.8, '#4a0811', 1.5);
      for (const [h, d] of [[L, -1], [R, 1]] as const) { c.strokeStyle = '#5b1018'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(d * 17, 62); c.quadraticCurveTo(d * 42, 76, h[0], h[1] + 5); c.stroke(); disc(c, h[0], h[1] + 3, 5.4, '#f2b8a4'); }
      for (let b = 0; b < n; b++) { const period = n * beat, u = (T + b * beat * (n - 1)) % period, k = Math.floor((T + b * (n - 1)) / period) + b, from = (Math.floor((T + b * beat * (n - 1) - u) / 1) + 0) & 1; void k; let x, y; const fly = period - hold; if (u < fly) { const e = u / fly, A = hand(0), B = hand(1); void A; void B; const x0 = from ? 21 : -21, x1 = from ? -47 : 47; x = x0 + (x1 - x0) * e; y = 44 - 4 * H * e * (1 - e); } else { const e = (u - fly) / hold, d = from ? -1 : 1; x = d * (47 - 26 * e); y = 44 + Math.sin(e * Math.PI) * 9; } ball(c, x, y, 7.4, cols[b % 3]); }
      return true;
    });
  },
});
`;export{e as default};