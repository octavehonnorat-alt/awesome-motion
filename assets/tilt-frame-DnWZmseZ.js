var e=`import { element,range } from 'tachyscope';

export default element({
  id:'tilt-frame',kind:'card',name:'Floating frame',line:'A panel follows your hand in perspective. Press to bring it back to the table.',paper:'#e5e3fc',
  sample:'<div><div style="background:#181828;color:#f5f3ff;border-radius:1em;padding:1.6em 2em;box-shadow:0 1em 2em #21135140"><b>Studio Pass</b><br>● &nbsp; 014 / 100</div></div>',
  params:{angle:range(12,0,30,'Tilt','Maximum tilt in degrees.')},
  setup(s){
    const x=s.spring(0,110,15), y=s.spring(0,110,15), z=s.spring(0,130,16);
    s.press(()=>{
      s.to(x,s.over?s.x:0); s.to(y,s.over?s.y:0); s.to(z,s.down?1:0);
    });
    s.loop(()=>{
      const k=s.calm?0:(1-z.x)*s.p.angle;
      s.el.style.transform='perspective(1000px) rotateY('+x.x*k+'deg) rotateX('+-y.x*k+'deg) scale('+(1-.045*z.x)+')';
    });
  }
});
`;export{e as default};