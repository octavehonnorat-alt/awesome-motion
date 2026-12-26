var e=`import { at, clamp, color, disc, easeInOut, easeOut, element, pill, poly, speed, tint, wire } from 'tachyscope';

export default element({
  id: 'parcel-belt', kind: 'loader', name: 'Parcel belt', line: 'Flat card comes in, taped boxes come out.', paper: '#a9c9dc', sample: '<div></div>',
  params: { card: color('#d99a55', 'Card'), tape: color('#c3202f', 'Tape'), press: color('#25408f', 'Press'), speed },
  setup(s) {
    const p = s.picture(); let T = 0;
    s.loop((dt) => {
      T += dt * s.p.speed * 0.72; const c = p.wipe(), u = T % 1, move = easeInOut(clamp(u / 0.55, 0, 1)), hit = u > 0.55 ? Math.sin(((u - 0.55) / 0.45) * Math.PI) ** 1.4 : 0, step = Math.floor(T) + move;
      for (const x of [-66, 66]) wire(c, '#3a4157', 5, x, 40, x, 66); pill(c, 0, 38, 188, 16, 8, '#3a4157'); c.save(); c.beginPath(); c.roundRect(-94, 30, 188, 16, 8); c.clip(); for (let i = -10; i < 11; i++) wire(c, '#56607c', 2, i * 11 + ((step * 60) % 11), 30, i * 11 - 5 + ((step * 60) % 11), 46); c.restore(); for (let i = -4; i < 5; i++) at(c, i * 21, 38, step * 5, () => { disc(c, 0, 0, 5, '#dfe3ea'); wire(c, '#8b93a5', 1.4, -3, 0, 3, 0); });
      c.save(); c.beginPath(); c.rect(-90, -80, 180, 111); c.clip();
      for (let i = -2; i < 3; i++) { const x = (i + move) * 60 - 0, before = x < -1 || (Math.abs(x) <= 60 && i + move < 0), k = i + 1 === 0 && move < 1 ? 0 : x > 0.5 ? 1 : i === -1 && move === 1 ? 1 : 0, h = k ? (i === -1 ? easeOut(clamp(hit * 1.3, 0, 1)) : 1) : 0, H = 4 + 26 * (i === -1 && u > 0.77 ? 1 : h), w = 36; void before; const y = 30 - H; c.fillStyle = tint(s.p.card, -0.24); c.fillRect(x + w / 2 - 9, y, 9, H); c.fillStyle = s.p.card; c.fillRect(x - w / 2, y, w - 9, H); if (H > 8) { c.fillStyle = s.p.tape; c.fillRect(x - 8, y, 6, H); poly(c, tint(s.p.card, 0.22), x - w / 2, y, x + w / 2 - 9, y, x + w / 2, y - 5, x - w / 2 + 9, y - 5); poly(c, tint(s.p.tape, 0.15), x - 8, y, x - 2, y, x + 7, y - 5, x + 1, y - 5); wire(c, '#5b101866', 1.4, x - 15, y + H - 8, x - 11, y + H - 8); } }
      c.restore(); const y = -44 + hit * 26 - 6; pill(c, 0, -68, 70, 12, 4, tint(s.p.press, -0.3)); wire(c, '#dfe3ea', 7, 0, -66, 0, y); wire(c, '#8b93a5', 2, 2, -64, 2, y); pill(c, 0, y + 2, 52, 12, 4, s.p.press); pill(c, 0, y - 1, 46, 2, 1, '#ffffff55'); disc(c, 26, -68, 2.6, hit > 0.1 ? '#ff5a4a' : '#8be0a4'); return true;
    });
  },
});
`;export{e as default};