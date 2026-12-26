var e=`import { product, chrome, tau } from '../turntable';

export default product('dome-light','Dome light','#dbd6cd','#ed5023',[.12,.15,0],1,m=>{
  m.group([0,-.7,0],[Math.PI/2,0,0],()=>{
    m.drum(0,0,.05,.445,.11,-1,.58);
    m.drum(0,0,-.405,.074,.96,chrome,.89);
    m.drum(0,0,-.056,.144,.09,-1,.4);
    m.drum(0,0,-.872,.736,.045,0xffda73,1.3);
  });
  m.skin(-1,.34,84,24,(u,v)=>{
    const angle=Math.PI*v*.499;
    return [.78*Math.cos(angle)*Math.cos(tau*u),.162+.645*Math.sin(angle),.78*Math.cos(angle)*Math.sin(tau*u)];
  });
  m.group([0,.164,0],[tau/4,0,0],()=>m.ring(0,0,0,.776,.016,-1));
  m.tube(t=>[.315+t*.315,-.77+.023*Math.sin(6*t),-.26-.071*t],.014,0x2f2a28,.1,18);
});
`;export{e as default};