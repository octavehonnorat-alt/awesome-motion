// Vector artwork is local to each template. No fonts, screenshots or remote images.
const repeat=(n:number,make:(i:number)=>string)=>Array.from({length:n},(_,i)=>make(i)).join('');
const svg=(body:string,w=480,h=420)=>`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" ${w===1000?'preserveAspectRatio="xMaxYMid slice"':''} viewBox="0 0 ${w} ${h}" width="100%" height="100%" fill="currentColor" font-family="Arial,sans-serif">${body}</svg>`;
const text=(x:number,y:number,copy:string,size=14,color='currentColor',weight=500)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}">${copy}</text>`;
const rect=(x:number,y:number,w:number,h:number,fill:string,r=0,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}" stroke="${stroke}"/>`;
const circle=(x:number,y:number,r:number,fill:string)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const line=(d:string,c:string,w=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const gradient=(id:string,a:string,b:string)=>`<linearGradient id="${id}" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const move=(contents:string)=>`<g class="edition-lift">${contents}</g>`;
const colors=['#8477ff','#f1755f','#3db482','#ecbb41','#609ceb'];
const avatar=(x:number,y:number,i:number)=>circle(x,y,15,colors[i%5])+circle(x,y-4,5,'#fff')+line(`M${x-7} ${y+8}q7 -10 14 0`,'#fff',5);
const bars=(n:number,x:number,y:number,w:number,c:string)=>repeat(n,i=>{
  const h=12+Math.abs(Math.sin(i*17)+Math.sin(i*.27)*2)*21;
  return rect(x+i*w,y-h/2,w*.56,h,c,2);
});
const chart=(x:number,y:number,c:string,stress=false)=>{
  const d=Array.from({length:74},(_,i)=>{
    const a=stress?Math.sin(i/7)*12+Math.sin(i*3)*6-77*Math.exp(-((i-42)**2)/14):Math.sin(i/4)*9-i*1.36+Math.sin(i*7)*4;
    return (i?'L':'M')+(x+i*5)+' '+(y+a);
  }).join(' ');
  return `<path d="${d} V${y+24} H${x} Z" fill="${c}" opacity=".11"/>`+line(d,c,3);
};
const titlebar=(title:string)=>repeat(3,i=>circle(53+i*14,71,4,'#61667d'))+text(119,76,title,13,'#b3b8c5');
const black='#17191f';
const software: Record<string,()=>string>={
  'ledger-flow':()=>svg(
    gradient('flow','#4933b7','#8d7bff')+
    `<g transform="rotate(-6 235 220)">`+rect(27,61,420,290,'white',14,'#ebeefb')+
    text(55,99,'Net volume',15,'#596887',600)+text(55,148,'$48,204.92',37,'#172a4a',700)+
    rect(269,121,75,27,'#d7f9ec',13)+text(279,140,'↗ 24.7%',14,'#147359',700)+
    repeat(4,i=>line('M55 '+(183+i*36)+'h365','#e9edfa'))+chart(54,277,'#6851ed')+
    text(54,328,'1 Jun',12)+text(369,328,'30 Jun',12)+'</g>'+
    move(rect(253,242,216,131,'url(#flow)',14)+text(272,277,'F /',23,'white',800)+text(273,350,'••••    4286',17,'#ffffff')+
    circle(423,341,13,'#ffb355')+circle(439,341,13,'#ff875fe0'))),
  'drift-ops':()=>svg(
    rect(17,45,446,334,'#15161e',14,'#363843')+titlebar('Project  /  Mobile client')+
    text(45,133,'Release cycle',25,'#eff0fc',600)+
    rect(350,110,84,29,'#5d56cf',7)+text(361,130,'+  New issue',12,'#fff')+
    repeat(5,i=>line('M18 '+(156+i*40)+'h444','#2d2f3d')+
    circle(50,177+i*40,6,colors[i])+text(69,182+i*40,'UX–'+(312-i),12,'#8e93a6')+
    text(134,182+i*40,['Refine navigation','Keyboard shortcuts','Onboarding flow','Update color tokens','Ship mobile beta'][i],14,'#e6e8f4',500)+
    avatar(410,177+i*40,i))),
  'sound-index':()=>svg(
    gradient('tempo','#12533f','#112517')+rect(72,10,336,400,'url(#tempo)',25)+rect(115,38,250,226,'#99fe59',5)+
    repeat(25,i=>`<ellipse cx="240" cy="151" rx="${104-i*3.86}" ry="102" transform="rotate(${i*5.7} 240 151)" fill="none" stroke="#181c1c" stroke-width="2"/>`)+
    text(113,299,'Slow orbit',22,'#fff',700)+text(114,320,'Alba Avenue',14,'#afc4bb')+
    bars(48,113,364,4.1,'#a8ff63')+circle(348,359,23,'#fff')+'<path d="M342 348l17 11-17 11z" fill="#121712"/>'),
  'paper-trail':()=>svg(
    `<g transform="rotate(-8 231 204)">`+rect(66,37,320,344,'#f1eada',6,'#a89f90')+'</g>'+
    rect(92,33,309,340,'#fff',6,'#1b1b19')+text(124,92,'✳',45,black)+text(124,140,'Field notes',35,black,700)+
    rect(123,158,231,3,black)+repeat(4,i=>rect(127,192+i*37,16,16,i<2?black:'white',3,black)+
    (i<2?line('M130 '+(200+i*37)+'l4 4 6-7','white',2):'')+
    text(157,205+i*37,['Collect references','Interview the team','Draft the essay','Send to editor'][i],16,black))+
    move('<g transform="rotate(8 380 265)">'+rect(315,224,132,110,'#ffdc62',2)+text(328,263,'Try a new',18,black,700)+text(328,287,'opening!',18,black,700)+'</g>')),
  'prism-deploy':()=>svg(
    repeat(20,i=>line(`M10 ${160+i*11}L244 ${12+i*11}L466 ${160+i*11}`,'#35353a'))+
    rect(29,91,421,233,'#101012',8,'#56565d')+titlebar('')+
    text(51,134,'$  prism deploy --prod',19,'white',600)+
    ['Collecting files','Building application','Deploying to 32 regions'].map((s,i)=>text(51,175+i*29,'✓',17,'#73f6b6')+text(75,175+i*29,s,16,'#a8a8b1')).join('')+
    rect(51,266,371,34,'#1d2823',6)+circle(69,283,4,'#67f9ab')+text(83,288,'Production is live',14,'#aaffc8')),
  peers:()=>svg(
    rect(48,45,361,326,'#fff',14,'#e7d8f6')+text(74,82,'#   studio',22,'#311339',700)+line('M49 103H409','#e2dfed')+
    repeat(3,i=>avatar(89,138+i*66,i)+text(120,134+i*66,['Ari','Milo','Nina'][i],15,black,700)+
    text(120,155+i*66,['Ready to share the new icons?','Just uploaded the full set.','Love those shapes!'][i],14,'#56515f'))+
    rect(72,314,310,36,'#f8f6fa',7,'#e1dbea')+text(85,337,'+    Write a message…',13,'#82748b')+
    move(rect(295,221,167,63,'#501966',13)+text(312,261,'✴  ◉  ◈  ↗',27,'#f9db8a'))),
  switchboard:()=>svg(
    repeat(14,i=>repeat(13,j=>circle(25+i*33,16+j*32,1.3,'#ccc6bc')))+
    line('M159 86V200H317V330','#fa5f23',3)+
    repeat(3,i=>{
      const x=35+i*84,y=50+i*115;
      return rect(x,y,231,75,'#ffffff',12,'#d7d0c3')+rect(x+15,y+15,45,45,['#fe6430','#12a571','#634afa'][i],10)+
      text(x+26,y+44,['≡','▦','↗'][i],25,'white',700)+text(x+74,y+29,'0'+(i+1),11,'#746860',600)+
      text(x+74,y+50,['New form entry','Insert a row','Notify the team'][i],16,black,700);
    })),
  'tally-card':()=>svg(
    gradient('vault','#7053f0','#111438')+gradient('ice','#f7faff','#b5b4ff')+
    '<g transform="rotate(13 273 132)">'+rect(90,51,349,213,'url(#ice)',18)+text(112,95,'Vault',27,'#232040',700)+
    circle(392,95,21,'#282750')+'</g>'+
    move('<g transform="rotate(-14 210 253)">'+rect(29,133,355,218,'url(#vault)',22)+text(55,185,'Vault',29,'white',700)+
    repeat(16,i=>line('M'+(141+i*7)+' 133 q-91 124 78 218','#ffffff39'))+rect(57,213,50,37,'#eee0bc',7)+
    text(53,323,'A. RIVERA',15,'#fff',600)+text(295,320,'4823',19,'#fff',600)+'</g>')),
  'hue-kit':()=>svg(
    rect(40,23,400,374,'#fffdfa',17,'#17171b')+line('M40 65h400',black)+repeat(3,i=>circle(62+i*17,44,5,colors[i]))+
    rect(112,101,246,247,'none',0,'#5277fc')+rect(130,123,105,104,'#fd6048',54)+rect(235,123,105,104,'#6a56ef')+
    '<path d="M130 332L235 227V332Z" fill="#f3c646"/><path d="M235 227H340A105 105 0 0 1 235 332Z" fill="#0faa80"/>'+
    repeat(4,i=>rect(i%2?354:108,i<2?97:344,8,8,'white',0,'#5277fc'))+
    move('<path d="M305 217l14 46 8-20 23-5z" fill="#6554fb" stroke="white" stroke-width="2"/>'+rect(335,251,79,31,'#6554fb',7)+text(350,271,'Mika',14,'white',700))),
  'nimbus-data':()=>svg(
    rect(20,46,440,327,'#141e33',14,'#364767')+text(56,94,'Response time',18,'#dce4f9',600)+text(56,150,'34 ms',42,'#fff',600)+
    text(302,96,'LAST 6 HOURS',12,'#8190a7')+
    repeat(5,i=>line('M56 '+(182+i*33)+'h365','#34455c'))+chart(56,287,'#50e7ee',true)+
    line('M266 162V311','#97c8f4')+circle(266,208,6,'#58f1ff')+
    move(rect(281,173,110,48,'#ecf8ff',8)+text(296,203,'143.8 ms',16,'#12182c',700))+
    text(56,348,'06:00',13,'#a5bacf')+text(382,348,'12:00',13,'#a5bacf')),
  'loop-day':()=>svg(
    rect(18,34,444,350,'white',18,'#d8e2f5')+text(46,84,'June 16 – 20',23,'#183365',700)+
    repeat(5,i=>text(62+79*i,130,['MON','TUE','WED','THU','FRI'][i],12,'#6382a2',700)+line('M'+(43+i*79)+' 144v209','#d8e2f5'))+
    repeat(7,i=>line('M43 '+(144+i*35)+'h395','#d8e2f5'))+
    repeat(8,i=>rect(49+i%5*79,[151,185,151,226,180,254,296,235][i],68,i%3?58:88,colors[i%5],7)+text(55+i%5*79,[171,205,171,246,200,274,316,255][i],['Brief','Review','Focus','Sync','Design','Call','Lunch','Read'][i],12,'#fff',700))+
    line('M42 220H435','#ec5344',2)+circle(43,220,4,'#ec5344')),
  'lumen-ai':()=>svg(rect(18,20,444,134,'#ffffff',18,'#d0dfd9')+text(45,64,'Summarize the project notes…',18,'#495f56')+
    text(43,126,'+    Notes    /    Design',14,'#495f56')+circle(421,113,20,'#183c2b')+text(414,120,'↑',22,'#fff',700),480,170),
};
const editorial: Record<string,()=>string>={
  'pace-club':()=>svg(
    repeat(18,i=>`<ellipse cx="237" cy="210" rx="${245-i*8}" ry="${190-i*6}" stroke="#161515" stroke-width="2" fill="none" transform="rotate(-35 237 210)"/>`)+
    // A sprinter in the flight phase, leaning into the bend.
    '<g transform="skewX(-11) translate(49 0)" fill="#fff5d8">'+circle(304,85,25,'#fff5d8')+
    '<path d="M259 103Q278 92 286 119L237 211 215 240 175 220 205 150Z"/>'+
    line('M245 129L176 131 120 175M262 133L303 176 361 121','#fff5d8',22)+
    line('M211 220L295 242 318 344M199 215L124 277 42 243','#fff5d8',33)+
    line('M319 348L361 355M42 242L29 271','#fff5d8',20)+'</g>'),
  isola:()=>svg(
    gradient('lagoon','#4996ad','#cce6cd')+gradient('sky','#89c7d0','#f8dbbd')+rect(0,0,1000,510,'url(#sky)')+circle(767,135,75,'#fff0c8')+
    '<path d="M0 323V200L93 161 159 203 201 201 351 266 529 288 692 252 804 267 1000 185V323" fill="#69959a"/>'+
    rect(0,285,1000,225,'url(#lagoon)')+
    repeat(116,i=>line('M'+((i*967)%1064-50)+' '+(286+i*2)+'h'+(22+21*Math.sin(i)),'#fff9d582',1.8))+
    '<path fill="#185f65" d="M1000 110L900 151 824 237 795 228 688 294 1000 319Z"/>'+
    '<path fill="#0b4649" d="M1000 163L908 224 872 230 769 323 1000 377Z"/>'+
    move('<path fill="#fff6da" d="M675 230L675 360H605ZM682 285L724 353H682ZM595 367H729L712 381H620Z"/>')+
    line('M722 76q12-6 20 3q8-11 20-7M602 155q9-5 16 2q6-10 15-7','#133f41',3),1000,510),
  'offset-press':()=>svg(
    repeat(3,i=>`<g transform="rotate(${i*13-18} 240 220)">`+rect(99,39,276,345,['#104d9d','#ddd19e','#f5442f'][i],2,'#24190f')+
    (i===2?text(118,116,'OFFSET',58,'#151616',800)+text(121,149,'013    /    The street issue',15,black,600)+
    repeat(13,k=>line('M'+(118+k*13)+' 361l45-180','#191716',8)):'')+line('M110 40V383','#14141466')+'</g>')),
  'atlas-house':()=>svg(
    gradient('stone','#e1b78e','#b77950')+rect(0,0,480,520,'#a4c2c7')+circle(370,96,55,'#fffae0')+
    '<path d="M0 241L241 102 480 233V520H0" fill="#ac714c"/><path d="M0 241L241 102V520H0" fill="#f3d9b2"/>'+
    '<path d="M44 452V231L184 152V452" fill="#322c25"/><path d="M184 152V452H44Z" fill="#80513f"/>'+
    '<path d="M290 254V433H476L480 360Z" fill="#53382e"/>'+
    repeat(9,i=>rect(295+i*21,260+i*9,8,183-i*8,'#da9a6d'))+
    '<path fill="url(#stone)" d="M0 436L241 376 480 443V520H0Z"/>'+
    repeat(6,i=>rect(0,437+i*15,245+i*32,7,'#f3d5ab')),480,520),
  'lune-parfum':()=>svg(
    gradient('amber','#301609','#b26522')+gradient('lid','#090905','#39342a')+
    '<ellipse cx="254" cy="371" rx="148" ry="15" fill="#41220044"/>'+
    rect(184,40,112,96,'url(#lid)',8)+repeat(18,i=>line('M'+(188+i*6)+' 46v84','#ffffff22'))+
    rect(207,133,66,34,'url(#amber)',4)+rect(127,151,226,217,'url(#amber)',37,'#51250b')+
    rect(139,165,202,192,'#38140265',27,'#ebce9c7d')+line('M151 191V330','#ffddaa75',3)+
    rect(127,207,226,115,'#f6ead7')+text(148,246,'L U N E',24,'#34251a',500)+line('M149 259H330','#402d22')+
    text(149,280,'BOIS DE NUIT',11)+text(149,302,'EAU DE PARFUM     50 ML',9)),
  'form-athletics':()=>svg(
    repeat(9,i=>line('M0 '+(107+i*31)+'H448','#a1b6ff',1.2))+
    repeat(2,i=>`<g transform="translate(${i*220+130} 260)">`+circle(0,0,98,'#153ccc')+
    repeat(18,j=>line(`M0 0L${96*Math.cos(j*.349)} ${96*Math.sin(j*.349)}`,'#7494ff',1.2))+
    '<circle r="98" stroke="#fff9d7" stroke-width="12" fill="none"/></g>')+
    line('M130 260L203 139 316 147 350 260M130 260H234L198 123M234 260L316 147 304 108H348Q377 108 346 144M170 123H220','#fff9d7',11)+
    circle(234,260,28,'#ff6435')+line('M222 237L251 286h24',black,6)),
  'solstice-cinema':()=>svg(
    gradient('dusk','#21163f','#ed6c41')+rect(0,0,1000,510,'url(#dusk)')+circle(701,247,171,'#ffe196')+
    repeat(7,i=>`<path d="M0 510V${240+i*30} `+repeat(64,j=>`L${16*j} ${259+i*34+32*Math.sin(i*.72+j*.14)+8*Math.cos(j*.8)} `)+`V510Z" fill="${['#ca5e45','#ac4340','#8c3946','#5b2946','#382141','#221635','#140f24'][i]}"/>`)+
    repeat(80,i=>circle(i*177%996,i*39%182,1.1,'#fff4c387')),1000,510),
  'atelier-pli':()=>svg(
    gradient('pleat','#251d19','#d3c4aa')+
    repeat(42,i=>{
      const x=35+i*9.5, y=62+24*Math.sin(i*.2);
      return `<path d="M${x} ${y}q-84 81 0 157t0 162l10 -2q85-85 0-162t0-157Z" fill="url(#pleat)"/>`;
    })),
  'transit-type':()=>svg(repeat(12,i=>`<g transform="rotate(${-35+i*4} 231 209)">`+
    text(105,294,'Aa',204,i===11?'#111':'#ffdf32',900).replace('<text','<text stroke="black" stroke-width="2"')+'</g>')),
};
export function artwork(id:string) {
  return (software[id]??editorial[id])?.();
}
