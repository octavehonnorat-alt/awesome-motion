var e=`import { color, element, words } from 'tachyscope';

export default element({
  id: 'stamp', kind: 'button', name: 'Rubber stamp', line: 'A wooden stamp slams down and leaves its ink, never twice at the same angle.', paper: '#dcc9a3',
  sample: '<button type="button">Mark as paid</button>',
  params: { ink: color('#c3202f', 'Ink'), wood: color('#b9743a', 'Wood'), done: words('Paid', 'Print', 'Word on the stamp.') },
  setup(s) {
    s.css(\`&{color:#3a2a18;font-weight:700;line-height:1;padding:1.75em 2.8em;outline-offset:8px}& .form{position:absolute;inset:0;background:#fffdf6;box-shadow:0 1px 0 #0001,0 7px 12px -3px #6b4a1a4d;border-radius:2px;z-index:-1;background-image:linear-gradient(#25408f22 1px,#0000 0);background-size:100% 1.32em;background-position:0 .62em}
& .print{position:absolute;left:50%;top:50%;translate:-50% -50%;color:var(--ink);font-weight:800;font-size:1.65em;line-height:1;letter-spacing:.06em;text-transform:uppercase;padding:.24em .42em .2em;border:.13em solid;border-radius:.18em;mix-blend-mode:multiply;filter:url(#ts-ink)}
& .block{position:absolute;left:50%;top:50%;width:8.2em;height:3.6em;margin:-1.8em -4.1em;border-radius:8px;background:repeating-linear-gradient(92deg,#0000 0 7px,#0000000d 7px 9px,#0000 9px 16px,#ffffff14 16px 18px),var(--wood);box-shadow:inset 0 0 0 2px #ffffff30,inset 0 -5px 0 #0002;opacity:0;z-index:2}
& .block::after{content:"";position:absolute;left:50%;top:50%;width:2.7em;height:2.7em;margin:-1.35em;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff9 0 6%,#0000 26%),radial-gradient(circle at 40% 36%,#fff3,#0003 72%),var(--wood);box-shadow:0 5px 8px #0005}\`);
    const label = s.label(); label.style.transition = 'opacity .3s'; s.art('<span class="form"></span>', true);
    s.art('<svg width="0" height="0" style="position:absolute"><filter id="ts-ink" x="-10%" y="-20%" width="120%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.2"/><feComposite in="d" operator="in"/></filter></svg>');
    const prints: HTMLElement[] = [];
    let busy = false;
    s.on('click', () => {
      if (busy) return; busy = true;
      const a = (s.rnd() - 0.5) * 24, dx = (s.rnd() - 0.5) * 34, block = s.art('<span class="block"></span>'), at = (y: number, k: number) => \`translate(\${dx}px,\${y}px) rotate(\${a}deg) scale(\${k})\`;
      void s.play(block, [{ transform: at(-64, 1.4), opacity: 0, filter: 'drop-shadow(0 26px 12px #0002)' }, { transform: at(-34, 1.26), opacity: 1, offset: 0.34, filter: 'drop-shadow(0 22px 10px #0003)', easing: 'cubic-bezier(.7,0,1,.6)' }, { transform: at(0, 1), opacity: 1, offset: 0.5, filter: 'drop-shadow(0 2px 2px #0006)' }, { transform: at(0, 0.985), opacity: 1, offset: 0.64, filter: 'drop-shadow(0 1px 1px #0006)', easing: 'cubic-bezier(.2,.7,.4,1)' }, { transform: at(-52, 1.3), opacity: 0, filter: 'drop-shadow(0 26px 12px #0001)' }], 820).then(() => { block.remove(); busy = false; });
      s.after(410, () => {
        const p = s.art('<span class="print"></span>'); p.textContent = s.p.done; p.style.transform = \`translate(\${dx}px,0) rotate(\${a}deg)\`; prints.push(p); label.style.opacity = '.22';
        void s.play(s.el, [{ transform: 'none' }, { transform: 'translateY(4px) scale(.985)' }, { transform: 'translateY(-1px)' }, { transform: 'none' }], 200); s.fire();
        for (const old of prints.slice(0, -1)) { prints.splice(prints.indexOf(old), 1); void s.play(old, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).then(() => old.remove()); }
        s.after(2600, () => { if (prints.at(-1) === p) { prints.pop(); label.style.opacity = ''; void s.play(p, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: 'forwards' }).then(() => p.remove()); } });
      });
    });
  },
});
`;export{e as default};