import * as T from 'three'
import {group,box,rod,cone,ball,halo,glow,bake,solid,model,geometry} from './kit.js'
import {at,ease,PI,TAU,windowed} from './route.js'
import {armour} from './workshop.js'
import {foot} from './hosts.js'
import {lock} from './sculpt.js'
const {cos,sin}=Math
// Offset concentric fiery strands surround a moving, vertically slit pupil.
export function darkTower(c,p){
 const fixed=group(p),coal=0x201e28,ember=glow(0xff6e12,2.05)
 for(let i=0;i<5;i++){
  const r=14-1.7*i,u=12*i
  cone(fixed,coal,0,u+6,0,r,r-1.16,13,12)
  cone(fixed,0x393339,0,u+11,0,r-.44,r+.71,1.62,12)
  for(let j=0;j<12;j++){
   const a=j*PI/6,q=group(fixed)
   q.rotation.y=a
   cone(q,0x2d2831,0,u+8,r,.89,.061,19,5)
   box(q,ember,1.36,u+6,r-.27,.36,3.1,.36)
  }
 }
 for(let k of [-1,1]){
  for(let j=0;j<4;j++)lock(fixed,coal,[[k*(4.65+j),51,j-2,3.37],[k*(8+j),63,j-2,2.2],[k*(10.39+j*.83),71,j-2,1.29],[k*(9.41+j*.49),86-3*j,j-2,.01]],7)
  for(let i=0;i<4;i++)c.tower(fixed,k*(13+i*3),2,43-i*6,3.83,coal,0x12121a,false)
 }
 bake(fixed)
 const eye=group(p,0,72,2.29),iris=group(eye)
 for(let i=0;i<5;i++)ball(iris,glow([0xbf2402,0xeb4504,0xff8213,0xffbf32,0xffe087][i],1.5),0,0,i*.31,10.6-i*.93,5.44-i*.47,1.64,25)
 const dark=new T.MeshBasicMaterial({color:0x130602,fog:false})
 for(let i=0;i<114;i++){
  const a=i*TAU/114,r=9.61+1.37*sin(11*a)+.66*cos(38*a)
  lock(iris,i%3?ember:glow(0xffb51a,2.1),[[cos(a)*5.15,sin(a)*2.8,2.48,.132],[r*cos(a+.02),r*.53*sin(a+.02),1.03,.31],[r*1.21*cos(a),r*.69*sin(a),.08,.002]],4)
 }
 iris.scale.x=1.11
 iris.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.fog=false}})
 bake(iris)
 const pupil=ball(eye,dark,0,0,3.02,1.11,4.51,.537,24),haze=halo(eye,0xf45200,0,0,0,62,.51)
 c.anim.push((v,t)=>{
  pupil.position.x=1.96*sin(t*1.41)
  pupil.scale.x=.89+.18*sin(t*3.8)
  iris.scale.y=.97+.082*sin(t*9.3);haze.material.opacity=.41+.113*cos(11*t)
 })
}
export function blackGate(c){
 const {g,set,site,anim}=c
 const gate=set(.355),iron=0x2e2931
 for(let k of [-1,1]){
  c.tower(gate,15*k,0,28,6.5,iron,0x16151e)
  box(gate,iron,k*39,4,0,46,28,6)
  for(let j=0;j<12;j++){
   cone(gate,iron,k*(20+j*3.3),18,0,1.24,.01,13+3*sin(j),5)
   box(gate,0x554144,k*(20+j*3.3),9,3,1.3,18,1.4)
  }
  c.flames(gate,k*10,12.47,4,2.18)
 }
 box(gate,iron,0,16,0,27,6,6)
 for(let j=-5;j<=5;j++)cone(gate,iron,j*1.87,19.6,0,.89,.03,6,5)
 if(c.models.darklord){
  const rock=set(.28,-14.76)
  cone(rock,0x413237,0,-3,0,7.34,6.18,6.23,11)
  const p=site(.28,-14.8,.154),body=group(p)
  body.rotation.y=.72;body.scale.setScalar(1.21)
  const j=armour(c,body)
  anim.push((v,t)=>{
   j.Mace.rotation.x=-.93*ease(.125,.208,v)+1.34*ease(.208,.265,v)
   j.Core.rotation.y=.24*sin(2*t)
   j.Neck.rotation.x=.18-.26*ease(.18,.25,v)
  })
 }
 for(let enemy of [true,false])foot(c,120,(i,v)=>{
  const j=i>>1,k=i%2?1:-1
  const spread=(j%6)*.0086+.067*(1-ease(.046,.221,v))
  const f=at(g,.232+(enemy?1:-1)*spread,(10.45+Math.floor(j/6)*2.46)*k,-.18)
  f.yaw+=enemy?0:PI;f.fight=v>.149
  return f
 },enemy)
 c.bird(.684,1)
 const p=site(.954,43,-14)
 p.rotation.y-=.17
 darkTower(c,p)
}
export function volcano(c,p){
 const lava=glow(0xff4b09,2.4),pos=[],ix=[],uv=[]
 const r=(a,y)=>14.81+5.87*(1-y)**1.87+(1.04*cos(11*a+3*y)+.48*sin(31*a-6*y)+.64*sin(6*a+2*y))*(.57+.55*y)
 const point=(a,y,d=0)=>[(r(a,y)+d)*cos(a),-16+48*y+(1.44*sin(5*a)+1.03*cos(14*a))*y**6,(r(a,y)+d)*sin(a)]
 for(let j=0;j<=21;j++)for(let i=0;i<=96;i++){
  const a=TAU*i/96,k=pos.length/3
  pos.push(...point(a,j/21));uv.push(i/12,j/5)
  if(i&&j)ix.push(k-98,k-1,k,k-98,k,k-97)
 }
 model(p,geometry(pos,ix,uv),solid(0x634039,{map:c.maps.stone,normalMap:c.maps.sn,side:T.DoubleSide}))
 for(let i=0;i<19;i++){
  const path=[]
  for(let j=0;j<=21;j++){
   const t=j/21,a=i*TAU/19+.121*sin(t*9+i)+.044*sin(i*2+j)
   path.push([...point(a,t,.107),.153+.123*sin(t*11+i)**2])
   if(j%4===1)ball(p,0x462d2c,...point(a+.16,t),1.29,1.75,1.81,6)
  }
  lock(p,lava,path,6)
 }
 cone(p,lava,0,30.96,0,14.11,14.16,.45,31)
}
export function eruption(c,crater){
 const sparks=group(crater),embers=new T.InstancedMesh(new T.DodecahedronGeometry(1),glow(0xfb5013,1.93),96)
 sparks.add(embers);embers.frustumCulled=false
 const o=new T.Object3D(),burn=halo(crater,0xff5e11,0,38,0,92,.4)
 const host=group(crater);volcano(c,host);bake(host)
 const jets=[]
 for(let j=0;j<7;j++)jets.push(c.flames(crater,7*cos(j*.9),30,7*sin(j*.9),1.48))
 c.anim.push((v,t)=>{
  const blast=ease(.712,.776,v)
  burn.material.opacity=.189+blast*.5
  for(let [i,p] of jets.entries())p.scale.setScalar(.92+blast*(4.45+sin(i+t*3)))
  sparks.visible=blast>.01
  if(!sparks.visible)return
  for(let j=0;j<96;j++){
   const phase=((v-.712)*5.84+sin(j*7)**2*.56)%1,a=j*2.4,r=6+38*phase
   o.position.set(r*sin(a),30+52*phase*(1-phase)*4-34*phase**2,r*cos(a))
   o.scale.setScalar((.28+.63*cos(j*7)**2)*blast);o.updateMatrix();embers.setMatrixAt(j,o.matrix)
  }
  embers.instanceMatrix.needsUpdate=true
 })
 foot(c,84,(i,v)=>{
  const k=i%2?1:-1,u=.909+i%17*.004
  const f=at(c.g,u,k*(10.8+Math.floor(i/17)*2.51),-.37)
  f.roll=k*1.53*ease(.796+i%17*.005,.863+i%17*.005,v);f.fight=true;return f
 })
}
