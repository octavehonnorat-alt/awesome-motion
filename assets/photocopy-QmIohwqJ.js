var e=`import { color, element, words } from 'tachyscope';

export default element({
  id: 'photocopy', kind: 'button', name: 'Photocopy', line: 'A bar of light passes under the button and a slightly crooked copy slides out.', paper: '#c9b6e4',
  sample: '<button type="button">Copy link</button>',
  params: { face: color('#fff3df', 'Face'), ink: color('#2c1b4d', 'Label'), light: color('#b6ffd9', 'Light'), done: words('Copied', 'Answer') },
  setup(s) {
    s.css(\`&{color:var(--ink);font-weight:800;line-height:1;padding:1.45em 2.5em}& .face,& .copy{position:absolute;inset:0;background:var(--face);border-radius:4px;display:grid;place-content:center;white-space:nowrap}& .face{z-index:-1;box-shadow:0 5px 12px #2c1b4d30}
& .copy{z-index:-2;box-shadow:0 5px 12px #2c1b4d30;filter:grayscale(1) contrast(1.25)}& .bar{position:absolute;inset:-7px auto -7px 0;width:16px;margin-left:-8px;border-radius:8px;background:#fff;box-shadow:0 0 8px 3px var(--light),0 0 34px 14px var(--light);opacity:0}\`);
    s.art('<span class="face"></span>', true); const label = s.label(), bar = s.art('<span class="bar"></span>'); let n = 0;
    s.on('click', () => {
      const d = n++ % 2 ? -1 : 1, r = (s.rnd() - 0.5) * 9 + d * 4; void s.play(bar, [{ transform: 'translateX(0)', opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.88 }, { transform: \`translateX(\${s.w}px)\`, opacity: 0 }], { duration: 620, easing: 'ease-in-out' });
      const k = s.art('<span class="copy"></span>', true); k.textContent = s.text; void s.play(k, [{ transform: 'none', opacity: 0 }, { transform: 'none', opacity: 1, offset: 0.32 }, { transform: \`translate(\${d * 10}px,\${s.h * 0.95}px) rotate(\${r}deg)\`, opacity: 1, offset: 0.58, easing: 'ease-in' }, { transform: \`translate(\${d * 16}px,\${s.h * 1.05}px) rotate(\${r * 1.1}deg)\`, opacity: 1, offset: 0.82 }, { transform: \`translate(\${d * 30}px,\${s.h * 2}px) rotate(\${r * 2}deg)\`, opacity: 0 }], { duration: 2000, easing: 'cubic-bezier(.3,.8,.4,1)' }).then(() => k.remove());
      s.after(620, () => { s.swap(label, s.p.done); s.fire(); }); s.after(2200, () => s.swap(label));
    });
  },
});
`;export{e as default};