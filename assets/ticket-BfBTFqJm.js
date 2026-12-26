var e=`import { color, element, range } from 'tachyscope';

export default element({
  id: 'ticket', kind: 'button', name: 'Ticket', line: 'Click and the stub tears off along the holes. The next one is already numbered.', paper: '#f2b8a4',
  sample: '<button type="button">Book a seat</button>',
  params: { paper: color('#fff3df', 'Paper'), ink: color('#a3182a', 'Ink'), first: range(42, 1, 900, 'First number', 'Number printed on the first stub.') },
  setup(s) {
    s.css(\`&{color:var(--ink);font-weight:700;line-height:1;padding:1.5em 6.3em 1.5em 2.2em;filter:drop-shadow(0 1px 0 #0002) drop-shadow(0 7px 9px #5a0f1a26);transition:transform .15s}&:active{transform:translateY(2px)}
& .body,& .stub{position:absolute;top:0;bottom:0;background:var(--paper);z-index:-1;--d:.62em}
& .body{left:0;right:4.6em;-webkit-mask:radial-gradient(circle at 100% 50%,#0000 .15em,#000 .17em) 0 50%/100% var(--d);mask:radial-gradient(circle at 100% 50%,#0000 .15em,#000 .17em) 0 50%/100% var(--d)}
& .body::after{content:"";position:absolute;inset:.42em .7em .42em .42em;border:1.5px solid var(--ink);border-radius:2px}
& .stub{right:0;width:4.6em;z-index:-2;transform-origin:0 100%;-webkit-mask:radial-gradient(circle at 0 50%,#0000 .15em,#000 .17em) 0 50%/100% var(--d);mask:radial-gradient(circle at 0 50%,#0000 .15em,#000 .17em) 0 50%/100% var(--d)}
& .stub b{position:absolute;inset:.42em .42em .42em .7em;display:grid;place-content:center;background:var(--ink);color:var(--paper);font-size:1em;border-radius:2px;font-variant-numeric:tabular-nums;letter-spacing:.02em}\`);
    let n = Math.round(s.p.first);
    s.art('<span class="body"></span>', true);
    const stub = s.art(\`<span class="stub"><b>\${n}</b></span>\`), no = stub.firstElementChild!;
    s.on('click', () => {
      const torn = stub.cloneNode(true) as HTMLElement, side = 30 + s.rnd() * 40;
      torn.style.zIndex = '1'; s.el.append(torn);
      void s.play(torn, [
        { transform: 'none', easing: 'cubic-bezier(.3,0,.5,1)' }, { transform: 'rotate(13deg)', offset: 0.2, easing: 'cubic-bezier(.4,0,.9,.6)' },
        { transform: \`translate(\${side * 0.5}px,24px) rotate(34deg) rotateY(40deg)\`, opacity: 1, offset: 0.55 }, { transform: \`translate(\${side}px,150px) rotate(95deg) rotateY(200deg)\`, opacity: 0 }], { duration: 1000, fill: 'forwards' }).then(() => torn.remove());
      no.textContent = String(++n);
      void s.play(stub, [{ transform: 'translateX(-96%)', offset: 0 }, { transform: 'translateX(-96%)', offset: 0.35, easing: 'cubic-bezier(.2,.9,.3,1.25)' }, { transform: 'none' }], 620);
    });
  },
});
`;export{e as default};