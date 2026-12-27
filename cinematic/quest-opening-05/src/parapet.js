// A running relay on the wall, staged for the view from the racing line.
// Use the supplied articulated company rigs throughout this shot.
import {PointLight} from 'three'
import {group,box,ball,rod,cone,bake,V} from './kit.js'
import {form,lock} from './sculpt.js'
import {at,PI,ease,windowed,mix} from './route.js'
import {plantFeet} from './feet.js'
const gold=0xf2ca6d,wood=0x6d4124,iron=0x46505b,blade=0xdbe4e6
export const ladders=[.31,.394,.46,.542]
export const contact=.021
function equip(a,bow){
 const back=group(a.joint('Torso')),hood=group(a.joint('Head'))
 // Heavy geometric trim and a compact, split axe head against a long
 // flexible bow. Strong silhouettes also distinguish them at a distance.
 if(bow){
  if(!a.tailored){
  const tube=group(back,-.17,.16,-.213)
  tube.rotation.z=-.55
  for(const y of [-.173,.146])cone(tube,gold,0,y,0,.105,.104,.025,9)
  cone(tube,wood,0,0,0,.083,.105,.39,9)
  for(let i=-2;i<=2;i++){
   const x=i*.032,y=.43+.02*Math.cos(i)
   rod(tube,wood,[x,.14,0],[x,y,0],.008)
   ball(tube,0xeae8c9,x,y,0,.018,.056,.013)
  }
  }
  const stave=group(a.joint('HandL'))
  for(const k of [-1,1]){
   lock(stave,gold,[[0,0,0,.025],[0,.24*k,.04,.02],[0,.48*k,-.054,.014],[0,.588*k,-.146,.008]])
   rod(stave,0xeceaca,[0,.588*k,-.146],[0,0,-.24],.004)
   rod(stave,wood,[0,.04*k,0],[0,.16*k,.03],.027)
   if(!a.tailored)lock(hood,0xc4a05f,[[k*.192,.167,-.035,.081],[k*.18,.062,-.192,.078],[k*.136,-.219,-.19,.05],[k*.15,-.428,-.254,.003]])
  }
  bake(stave);a.stave=stave
 }else{
  if(!a.tailored){
  form(hood,iron,[[.065,.279,.262],[.165,.289,.27],[.277,.219,.19],[.333,.087,.096],[.344,.001,.001]],12)
  for(const y of [.071,.105])cone(hood,gold,0,y,0,.292,.289,.018,12)
  for(let j=-3;j<=3;j++){
   const k=j/3
   lock(hood,j%2?0x8a4725:0x6f341e,[[k*.18,-.024,.202,.067],[k*.177,-.126,.228,.067],[k*.157,-.268,.261,.052],[k*.142,-.358+.057*k*k,.27,.008]])
   if(Math.abs(j)===2)ball(hood,gold,k*.162,-.215,.24,.059,.023,.06)
  }
  }
  const axe=a.grip
  rod(axe,wood,[0,-.24,0],[0,.68,0],.033)
  for(const k of [-1,1]){
   lock(axe,iron,[[0,.556,0,.074],[0,.56,.143*k,.098],[0,.54,.214*k,.164]])
   box(axe,blade,0,.536,.223*k,.071,.361,.045).rotation.x=.18*k
  }
  for(const y of [-.235,.35,.67])cone(axe,gold,0,y,0,.052,.046,.054,9)
  bake(axe)
 }
 for(const k of [-1,1]){
  if(a.tailored)continue
  const plate=group(a.joint('UpperArm'+(k>0?'L':'R')))
  ball(plate,bow?0x31583e:iron,0,.003,0,.126,.11,.145)
  cone(plate,gold,0,-.032,0,.126,.135,.021,10)
  bake(plate)
 }
 if(!a.tailored){bake(back);bake(hood)}
}
// A short acceleration and braking ramp, with constant stride speed
// across the middle. Endpoints have zero velocity. Distances stay fixed
// throughout each bow volley and each axe swing.
export function wallRun(j,u){
 const first=ladders[j],second=ladders[j+2],gap=j?.012:.025
 const half=j?.017:.031,lead=j?.021:.016
 const beat=stop=>stop-contact-lead
 const a=beat(first),b=beat(second)
 function stride(start,end,x,y){
  const r=Math.min(.009,(end-start)*.24),v=Math.max(0,Math.min(end-start,u-start))
  const d=Math.min(v,end-start-v)
  const tail=d<r?d*d/(2*r):d-r/2
  return mix(x,y,v<(end-start)/2?tail/(end-start-r):1-tail/(end-start-r))
 }
 const left=first-gap,right=second-gap
 const q=u<a-half?stride(.113,a-half,.113+(j?.006:.038),left):
  u<a+half?left:u<b-half?stride(a+half,b-half,left,right):
  u<b+half?right:stride(b+half,.638,right,.638+(j?.009:.04))
 const stop=u<(a+b)/2?first:second,d=u-beat(stop)
 return {q,stop,d,half,planted:Math.abs(d)<=half}
}
export function relay(c){
 const {root,g,person}=c
 const runners=[0,1].map(j=>{
  const a=person(j?'gimli':'legolas',.32,9,'run',j?3.09:3.73,1.18,PI,group(root))
  if(a.custom)return a
  if(a.tailored){
   a.joint('Head').scale.multiplyScalar(j?1.045:1.108)
   a.body.scale.x*=1.067
   equip(a,!j)
   return a
  }
  a.joint('Head').scale.multiplyScalar(j?.84:.75)
  const cape=a.joint('Cape')
  if(cape!==a.body){cape.scale.y*=.52;cape.scale.x*=.87}
  a.body.scale.y*=j?.96:1.13
  if(j)a.body.scale.x*=1.2
  equip(a,!j);return a
 })
 const torch=new PointLight(0xffdeae,57,13,1.7)
 root.add(torch)
 const arrow=group(root)
 rod(arrow,0xffe9a8,[0,0,-1.17],[0,0,1.17],.053)
 cone(arrow,blade,0,0,1.19,.133,.005,.43,5).rotation.x=PI/2
 bake(arrow)
 const muzzle=V(),goal=V(),point=V()
 c.anim.push((u,t)=>{
  arrow.visible=false
  torch.visible=u>.143&&u<.612
  const f=at(g,u+.019,5.04,7.55)
  torch.position.set(f.x,f.y,f.z)
  for(const [j,a] of runners.entries()){
   a.p.visible=u>.135&&u<.605
   if(!a.p.visible)continue
   const {stop,q,planted,d,half}=wallRun(j,u)
   const f=at(g,q,j?10.65:8.38,1.18)
   a.p.position.set(f.x,f.y,f.z)
   a.p.rotation.y=f.yaw
   const attack=windowed(d,-half+.006,half-.006,.006)
   const answer=windowed(u,j?.302:.382,j?.326:.402,.009)
   const progress=(d+half)/(2*half),shots=stop===ladders[0]?2:3
   const cycle=j?progress:(progress*shots)%1
   const swing=ease(.47,.89,cycle)
   a.body.rotation.y=mix(PI,j?2.22:2.57,attack)
   a.act=planted?'idle':'run'
   if(a.custom){
    if(!planted)a.play(j?2:1,(q*g.len/(j?7.13:9.07))%1,true)
    else if(cycle<.57)a.play(3,ease(0,.57,cycle),true)
    else a.play(4,ease(.57,1,cycle),true)
    if(!j&&planted&&cycle>.61&&cycle<.99){
     const hit=at(g,stop-1.3/g.len,11.1,5.27)
     a.joint('HandL').getWorldPosition(muzzle)
     const flight=ease(.61,.99,cycle)
     goal.set(hit.x,hit.y,hit.z)
     point.lerpVectors(muzzle,goal,flight);point.y+=.17*Math.sin(PI*flight)
     arrow.position.copy(point);arrow.lookAt(goal);arrow.visible=true
    }
    continue
   }
   a.pose('Torso',.14+attack*(j?-.32+.69*swing:-.093),attack*(j?.58-1.24*swing:-.56))
   a.pose('Head',.01,-.53*attack+(j?.69:-.71)*answer)
   if(j){
    a.pose('UpperArmR',-.61+attack*(-1.96+1.72*swing),0,-.53)
    a.pose('ForearmR',-.54+.37*attack)
    a.grip.rotation.x=.88+attack*(.88+1.02*swing)
   }else{
    a.pose('UpperArmL',-.52-attack*.91,0,.37)
    a.pose('ForearmL',-.38+.28*attack)
    a.pose('UpperArmR',-.65-attack*.77,-attack*.73,-.31-.7*attack)
    a.pose('ForearmR',-.66-.97*attack)
    a.stave.rotation.x=.98+.61*attack
   }
   plantFeet(a)
   if(!j&&planted&&cycle>.61&&cycle<.99){
    const v=ease(.61,.99,cycle),hit=at(g,stop-1.36/g.len,10.49,5.43)
    a.stave.getWorldPosition(muzzle)
    goal.set(hit.x,hit.y,hit.z)
    point.lerpVectors(muzzle,goal,v);point.y+=.37*Math.sin(PI*v)
    arrow.position.copy(point);arrow.lookAt(goal);arrow.visible=true
   }
  }
 })
}
