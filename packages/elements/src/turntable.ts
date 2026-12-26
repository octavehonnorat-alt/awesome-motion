// A small indexed mesh builder for the product studies. Y is up. Models use
// roughly two units across and the lens sits five units in front of the origin.
import { clamp, color, element, range } from 'tachyscope';
type Point = [number,number,number];
type Skin = (u:number, v:number) => Point;
export const tau = Math.PI*2;
const {sin,cos,hypot,PI} = Math;
const cross = ([x,y,z]:Point,[i,j,k]:Point):Point => [y*k-z*j,z*i-x*k,x*j-y*i];
const diff = (a:Point,b:Point):Point => [a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const unit = (p:Point):Point => { const m=hypot(...p)||1; return [p[0]/m,p[1]/m,p[2]/m]; };
const rotate = ([x,y,z]:Point,[a,b,c]:Point):Point => {
  [y,z]=[y*cos(a)-z*sin(a),z*cos(a)+y*sin(a)];
  [x,z]=[x*cos(b)+z*sin(b),z*cos(b)-x*sin(b)];
  return [x*cos(c)-y*sin(c),y*cos(c)+x*sin(c),z];
};
const zero:Point = [0,0,0];
export const black=0x141519, chrome=0xc4c7cc, white=0xf5f2e9;
export class Mesh {
  constructor(private simple=false) {}
  data:number[]=[];
  indices:number[]=[];
  private space = (p:Point) => p;
  group(origin:Point, rotation:Point, make:()=>void) {
    const parent=this.space;
    this.space = p => { const [x,y,z]=rotate(p,rotation); return parent([origin[0]+x,origin[1]+y,origin[2]+z]); };
    make();
    this.space=parent;
  }
  // Colour -1 is the user-adjustable finish. The remaining colours represent
  // separate physical materials such as rubber, glass or brushed aluminium.
  skin(tone:number,metal:number,nu:number,nv:number,fn:Skin) {
    const start=this.data.length/10;
    const at=(u:number,v:number) => this.space(fn(u,v));
    for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){
      const u=i/nu,v=j/nv, d=.00001;
      const du=diff(at(u+d,v),at(u-d,v)),dv=diff(at(u,v+d),at(u,v-d));
      this.data.push(...at(u,v),...unit(cross(du,dv)),tone<0?-1:(tone>>16)/255,(tone>>8&255)/255,(tone&255)/255,metal);
      if(i<nu && j<nv){
        const a=start+i+j*(nu+1), b=a+nu+1;
        this.indices.push(a,a+1,b,b,a+1,b+1);
      }
    }
  }
  // Sweep a closed, round-ended profile around the Z axis.
  drum(x:number,y:number,z:number,r:number,h:number,tone:number,metal=.35,n=56) {
    this.group([x,y,z],zero,()=>{
      const bevel=Math.min(h*.2,r*.12);
      this.skin(tone,metal,this.simple?16:n,this.simple?6:12,(u,v)=>{
        const angle=PI*clamp((v-.5)*1.2,-.5,.5), radius=(r-bevel*(1-cos(angle)))*Math.min(1,Math.max(.0001,12*Math.min(v,1-v)));
        return [radius*cos(tau*u),radius*sin(tau*u),clamp(angle*2,-1,1)*(h/2-bevel)+bevel*sin(angle)];
      });
    });
  }
  ring(x:number,y:number,z:number,r:number,t:number,tone:number,metal=.9,ratio=1,n=80){
    this.skin(tone,metal,this.simple?28:n,this.simple?8:18,(u,v)=>[x+(r+t*cos(v*tau))*cos(u*tau),y+(r*ratio+t*cos(v*tau))*sin(u*tau),z+t*sin(v*tau)]);
  }
  ball(x:number,y:number,z:number,r:number,tone:number,metal=.45,ry=r,rz=r,n=32) {
    if(this.simple) n=Math.min(20,n);
    this.skin(tone,metal,n,n/2,(u,v)=>{
      const a=PI*(v-.5)*.99999;
      return [x+r*cos(a)*cos(u*tau),y+ry*sin(a),z+rz*cos(a)*sin(u*tau)];
    });
  }
  block(x:number,y:number,z:number,w:number,h:number,d:number,r:number,tone:number,metal=.5){
    // Round the corners separately from the thin bevel along the front edge.
    const bevel=Math.min(d*.24,r*.34);
    const contour:Point[]=[], segments=this.simple?2:6;
    for (let side=0;side<4;side++) for(let i=0;i<=segments;i++){
      const a=PI/2*(side+i/segments);
      contour.push([cos(a),sin(a),side]);
    }
    const edge=(u:number,v:number):Point=>{
      const k=u*contour.length, i=Math.floor(k), f=k-i;
      const b=PI*clamp((v-.5)*1.25,-.5,.5), rad=r-bevel*(1-cos(b)), cap=clamp(10*Math.min(v,1-v),.00001,1);
      const point=(j:number):Point=>{
        const [cs,sn,side]=contour[(j+contour.length)%contour.length];
        return [((side===0||side===3?1:-1)*(w/2-r)+rad*cs)*cap,((side<2?1:-1)*(h/2-r)+rad*sn)*cap,0];
      };
      const a=point(i), e=point(i+1);
      return [x+a[0]*(1-f)+e[0]*f,y+a[1]*(1-f)+e[1]*f,z+clamp(b*2,-1,1)*(d/2-bevel)+bevel*sin(b)];
    };
    this.skin(tone,metal,contour.length,this.simple?6:10,edge);
  }
  tube(path:(t:number)=>Point,r:number,tone:number,metal:number,n=120) {
    this.skin(tone,metal,this.simple?Math.min(n,80):n,this.simple?10:20,(u,v)=>{
      const p=path(u), z=unit(diff(path(u+.0001),path(u-.0001)));
      const a=unit(cross(z,[0,0,1])), b=cross(z,a);
      return p.map((k,i)=>k+r*(cos(tau*v)*a[i]+sin(tau*v)*b[i])) as Point;
    });
  }
}

const vertex = `#version 300 es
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
}`;
const fragment = `#version 300 es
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
}`;
// A single context for the entire catalogue. Copy each frame immediately to its
// own canvas so scrolling through all the studies never hits a context limit.
function studio() {
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
  if(!gl) return null;
  // Each object keeps its last frame on a 2D canvas. Rebuild GPU buffers on
  // demand the next time it moves if the browser reclaims the shared context.
  canvas.addEventListener('webglcontextlost',()=>{device=undefined;});
  const program=gl.createProgram()!;
  for(const [kind,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const) {
    const shader=gl.createShader(kind)!;
    gl.shaderSource(shader,src); gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader) || 'Shader failed');
    gl.attachShader(program,shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program)||'Link failed');
  gl.useProgram(program); gl.enable(gl.DEPTH_TEST);
  const target=gl.createFramebuffer(),depth=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,depth);
  for(const param of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,param,gl.NEAREST);
  for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE);
  const frame=gl.getUniformLocation(program,'frame');
  // A separate minimal program renders the depth prepass. The main shader
  // samples that texture only after the framebuffer is unbound.
  const pre=gl.createProgram()!;
  const vs=gl.getAttachedShaders(program)!.find(s=>gl.getShaderParameter(s,gl.SHADER_TYPE)===gl.VERTEX_SHADER)!;
  const fs=gl.createShader(gl.FRAGMENT_SHADER)!;
  gl.shaderSource(fs,'#version 300 es\nprecision highp float;void main(){}');gl.compileShader(fs);
  gl.attachShader(pre,vs);gl.attachShader(pre,fs);gl.linkProgram(pre);gl.deleteShader(fs);
  for(const shader of gl.getAttachedShaders(program)!) gl.deleteShader(shader);
  const prePose=gl.getUniformLocation(pre,'pose'),preSize=gl.getUniformLocation(pre,'size');
  let lastWidth=0,lastHeight=0;
  const pose=gl.getUniformLocation(program,'pose'),size=gl.getUniformLocation(program,'size'),finish=gl.getUniformLocation(program,'finish');
  return (mesh:Mesh)=>{
    const vao=gl.createVertexArray(), vertices=gl.createBuffer(), indices=gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER,vertices); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh.data),gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(mesh.indices),gl.STATIC_DRAW);
    for(let i=0;i<3;i++){gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i,i===2?4:3,gl.FLOAT,false,40,12*i);}
    const count=mesh.indices.length;
    return {
      draw(c:CanvasRenderingContext2D,p:Point,color:number,scale:number){
        const {width:w,height:h}=c.canvas;
        if(!w||!h) return;
        if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
        gl.viewport(0,0,w,h);
        gl.bindVertexArray(vao);
        gl.bindFramebuffer(gl.FRAMEBUFFER,target);
        if(lastWidth!==w||lastHeight!==h){
          gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,w,h,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
          gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);
          gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
          lastWidth=w;lastHeight=h;
        }
        gl.useProgram(pre);gl.uniform3fv(prePose,p);
        gl.uniform2f(preSize,scale*Math.min(w,h)/w,scale*Math.min(w,h)/h);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,0);
        gl.bindFramebuffer(gl.FRAMEBUFFER,null);
        gl.useProgram(program);gl.uniform2f(frame,w,h);
        gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.bindVertexArray(vao); gl.uniform3fv(pose,p);
        gl.uniform3f(finish,(color>>16)/255,(color>>8&255)/255,(color&255)/255);
        gl.uniform2f(size,scale*Math.min(w,h)/w,scale*Math.min(w,h)/h);
        gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,0);
        c.clearRect(0,0,w,h); c.drawImage(canvas,0,0);
      },
      dispose(){gl.deleteVertexArray(vao);gl.deleteBuffer(indices);gl.deleteBuffer(vertices);}
    };
  };
}
let device: ReturnType<typeof studio> | undefined;

// Painter's algorithm for browsers without WebGL2. Use the same model and lens.
function software(mesh:Mesh){
  const {data,indices}=mesh;
  return {
    draw(c:CanvasRenderingContext2D,pose:Point,finish:number,scale:number) {
      const {width:w,height:h}=c.canvas, points:Point[]=[];
      c.clearRect(0,0,w,h);
      for(let i=0;i<data.length;i+=10){
        const [x,y,z]=rotate([data[i],data[i+1],data[i+2]],pose), k=.5*Math.min(w,h)*scale/(1-.18*z);
        points.push([w/2+x*k,h/2-y*k,z]);
      }
      const faces=[];
      for(let i=0;i<indices.length;i+=3){
        const a=points[indices[i]],b=points[indices[i+1]],p=points[indices[i+2]];
        faces.push({z:a[2]+b[2]+p[2],i,a,b,p});
      }
      for(const {a,b,p,i} of faces.sort((l,r)=>l.z-r.z)){
        const j=indices[i]*10, n=rotate([data[j+3],data[j+4],data[j+5]],pose);
        const light=.51+.55*Math.abs(-n[0]*.5+n[1]*.72+n[2]*.49);
        const color=data[j+6]<0?[finish>>16,finish>>8&255,finish&255]:data.slice(j+6,j+9).map(v=>v*255);
        c.fillStyle=c.strokeStyle='rgb('+color.map(v=>Math.round(v*light)).join(',')+')';
        c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(p[0],p[1]);c.closePath();c.fill();c.stroke();
      }
    },
    dispose(){}
  };
}
const params = (finish:string)=>({
  finish:color(finish,'Finish'),
  angle:{...range(0,-180,180,'Starting angle','Rotate the initial view around the vertical axis.','deg'),step:1},
});
export function product(id:string,name:string,paper:string,finish:string,pose:Point,scale:number,build:(m:Mesh)=>void) {
  return element({
    id, kind:'object',name,paper, line:'Drag or use the arrow keys to turn. Tap or press Enter to spin. Home resets the view.',
    sample:'<button type="button" aria-label="Rotate '+name+'" aria-keyshortcuts="ArrowLeft ArrowRight Home"></button>',params:params(finish),
    setup(s){
      s.room(208,208);
      s.css('&{display:block;background:none;padding:0;cursor:grab;touch-action:pan-y}&:active{cursor:grabbing}& canvas{width:100%;height:100%;display:block}');
      const canvas=s.art('<canvas></canvas>') as HTMLCanvasElement;
      const c=canvas.getContext('2d')!;
      const prepare=()=>{
        if(device===undefined) device=studio();
        const mesh=new Mesh(!device);
        build(mesh);
        return device?device(mesh):software(mesh);
      };
      let model=prepare(), active=device;
      s.onDispose(()=>model.dispose());
      const pitch=s.spring(pose[0],100,18),yaw=s.spring(pose[1],80,15);
      let start=0,base=pose[1],drag=false;
      s.on<PointerEvent>('pointerdown', e=>{
        if(s.el.hasPointerCapture(e.pointerId)||!e.isTrusted) return;
        s.el.setPointerCapture(e.pointerId);
      });
      s.press(w=>{
        if(w==='down'){start=s.x;base=yaw.x;drag=false;}
        if(w==='move'){
          if(s.down){drag ||= Math.abs(s.x-start)>.04;s.to(yaw,base+(s.x-start)*2.3);}
          else s.to(yaw,base+(s.x*.31));
          s.to(pitch,pose[0]+s.y*.24);
        }
        if(w==='up')base=yaw.target;
        if(w==='out'){s.to(pitch,pose[0]);s.to(yaw,base);}
      });
      s.on<MouseEvent>('click',e=>{if(!drag||!e.detail){base+=s.calm?tau/4:tau;s.to(yaw,base);}drag=false;});
      s.on<KeyboardEvent>('keydown',e=>{
        if(e.key==='Home') {
          base=pose[1];
          s.to(pitch,pose[0]);
          // Return by the shortest arc, even after several full turns.
          base+=tau*Math.round((yaw.x-base)/tau);
        } else if(e.key==='ArrowLeft'||e.key==='ArrowRight') {
          base+=(e.key==='ArrowLeft'?-1:1)*tau/12;
        } else return;
        e.preventDefault();
        s.to(yaw,base);
      });
      let last='';
      s.loop(()=>{
        if(active!==device) {
          model.dispose();
          model=prepare();
          active=device;
          last='';
        }
        // Render the final pose at higher resolution for crisp edges and markings.
        const moving=!pitch.resting||!yaw.resting;
        const display=moving?1:s.el.getBoundingClientRect().width/Math.max(1,s.w);
        const density=moving?1.2:Math.min(2,Math.max(1.7,devicePixelRatio||1));
        const factor=Math.min(display*density,(moving?480:1400)/Math.max(1,s.w,s.h));
        const w=Math.round(s.w*factor),h=Math.round(s.h*factor);
        const view:Point=[pitch.x,yaw.x+s.p.angle*tau/360,pose[2]];
        const frame=[w,h,...view,s.p.finish].join('/');
        if(frame===last) return;
        last=frame;
        if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
        model.draw(c,view,parseInt(s.p.finish.slice(1),16),scale);
      });
    },
  });
}
