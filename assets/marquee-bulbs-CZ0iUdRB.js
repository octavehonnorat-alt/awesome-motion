var e=`import { TAU, color, disc, element, pill, range, tint } from 'tachyscope';

export default element({
  id: 'marquee-bulbs', kind: 'button', name: 'Marquee bulbs', line: 'Fairground bulbs chasing round the sign. They speed up when you get close and all blink when you press.', paper: '#4a0811',
  sample: '<button type="button">Step right up</button>',
  params: { board: color('#c3202f', 'Board'), bulb: color('#ffe08a', 'Bulbs'), gap: range(15, 10, 26, 'Spacing', 'Distance between bulbs.', 'px') },
  setup(s) {
    s.css('&{color:#fff3df;font-weight:800;line-height:1;padding:2em 3.1em;transition:transform .12s}&:active{transform:scale(.97)}');
    const pen = s.pen({ pad: 18, under: true }); let T = 0, pace = 5; s.press();
    s.loop((dt) => {
      pace += ((s.over ? 15 : 5) - pace) * Math.min(1, dt * 4); T += dt * pace; const c = pen.wipe(), W = s.w / 2, H = s.h / 2, r = 14, w = W - 9, h = H - 9, per = 4 * (w + h) - 8 * r + TAU * r, n = Math.max(8, Math.round(per / s.p.gap / 3) * 3);
      pill(c, 0, 4, W * 2, H * 2, 18, '#1c0306'); pill(c, 0, 0, W * 2, H * 2, 18, '#f5cf4a'); pill(c, 0, 0, W * 2 - 5, H * 2 - 5, 16, tint(s.p.board, -0.35)); pill(c, 0, 0, W * 2 - 34, H * 2 - 34, 7, s.p.board); pill(c, 0, -H + 21, W * 2 - 48, 1.6, 1, '#ffffff40');
      for (let i = 0; i < n; i++) { let d = (i / n) * per, x, y; const a = 2 * (w - r), b = 2 * (h - r), q = (TAU * r) / 4, turn = (cx: number, cy: number, g: number) => [cx + Math.sin(g) * r, cy - Math.cos(g) * r]; if (d < a) [x, y] = [-w + r + d, -h]; else if ((d -= a) < q) [x, y] = turn(w - r, -h + r, d / r); else if ((d -= q) < b) [x, y] = [w, -h + r + d]; else if ((d -= b) < q) [x, y] = turn(w - r, h - r, d / r + Math.PI / 2); else if ((d -= q) < a) [x, y] = [w - r - d, h]; else if ((d -= a) < q) [x, y] = turn(-w + r, h - r, d / r + Math.PI); else if ((d -= q) < b) [x, y] = [-w, h - r - d]; else [x, y] = turn(-w + r, -h + r, (d - b) / r + Math.PI * 1.5);
        const ph = (((i - T) % 3) + 3) % 3, L = s.down ? 1 : Math.max(0, 1 - Math.min(ph, 3 - ph) * 1.1); if (L > 0.05) { const g = c.createRadialGradient(x, y, 0, x, y, 15); g.addColorStop(0, s.p.bulb); g.addColorStop(1, s.p.bulb + '00'); c.globalAlpha = L * 0.6; c.fillStyle = g; c.fillRect(x - 15, y - 15, 30, 30); c.globalAlpha = 1; } disc(c, x, y, 4.6, '#7a2a10'); disc(c, x, y, 3.9, '#8a5a30'); c.globalAlpha = 0.2 + 0.8 * L; disc(c, x, y, 3.9, s.p.bulb); c.globalAlpha = L; disc(c, x - 0.6, y - 0.8, 2, '#fff'); c.globalAlpha = 1; }
      return true;
    });
  },
});
`;export{e as default};