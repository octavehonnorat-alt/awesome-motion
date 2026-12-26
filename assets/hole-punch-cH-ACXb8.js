var e=`import { color, element, range } from 'tachyscope';

export default element({
  id: 'hole-punch', kind: 'button', name: 'Hole punch', line: 'Every click punches a real hole where you pressed, and the paper dot falls out.', paper: '#25408f',
  sample: '<button type="button">Punch my card</button>',
  params: { card: color('#ffd45c', 'Card'), ink: color('#1b2550', 'Ink'), hole: range(9, 5, 16, 'Hole', 'Radius of the holes.', 'px') },
  setup(s) {
    s.css(\`&{font-weight:800;line-height:1}& .ts-label{display:block;background:var(--card);color:var(--ink);padding:1.5em 2.4em;border-radius:7px;box-shadow:inset 0 0 0 .38em var(--card),inset 0 0 0 calc(.38em + 1.5px) color-mix(in srgb,var(--ink) 55%,#0000)}
& .chad{position:absolute;width:calc(var(--hole)*2);height:calc(var(--hole)*2);margin:calc(var(--hole)*-1);border-radius:50%;background:var(--card);box-shadow:inset 0 0 0 .5px #0002}\`);
    const card = s.label(), holes: string[] = [];
    let at = [0, 0];
    const cut = () => { const m = holes.length ? holes.join(',') : 'none'; card.style.maskImage = m; card.style.maskComposite = 'intersect'; };
    s.on<PointerEvent>('pointerdown', (e) => { const r = s.el.getBoundingClientRect(); at = [e.clientX - r.left, e.clientY - r.top]; });
    s.on<MouseEvent>('click', (e) => {
      if (e.detail === 0) at = [s.w * (0.14 + 0.72 * s.rnd()), s.h * (s.rnd() < 0.5 ? 0.22 : 0.78)]; // keyboard: no pointer to aim with
      const [x, y] = at, r = s.p.hole;
      holes.push(\`radial-gradient(circle \${r}px at \${x}px \${y}px,#0000 96%,#000)\`); cut();
      const dot = s.art(\`<i class="chad" style="left:\${x}px;top:\${y}px"></i>\`), dx = (s.rnd() - 0.5) * 70;
      void s.play(dot, [{ transform: 'none', easing: 'cubic-bezier(.3,0,1,.7)' }, { transform: \`translate(\${dx * 0.4}px,46px) rotate3d(1,.6,0,190deg)\`, offset: 0.45, easing: 'linear' }, { transform: \`translate(\${dx}px,170px) rotate3d(1,.6,0,620deg)\`, opacity: 0 }], 900).then(() => dot.remove());
      void s.play(card, [{ transform: 'scale(1)' }, { transform: 'scale(.965) translateY(2px)', offset: 0.25 }, { transform: 'scale(1)' }], 190);
      if (holes.length > 9) s.after(420, () => { void s.play(card, [{ transform: 'none' }, { transform: 'translate(-30%,120%) rotate(-24deg)', opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.5,0,1,.6)' }).then(() => { holes.length = 0; cut(); void s.play(card, [{ transform: 'translateY(-60%) rotate(5deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,1.3,.4,1)' }); }); });
    });
  },
});
`;export{e as default};