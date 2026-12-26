/* Tachyscope. Free in any site, not for sale on its own. Licence: https://octavehonnorat-alt.github.io/tachyscope/licence.txt */
import{a as F,i as L,n as H,o as O}from"./53RWP2MC.js";var T=Math.PI*2,{sin:R,cos:w,hypot:G,PI:D}=Math,U=([m,e,r],[a,o,l])=>[e*l-r*o,r*a-m*l,m*o-e*a],C=(m,e)=>[m[0]-e[0],m[1]-e[1],m[2]-e[2]],I=m=>{let e=G(...m)||1;return[m[0]/e,m[1]/e,m[2]/e]},z=([m,e,r],[a,o,l])=>([e,r]=[e*w(a)-r*R(a),r*w(a)+e*R(a)],[m,r]=[m*w(o)+r*R(o),r*w(o)-m*R(o)],[m*w(l)-e*R(l),e*w(l)+m*R(l),r]),V=[0,0,0],Q=1316121,Z=12896204,$=16118505,B=class{constructor(e=!1){this.simple=e}simple;data=[];indices=[];space=e=>e;group(e,r,a){let o=this.space;this.space=l=>{let[v,t,c]=z(l,r);return o([e[0]+v,e[1]+t,e[2]+c])},a(),this.space=o}skin(e,r,a,o,l){let v=this.data.length/10,t=(c,f)=>this.space(l(c,f));for(let c=0;c<=o;c++)for(let f=0;f<=a;f++){let d=f/a,n=c/o,u=1e-5,g=C(t(d+u,n),t(d-u,n)),p=C(t(d,n+u),t(d,n-u));if(this.data.push(...t(d,n),...I(U(g,p)),e<0?-1:(e>>16)/255,(e>>8&255)/255,(e&255)/255,r),f<a&&c<o){let h=v+f+c*(a+1),i=h+a+1;this.indices.push(h,h+1,i,i,h+1,i+1)}}}drum(e,r,a,o,l,v,t=.35,c=56){this.group([e,r,a],V,()=>{let f=Math.min(l*.2,o*.12);this.skin(v,t,this.simple?16:c,this.simple?6:12,(d,n)=>{let u=D*F((n-.5)*1.2,-.5,.5),g=(o-f*(1-w(u)))*Math.min(1,Math.max(1e-4,12*Math.min(n,1-n)));return[g*w(T*d),g*R(T*d),F(u*2,-1,1)*(l/2-f)+f*R(u)]})})}ring(e,r,a,o,l,v,t=.9,c=1,f=80){this.skin(v,t,this.simple?28:f,this.simple?8:18,(d,n)=>[e+(o+l*w(n*T))*w(d*T),r+(o*c+l*w(n*T))*R(d*T),a+l*R(n*T)])}ball(e,r,a,o,l,v=.45,t=o,c=o,f=32){this.simple&&(f=Math.min(20,f)),this.skin(l,v,f,f/2,(d,n)=>{let u=D*(n-.5)*.99999;return[e+o*w(u)*w(d*T),r+t*R(u),a+c*w(u)*R(d*T)]})}block(e,r,a,o,l,v,t,c,f=.5){let d=Math.min(v*.24,t*.34),n=[],u=this.simple?2:6;for(let p=0;p<4;p++)for(let h=0;h<=u;h++){let i=D/2*(p+h/u);n.push([w(i),R(i),p])}let g=(p,h)=>{let i=p*n.length,P=Math.floor(i),x=i-P,s=D*F((h-.5)*1.25,-.5,.5),k=t-d*(1-w(s)),y=F(10*Math.min(h,1-h),1e-5,1),S=b=>{let[E,X,N]=n[(b+n.length)%n.length];return[((N===0||N===3?1:-1)*(o/2-t)+k*E)*y,((N<2?1:-1)*(l/2-t)+k*X)*y,0]},_=S(P),A=S(P+1);return[e+_[0]*(1-x)+A[0]*x,r+_[1]*(1-x)+A[1]*x,a+F(s*2,-1,1)*(v/2-d)+d*R(s)]};this.skin(c,f,n.length,this.simple?6:10,g)}tube(e,r,a,o,l=120){this.skin(a,o,this.simple?Math.min(l,80):l,this.simple?10:20,(v,t)=>{let c=e(v),f=I(C(e(v+1e-4),e(v-1e-4))),d=I(U(f,[0,0,1])),n=U(f,d);return c.map((u,g)=>u+r*(w(T*t)*d[g]+R(T*t)*n[g]))})}},W=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 paint;
uniform vec3 pose;
uniform vec2 size;
uniform vec3 finish;
out vec3 N,P,C,local;
flat out float metal;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 spin(vec3 p){
  p.yz=rot(pose.x)*p.yz;
  p.zx=rot(pose.y)*p.zx;
  p.xy=rot(pose.z)*p.xy;
  return p;
}
void main(){
  local=point; P=spin(point); N=spin(normal);
  C=paint.r<0.?finish:paint.rgb; metal=paint.a;
  gl_Position=vec4(P.xy*size,-P.z*.34,1.-P.z*.18);
}`,Y=`#version 300 es
precision highp float;
in vec3 P,C,N,local;
flat in float metal;
out vec4 outColor;
uniform highp sampler2D depth;
uniform vec2 size;
uniform vec2 frame;
// Reconstruct the camera-space surface in front of this pixel. Short-radius
// occlusion gives the metal rims, controls and inset lenses contact shadows.
float occlusion(vec3 n){
  float occ=0.;
  float spin=fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.56984)))*6.283;
  vec2 dir=vec2(cos(spin),sin(spin));
  for(int i=0;i<16;i++){
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    float f=(float(i)+1.)*.0625;
    vec2 uv=gl_FragCoord.xy/frame+dir*(.002+.058*f*f)*size;
    float q=.5-texture(depth,uv).r;
    float z=q/(.17+.18*q);
    vec3 other=vec3((uv*2.-1.)*(1.-.18*z)/size,z);
    vec3 d=other-P;
    float l=length(d);
    occ+=max(0.,dot(d,n)/max(.0001,l)-.065)*(1.-smoothstep(.01,.21,l));
  }
  return 1.-min(.73,occ*.121);
}
float rect(vec2 p,vec2 span,float blur){
  vec2 d=abs(p)-span;
  return 1.-smoothstep(-blur,blur,max(d.x,d.y));
}
// A continuous studio panorama, with two broad flags, ceiling panels and
// narrow strip lights at the edges. Broaden the reflections on satin finishes.
vec3 lightBox(vec3 r,float blur){
  float k=blur+.008;
  vec3 env=vec3(.075,.078,.09)+.38*smoothstep(-.45,1.,r.y);
  env+=vec3(.66,.7,.78)*smoothstep(.26,.97,-r.y);
  env+=vec3(.8,.87,1.)*rect(vec2(r.x+.34*r.y-.87,r.y),vec2(.105,.74),k);
  env+=vec3(1.,.98,.92)*rect(vec2(r.x-.2*r.y+.64,r.y-.33),vec2(.18,.56),k);
  env+=vec3(1.05)*rect(vec2(r.y+.14*r.x-.84,r.x),vec2(.08,.56),k);
  env+=vec3(.5,.55,.64)*rect(vec2(r.y+.29,r.x),vec2(.032,.72),k*.54);
  env*=1.-.78*rect(vec2(r.x+.56*r.y+.2,r.y),vec2(.23,.82),k);
  return env;
}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.00584))));}
void main(){
  vec3 v=normalize(vec3(0.,0.,5.56)-P), n=normalize(N);
  if(dot(n,v)<0.)n=-n;
  float m=metal, grain=hash(gl_FragCoord.xy)-.5;
  float ao=occlusion(n);
  vec3 base=C;
  if(m==3.||m==4.){
    vec2 uv=(local.xy+local.z*vec2(.47,.32))*127.;
    vec2 w=sin(uv*6.283)*max(vec2(0),1.-fwidth(uv));
    base*=1.+.21*w.x*w.y+.32*grain;
    n=normalize(n+vec3(w*.055,0.));
    m=.01;
  }
  vec3 r=reflect(-v,n);
  float rim=pow(clamp(1.-dot(v,n),0.,1.),4.);
  vec3 key=normalize(vec3(-.69,.88,.52));
  float lambert=max(0.,dot(n,key));
  float light=.29+.75*lambert+.13*n.y+.18*max(0.,dot(n,normalize(vec3(.94,.15,.4))));
  vec3 env=lightBox(r,(1.-clamp(m,0.,1.))*.39);
  float sheen=pow(max(0.,dot(r,key)),18.+m*30.);
  vec3 c=base*light;
  vec3 satin=base*(.34+.31*light+.66*env)+.1*env;
  vec3 mirror=base*(.14+.92*env)+.07*env;
  c=mix(c,satin,smoothstep(.04,.67,m));
  c=mix(c,mirror,smoothstep(.66,1.,m));
  c+=sheen*(.045+.37*m)+(.07+rim*.58)*env+rim*vec3(.11,.12,.15);
  if(m==2.){
    // Multi-coated optical glass, cool edge and warm secondary reflections.
    c=base*.54+env*vec3(.074,.106,.23)+rim*vec3(.24,.26,.4);
    c+=vec3(.26,.58,.86)*pow(max(0.,dot(r,key)),20.);
    c+=vec3(.42,.09,.19)*pow(max(0.,dot(r,normalize(vec3(.34,-.6,.6)))),11.);
  }
  if(metal==3.) c*=.81;
  if(m==5.){
    vec2 uv=local.xy;
    float radius=length((uv-vec2(.32,-.71))*vec2(.9,1.));
    float glow=exp(-19.*abs(radius-.91));
    float sweep=pow(.5+.5*cos(radius*24.),4.);
    c=mix(vec3(.022,.035,.07),vec3(.16,.27,.54),sweep);
    c+=vec3(.34,.82,1.)*glow+vec3(.37,.2,.26)*exp(-9.*abs(radius-1.11));
    c+=.12*env;
  }
  if(m==7.){
    vec2 p=local.xy;
    float angle=atan(p.y,p.x);
    c=C*(.52+.4*cos(2.*angle+r.x*2.))+.07*env;
    c+=.017*sin(130.*angle)+.024*sin(length(p)*670.);
  }
  c*=ao;
  if(m>1.1&&m<1.6)c=C;
  // Roll off bright metal instead of clipping the highlights to white.
  vec3 excess=max(vec3(0.),c-.78);
  c=min(c,vec3(.78))+.22*(1.-exp(-excess/.22));
  outColor=vec4(c+grain*.015,1.);
}`;function j(){let m=document.createElement("canvas"),e=m.getContext("webgl2",{alpha:!0,antialias:!0});if(!e)return null;m.addEventListener("webglcontextlost",()=>{M=void 0});let r=e.createProgram();for(let[i,P]of[[e.VERTEX_SHADER,W],[e.FRAGMENT_SHADER,Y]]){let x=e.createShader(i);if(e.shaderSource(x,P),e.compileShader(x),!e.getShaderParameter(x,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(x)||"Shader failed");e.attachShader(r,x)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)||"Link failed");e.useProgram(r),e.enable(e.DEPTH_TEST);let a=e.createFramebuffer(),o=e.createTexture();e.bindTexture(e.TEXTURE_2D,o);for(let i of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,i,e.NEAREST);for(let i of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,i,e.CLAMP_TO_EDGE);let l=e.getUniformLocation(r,"frame"),v=e.createProgram(),t=e.getAttachedShaders(r).find(i=>e.getShaderParameter(i,e.SHADER_TYPE)===e.VERTEX_SHADER),c=e.createShader(e.FRAGMENT_SHADER);e.shaderSource(c,`#version 300 es
precision highp float;void main(){}`),e.compileShader(c),e.attachShader(v,t),e.attachShader(v,c),e.linkProgram(v),e.deleteShader(c);for(let i of e.getAttachedShaders(r))e.deleteShader(i);let f=e.getUniformLocation(v,"pose"),d=e.getUniformLocation(v,"size"),n=0,u=0,g=e.getUniformLocation(r,"pose"),p=e.getUniformLocation(r,"size"),h=e.getUniformLocation(r,"finish");return i=>{let P=e.createVertexArray(),x=e.createBuffer(),s=e.createBuffer();e.bindVertexArray(P),e.bindBuffer(e.ARRAY_BUFFER,x),e.bufferData(e.ARRAY_BUFFER,new Float32Array(i.data),e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,s),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint32Array(i.indices),e.STATIC_DRAW);for(let y=0;y<3;y++)e.enableVertexAttribArray(y),e.vertexAttribPointer(y,y===2?4:3,e.FLOAT,!1,40,12*y);let k=i.indices.length;return{draw(y,S,_,A){let{width:b,height:E}=y.canvas;!b||!E||((m.width!==b||m.height!==E)&&(m.width=b,m.height=E),e.viewport(0,0,b,E),e.bindVertexArray(P),e.bindFramebuffer(e.FRAMEBUFFER,a),(n!==b||u!==E)&&(e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,b,E,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),n=b,u=E),e.useProgram(v),e.uniform3fv(f,S),e.uniform2f(d,A*Math.min(b,E)/b,A*Math.min(b,E)/E),e.clear(e.DEPTH_BUFFER_BIT),e.drawElements(e.TRIANGLES,k,e.UNSIGNED_INT,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(r),e.uniform2f(l,b,E),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.bindVertexArray(P),e.uniform3fv(g,S),e.uniform3f(h,(_>>16)/255,(_>>8&255)/255,(_&255)/255),e.uniform2f(p,A*Math.min(b,E)/b,A*Math.min(b,E)/E),e.drawElements(e.TRIANGLES,k,e.UNSIGNED_INT,0),y.clearRect(0,0,b,E),y.drawImage(m,0,0))},dispose(){e.deleteVertexArray(P),e.deleteBuffer(s),e.deleteBuffer(x)}}}}var M;function q(m){let{data:e,indices:r}=m;return{draw(a,o,l,v){let{width:t,height:c}=a.canvas,f=[];a.clearRect(0,0,t,c);for(let n=0;n<e.length;n+=10){let[u,g,p]=z([e[n],e[n+1],e[n+2]],o),h=.5*Math.min(t,c)*v/(1-.18*p);f.push([t/2+u*h,c/2-g*h,p])}let d=[];for(let n=0;n<r.length;n+=3){let u=f[r[n]],g=f[r[n+1]],p=f[r[n+2]];d.push({z:u[2]+g[2]+p[2],i:n,a:u,b:g,p})}for(let{a:n,b:u,p:g,i:p}of d.sort((h,i)=>h.z-i.z)){let h=r[p]*10,i=z([e[h+3],e[h+4],e[h+5]],o),P=.51+.55*Math.abs(-i[0]*.5+i[1]*.72+i[2]*.49),x=e[h+6]<0?[l>>16,l>>8&255,l&255]:e.slice(h+6,h+9).map(s=>s*255);a.fillStyle=a.strokeStyle="rgb("+x.map(s=>Math.round(s*P)).join(",")+")",a.beginPath(),a.moveTo(n[0],n[1]),a.lineTo(u[0],u[1]),a.lineTo(g[0],g[1]),a.closePath(),a.fill(),a.stroke()}},dispose(){}}}var K=m=>({finish:H(m,"Finish"),angle:{...O(0,-180,180,"Starting angle","Rotate the initial view around the vertical axis.","deg"),step:1}});function ee(m,e,r,a,o,l,v){return L({id:m,kind:"object",name:e,paper:r,line:"Drag or use the arrow keys to turn. Tap or press Enter to spin. Home resets the view.",sample:'<button type="button" aria-label="Rotate '+e+'" aria-keyshortcuts="ArrowLeft ArrowRight Home"></button>',params:K(a),setup(t){t.room(208,208),t.css("&{display:block;background:none;padding:0;cursor:grab;touch-action:pan-y}&:active{cursor:grabbing}& canvas{width:100%;height:100%;display:block}");let c=t.art("<canvas></canvas>"),f=c.getContext("2d"),d=()=>{M===void 0&&(M=j());let s=new B(!M);return v(s),M?M(s):q(s)},n=d(),u=M;t.onDispose(()=>n.dispose());let g=t.spring(o[0],100,18),p=t.spring(o[1],80,15),h=0,i=o[1],P=!1;t.on("pointerdown",s=>{t.el.hasPointerCapture(s.pointerId)||!s.isTrusted||t.el.setPointerCapture(s.pointerId)}),t.press(s=>{s==="down"&&(h=t.x,i=p.x,P=!1),s==="move"&&(t.down?(P||=Math.abs(t.x-h)>.04,t.to(p,i+(t.x-h)*2.3)):t.to(p,i+t.x*.31),t.to(g,o[0]+t.y*.24)),s==="up"&&(i=p.target),s==="out"&&(t.to(g,o[0]),t.to(p,i))}),t.on("click",s=>{(!P||!s.detail)&&(i+=t.calm?T/4:T,t.to(p,i)),P=!1}),t.on("keydown",s=>{if(s.key==="Home")i=o[1],t.to(g,o[0]),i+=T*Math.round((p.x-i)/T);else if(s.key==="ArrowLeft"||s.key==="ArrowRight")i+=(s.key==="ArrowLeft"?-1:1)*T/12;else return;s.preventDefault(),t.to(p,i)});let x="";t.loop(()=>{u!==M&&(n.dispose(),n=d(),u=M,x="");let s=!g.resting||!p.resting,k=s?1:t.el.getBoundingClientRect().width/Math.max(1,t.w),y=s?1.2:Math.min(2,Math.max(1.7,devicePixelRatio||1)),S=Math.min(k*y,(s?480:1400)/Math.max(1,t.w,t.h)),_=Math.round(t.w*S),A=Math.round(t.h*S),b=[g.x,p.x+t.p.angle*T/360,o[2]],E=[_,A,...b,t.p.finish].join("/");E!==x&&(x=E,(c.width!==_||c.height!==A)&&(c.width=_,c.height=A),n.draw(f,b,parseInt(t.p.finish.slice(1),16),l))})}})}export{T as a,Q as b,Z as c,$ as d,ee as e};
