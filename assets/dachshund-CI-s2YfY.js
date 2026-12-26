var e=`import { at, color, disc, element, oval, range, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'dachshund', kind: 'loader', name: 'Long dog', line: 'The longer it loads, the longer the dog. Set progress and it will stretch to match.', paper: '#ffb38a', sample: '<div></div>',
  params: { coat: color('#8d3b1b', 'Coat'), collar: color('#0b6b62', 'Collar'), length: range(0.35, 0, 1, 'Length', 'Zero is a puppy, one is a corridor.'), speed },
  setup(s) {
    const p = s.picture(280, 110), L = s.spring(0.35, 60, 7); let T = 0;
    s.loop((dt) => {
      T += dt * s.p.speed * 9; if (L.target !== s.p.length) s.to(L, s.p.length); const c = p.wipe(), len = 34 + L.x * 128, x0 = -len / 2 - 8, x1 = len / 2 - 8, D = s.p.coat, dark = tint(D, -0.32), bob = Math.abs(Math.sin(T)) * 1.6; oval(c, 0, 43, len / 2 + 30, 3.6, '#8d3b1b33');
      c.setLineDash([12, 16]); c.lineDashOffset = T * 5; wire(c, '#ffffff80', 2, -136, 46, 136, 46); c.setLineDash([]);
      const leg = (x: number, q: number, col: string) => { const u = Math.sin(T + q), k = Math.max(0, Math.cos(T + q)) * 5; wire(c, col, 8, x, 22, x + u * 7, 39 - k); wire(c, col, 6, x + u * 7, 40 - k, x + u * 7 + 4, 41 - k); }; leg(x0 + 7, 0.6, dark); leg(x1 - 5, 3.6, dark);
      const wave = (x: number) => 12 - bob + Math.sin(T * 0.5 - x * 0.04) * 2 * L.x; c.strokeStyle = D; c.lineWidth = 24; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 14; i++) { const x = x0 + (len * i) / 14; c.lineTo(x, wave(x)); } c.stroke(); c.globalAlpha = 0.22; c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); for (let i = 1; i <= 13; i++) { const x = x0 + (len * i) / 14; c.lineTo(x, wave(x) - 6); } c.stroke(); c.globalAlpha = 1;
      wire(c, D, 5, x0 - 6, wave(x0) - 4, x0 - 16, -4 + 5 * Math.sin(T * 2), x0 - 19 + 5 * Math.sin(T * 2), -14); leg(x0, 3.6, D); leg(x1, 0.6, D);
      const hy = -8 - bob + Math.sin(T * 0.5) * 1.2; wire(c, D, 17, x1 + 4, wave(x1), x1 + 14, hy); wire(c, s.p.collar, 5, x1 + 3, hy + 11, x1 + 17, hy + 15); disc(c, x1 + 11, hy + 18, 3, '#ffd45c'); disc(c, x1 + 17, hy - 4, 11, D); wire(c, D, 9, x1 + 22, hy - 1, x1 + 37, hy + 2); disc(c, x1 + 41, hy, 3.4, '#2a120a'); disc(c, x1 + 21, hy - 7, 1.9, '#2a120a'); disc(c, x1 + 21.6, hy - 7.6, 0.7, '#fff');
      at(c, x1 + 11, hy - 10, 0.25 + 0.22 * Math.sin(T * 2 + 1), () => oval(c, -1, 11, 6, 12, dark)); return true;
    });
  },
});
`;export{e as default};