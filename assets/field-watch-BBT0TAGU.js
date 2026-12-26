var e=`import { product, black, chrome, white, tau } from '../turntable';

export default product('field-watch','Field watch','#17191d','#f17226',[.14,-.27,.22],.81,m=>{
  for(const s of [-1,1]){
    m.block(0,s*.778,0,.7,.75,.152,.1,-1,.1);
    for(let i=0;i<10;i++)m.block(0,s*(.63+i*.052),.077,.645,.016,.018,.006,-1,.1);
  }
  m.drum(0,0,-.162,.557,.034,0x36383d,.9);
  for(const r of [.24,.32,.5])m.ring(0,0,-.181,r,.01,chrome);
  m.drum(0,0,0,.718,.32,chrome,.82);
  m.drum(0,0,.16,.675,.075,0x2a3440,7);
  m.ring(0,0,.19,.662,.024,chrome);
  m.group([.73,0,0],[0,tau/4,0],()=>m.drum(0,0,0,.096,.11,chrome,.85));
  for(let i=0;i<60;i++)m.group([0,0,.209],[0,0,i*tau/60],()=>{
    const major=i%5===0;
    m.block(0,major?.535:.58,0,major?.038:.009,major?.142:.046,.009,.004,major?white:0xbfc6c9,1.2);
  });
  for(const [angle,len,w,tone] of [[1.05,.36,.069,white],[-1.02,.48,.046,white],[-2.85,.54,.016,-1]]){
    m.group([0,0,.226],[0,0,angle],()=>m.block(0,len*.4,0,w,len*1.2,.013,w*.32,tone,1.2));
  }
  for(const z of [-.075,-.04,0,.04,.075])
    m.group([.73+z*.48,0,0],[0,tau/4,0],()=>m.ring(0,0,0,.095,.006,black,.7));
  for(const y of [-.234,.234]) m.group([.68,y,0],[0,tau/4,0],()=>m.drum(0,0,0,.062,.105,0x44464b,.65));
  // Recessed seconds register, polished inner bezel and date aperture.
  m.ring(0,0,.207,.47,.006,0x727880);
  m.ring(0,-.285,.202,.125,.007,chrome);
  m.drum(0,-.285,.205,.117,.009,black);
  for(let i=0;i<20;i++)m.group([0,-.285,.212],[0,0,i*tau/20],()=>{
    m.block(0,.098,0,.006,.02,.004,.002,chrome,1.2);
  });
  m.block(.363,0,.205,.12,.081,.008,.01,white,1.2);
  for(const x of [.34,.38])m.block(x,0,.211,.012,.05,.004,.002,black);
  for(let j=0;j<3;j++)m.block(0,.285-j*.023,.205,.139-j*.036,.009,.006,.003,chrome,1.2);
  m.drum(0,0,.25,.048,.07,-1,.75);
});
`;export{e as default};