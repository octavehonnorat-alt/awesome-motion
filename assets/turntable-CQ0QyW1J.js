import{a as e}from"./shared-so0bFxZU.js";import{i as t,n,r}from"./element-BW9-84mf.js";var i=Math.PI*2,{sin:a,cos:o,hypot:s,PI:c}=Math,l=([e,t,n],[r,i,a])=>[t*a-n*i,n*r-e*a,e*i-t*r],u=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=e=>{let t=s(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},f=([e,t,n],[r,i,s])=>([t,n]=[t*o(r)-n*a(r),n*o(r)+t*a(r)],[e,n]=[e*o(i)+n*a(i),n*o(i)-e*a(i)],[e*o(s)-t*a(s),t*o(s)+e*a(s),n]),p=[0,0,0],m=1316121,h=0xc4c7cc,g=0xf5f2e9,_=class{simple;constructor(e=!1){this.simple=e}data=[];indices=[];space=e=>e;group(e,t,n){let r=this.space;this.space=n=>{let[i,a,o]=f(n,t);return r([e[0]+i,e[1]+a,e[2]+o])},n(),this.space=r}skin(e,t,n,r,i){let a=this.data.length/10,o=(e,t)=>this.space(i(e,t));for(let i=0;i<=r;i++)for(let s=0;s<=n;s++){let c=s/n,f=i/r,p=1e-5,m=u(o(c+p,f),o(c-p,f)),h=u(o(c,f+p),o(c,f-p));if(this.data.push(...o(c,f),...d(l(m,h)),e<0?-1:(e>>16)/255,(e>>8&255)/255,(e&255)/255,t),s<n&&i<r){let e=a+s+i*(n+1),t=e+n+1;this.indices.push(e,e+1,t,t,e+1,t+1)}}}drum(t,n,r,s,l,u,d=.35,f=56){this.group([t,n,r],p,()=>{let t=Math.min(l*.2,s*.12);this.skin(u,d,this.simple?16:f,this.simple?6:12,(n,r)=>{let u=c*e((r-.5)*1.2,-.5,.5),d=(s-t*(1-o(u)))*Math.min(1,Math.max(1e-4,12*Math.min(r,1-r)));return[d*o(i*n),d*a(i*n),e(u*2,-1,1)*(l/2-t)+t*a(u)]})})}ring(e,t,n,r,s,c,l=.9,u=1,d=80){this.skin(c,l,this.simple?28:d,this.simple?8:18,(c,l)=>[e+(r+s*o(l*i))*o(c*i),t+(r*u+s*o(l*i))*a(c*i),n+s*a(l*i)])}ball(e,t,n,r,s,l=.45,u=r,d=r,f=32){this.simple&&(f=Math.min(20,f)),this.skin(s,l,f,f/2,(s,l)=>{let f=c*(l-.5)*.99999;return[e+r*o(f)*o(s*i),t+u*a(f),n+d*o(f)*a(s*i)]})}block(t,n,r,i,s,l,u,d,f=.5){let p=Math.min(l*.24,u*.34),m=[],h=this.simple?2:6;for(let e=0;e<4;e++)for(let t=0;t<=h;t++){let n=c/2*(e+t/h);m.push([o(n),a(n),e])}this.skin(d,f,m.length,this.simple?6:10,(d,f)=>{let h=d*m.length,g=Math.floor(h),_=h-g,v=c*e((f-.5)*1.25,-.5,.5),y=u-p*(1-o(v)),b=e(10*Math.min(f,1-f),1e-5,1),x=e=>{let[t,n,r]=m[(e+m.length)%m.length];return[((r===0||r===3?1:-1)*(i/2-u)+y*t)*b,((r<2?1:-1)*(s/2-u)+y*n)*b,0]},S=x(g),C=x(g+1);return[t+S[0]*(1-_)+C[0]*_,n+S[1]*(1-_)+C[1]*_,r+e(v*2,-1,1)*(l/2-p)+p*a(v)]})}tube(e,t,n,r,s=120){this.skin(n,r,this.simple?Math.min(s,80):s,this.simple?10:20,(n,r)=>{let s=e(n),c=d(u(e(n+1e-4),e(n-1e-4))),f=d(l(c,[0,0,1])),p=l(c,f);return s.map((e,n)=>e+t*(o(i*r)*f[n]+a(i*r)*p[n]))})}},v=`#version 300 es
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
}`,y=`#version 300 es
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
}`,b,x=e=>({finish:n(e,`Finish`),angle:{...t(0,-180,180,`Starting angle`,`Rotate the initial view around the vertical axis.`,`deg`),step:1}});function S(e,t,n,a,o,s,c){return r({id:e,kind:`object`,name:t,paper:n,line:`Drag or use the arrow keys to turn. Tap or press Enter to spin. Home resets the view.`,sample:`<button type="button" aria-label="Rotate `+t+`" aria-keyshortcuts="ArrowLeft ArrowRight Home"></button>`,params:x(a),setup(e){e.room(208,208),e.css(`&{display:block;background:none;padding:0;cursor:grab;touch-action:pan-y}&:active{cursor:grabbing}& canvas{width:100%;height:100%;display:block}`);let t=e.art(`<canvas></canvas>`),n=t.getContext(`2d`),r=()=>{b===void 0&&(b=function(){let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{alpha:!0,antialias:!0});if(!t)return null;e.addEventListener(`webglcontextlost`,()=>{b=void 0});let n=t.createProgram();for(let[e,r]of[[t.VERTEX_SHADER,v],[t.FRAGMENT_SHADER,y]]){let i=t.createShader(e);if(t.shaderSource(i,r),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(i)||`Shader failed`);t.attachShader(n,i)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw Error(t.getProgramInfoLog(n)||`Link failed`);t.useProgram(n),t.enable(t.DEPTH_TEST);let r=t.createFramebuffer(),i=t.createTexture();t.bindTexture(t.TEXTURE_2D,i);for(let e of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,e,t.NEAREST);for(let e of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,e,t.CLAMP_TO_EDGE);let a=t.getUniformLocation(n,`frame`),o=t.createProgram(),s=t.getAttachedShaders(n).find(e=>t.getShaderParameter(e,t.SHADER_TYPE)===t.VERTEX_SHADER),c=t.createShader(t.FRAGMENT_SHADER);t.shaderSource(c,`#version 300 es
precision highp float;void main(){}`),t.compileShader(c),t.attachShader(o,s),t.attachShader(o,c),t.linkProgram(o),t.deleteShader(c);for(let e of t.getAttachedShaders(n))t.deleteShader(e);let l=t.getUniformLocation(o,`pose`),u=t.getUniformLocation(o,`size`),d=0,f=0,p=t.getUniformLocation(n,`pose`),m=t.getUniformLocation(n,`size`),h=t.getUniformLocation(n,`finish`);return s=>{let c=t.createVertexArray(),g=t.createBuffer(),_=t.createBuffer();t.bindVertexArray(c),t.bindBuffer(t.ARRAY_BUFFER,g),t.bufferData(t.ARRAY_BUFFER,new Float32Array(s.data),t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,_),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint32Array(s.indices),t.STATIC_DRAW);for(let e=0;e<3;e++)t.enableVertexAttribArray(e),t.vertexAttribPointer(e,e===2?4:3,t.FLOAT,!1,40,12*e);let v=s.indices.length;return{draw(s,g,_,y){let{width:b,height:x}=s.canvas;b&&x&&((e.width!==b||e.height!==x)&&(e.width=b,e.height=x),t.viewport(0,0,b,x),t.bindVertexArray(c),t.bindFramebuffer(t.FRAMEBUFFER,r),(d!==b||f!==x)&&(t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,b,x,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,i,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),d=b,f=x),t.useProgram(o),t.uniform3fv(l,g),t.uniform2f(u,y*Math.min(b,x)/b,y*Math.min(b,x)/x),t.clear(t.DEPTH_BUFFER_BIT),t.drawElements(t.TRIANGLES,v,t.UNSIGNED_INT,0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.useProgram(n),t.uniform2f(a,b,x),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.bindVertexArray(c),t.uniform3fv(p,g),t.uniform3f(h,(_>>16)/255,(_>>8&255)/255,(_&255)/255),t.uniform2f(m,y*Math.min(b,x)/b,y*Math.min(b,x)/x),t.drawElements(t.TRIANGLES,v,t.UNSIGNED_INT,0),s.clearRect(0,0,b,x),s.drawImage(e,0,0))},dispose(){t.deleteVertexArray(c),t.deleteBuffer(_),t.deleteBuffer(g)}}}}());let e=new _(!b);return c(e),b?b(e):function(e){let{data:t,indices:n}=e;return{draw(e,r,i,a){let{width:o,height:s}=e.canvas,c=[];e.clearRect(0,0,o,s);for(let e=0;e<t.length;e+=10){let[n,i,l]=f([t[e],t[e+1],t[e+2]],r),u=.5*Math.min(o,s)*a/(1-.18*l);c.push([o/2+n*u,s/2-i*u,l])}let l=[];for(let e=0;e<n.length;e+=3){let t=c[n[e]],r=c[n[e+1]],i=c[n[e+2]];l.push({z:t[2]+r[2]+i[2],i:e,a:t,b:r,p:i})}for(let{a,b:o,p:s,i:c}of l.sort((e,t)=>e.z-t.z)){let l=n[c]*10,u=f([t[l+3],t[l+4],t[l+5]],r),d=.51+.55*Math.abs(-u[0]*.5+u[1]*.72+u[2]*.49);e.fillStyle=e.strokeStyle=`rgb(`+(t[l+6]<0?[i>>16,i>>8&255,i&255]:t.slice(l+6,l+9).map(e=>e*255)).map(e=>Math.round(e*d)).join(`,`)+`)`,e.beginPath(),e.moveTo(a[0],a[1]),e.lineTo(o[0],o[1]),e.lineTo(s[0],s[1]),e.closePath(),e.fill(),e.stroke()}},dispose(){}}}(e)},a=r(),l=b;e.onDispose(()=>a.dispose());let u=e.spring(o[0],100,18),d=e.spring(o[1],80,15),p=0,m=o[1],h=!1;e.on(`pointerdown`,t=>{!e.el.hasPointerCapture(t.pointerId)&&t.isTrusted&&e.el.setPointerCapture(t.pointerId)}),e.press(t=>{t===`down`&&(p=e.x,m=d.x,h=!1),t===`move`&&(e.down?(h||=Math.abs(e.x-p)>.04,e.to(d,m+(e.x-p)*2.3)):e.to(d,m+e.x*.31),e.to(u,o[0]+e.y*.24)),t===`up`&&(m=d.target),t===`out`&&(e.to(u,o[0]),e.to(d,m))}),e.on(`click`,t=>{h&&t.detail||(m+=e.calm?i/4:i,e.to(d,m)),h=!1}),e.on(`keydown`,t=>{if(t.key===`Home`)m=o[1],e.to(u,o[0]),m+=i*Math.round((d.x-m)/i);else if(t.key===`ArrowLeft`||t.key===`ArrowRight`)m+=(t.key===`ArrowLeft`?-1:1)*i/12;else return;t.preventDefault(),e.to(d,m)});let g=``;e.loop(()=>{l!==b&&(a.dispose(),a=r(),l=b,g=``);let c=!u.resting||!d.resting,f=c?1:e.el.getBoundingClientRect().width/Math.max(1,e.w),p=Math.min(f*(c?1.2:Math.min(2,Math.max(1.7,devicePixelRatio||1))),(c?480:1400)/Math.max(1,e.w,e.h)),m=Math.round(e.w*p),h=Math.round(e.h*p),_=[u.x,d.x+e.p.angle*i/360,o[2]],v=[m,h,..._,e.p.finish].join(`/`);v!==g&&(g=v,(t.width!==m||t.height!==h)&&(t.width=m,t.height=h),a.draw(n,_,parseInt(e.p.finish.slice(1),16),s))})}})}export{g as a,i,h as n,S as r,m as t};