var e=`import { product, black } from '../turntable';

export default product('wave-speaker','Bookshelf speaker','#ddded4','#d4cec1',[.22,-.52,-.03],.909,m=>{
  m.block(0,0,0,1.22,1.72,.8,.165,-1,.23);
  m.block(0,0,.4,1.15,1.64,.048,.135,0x252629,.23);
  for(const [y,r] of [[.5,.203],[-.225,.497]]){
    m.ring(0,y,.44,r,.035,-1,.76);
    m.drum(0,y,.423,r,.054,black,.31);
    m.ring(0,y,.45,r*.81,r*.101,0x2d3034,.07);
    m.ball(0,y,.45,r*.42,0x38393a,.44,r*.42,r*.19);
  }
  m.drum(.428,.568,.424,.018,.012,0xf5a435,1.3);
  m.ring(0,.39,-.408,.174,.022,0x555556,.37);
  m.drum(0,.39,-.408,.166,.022,black,.09);
  m.block(0,-.395,-.41,.462,.32,.034,.028,0x222429,.32);
  for(const side of [-1,1]){
    m.drum(side*.114,-.39,-.46,.06,.142,side>0?0xc7381b:black,.38);
    m.drum(side*.114,-.39,-.539,.037,.023,0xc69d56,.92);
  }
});
`;export{e as default};