import * as T from 'three'
import {group,ball,box,cone,rod,ring,glow,halo,bake,merge} from './kit.js'
import {form,lock} from './sculpt.js'
import {blade} from './workshop.js'
import {at,ease,PI,windowed} from './route.js'
const {sin,cos}=Math
// Build each suit once. Empty eye sockets and a broken jaw remain outlined
// even on the low-power renderer where the bloom pass is off.
function revenant(king=false){
 const p=group(),bone=0xbce2c7,mail=0x477c72,shade=0x102b32
 form(p,0x337568,[[.1,.51,.37,-.16],[.81,.84,.52],[1.48,.52,.424],[2.53,.766,.46],[2.879,.32,.32]],21,.141,8)
 for(let j=0;j<11;j++){
  const a=j*.571
  lock(p,j%2?0x518d82:0x336258,[[.39*sin(a),2.42,.36*cos(a),.122],[.578*sin(a),1.27,.451*cos(a),.104],[.94*sin(a),.36+.29*sin(j*3),.694*cos(a)-.17,.138],[1.27*sin(a),-.57-.38*cos(j),.91*cos(a)-.75,.003]],5)
 }
 for(let k of [-1,1]){
  for(let j=0;j<5;j++)lock(p,bone,[[0,2.468-j*.14,.453,.041],[k*.479,2.494-j*.132,.369,.052],[k*.621,2.56-j*.142,.107,.014]],5)
  ball(p,mail,k*.71,2.48,0,.37,.28,.49)
  rod(p,bone,[k*.76,2.47,0],[k*1.001,1.7,.361],.119)
  rod(p,mail,[k*1.001,1.7,.361],[k*1.094,2.3,.996],.146)
  for(let j=0;j<4;j++)rod(p,bone,[k*1.13,2.28-j*.068,1],[k*.97,2.31-j*.068,1.203],.033)
 }
 ball(p,bone,0,3.11,.095,.498,.591,.45)
 box(p,shade,0,2.733,.403,.56,.228,.192)
 for(let i=-3;i<=3;i++)for(let k of [-1,1])box(p,bone,i*.074,2.727+k*.083,.517,.062,i%2?.076:.105,.064)
 for(const k of [-1,1]){
  ball(p,shade,k*.201,3.123,.491,.155,.129,.101)
  rod(p,bone,[k*.047,3.182,.57],[k*.386,3.308,.38],.056)
  cone(p,shade,k*.048,2.93,.534,.056,0,.193,5)
  lock(p,mail,[[k*.398,3.418,.179,.123],[k*.523,3,.022,.147],[k*.572,2.441,-.237,.012]])
 }
 form(p,mail,[[3.292,.557,.496,.112],[3.427,.54,.49,.11],[3.734,.244,.239,.027],[3.866,.029,.063]],12)
 const trim=king?0xffdb7f:0x99bc9f
 cone(p,trim,0,3.387,.116,.573,.578,.106,16)
 if(king)for(let j=0;j<9;j++)cone(p,trim,.509*sin(.698*j),3.696,.117+.512*cos(.698*j),.136,.014,j%3?.704:1.246,5)
 rod(p,mail,[1.042,1.42,1.01],[1.032,2.506,1.137],.082)
 rod(p,trim,[.547,2.478,1.132],[1.509,2.478,1.132],.079)
 form(p,bone,[[2.513,.162,.05,1.11,1.041],[4.272,.143,.057,1.11,1.041],[4.894,0,0,1.11,1.041]],4)
 merge(p)
 p.children[0].material=new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:king?.91:.75,emissive:0x125340,side:T.DoubleSide})
 const eyes=group(p)
 for(let k of [-1,1])ball(eyes,glow(0x76ffcb,4),k*.192,3.12,.591,.05,.049,.03)
 bake(eyes)
 return p
}
export function dead(c){
 const {site,set,arch,passage,anim,person,g,motes,lamp}=c
 arch(.107,0x485957,15,false)
 passage(.122,.392,0x233233,14,false,0x55ffc9)
 passage(.759,.907,0x233238,14,false,0x49e596)
 const rank=revenant()
 for(let i=0;i<18;i++){
  const u=.384+.0228*i,p=set(u)
  box(p,0x19232a,0,19.31,0,58,4,9)
  for(let k of [-1,1]){
   const wall=group(p,k*21,-1,0)
   cone(wall,0x25373a,0,8,0,5.21,8.91,25,7)
   cone(wall,0x304640,-7*k,17,0,.061,2.77,5+4.3*sin(i*4+k),6)
   if(i%3===0)lamp(wall,-6*k,6.18,0,.8,0x81ffcf)
  }
 }
 const hero=person('aragorn',.602,-10.35,'idle',4.33,.06,0)
 const sword=hero.custom?hero.grip:blade(hero.grip);sword.rotation.z=-.51
 const seat=set(.61,-12.34)
 box(seat,0x445355,0,-1.59,0,9.24,3.19,19.7)
 const court=site(.617,-12.93),spirit=c.models.t31?person('oathkeeper',.617,0,'idle',4.12,0,0,group(court)):null
 const king=spirit?.body??revenant(true)
 if(!c.models.t31){court.add(king);king.scale.setScalar(1.57)}const facing=Math.atan2(court.position.x-hero.p.position.x,court.position.z-hero.p.position.z)
 hero.p.rotation.y=facing;court.rotation.y=facing+PI
 const aura=halo(court,0x82ffc1,0,3.8,-1.41,11,.51)
 const light=new T.PointLight(0x86ffdb,168,16,1.45);site(.593,-7.77,6.77).add(light)
 const ray=halo(sword,0xaaffff,0,.692,0,1.34,.56)
 anim.push((u,t)=>{
  const vow=ease(.399,.523,u),answer=ease(.531,.61,u)
  const parry=windowed(u,.498,.512,.022)
  if(hero.custom)hero.play(11,ease(.459,.542,u),true)
  hero.body.rotation.y=0
  if(spirit){
   spirit.play(answer>0?2:0,answer>0?answer:t,answer>0)
   spirit.pose('UpperArmR',-.53-1.38*parry,.43*parry,-.33)
   spirit.pose('ForearmR',-.37-.66*parry)
   spirit.pose('Head',.5*answer)
   spirit.pose('Torso',.28*answer)
  }
  if(!hero.custom)hero.pose('UpperArmR',-.38*vow,0,.35*vow)
  if(!hero.custom)hero.pose('ForearmR',-.346-.729*vow)
  hero.pose('Head',-.19+.15*answer,-.335)
  ray.material.opacity=.73*windowed(u,.481,.55,.05)
  king.position.y=(c.models.t31?.21:.85)+.19*sin(2*t)-6*(1-ease(.351,.46,u))-.59*answer
  king.rotation.x=.275*answer
  aura.material.opacity=.23+.36*answer;light.intensity=94+149*vow+275*windowed(u,.501,.505,.006)
 })
 for(let i=0;i<26;i++){
  const k=i%2?1:-1,station=.219+i*.025,early=i<8
  const x=early||station>.726?8.42:9.47+(i%4)*1.41
  if(k===-1&&station>.54&&station<.669)continue
  const p=site(station,k*x),spirit=rank.clone(true);p.add(spirit)
  spirit.scale.setScalar(early?.812:.871+.19*cos(i))
  anim.push((u,t)=>{
   const wake=ease(station-.235,station-.083,u),depart=ease(.532,.928,u)
   const s=station+(early?0:.227*depart),f=at(g,s,k*(x+(8.52-x)*depart))
   p.visible=wake>0&&u<s+.064&&s<.994
   if(!p.visible)return
   p.position.set(f.x,f.y+1.12+.293*sin(t*2.37+i)-5*(1-wake),f.z)
   p.rotation.y=f.yaw-k*(.758+.21*sin(i+t)+2.31*ease(.533,.693,u))
   spirit.rotation.x=.13*sin(2*t+i)+depart*.32
  })
 }
 for(let j=0;j<7;j++)motes(.212+j*.101,0,.09,16,22,6,24,0x7affa9,.26,'leaf')
}
