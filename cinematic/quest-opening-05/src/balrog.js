// Workshop V2 effects in the Balrog's local space. Use the race camera
// and race clock, without a second renderer, animation loop or audio context.
import * as T from 'three'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
const {PI,sin,cos}=Math,clamp=T.MathUtils.clamp,vec=(...args)=>new T.Vector3(...args)
export function combatant(gltf,world,rand){
 const clock={value:0},heat={value:1},u={time:clock,heat}
 const cam={position:vec(),quaternion:new T.Quaternion()},inverse=new T.Matrix4(),rotation=new T.Quaternion()
 const point=(color,power,distance)=>{
  const lamp=new T.PointLight(color,power,distance*world.scale.x,1.75)
  world.add(lamp);return lamp
 }
 const glow=point(0xff680c,60,10),ember={position:vec()}
const hash=`
float h(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float ns(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 a=floor(p);return mix(mix(h(a),h(a+vec2(1,0)),f.x),mix(h(a+vec2(0,1)),h(a+1.),f.x),f.y);}
float fb(vec2 p){float a=.5;float f=0.;for(int i=0;i<3;i++){f+=a*ns(p);p=mat2(1.66,-1.12,1.12,1.66)*p+11.73;a*=.5;}return f;}`;
function mesh(g,m){let ob=new T.Mesh(g,m);world.add(ob);return ob}
const baseVS=`varying vec2 st;uniform float time;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
function mist(color,w,h,intensity){
 const m=new T.ShaderMaterial({depthWrite:false,transparent:true,blending:T.AdditiveBlending,uniforms:{tint:{value:new T.Color(color)},brightness:{value:intensity}},vertexShader:baseVS,fragmentShader:`varying vec2 st;uniform vec3 tint;uniform float brightness;void main(){float r=length(2.*st-1.);gl_FragColor=vec4(tint*brightness*pow(max(0.,1.-r),2.8),1.);}`});
 const ob=mesh(new T.PlaneGeometry(w,h),m);ob.renderOrder=3;return ob
}
const halo=mist(0xff630e,9,8,.47),core=mist(0xff8a1d,1.66,1.62,1.18),gleam=mist(0xff6710,3,3,.61);
const flameShader=`varying vec2 st;uniform float time,heat,seed,gain;
${hash}
void main(){
 float y=st.y;float x=st.x*2.-1.;float t=time*(1.58+.2*sin(seed));vec2 p=vec2(x*2.8+seed,y*3.4-t);
 float flow=fb(p*1.2+vec2(.2,-t*.33));float wobble=(flow-.47)*(.47+y*.96);
 float detail=fb(p*2.15+vec2(wobble*2.,-t*.89));float e=1.-abs(x+wobble)*1.18-y*1.23+(detail-.46)*1.29+(flow-.54)*.93;
 float a=smoothstep(-.21,.2,e)*smoothstep(.0,.19,y)*(1.-smoothstep(.72,1.,y))*(1.-smoothstep(.67,.99,abs(x)));
 vec3 c=mix(vec3(.99,.065,.003),vec3(1.,.52,.042),smoothstep(.06,.62,e));c=mix(c,vec3(1.,.93,.55),smoothstep(.58,1.,e));gl_FragColor=vec4(c*gain,a*min(1.,heat));}`;
function fire(seed,w,h,intensity){
 const m=new T.ShaderMaterial({depthWrite:false,transparent:true,blending:T.AdditiveBlending,uniforms:{...u,seed:{value:seed},gain:{value:intensity}},vertexShader:baseVS,fragmentShader:flameShader});let g=new T.PlaneGeometry(w,h);g.translate(0,h*.5,0);let ob=mesh(g,m);ob.renderOrder=5;return ob
}
const fires=Array.from({length:7},(_,i)=>fire(i*12.1+7,2.8+rand(),3.45+rand()*1.6,.65));
const swordF=Array.from({length:8},(_,i)=>fire(i*5.2,1.16,1.72+rand()*.69,.8));
const sparks=new T.BufferGeometry(),parts=new Float32Array(340*3);for(let i=0;i<parts.length;i++)parts[i]=rand();sparks.setAttribute('position',new T.BufferAttribute(parts,3));
const dust=new T.Points(sparks,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{...u,base:{value:vec()},size:{value:3}},vertexShader:`
uniform float time,heat,size;uniform vec3 base;varying float f;
void main(){vec3 p=position;float i=p.x*162.;float age=fract(p.z+time*(.12+p.y*.21));float r=p.y*p.y;float k=13.*r+1.;vec3 origin=mix(base,vec3(0.,.1,0.),smoothstep(.07,.69,r));
vec3 pos=origin+vec3(sin(i)*k,age*(6.+7.*p.x),cos(i)*k)+vec3(sin(age*4.+i)*.6+age*age*2.2,0.,cos(i+age*6.)*.76);
vec4 mv=modelViewMatrix*vec4(pos,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(size*(.8+fract(p.z*68.)*3.1)*22./-mv.z,1.,15.);f=sin(age*3.14)*(.48+.66*p.x)*heat;}`,fragmentShader:`varying float f;void main(){vec2 d=gl_PointCoord-.5;gl_FragColor=vec4(1.,.24+.37*f,.02,(1.-smoothstep(.05,.47,length(d*vec2(1.55,1.))))*f);}`}));
dust.frustumCulled=false;world.add(dust);dust.renderOrder=6;

 const model=clone(gltf.scene),bones={},acts={},mixer=new T.AnimationMixer(model)
 const fireOn=true
 let clip='Idle',time=0,current
 function globalPoint(name,x=0,y=0,z=0){
  return vec(x,y,z).applyMatrix4(bones[name].matrixWorld).applyMatrix4(inverse)
 }
 world.add(model)
 model.traverse(o=>{
  if(o.isBone)bones[o.name]=o
  if(!o.isMesh)return
  o.frustumCulled=false
  const m=o.material=o.material.clone()
 if(m.name==='Fire'){m.opacity=.135;m.depthWrite=false;m.side=T.DoubleSide;m.forceSinglePass=true;m.blending=T.AdditiveBlending;o.renderOrder=2;m.onBeforeCompile=s=>{s.uniforms.fireTime=clock;s.vertexShader='uniform float fireTime;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.x+=.053*sin(position.y*8.+position.z*5.-fireTime*7.);transformed.y+=.066*sin(position.x*7.-fireTime*9.);')}}
 if(m.name==='LashCore'){m.emissive.setRGB(1,.31,.018)}
 if(m.name==='Body'||m.name==='Wings')m.roughness=.92;
 });

 for(const a of gltf.animations){
  const action=mixer.clipAction(a)
  action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;acts[a.name]=action
 }
const lashes=['Thunderfall','Crosscut','Reversal','Groundbreak','Snare'],slashes=['Cleave','Sweep','Uppercut','Thrust'];
const step=(a,b,x)=>T.MathUtils.smoothstep(x,a,b),forward=vec(-sin(.5),0,cos(.5));
function ribbon(N,fragment){
 const g=new T.BufferGeometry(),a=new Float32Array((N+1)*6),uv=[],idx=[];
 for(let i=0;i<=N;i++){uv.push(i/N,0,i/N,1);let j=i*2;if(i<N)idx.push(j,j+1,j+2,j+1,j+3,j+2)}
 g.setIndex(idx);g.setAttribute('position',new T.BufferAttribute(a,3).setUsage(T.DynamicDrawUsage));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 let ob=mesh(g,new T.ShaderMaterial({uniforms:u,vertexShader:baseVS,fragmentShader:'varying vec2 st;uniform float heat,time;\n'+hash+fragment,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,forceSinglePass:true}));ob.frustumCulled=false;ob.renderOrder=7;
 ob.line=(i,p,q)=>{p.toArray(a,i*6);q.toArray(a,i*6+3);g.attributes.position.needsUpdate=true};return ob
}
const whip=ribbon(104,`void main(){float u=st.x,v=st.y*2.-1.;float n=fb(vec2(64.*u-7.*time,2.*v-time));float d=abs(v+.17*(n-.5));float f=pow(max(0.,1.-d),3.);
 vec3 c=vec3(1.,.077,.005)*f*1.5+vec3(1.,.77,.26)*(1.-smoothstep(.05,.145,d))+vec3(.75,.17,.008)*f*n;
 gl_FragColor=vec4(c,(1.-pow(u,8.))*min(1.,heat));}`);
const trail=ribbon(20,`void main(){float v=st.y;float a=pow(1.-st.x,2.)*smoothstep(0.,.34,v);float n=fb(vec2(3.*st.x,13.*v-time*5.));gl_FragColor=vec4(1.,.12+.28*n,.009,a*(.26+.66*n)*heat);}`);
let history=[],prev='';const crack=mist(0xff7124,3,3,1.9);
const sinPulse=(e,a,b)=>Math.pow(Math.sin(PI*clamp((e-a)/(b-a),0,1)),2);
const tlight={position:vec()};
function updateWhip(e,blade,tip,charge){
 let pts=Array.from({length:37},(_,i)=>globalPoint('Cord'+('0'+i).slice(-2)));
 let curve=new T.CatmullRomCurve3(pts).getPoints(104);
 let hit=lashes.includes(clip)?sinPulse(e,.31,.77):0,smack=lashes.includes(clip)?sinPulse(e,.548,.656):0;
 for(let i=0;i<curve.length;i++){
  let p=curve[i],r=i/104;let tangent=curve[Math.min(104,i+1)].clone().sub(curve[Math.max(0,i-1)]);let side=tangent.cross(cam.position.clone().sub(p)).normalize().multiplyScalar((.41-.24*r)*(1+.09*sin(56*r-time*14)));
  whip.line(i,p.clone().add(side),p.clone().sub(side));
 }
 whip.visible=fireOn;crack.visible=fireOn&&smack>.01;crack.position.copy(curve[99]);crack.quaternion.copy(cam.quaternion);crack.scale.setScalar(smack);tlight.position.copy(curve[52]);tlight.intensity=fireOn?4+17*hit:0;
 if(prev!==clip||time<history[0]?.time)history=[];prev=clip;
 if(time!==history[0]?.time)history.unshift({time,p:blade.clone().lerp(tip,.1),q:tip.clone()});history.length=Math.min(history.length,22);
 trail.visible=slashes.includes(clip)&&fireOn&&e>.336&&e<.682&&history.length>1;
 if(trail.visible)for(let j=0;j<=20;j++){let q=history.find(k=>time-k.time>=j*.009)||history.at(-1);trail.line(j,q.p,q.q)}
}
const shadows=[]
for(const [x,z] of [[-1.42,1.56],[1.49,-.44]]){
 let shadow=mesh(new T.PlaneGeometry(2.34,2.46),new T.ShaderMaterial({vertexShader:baseVS,fragmentShader:'varying vec2 st;void main(){gl_FragColor=vec4(.025,.006,.001,.98*(1.-smoothstep(.11,.5,length(st-.5))));}',transparent:true,depthWrite:false}));shadow.rotation.x=-PI/2;shadow.position.set(x,.009,z);shadow.renderOrder=1;shadows.push(shadow);
}
const breath=[6,8,12,14,17,21,26,33,39,46].map(s=>fire(s,1.4,1.7,.38));
let burstName='',burstAge=0;
const burst=new T.Points(sparks,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{age:{value:0}},vertexShader:`
uniform float age;varying float f;
void main(){float i=position.x*281.;float t=age+position.z*.035;float r=(.8+position.y*5.)*t;vec3 p=vec3(sin(i)*r,position.z*7.*t-10.*t*t,cos(i)*r);
vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(106.*position.y/-m.z,1.,8.);f=(1.-smoothstep(.04,.62,t))*.89;}`,fragmentShader:`varying float f;void main(){gl_FragColor=vec4(1.,.27+.32*f,.026,(1.-smoothstep(.05,.49,length(gl_PointCoord-.5)))*f);}`}));
burst.frustumCulled=false;world.add(burst);burst.renderOrder=8;burst.visible=false;
const ring=mesh(new T.RingGeometry(.966,1,120),new T.MeshBasicMaterial({color:0xff8020,side:T.DoubleSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));ring.rotation.x=-PI/2;

 // Offset the same 37 bones that drive the visible core and the fire trail.
 // Restore the sampled pose before the next mixer update, including on pause.
 const cord=Array.from({length:37},(_,i)=>bones['Cord'+String(i).padStart(2,'0')])
 const saved=cord.map(j=>j.position.clone()),delta=vec(),target=vec(),local=new T.Matrix4()
 // Retain the workshop knee direction and both segment lengths as the
 // front foot reaches forward and the rear foot supports the weight.
 const legs=['L','R'].map(side=>[bones['Thigh'+side],bones['Shin'+side],bones['Foot'+side]])
 const rest=legs.flat().map(b=>[b,b.quaternion.clone()])
 let stepping=false
 function stepFoot([hip,knee,foot],z){
  const a=hip.getWorldPosition(vec()),b=knee.getWorldPosition(vec()),c=foot.getWorldPosition(vec())
  const toe=foot.getWorldQuaternion(new T.Quaternion())
  const upper=a.distanceTo(b),lower=b.distanceTo(c)
  const target=c.clone().add(vec(0,.248*Math.min(Math.abs(z),.5),z).multiplyScalar(world.scale.x).applyQuaternion(world.getWorldQuaternion(new T.Quaternion())))
  const axis=target.sub(a),d=clamp(axis.length(),Math.abs(upper-lower)+.001,upper+lower-.001)
  axis.normalize()
  const along=(d*d+upper*upper-lower*lower)/(2*d)
  const pole=b.sub(a);pole.addScaledVector(axis,-pole.dot(axis)).normalize()
  const bend=a.clone().addScaledVector(axis,along).addScaledVector(pole,Math.sqrt(Math.max(0,upper*upper-along*along)))
  const aim=(bone,end,dest)=>{
   const p=bone.getWorldPosition(vec()),q=bone.getWorldQuaternion(new T.Quaternion())
   q.premultiply(new T.Quaternion().setFromUnitVectors(end.getWorldPosition(vec()).sub(p).normalize(),dest.clone().sub(p).normalize()))
   bone.quaternion.copy(bone.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(q))
  }
  aim(hip,knee,bend);aim(knee,foot,a.addScaledVector(axis,d))
  foot.quaternion.copy(knee.getWorldQuaternion(new T.Quaternion()).invert().multiply(toe))
 }
 let adjusted=false
 return (name,e,t,camera,contact,grip)=>{
  if(adjusted)for(let i=13;i<cord.length;i++)cord[i].position.copy(saved[i])
  adjusted=false
  if(stepping)for(const [bone,q] of rest)bone.quaternion.copy(q)
  clip=name;time=t
  model.userData.action=clip
  const action=acts[clip],duration=action.getClip().duration
  if(current!==action){current?.stop();current=action;action.reset().play()}
  action.time=duration*clamp(e,0,.99999);mixer.update(0)
  stepping=name==='Stomp'
  if(stepping){
   const reach=step(.2056,.598008,e)
   for(const [bone,q] of rest)q.copy(bone.quaternion)
   if(reach>0){
    stepFoot(legs[0],-.5*reach)
    stepFoot(legs[1],.58*reach)
   }
  }
  world.updateWorldMatrix(true,true)
  inverse.copy(world.matrixWorld).invert()
  if(grip>0){
   delta.copy(contact).applyMatrix4(world.parent.matrixWorld).sub(target.setFromMatrixPosition(cord[36].matrixWorld))
   for(let i=13;i<cord.length;i++){
    const joint=cord[i]
    saved[i].copy(joint.position)
    target.setFromMatrixPosition(joint.matrixWorld).addScaledVector(delta,grip*step(12,36,i))
    joint.position.copy(target.applyMatrix4(local.copy(joint.parent.matrixWorld).invert()))
    joint.updateMatrix()
    joint.matrixWorld.multiplyMatrices(joint.parent.matrixWorld,joint.matrix)
   }
   adjusted=true
  }
  cam.position.copy(camera.position).applyMatrix4(inverse)
  cam.quaternion.copy(world.getWorldQuaternion(rotation)).invert().multiply(camera.quaternion)
  const charge=clip==='Roar'?step(.167,.305,e)*(1-step(.70,.92,e)):0
  const lash=lashes.includes(clip)
  glow.position.copy(globalPoint('Chest',0,1.74,.2))
  glow.intensity=(43+charge*27)*world.scale.x**1.75
  clock.value=time;heat.value=fireOn?(1+charge*.48+.07*sin(time*13)+.06*cos(time*21)):0;
 let head=globalPoint('Head',0,.14,.48),back=globalPoint('Chest',-.06,2.13,.36),jaw=globalPoint('Throat',-.06,-.03,.14),blade=globalPoint('Blade'),tip=globalPoint('BladeTip');
 ember.position.copy(tip).lerp(blade,.47).add(vec(0,.4,0));ember.intensity=18*heat.value;
 const face=(o,p)=>{o.position.copy(p);o.quaternion.copy(cam.quaternion);o.visible=fireOn};
 face(halo,back);face(core,jaw);face(gleam,ember.position);core.scale.setScalar(.05+1.76*charge);core.visible=fireOn&&charge>.04;halo.scale.setScalar(1+charge*.46);dust.material.uniforms.base.value.copy(back);
 fires.forEach((o,i)=>{let b=i/6;face(o,back.clone().lerp(head,b).add(vec(.44*sin(i*5)*1.63,-.46-b*.31,.29*cos(i*4))));o.scale.set(1,1.09+.15*sin(time*4+i*1.2)-.45*b+.78*charge,1)});
 swordF.forEach((o,i)=>{face(o,blade.clone().lerp(tip,.17+i*.114).add(vec(0,-.22,0)));o.scale.y=.78+.16*sin(time*5+i)-i*.033});
 model.traverse(o=>{if(o.isMesh){let m=o.material;if(m.name==='Fire')o.visible=fireOn;if(m.name!=='Plate')m.emissiveIntensity=({Body:3.6,Sword:2.2,Wings:2.1,Fire:.26,LashCore:3.5}[m.name]||1)*heat.value}});
 updateWhip(e,blade,tip,charge);
 const storm=charge*(.82+.18*sin(21*time));
 breath.forEach((f,i)=>{const d=(i+.5)*.341;face(f,jaw.clone().addScaledVector(forward,d*storm).add(vec(.08*sin(31*time+i),-.33-d*.18,.02)));f.visible=fireOn&&storm>.03;f.scale.setScalar(storm*(.61+.037*i))});
 const stamp=clip==='Stomp',walkHit=clip==='Walk',ground=clip==='Groundbreak';
 let age=stamp?(e-.598008)*2.36:walkHit?(e-(e>.94?.944:.445))*2.72:ground?(e-.569)*2.70:lash?(e-.593)*duration:-1;
 if(age>=0&&age<.67){
 if(age<burstAge||burstName!==clip||!burst.visible){
   let pos=lash?globalPoint('Cord36'):globalPoint(walkHit&&e<.94?'FootL':'FootR').addScaledVector(forward,.59);
   if(!lash||ground)pos.y=.074;
   burst.position.copy(pos);ring.position.copy(pos);burstName=clip;
 }
 burstAge=age;burst.visible=fireOn;ring.visible=fireOn&&(walkHit||stamp||ground);
 let force=walkHit?.48:stamp?1.27:1;
 burst.material.uniforms.age.value=age;burst.scale.setScalar(force);ring.scale.setScalar((.55+age*7.83)*force);ring.material.opacity=.9*(1-age/.67)**3;
 }else{burst.visible=ring.visible=false}
 for(const [i,n] of ["FootR","FootL"].entries()){const p=globalPoint(n),shadow=shadows[i];shadow.position.copy(p).addScaledVector(forward,.42);shadow.position.y=.012;shadow.scale.setScalar(clamp(1.72-p.y,.05,1.06))}
}
}
