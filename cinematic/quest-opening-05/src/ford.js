import {mounted} from './cast-library.js'
import {breakers} from './whitewater.js'
import * as T from 'three'
import {surface} from './water.js'
import {group,geometry,model,solid,ball,rod,box,cone,bake,inst,glow,V} from './kit.js'
import {at,ease,PI,windowed} from './route.js'
import {front,swept,crossing,lipAt} from './current.js'
const {sin,cos}=Math
const white=0xe7fafb
export function ford(c){
 const {site,set,horse,g,anim,rand}=c
 const river=site(.62,0,.11),wave=group(river),lip=group(wave)
 // A folded sheet with a translucent curling edge and three staggered crests.
 const water=surface(c,0x2f839a,.93),p=[],uv=[],ix=[],N=54,M=16
 const profile=[[-20,-.36],[-16,1],[-13,1.3],[-10,2.3],[-7,2.6],[-5,3.8],[-3,4.6],[-1.4,5.27],[.2,5.34],[.95,4.86],[1.45,4.16],[1.32,3.8],[.7,3.98],[-.63,3.4],[-.5,2.5],[.18,.85],[1.57,-.14]]
 for(let i=0;i<=N;i++){
  const z=i-27,r=lipAt(z),k=(.89+.15*sin(z*1.27)+.18*cos(z*.44))*ease(27,21,Math.abs(z))
  for(let j=0;j<=M;j++){
   const [x,h]=profile[j],n=i*(M+1)+j
   p.push(x+r,h*k,z);uv.push(j*.27,z/5)
   if(i&&j)ix.push(n-M-2,n-M-1,n,n-M-2,n,n-1)
  }
  if(i>3&&i<N-3)for(let j=0;j<6;j++){
   const a=rand(-1.7,1.28)
   ball(lip,j===2?0x95cdd8:white,a+r,5*k+rand(-.46,.49),z,rand(.12,.52),rand(.09,.24),rand(.33,.69),6)
  }
 }
 // Advect the foam across the curl. Two independent ridges travel
 // down the crest so it rolls and breaks, even when the driver brakes.
 water.vertexShader=water.vertexShader.replace('pos=(modelMatrix',`
   float tip=smoothstep(.1,4.,p.y);
   float swell=.57*sin(.72*p.z+clock*3.6)+.34*cos(1.79*p.z-clock*4.7);
   p.x+=tip*(swell+.43*cos(clock*4.+uv.x*5.));
   p.y+=tip*(swell*.83+.31*cos(3.*p.z+clock*5.1));
   pos=(modelMatrix`)
 water.fragmentShader=water.fragmentShader.replace('float a=mix',`
    float edge=smoothstep(.78,2.18,st.x)*(1.-smoothstep(2.41,4.18,st.x));
    c=mix(c,vec3(.82,.95,1.),smoothstep(.16,.8,edge+q.y*.91+w.x*.47)*.88);
    float a=mix`)
 model(wave,geometry(p,ix,uv),water,0,0,0,false)
 const gallop=breakers(wave,water)
 bake(lip)
 const spray=new T.InstancedMesh(new T.OctahedronGeometry(1),glow(white,1.08),620)
 const o=new T.Object3D()
 spray.userData.weather=true;spray.frustumCulled=false;wave.add(spray)
 const drops=Array.from({length:spray.count},()=>[rand(-23,23),rand(.64,1.63),rand(2.1,6.7),rand(.049,.171),rand()])
 const riders=Array.from({length:9},(_,i)=>{
  const {p}=horse(.64,0,2.22+.21*sin(9*i))
  river.add(p)
  const wake=group(river)
  for(let j=0;j<16;j++)ball(wake,j%3?0x9cdceb:white,rand(-1.47,1.47),rand(-.3,.37),rand(-2.7,2.14),.51,.33,.79,6)
  bake(wake)
  return {p,wake}
 })
 const rescue=horse(.31,3.9,2.11,c.models.t27?'bare':'rider',PI)
 if(c.models.t27)mounted(c,rescue.r,'t27')
 anim.push((u,t)=>{
  const f=at(g,.089+.735*ease(0,.52,u),3.35+8*ease(.29,.45,u))
  rescue.p.visible=u<.49
  rescue.p.position.set(f.x,f.y,f.z);rescue.p.rotation.y=f.yaw+PI-.16
  const flow=front(u)
  wave.visible=u>.234&&u<.637
  wave.position.set(flow,0,crossing(u))
  lip.position.set(.34*sin(3.9*t),.22*sin(t*4.8),.38*cos(t*2.57))
  wave.scale.y=.02+.98*windowed(u,.341,.549,.076)
  if(wave.visible){
   gallop(u,t)
   for(const [i,[z,d,h,r,offset]] of drops.entries()){
    const k=(t*d+offset)%1
    o.position.set(lipAt(z)+k*7+sin(i*2),5.8*(1-k)+k*(1-k)*4*h,z+cos(t*4+i))
    o.scale.set(r,r*(1.46+2.35*k),r).multiplyScalar(1-k*.71)
    o.rotation.z=-k*2.62;o.updateMatrix();spray.setMatrixAt(i,o.matrix)
   }
   spray.instanceMatrix.needsUpdate=true
  }
  for(const [i,{p,wake}] of riders.entries()){
   const {x,h,z,roll,visible,pitch,bank}=swept(u,i)
   p.position.set(x,h,z)
   p.rotation.set(pitch,PI+.046*sin(2*t+i)+roll*(i%2?1.73:-1.19),bank,'YXZ')
   wake.position.set(x,.07,z+2.29*(1-roll))
   wake.scale.set(.91+2*roll,.83+.31*sin(t*8+i)+roll*2.4,1.47+.22*sin(t*7+i))
   p.visible=wake.visible=visible
  }
 })
 const bank=solid(0xa0a49c,{map:c.maps.stone,normalMap:c.maps.sn,flatShading:true})
 for(const k of [-1,1]){
  for(let j=0;j<10;j++){
   const post=set(.463+j*.031,k*8.36)
   ball(post,0x495553,0,-.18,0,.66,.57,.71)
   cone(post,0x735737,0,.52,0,.12,.15,1.39)
   ball(post,glow(0xffd36d,1.8),0,1.21,0,.18,.16,.18)
  }
  for(let j=0;j<31;j++){
   const u=j<13?.14+j*.027:.803+(j-13)*.011
   const d=rand(23,53),cliff=set(u,k*d,-4)
   const h=rand(12,31)
   cone(cliff,bank,0,h*.22,0,rand(8,13),rand(4,8),h,7).rotation.z=k*.21
  }
 }
}
