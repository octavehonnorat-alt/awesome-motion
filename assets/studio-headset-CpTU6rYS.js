var e=`import { product, chrome, black } from '../turntable';

export default product('studio-headset','Studio headphones','#dedee1','#dbdce3',[.04,-.59,-.19],.81,m=>{
  const arch=(radius:number,weight:number,material:number,metal:number)=>{
    m.tube(t=>[radius*Math.cos(t*Math.PI),.18+radius*Math.sin(t*Math.PI),0],weight,material,metal);
  };
  arch(.73,.038,chrome,.92);
  arch(.67,.075,-1,3);
  for(const side of [-1,1]){
    m.group([.72*side,-.06,0],[0,0,side*.09],()=>{
      m.block(0,.15,0,.065,.51,.1,.03,chrome);
      m.block(0,.23,0,.11,.25,.13,.05,-1,.38);
      m.group([0,-.36,0],[0,side*Math.PI/2,0],()=>{
        m.ball(0,0,0,.41,-1,.47,.54,.205,80);
        m.ring(0,0,-.05,.386,.026,chrome,.9,1.31);
        m.ring(0,0,-.205,.297,.13,0x36373a,3,1.39);
        m.ball(0,0,-.116,.29,black,4,.4,.043);
        m.drum(-.18,.34,.105,.044,.035,0x747579);
        for(let i=0;i<6;i++)m.ball(.106-i*.022,-.365,.143,.006,black,.1);
        m.ring(0,0,.014,.403,.006,chrome,.95,1.324);
        m.ring(0,0,.006,.404,.008,black,.16,1.324);
        m.drum(-.18,.34,.13,.04,.03,chrome,.92);
        for(let i=0;i<3;i++)m.block(.024*(i-1),0,.205,.013,.126-Math.abs(1-i)*.066,.006,.005,0x71757c,.67);
      });
    });
  }
});
`;export{e as default};