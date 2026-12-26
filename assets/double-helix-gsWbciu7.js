var e=`import { product, tau } from '../turntable';

export default product('double-helix','Double helix','#0e1936','#69beff',[.3,.28,-.53],.77,m=>{
  for(const side of [-1,1]){
    const strand=(t:number):[number,number,number]=>[side*.401*Math.cos(tau*t*1.36),2.16*t-1.08,side*.401*Math.sin(tau*t*1.36)];
    m.tube(strand,.04,side>0?-1:0xddcaff,.28);
    for(let i=0;i<=16;i++){
      const [x,y,z]=strand(i/16);
      m.ball(x,y,z,.082,side>0?-1:0x9e9bff,.47,.082,.082,16);
      if(side>0)m.tube(t=>[x*(2*t-1),y,z*(2*t-1)],.014,0xcbf3f7,.4,2);
    }
  }
});
`;export{e as default};