var e=`import { color, element, words } from 'tachyscope';

export default element({
  id: 'slats', kind: 'button', name: 'Slats', line: 'Cut in strips like a revolving billboard. Hover and the other message turns round.', paper: '#ffb38a',
  sample: '<button type="button">Now showing</button>',
  params: { front: color('#0b6b62', 'Front'), back: color('#fff3df', 'Back'), other: words('Buy tickets', 'Other side') },
  setup(s) {
    s.css(\`&{color:#fff3df;font-weight:800;line-height:1;padding:1.6em 2.8em;perspective:40em}& .ts-label{visibility:hidden}& .rack{position:absolute;inset:0;display:flex;filter:drop-shadow(0 6px 5px #7a2a0a45)}
& .slat{flex:1;position:relative;transform-style:preserve-3d;transition:transform .62s cubic-bezier(.5,0,.2,1.25);transition-delay:calc(var(--i)*38ms)}&.on .slat{transform:rotateY(180deg)}& .slat b{position:absolute;inset:0 -.4px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--front);box-shadow:inset 1px 0 #fff3,inset -1px 0 #0003;font-weight:inherit}
& .slat b+b{background:var(--back);color:var(--front);transform:rotateY(180deg)}& .slat span{position:absolute;top:0;height:100%;width:var(--w);display:grid;place-content:center;white-space:nowrap;left:calc(var(--i)*var(--w)/var(--n)*-1)}\`);
    s.label(); const n = 11, rack = s.art(\`<span class="rack" style="--n:\${n}">\${Array.from({ length: n }, (_, i) => \`<span class="slat" style="--i:\${i}"><b><span></span></b><b><span></span></b></span>\`).join('')}</span>\`);
    const fit = () => rack.style.setProperty('--w', s.w + 'px'), text = () => rack.querySelectorAll('.slat').forEach((k) => { const [a, b] = k.querySelectorAll('span'); a.textContent = s.text; b.textContent = s.p.other; }); fit(); s.onSize(fit);
    s.press((w) => { if (w === 'over' || w === 'out') s.el.classList.toggle('on', s.over); }); s.loop(() => { text(); return false; }); s.onDispose(() => s.el.classList.remove('on'));
  },
});
`;export{e as default};