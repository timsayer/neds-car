import * as T from 'three'
import {surface} from './water.js'
import {group,geometry,model,solid,ball,rod,box,cone,bake,inst,glow,V} from './kit.js'
import {at,ease,PI,windowed} from './route.js'
import {front,swept} from './current.js'
const {sin,cos}=Math
const white=0xe7fafb
export function ford(c){
 const {site,set,horse,g,anim,rand}=c
 const river=site(.62,0,.11),wave=group(river),lip=group(wave)
 // A folded sheet with a translucent curling edge and three staggered crests.
 const water=surface(c,0x2f839a,.93),p=[],uv=[],ix=[],N=54,M=16
 const profile=[[-20,-.36],[-16,1],[-13,1.3],[-10,2.3],[-7,2.6],[-5,3.8],[-3,4.6],[-1.4,5.27],[.2,5.34],[.95,4.86],[1.45,4.16],[1.32,3.8],[.7,3.98],[-.63,3.4],[-.5,2.5],[.18,.85],[1.57,-.14]]
 for(let i=0;i<=N;i++){
  const z=i-27,r=-.28*z+1.06*sin(z*.56),k=(.89+.15*sin(z*1.27)+.18*cos(z*.44))*ease(27,21,Math.abs(z))
  for(let j=0;j<=M;j++){
   const [x,h]=profile[j],n=i*(M+1)+j
   p.push(x+r,h*k,z);uv.push(j*.27,z/5)
   if(i&&j)ix.push(n-M-2,n-M-1,n,n-M-2,n,n-1)
  }
  if(i>3&&i<N-3)for(let j=0;j<4;j++){
   const a=rand(-1.58,1.36)
   ball(lip,j===2?0x95cdd8:white,a+r,5*k+rand(-.46,.49),z,rand(.49,1.39),rand(.29,.79),rand(.69,1.79),6)
  }
 }
 model(wave,geometry(p,ix,uv),water,0,0,0,false)
 // Sloping water necks and trailing combs break the outline above the river.
 for(const z of [-14,-5,6,15]){
  const h=rand(2.89,4.79),peak=group(lip,-.28*z,4.29,z)
  const neck=ball(peak,0xa2dedd,-.79,h*.36,0,1.4,h*.78,1.05)
  neck.rotation.z=-.44
  ball(peak,white,.72,h,0,1.24,1.16,1.05)
  ball(peak,white,1.89,h-.41,0,1.41,.71,.83).rotation.z=-.45
  for(let k of [-1,1])cone(peak,white,.23,h+1,k*.56,.41,.02,1.44).rotation.z=.38
  for(let j=0;j<12;j++)ball(peak,white,-.21-j*.36,h+.54-j*j*.039,.42*sin(j*5),.69,.54,.64,6)
 }
 bake(lip)
 const spray=new T.InstancedMesh(new T.OctahedronGeometry(1),glow(white,1.19),340)
 const o=new T.Object3D()
 spray.userData.weather=true;spray.frustumCulled=false;wave.add(spray)
 const drops=Array.from({length:spray.count},()=>[rand(-23,23),rand(.64,1.63),rand(2.1,6.7),rand(.06,.29),rand()])
 const riders=Array.from({length:9},(_,i)=>{
  const {p}=horse(.64,0,2.22+.21*sin(9*i))
  river.add(p)
  const wake=group(river)
  for(let j=0;j<16;j++)ball(wake,j%3?0x9cdceb:white,rand(-1.47,1.47),rand(-.3,.37),rand(-2.7,2.14),.51,.33,.79,6)
  bake(wake)
  return {p,wake}
 })
 const rescue=horse(.31,3.9,2.11,'rider',PI)
 anim.push((u,t)=>{
  const f=at(g,.089+.735*ease(0,.52,u),3.35+8*ease(.29,.45,u))
  rescue.p.visible=u<.49
  rescue.p.position.set(f.x,f.y,f.z);rescue.p.rotation.y=f.yaw+PI-.16
  const flow=front(u)
  wave.visible=u>.234&&u<.637
  wave.position.x=flow
  wave.scale.y=.02+.98*windowed(u,.341,.549,.076)
  if(wave.visible){
   for(const [i,[z,d,h,r,offset]] of drops.entries()){
    const k=(t*d+offset)%1
    o.position.set(-.28*z+k*6+sin(i*2),4.6*(1-k)+k*(1-k)*4*h,z+cos(t*4+i))
    o.scale.set(r,r*2.53,r).multiplyScalar(1-k*.71)
    o.rotation.z=-k*2.62;o.updateMatrix();spray.setMatrixAt(i,o.matrix)
   }
   spray.instanceMatrix.needsUpdate=true
  }
  for(const [i,{p,wake}] of riders.entries()){
   const {x,h,z,roll,visible}=swept(u,i)
   p.position.set(x,h,z)
   p.rotation.set(-.63*sin(PI*roll),.53+roll*1.06+.13*sin(i),-1.32*roll,'YXZ')
   wake.position.set(x,.04,z);wake.scale.set(1+2*roll,.87+.22*sin(t*6+i)+roll*3,1.24)
   p.visible=wake.visible=visible
  }
 })
 for(const k of [-1,1]){
  for(let j=0;j<10;j++){
   const post=set(.528+j*.0236,k*8.36)
   ball(post,0x495553,0,-.18,0,.66,.57,.71)
   cone(post,0x735737,0,.52,0,.12,.15,1.39)
   ball(post,glow(0xffd36d,1.8),0,1.21,0,.18,.16,.18)
  }
  for(let j=0;j<31;j++){
   const u=j<13?.14+j*.027:.803+(j-13)*.011
   const d=rand(23,53),cliff=set(u,k*d,-4)
   const h=rand(12,31)
   cone(cliff,j%2?0x586266:0x4e5454,0,h*.22,0,rand(8,13),rand(4,8),h,7).rotation.z=k*.21
  }
 }
}
