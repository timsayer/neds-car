import * as T from 'three'
import {frame,spray,raft,PI,TAU,ease,windowed,rocks,embark,landfall} from './route.js'
import {clearance} from './land.js'
import {V,box,ball,rod,cone,inst,model,solid,group,geometry,anchor,bake,glow,halo,random} from './kit.js'
export function surface(ctx,colour=0x2a8297,foam=.61,curtain=false,lava=false){
 const tex=ctx.maps.sn
 const uniforms={clock:{value:0},tint:{value:new T.Color(colour)},bump:{value:tex},foam:{value:foam},fall:{value:+curtain},hot:{value:+lava}}
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms,transparent:curtain,depthWrite:!curtain,
 vertexShader:`varying vec2 st;varying vec3 pos;uniform float clock,fall,hot;
 void main(){vec3 p=position;st=uv;
 float rip=sin(p.x*.93+clock*3.)*.038+sin(p.z*2.-clock*3.9)*.028;
 if(fall>.5)p.z+=rip*3.;else p.y+=rip*(1.+hot);
 pos=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
 fragmentShader:`varying vec2 st;varying vec3 pos;uniform sampler2D bump;uniform vec3 tint;uniform float clock,foam,fall,hot;
 void main(){
 vec2 uv=mix(st*.68,st*vec2(2.6,.21),fall);
 vec2 w=texture2D(bump,uv+vec2(.06,.31+fall*1.45)*clock).xy-.5;
 vec2 q=texture2D(bump,uv*.48-vec2(.14,-.22)*clock+w*.45).xy-.5;
 vec3 n=normalize(vec3((q.x+w.x)*2.,1.,(q.y+w.y)*2.9));
 vec3 eye=normalize(cameraPosition-pos);
 float f=pow(1.-abs(dot(n,eye)),3.);
 float sun=pow(max(0.,dot(reflect(-eye,n),normalize(vec3(.4,.65,.3)))),35.);
 float surf=smoothstep(.25,.52,abs(q.y+w.x)*1.3+.04*sin(uv.y*8.-clock*3.));
 vec3 c=mix(tint*.57,tint*1.6,clamp(.46+w.y*2.+q.y,0.,1.));
 c+=vec3(.31,.46,.55)*f*.72+vec3(1.,.91,.68)*sun+vec3(.81,.95,1.)*(surf*foam+fall*.21);
 ${ctx.id===16?`
  // Rippling bands of light from the gap between the cliffs.

  float sky=pow(max(0.,1.-abs(eye.y)),5.);
  float reflectance=smoothstep(-.48,.73,q.y+w.y)*sky;
  c=mix(tint*.66,tint*1.62,clamp(.41+q.y*1.2+w.y*.48,0.,1.));
  c+=vec3(.45,.54,.56)*reflectance*.74+vec3(.96,.83,.59)*sun*.76;
  c+=vec3(.73,.91,.86)*surf*.057;
 `:''}
 if(hot>.5)c=tint*max(.05,.54+2.5*(w.y+q.x))+surf*vec3(3.,.82,.04);
 float a=mix(1.,clamp(.41+q.x*2.+surf,.08,.93),fall);
 ${ctx.id===23?'c=c*vec3(.042,.101,.078)+vec3(.005,.014,.011);':''}
 gl_FragColor=vec4(c,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
 ctx.anim.push((u,t)=>uniforms.clock.value=t)
 return m
}
export function river(ctx,a,b,width,colour,level=0,offset=0,foam=.62){
 const {g,root}=ctx,p=[],ix=[],uv=[]
 const l=g.len*(b-a),N=Math.max(12,Math.ceil(l/1.8)),M=Math.max(16,2*Math.ceil(width/4.8))
 const ford=g.id===9,brook=g.id===4&&a>.4,spill=g.id===22
 // Keep the water attached to the driving surface. Sink the outer lip
 // into the bank, with irregular shallows rather than square corners.
 function edge(x,r){
  const reach=ford?6.8:brook?2.6:spill?1.22:1.74
  return reach*(.48*Math.sin(x*.47+r*5)+.41*Math.sin(x*.205+r*7.3)+.18*Math.cos(x*1.62+r))
 }
 for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
  const x=(j/M-.5)*width,r=i/N,v=Math.abs(x*2/width)
  const s=g.start+a*g.len+l*r+edge(x,0)*(1-r)+edge(x,1)*r
  const lip=ease(.94,1,v)*(spill?.57:ford?6.2:brook?1.13:2.4)
  const drop=ease(.13,0,Math.min(i,N-i)/N)*(ford||brook?.61:spill?.29:.77)
  const f=frame(s,x+offset,level-lip-drop)
  // The ruined city crosses its own river on a rising viaduct. The water
  // table stays below both decks rather than following the upper bridge.
  const y=g.id===27?frame(g.start).y+level-lip-drop:f.y
  p.push(f.x,y,f.z);uv.push(x/6,s/6)
  const k=i*(M+1)+j;if(i&&j)ix.push(k-M-2,k-M-1,k,k-M-2,k,k-1)
 }
 if(ford||brook){
  const r=random(g.id*91),cobble=[],rush=[]
  for(const k of [0,1])for(let i=0;i<124;i++){
   const x=r(-width*.48,width*.48),dx=x+offset
   if(Math.abs(dx)<8.6)continue
   const s=g.start+a*g.len+k*l+edge(x,k)+r(-1,1.4),f=frame(s,dx)
   if(clearance(f.x,f.z)<8.5)continue
   const w=r(.25,1.06)
   cobble.push([f.x,f.y-.13,f.z,w,w*.8,1.36*w,i%2?0x756c54:0x586252,i])
   for(let n=0;n<3;n++)rush.push([f.x+r(-.64,.64),f.y+.26,f.z+r(-.5,.5),.11,r(.64,1.33),.11,n===1?0x86a543:0x516f37,n,r(-.39,.39)])
  }
  inst(root,new T.DodecahedronGeometry(1),solid(0xffffff),cobble)
  inst(root,new T.ConeGeometry(1,1,5),solid(0xffffff),rush)
 }
 return model(root,geometry(p,ix,uv),surface(ctx,colour,foam),0,0,0,false)
}
export function waterfall(ctx,u,x,width,height,across=false){
 const {site,rand,anim,root}=ctx,g=site(u,x),z=0
 if(!across)g.rotation.y+=x<0?1.15:-1.15
 const mat=surface(ctx,0x8fdcf2,.83,true)
 const geo=new T.PlaneGeometry(width,height,22,22)
 const a=geo.attributes.position,uv=geo.attributes.uv
 for(let j=0;j<a.count;j++){
  const f=uv.getY(j)
  a.setZ(j,-4.1*f*f*f+.39*Math.sin(a.getX(j)*1.71)+rand(-.25,.25))
  uv.setXY(j,a.getX(j)/4,a.getY(j)/4)
 }
 model(g,geo,mat,0,height*.5,0,false)
 const white=new T.MeshBasicMaterial({color:0xdffbff,transparent:true,opacity:.28,depthWrite:false})
 const mist=new T.InstancedMesh(new T.SphereGeometry(1,6,4),white,86),o=new T.Object3D()
 mist.frustumCulled=false;g.add(mist)
 anim.push((u,t)=>{
  for(let i=0;i<mist.count;i++){
   let f=(i*.394+t*.93)%1,h=i%3?.36:1.1
   o.position.set(width*(i/mist.count-.5)+f*Math.cos(i),.11+Math.sin(f*PI)*h,f*2.4+Math.sin(i))
   o.scale.set(1.23,h*.8,1.34).multiplyScalar(1-f);o.updateMatrix();mist.setMatrixAt(i,o.matrix)
  }mist.instanceMatrix.needsUpdate=true
 })
 for(const k of [-1,1])for(let i=0;i<10;i++){
  const v=group(g,k*(width*.5+3),i*height/10,-5-rand(0,4))
  ball(v,0x657172,0,0,0,rand(2.6,4),height*.163,4.7,7).rotation.z=rand(-.34,.34)
 }
 if(across)box(g,0x655e53,0,height+1,-4,width+12,3.1,7)
}
export function waters(ctx){
 const {g,site,stat,rand}=ctx
 if(g.id===16){
  // One draw call for the moving wakes of the whole field, including rivals.
  const wake=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xb2dfdc,transparent:true,opacity:.7,depthWrite:false}),9*48)
  wake.frustumCulled=false;wake.userData.weather=true;ctx.root.add(wake)
  const drop=new T.Object3D()
  ctx.anim.push((u,t,dt,cam,s,cars)=>{
   let n=0
   for(const car of cars){
    const r=(car.s-g.start)/g.len
    if(!raft(16,r)||car.speed<1.5||Math.abs(car.s-s)>150)continue
    for(let i=0;i<24;i++){
     const a=(t*1.28+i/24)%1,d=1.7+10*a
     for(const k of [-1,1]){
      const f=frame(car.s-d,car.x+k*(1.29+a*1.79+.19*Math.sin(21*i)),-.204)
      drop.position.set(f.x,f.y,f.z);drop.rotation.y=f.yaw-k*.24
      drop.scale.set(.31,.12,.67).multiplyScalar(1-a*.79)
      drop.updateMatrix();wake.setMatrixAt(n++,drop.matrix)
     }
    }
   }
   wake.count=n;wake.instanceMatrix.needsUpdate=true
  })
  river(ctx,.18,.81,59,0x17504f,-.29,0,.19)
  const [a,b]=[embark,landfall]
  for(let f of [a,b])for(let k of [-1,1]){
   const pier=site(f,k*7.3,0,stat)
   for(let j=0;j<4;j++)cone(pier,0x52351e,k*.5,0,(f===a?1:-1)*j*3,.34,.34,4)
   box(pier,0xd7b476,k*.5,1.15,0,.79,.35,.82)
   box(pier,glow(0xffab40,2),k*.5,2.42,0,.49,.9,.49)
  }
  for(let i=0;i<48;i++){
   const k=i%2?1:-1,post=site(a+(b-a)*i/48,7.66*k,-.15,stat)
   ball(post,0xe9bb6e,0,0,0,.23,.27,.35)
  }
  for(const [u,x,r] of rocks){
   let rock=site(u,x,0,stat)
   ball(rock,0x776a59,0,-.27,0,r,r*1.23,r,7).rotation.z=.3
   ball(rock,0xb7aa92,-.14,1.23,.12,r*.79,r*.5,r*.72,6)
   for(let j=0;j<17;j++)ball(rock,0xb9ebf8,r*Math.sin(j),-.11,r*Math.cos(j),.5,.24,.79,6)
  }
 }
 if(g.id===9)river(ctx,.445,.763,117,0x286a80,.118,0,.43)
 if(g.id===4){
  river(ctx,.568,.626,42,0x358795,.145,-4.55,.24)
  river(ctx,.04,.31,14,0x4d97a7,-.58,-16,.3)
 }
 if(g.id===23)river(ctx,0,1,92,0x395c51,-1.78,0,.13)
 if(g.id===38)river(ctx,.08,.91,127,0x386f83,-2.31,62,.29)
 if(g.id===22){
  river(ctx,.883,.958,15.09,0x408898,.104)
  // The outflow crosses the landing, inside two supported stone channels.
  for(let side of [-1,1]){
   const abutment=site(.921,side*8.86,-1.6,stat)
   box(abutment,0x514943,0,0,0,2.8,3.52,44)
   for(let j=-17;j<=17;j+=4){
    box(abutment,0x706255,0,1.92,j,2.84,.5,3.9)
    box(abutment,0x4e483b,0,-6,j,2.71,12.31,2.01)
   }
  }
 }
 if([25,36].includes(g.id)){
  const u=g.id===10?.9:g.id===25?.31:.68
  waterfall(ctx,u,0,22,28,true);river(ctx,u-.017,u+.021,44,0x68a8ae,.055)
  waterfall(ctx,.22,-24,26,58);waterfall(ctx,.764,29,26,48)
  river(ctx,.14,.32,18,0x4699b3,-1.2,-17)
 }
}
export function sprayFX(scene){
 const m=new T.InstancedMesh(new T.SphereGeometry(1,5,4),new T.MeshBasicMaterial({color:0xbfeafd,transparent:true,opacity:.63,depthWrite:false}),120)
 m.frustumCulled=false;scene.add(m)
 const o=new T.Object3D(),r=random(39),bits=Array.from({length:m.count},()=>[r(),r(.4,1.4),r(1,4)])
 let last=-1
 return (car,t)=>{
  const f=frame(car.s,car.x),n=f.seg.id,wet=spray(n,f.u),boat=raft(n,f.u)
  if(wet||boat&&n!==2)last=t
  if(t<last)last=-1
  m.visible=t-last<.55&&Math.abs(car.speed)>3
  if(!m.visible)return
  m.position.set(f.x,f.y,f.z);m.rotation.y=f.yaw
  for(let i=0;i<bits.length;i++){
   const [a,h,d]=bits[i],u=(t*2.32+a)%1
   o.position.set((i%2?1:-1)*((boat?1.48:.8)+u*d),.17+4*u*(1-u)*h*(boat?.6:1.6),u*car.speed*.37+Math.sin(i))
   o.scale.set(.074,.103,.22).multiplyScalar((1-u)*Math.max(0,1-(t-last)*2))
   o.updateMatrix();m.setMatrixAt(i,o.matrix)
  }m.instanceMatrix.needsUpdate=true
 }
}
