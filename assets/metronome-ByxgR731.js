var e=`import { at, color, disc, element, oval, pill, poly, range, tint, wire } from 'tachyscope';

export default element({
  id: 'metronome', kind: 'loader', name: 'Metronome', line: 'Ticks at the tempo you give it. The weight slides to match.', paper: '#ffd9a0', sample: '<div></div>',
  params: { wood: color('#8d3b1b', 'Wood'), weight: color('#0b6b62', 'Weight'), bpm: range(96, 40, 200, 'Tempo', 'Beats per minute.') },
  setup(s) {
    const p = s.picture(), slide = s.spring(0, 90, 15); let T = 0;
    s.loop((dt) => {
      T += (dt * s.p.bpm) / 60; slide.target = (s.p.bpm - 40) / 160; const c = p.wipe(), a = 0.52 * Math.sin(T * Math.PI), W = s.p.wood;
      oval(c, 0, 60, 46, 5, '#8d3b1b33'); poly(c, tint(W, -0.35), -36, 60, -17, -52, 17, -52, 36, 60); poly(c, W, -33, 56, -15, -52, 13, -52, 30, 56); poly(c, tint(W, -0.55), -20, 30, -10.5, -42, 8.5, -42, 17, 30);
      for (let i = 0; i < 9; i++) wire(c, '#ffd9a066', 0.9, -3 - (i % 2) * 2, -34 + i * 7, 1 + (i % 2) * 2, -34 + i * 7);
      pill(c, 0, 44, 60, 20, 3, tint(W, -0.12)); pill(c, 0, 35.5, 57, 1.6, 1, '#ffffff40'); disc(c, 22, 44, 4, '#ffd45c');
      at(c, 0, 36, a, () => { wire(c, '#0003', 2.6, 3, 0, 3, -92); wire(c, '#f5f0e6', 2.6, 0, 0, 0, -94); const y = -66 + slide.x * 34; poly(c, tint(s.p.weight, -0.3), -9, y - 8, 9, y - 8, 6, y + 9, -6, y + 9); poly(c, s.p.weight, -9, y - 8, 7.4, y - 8, 4.6, y + 7.5, -6, y + 7.5); disc(c, 0, 0, 3.6, '#ffd45c'); });
      const hit = 1 - ((T + 0.5) % 1); if (hit > 0.75) { const d = Math.sin(T * Math.PI) > 0 ? 1 : -1; for (let i = -1; i < 2; i++) wire(c, tint(W, -0.2), 1.8, d * 60 + d * (1 - hit) * 40, -34 + i * 9, d * 66 + d * (1 - hit) * 46, -36 + i * 12); }
      return true;
    });
  },
});
`;export{e as default};