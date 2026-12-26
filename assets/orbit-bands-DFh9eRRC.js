var e=`import { product, chrome } from '../turntable';

export default product('orbit-bands','Orbit bands','#ece0d6','#eab970',[.75,.28,-.38],.93,m=>{
  for(const side of [-1,1])m.group([side*.192,0,0],[side*.48,side*.41,0],()=>{
    m.ring(0,0,0,.67,.092,side===1?chrome:-1,1);
    m.ring(0,0,.129,.678,.034,-1,1);
  });
});
`;export{e as default};