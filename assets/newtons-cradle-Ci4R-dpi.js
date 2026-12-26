var e=`import { ball, color, element, oval, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'newtons-cradle', kind: 'loader', name: 'Newton\\'s cradle', line: 'Five steel balls passing one push back and forth.', paper: '#25408f', sample: '<div></div>',
  params: { ball: color('#dfe3ea', 'Balls'), end: color('#ff5a4a', 'End balls'), frame: color('#f5cf4a', 'Frame'), speed },
  setup(s) {
    const p = s.picture(); let T = 0;
    s.loop((dt) => {
      T += dt * s.p.speed * 4.6; const c = p.wipe(), a = 0.6 * Math.sin(T), L = 74, R = 9.6, tick = Math.exp(-(((T / Math.PI) % 1) * 14)) * 0.9 * Math.sign(Math.sin(T));
      oval(c, 0, 58, 62, 5, '#0a164555'); wire(c, tint(s.p.frame, -0.4), 5, -50, 56, -50, -50, 50, -50, 50, 56); wire(c, s.p.frame, 5, -50, 54, -50, -52, 50, -52, 50, 54); wire(c, '#ffffff80', 1.2, -46, -53.4, 46, -53.4);
      for (let i = 0; i < 5; i++) { const q = i === 0 ? Math.min(a, 0) : i === 4 ? Math.max(a, 0) : 0, x = (i - 2) * R * 2 + (i && i < 4 ? tick * 0.7 : 0), X = x + Math.sin(q) * L, Y = -50 + Math.cos(q) * L; oval(c, X, 58, R * (1 - Math.abs(q) * 0.4), 3, '#0a164566'); wire(c, '#ffffffa0', 0.9, x - 4, -50, X, Y); wire(c, '#ffffffa0', 0.9, x + 4, -50, X, Y); ball(c, X, Y, R - 0.2, i % 4 ? s.p.ball : s.p.end); }
      return true;
    });
  },
});
`;export{e as default};