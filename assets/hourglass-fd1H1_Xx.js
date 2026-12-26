var e=`import { at, clamp, color, easeInOut, element, oval, pill, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'hourglass', kind: 'loader', name: 'Hourglass', line: 'Runs out, turns itself over, starts again.', paper: '#0b6b62', sample: '<div></div>',
  params: { sand: color('#ffd45c', 'Sand'), wood: color('#c3202f', 'Frame'), speed },
  setup(s) {
    const p = s.picture(), glass = new Path2D('M-25-44C-25-16-3-9-3 0C-3 9-25 16-25 44L25 44C25 16 3 9 3 0C3-9 25-16 25-44Z'); let T = 0;
    s.loop((dt) => {
      T = (T + dt * s.p.speed) % 4.4; const c = p.wipe(), f = Math.min(1, T / 3.5), k = easeInOut(clamp((T - 3.6) / 0.75, 0, 1));
      oval(c, 0, 60, 30 + 16 * Math.sin(k * Math.PI), 4, '#0003');
      at(c, 0, -8 * Math.sin(k * Math.PI), k * Math.PI, () => {
        c.fillStyle = '#ffffff2b'; c.fill(glass); c.save(); c.clip(glass);
        const top = -34 + 32 * f ** 1.35, low = 44 - 33 * Math.sqrt(f); c.fillStyle = s.p.sand;
        c.beginPath(); c.moveTo(-30, top); c.quadraticCurveTo(0, top + 7 * (k ? 0 : 1), 30, top); c.lineTo(30, 0); c.lineTo(-30, 0); if (f < 1) c.fill();
        c.beginPath(); c.moveTo(-30, 46); c.lineTo(-30, low + 11); c.quadraticCurveTo(0, low - 13 * (1 - f * 0.4) * (1 - k), 30, low + 11); c.lineTo(30, 46); c.fill();
        if (f < 1) { c.setLineDash([2, 1.4]); c.lineDashOffset = -T * 90; wire(c, s.p.sand, 1.8, 0, -2, 0, low); c.setLineDash([]); }
        c.restore(); c.strokeStyle = '#ffffffb0'; c.lineWidth = 1.6; c.stroke(glass); wire(c, '#ffffff90', 2.4, -18, -36, -15, -26); wire(c, '#ffffff90', 2.4, -15, 26, -18, 36);
        for (const x of [-30, 30]) wire(c, tint(s.p.wood, -0.35), 3.4, x, -44, x, 44); for (const y of [-48, 48]) { pill(c, 0, y, 72, 9, 3.5, s.p.wood); pill(c, 0, y - 2.4, 66, 1.8, 1, '#ffffff48'); }
      });
      return true;
    });
  },
});
`;export{e as default};