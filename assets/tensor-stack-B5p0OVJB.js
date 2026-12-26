var e=`import { product, black } from '../turntable';

export default product('tensor-stack','Tensor stack','#0a1021','#46ffd6',[-.96,.14,-.12],.81,m=>{
  for(const z of [-.68,0,.68])m.group([0,0,z],[0,0,.71],()=>{
    m.block(0,0,0,1.285,1.285,.14,.073,0x424757,.88);
    m.block(0,0,-.062,1.263,1.263,.043,.07,-1,1.4);
    m.block(0,0,.066,1.174,1.174,.035,.059,black,.23);
    for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
      if((i*3+j*5)%4===0)m.block(.11*i,.11*j,.091,.052,.052,.012,.006,-1,1.5);
    }
  });
});
`;export{e as default};