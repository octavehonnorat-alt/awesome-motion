var e=`import { product, black, white } from '../turntable';

export default product('macro-pad','Macro pad','#ebebeb','#ff571a',[-.7,.215,-.46],.922,m=>{
  m.block(0,0,0,1.55,1.55,.29,.135,0x555861,.87);
  m.block(0,0,.14,1.446,1.446,.035,.084,black,.36);
  for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){
    m.group([x*.453,y*.453,.238],[0,0,0],()=>{
      if(y===1&&x===1){
        m.drum(0,0,.027,.206,.244,-1,.92);
        m.block(0,.116,.156,.013,.129,.012,.005,black);
      }else{
        const tone=x===-1&&y===1?-1:y===-1?0x47474a:white;
        m.block(0,0,0,.414,.414,.191,.049,tone,.14);
        m.block(0,0,.088,.364,.364,.061,.041,tone,.02);
        for(let i=0;i<x+2;i++)m.block(-.105+i*.047,.104,.121,.026,.015,.006,.003,y===-1?white:black);
      }
    });
  }
  for(const x of [-.61,.61])for(const y of [-.61,.61]){
    m.drum(x,y,-.15,.077,.041,black,.11,24);
    m.drum(x*.74,y*.74,-.146,.025,.01,0x82858b,.9,12);
  }
  m.block(0,0,-.146,.45,.17,.008,.02,black,.25);
  for(let i=0;i<5;i++)m.block(.04*(i-2),0,-.152,.02,.1-.015*Math.abs(i-2),.006,.003,white);
});
`;export{e as default};