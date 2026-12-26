var e=`import { TAU, clamp, color, disc, easeInOut, element, oval, pill, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'sewing-needle', kind: 'loader', name: 'Running stitch', line: 'The needle goes down, the cloth moves on, one more stitch.', paper: '#f2b8a4', sample: '<div></div>',
  params: { cloth: color('#25408f', 'Cloth'), thread: color('#fff3df', 'Thread'), speed },
  setup(s) {
    const p = s.picture(); let T = 0;
    s.loop((dt) => {
      T += dt * s.p.speed * 2.3; const c = p.wipe(), u = T % 1, n = Math.cos(u * TAU), y = -8 - 19 * n, feed = (Math.floor(T) + easeInOut(clamp((Math.abs(u - 0.5) > 0.25 ? (u + 0.25) % 1 : 0) * 2, 0, 1)) - (u > 0.75 ? 0 : u < 0.25 ? 1 : 0)) * 15;
      c.save(); c.beginPath(); c.rect(-100, 8, 200, 62); c.clip(); pill(c, 0, 36, 184, 34, 5, tint(s.p.cloth, -0.35)); pill(c, 0, 33, 184, 34, 5, s.p.cloth);
      c.beginPath(); c.roundRect(-92, 16, 184, 34, 5); c.clip(); c.fillStyle = '#ffffff10'; for (let x = -110 - (feed % 5); x < 100; x += 5) c.fillRect(x, 16, 1.4, 34);
      for (let i = 0; i < 9; i++) { const x = -(feed % 15) - i * 15; wire(c, '#0005', 3, x - 12, 26.4, x - 3, 26.4); wire(c, s.p.thread, 3, x - 12, 25, x - 3, 25); } c.restore();
      const q = Math.min(25, y + 34); c.save(); c.beginPath(); c.rect(-100, -80, 200, 105); c.clip(); pill(c, 0, y, 3.6, 66, 1.8, '#8b93a5'); pill(c, -0.6, y, 1.4, 64, 1, '#fff'); oval(c, 0, y + 24, 0.9, 3, tint(s.p.cloth, -0.5)); c.restore();
      c.beginPath(); c.moveTo(46, -62); c.quadraticCurveTo(30 + 10 * n, -20, 1, Math.min(25, q - 10)); c.strokeStyle = s.p.thread; c.lineWidth = 1.7; c.stroke(); disc(c, 0, 25, 1.7, tint(s.p.cloth, -0.6));
      wire(c, '#3a4157', 3.2, 11, -30, 11, 13); wire(c, '#3a4157', 3.6, -15, 14.5, -5, 17, 18, 17); pill(c, 0, -50, 46, 30, 9, '#c3202f'); pill(c, 0, -61, 38, 3, 1.5, '#ffffff55'); pill(c, 0, -34 , 15, 6, 2, '#8b93a5'); disc(c, 13, -49, 4.4, '#ffd45c');
      return true;
    });
  },
});
`;export{e as default};