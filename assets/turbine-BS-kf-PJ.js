var e=`import { product, black, tau, chrome } from '../turntable';

export default product('turbine','Turbine','#111519','#9aacb9',[.17,-.59,-.24],.84,m=>{
  m.drum(0,0,-.233,.96,.29,black,.42);
  m.skin(0x484957,.79,100,6,(u,v)=>[.954*Math.cos(u*tau),.954*Math.sin(u*tau),v*.51-.19]);
  m.ring(0,0,.314,.94,.045,chrome,.91);
  m.ring(0,0,.27,.895,.015,black);
  m.ring(0,0,.326,.943,.009,-1);
  m.ring(0,0,.134,.889,.021,black,.66);
  m.ring(0,0,-.039,.935,.038,-1,.87);
  for(let i=0;i<23;i++)m.group([0,0,0],[0,0,i*tau/23],()=>{
    m.skin(-1,.83,6,16,(u,v)=>[v*.124+(u-.5)*(.1+v*.20),.103+v*.745,.04+.22*(u-.5)+.086*v*v]);
  });
  m.ball(0,0,.14,.216,0x3e424b,.78,.216,.308);
  m.ring(0,0,.167,.216,.011,chrome,.88);
});
`;export{e as default};