var e=`import { color, element, range } from 'tachyscope';

export default element({
  id:'arrow-shift',kind:'button',name:'Arrow shift',paper:'#d1e4ff',
  sample:'<button type="button">Discover</button>',
  line:'A second arrow slips in to take the first one’s place.',
  params:{fill:color('#15171b','Fill'),text:color('#ffffff','Text'),radius:range(32,0,50,'Corner radius','Round the corners.','px')},
  setup(s) {
    s.css(\`&{display:inline-flex;align-items:center;gap:1em;font-weight:600;background:var(--fill);color:var(--text);border-radius:var(--radius);padding:.94em 1.4em;line-height:1.2}
      & .shift-slot{overflow:hidden;width:1.25em;height:1.25em;display:flex}
      & svg{flex:none;width:1.25em;height:1.25em}
      &:focus-visible{outline:2px solid currentColor;box-shadow:0 0 0 4px var(--fill)}\`);
    const arrow='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10H17M11 4L17 10L11 16"/></svg>';
    const slot=s.art('<span class="shift-slot">'+arrow+arrow+'</span>');
    const x=s.spring(), press=s.spring();
    s.press(()=>{s.to(x,s.over||s.down?1:0);s.to(press,s.down?1:0);});
    s.loop(()=>{
      for(const node of slot.children) (node as SVGElement).style.transform='translateX('+((x.x-1)*100)+'%)';
      s.el.style.scale=String(1-.055*press.x);
    });
  },
});
`;export{e as default};