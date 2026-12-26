var e=`import { color, element, words } from 'tachyscope';

export default element({
  id: 'receipt', kind: 'button', name: 'Receipt', line: 'Prints what you just bought, line by line, then drops it.', paper: '#8fc9c0',
  sample: '<button type="button">Pay €4.20</button>',
  params: { face: color('#2b2430', 'Printer'), lines: words('1 good idea|1 button press|Total 4.20|Thank you', 'Lines', 'Lines of the receipt, separated by |.') },
  setup(s) {
    s.css(\`&{color:#fff3df;font-weight:800;line-height:1;padding:1.4em 2.6em;background:var(--face);border-radius:9px;box-shadow:inset 0 -9px 0 #0004,0 8px 14px #0f3f3a40;transition:transform .12s}&:active{transform:translateY(2px)}
& .out{position:absolute;left:5%;right:5%;top:calc(100% - 5px);height:9.5em;overflow:hidden;font:600 .68em/1.5 ui-monospace,Menlo,monospace;color:#3a4157;text-align:left;pointer-events:none;text-shadow:none}& .out::before{content:"";position:absolute;inset:0 0 auto;height:4px;background:linear-gradient(#0006,#0000);z-index:2}
& .slip{position:absolute;left:0;right:0;bottom:100%;padding:1em .9em 1.3em;background:#fff;--z:.55em;-webkit-mask:conic-gradient(from -45deg at 50% 100%,#0000,#000 1deg 89deg,#0000 90deg) 50% 100%/var(--z) 51% repeat-x,linear-gradient(#000 0 0) 0 0/100% 90% no-repeat;-webkit-mask:linear-gradient(#000 0 0) 0 0/100% calc(100% - .3em) no-repeat,conic-gradient(from 135deg at 50% 0,#0000,#000 1deg 89deg,#0000 90deg) 0 100%/var(--z) .3em repeat-x;mask:linear-gradient(#000 0 0) 0 0/100% calc(100% - .3em) no-repeat,conic-gradient(from 315deg at 50% 100%,#0000,#000 1deg 89deg,#0000 90deg) 0 100%/var(--z) .3em repeat-x}
& .slip i{display:block;font-style:normal;white-space:nowrap;overflow:hidden}& .slip i:nth-last-child(2){border-top:1px dashed;margin-top:.3em;padding-top:.3em;font-weight:800}\`);
    const out = s.art('<span class="out"></span>'); let busy = false;
    s.on('click', async () => {
      if (busy) return; busy = true; const slip = document.createElement('span'); slip.className = 'slip'; for (const l of s.p.lines.split('|')) { const i = document.createElement('i'); i.textContent = l; slip.append(i); } out.append(slip);
      const n = slip.children.length + 1, frames: Keyframe[] = []; for (let i = 0; i <= n; i++) { frames.push({ transform: \`translateY(\${(i / n) * 100}%)\`, offset: (i * 0.98) / (n + 0.4), easing: 'linear' }); if (i < n) frames.push({ transform: \`translateY(\${((i + 1) / n) * 100}%)\`, offset: ((i + 0.55) * 0.98) / (n + 0.4) }); }
      await s.play(slip, frames, { duration: 260 * n, fill: 'forwards' }); if (!s.alive) return; s.fire(); out.style.overflow = 'visible'; await s.play(slip, [{ transform: 'translateY(100%)' }, { transform: 'translateY(100%)', offset: 0.45 }, { transform: 'translateY(104%) rotate(-3deg)', offset: 0.55 }, { transform: 'translate(14px,190%) rotate(9deg)', opacity: 0 }], { duration: 1500, fill: 'forwards', easing: 'ease-in' }); slip.remove(); out.style.overflow = ''; busy = false;
    });
  },
});
`;export{e as default};