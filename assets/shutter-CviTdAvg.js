var e=`import { TAU, color, element, words } from 'tachyscope';

export default element({
  id: 'shutter', kind: 'button', name: 'Shutter', line: 'Eight blades snap shut over the label and open on the answer.', paper: '#dfe3ea',
  sample: '<button type="button">Take a picture</button>',
  params: { face: color('#ffe26a', 'Face'), blades: color('#23262e', 'Blades'), done: words('Got it', 'Answer', 'Label shown after the click.') },
  setup(s) {
    s.css(\`&{color:#23262e;font-weight:800;line-height:1;padding:1.45em 2.4em;background:var(--face);border-radius:999px;box-shadow:0 0 0 5px var(--blades),0 0 0 6.5px #7b8190,0 9px 14px 3px #23262e40;outline-offset:12px!important;border-radius:999px!important}& .ts-label{display:grid}& .ts-label>*{grid-area:1/1;transition:none}& .b{opacity:0}&.on .a{opacity:0}&.on .b{opacity:1}\`);
    const box = s.label(), a = document.createElement('span'), b = document.createElement('span');
    a.className = 'a'; b.className = 'b'; b.setAttribute('aria-hidden', 'true'); a.append(...box.childNodes); box.append(a, b); b.textContent = s.p.done;
    const pen = s.pen(), n = 8;
    let t = 1, flash = 0;
    s.on('click', () => { t = 0; s.wake(); });
    s.onDispose(() => s.el.classList.remove('on'));
    const draw = (open: number) => {
      const c = pen.wipe(), R = Math.hypot(s.w, s.h) / 2 + 6, r = open * R;
      c.beginPath(); c.roundRect(-s.w / 2, -s.h / 2, s.w, s.h, s.h / 2); c.clip();
      if (open >= 0.995) return;
      const blade = (i: number) => { c.save(); c.rotate((i / n) * TAU + open * 0.9); c.translate(r, 0); c.beginPath(); c.moveTo(0, -R * 0.42 - r * 0.1); c.lineTo(R * 2, -R * 1.2); c.lineTo(R * 2, R * 2); c.lineTo(0, R * 1.6); c.closePath(); c.shadowColor = '#000a'; c.shadowBlur = 9; c.fillStyle = s.p.blades; c.fill(); c.shadowBlur = 0; c.globalAlpha = 0.16 + 0.13 * Math.sin(((i + 1.4) / n) * TAU); c.fillStyle = '#fff'; c.fill(); c.globalAlpha = 0.55; c.strokeStyle = '#aeb4c0'; c.lineWidth = 1; c.stroke(); c.restore(); };
      for (let i = 0; i < n; i++) blade(i);
      c.save(); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R * 2, -0.05 + open * 0.9, TAU / n * 1.5 + open * 0.9); c.closePath(); c.clip(); blade(0); blade(1); c.restore(); // the first blade also lies over the last
      if (flash > 0) { c.fillStyle = \`rgba(255,255,255,\${flash})\`; c.fillRect(-s.w, -s.h, s.w * 2, s.h * 2); }
    };
    s.loop((dt) => {
      b.textContent = s.p.done;
      if (t >= 1) { draw(1); return false; }
      const was = t; t = Math.min(1, t + dt / 0.62);
      if (was < 0.34 && t >= 0.34) { s.el.classList.add('on'); flash = 0.9; s.after(1500, () => s.el.classList.remove('on')); }
      flash *= Math.exp(-dt * 16);
      const k = t < 0.26 ? 1 - (t / 0.26) ** 2 : t < 0.4 ? 0 : 1 - (1 - (t - 0.4) / 0.6) ** 3;
      draw(k); return true;
    });
  },
});
`;export{e as default};