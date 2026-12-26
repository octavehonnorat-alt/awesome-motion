var e=`import { product, tau } from '../turntable';

export default product('liquid-knot','Liquid knot','#232332','#a892ff',[.36,-.46,.34],.865,m=>{
  m.tube(u=>{
    const a=tau*u, r=.624+.238*Math.cos(3*a);
    return [r*Math.cos(2*a),r*Math.sin(2*a),.323*Math.sin(3*a)];
  },.196,-1,.98,220);
});
`;export{e as default};