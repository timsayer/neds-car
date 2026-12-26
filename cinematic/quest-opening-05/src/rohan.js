import {mounted} from './cast-library.js'
import * as T from 'three'
import {group,box,rod,cone,ring,ball,halo,glow,bake,model,geometry} from './kit.js'
import {at,ease,PI,windowed} from './route.js'
import {lock,form} from './sculpt.js'
import {foot,cavalryWing} from './hosts.js'
import {plantFeet} from './feet.js'
const {sin,cos}=Math
const gold=0xe8b959,oak=0x74401e
export function adult(c,guard){
 if(guard.custom)return
 guard.joint('Head').scale.multiplyScalar(.753)
 guard.body.scale.y*=1.13
 c.anim.push(()=>{if(guard.p.visible)plantFeet(guard)})
}
export function courtOfRohan(c){
 const {g,person,anim,set,site}=c
 const front=set(.349)
 for(let s of [-1,1]){
  for(let i=0;i<5;i++){
   const p=set(.193+.029*i,s*(i%2?16:20))
   box(p,oak,0,-3,0,9,15,8.7)
   for(let k of [-1,1])box(p,i%2?0xb98338:0xd6a553,k*2.46,5.62,0,6.61,.55,9.61).rotation.z=-k*.55
   for(let j=-2;j<=2;j++)box(p,0x613526,j*1.91,1.37,4.43,.32,6.27,.33)
  }
  rod(front,gold,[s*21,11,0],[-s*4.11,21.2,0],.47)
  lock(front,gold,[[s*3.42,20.61,0,.45],[s*5.41,22.12,0,.73],[s*6.57,21.97,0,.72],[s*7.49,20.64,0,.33]],9)
  cone(front,oak,s*5.1,22.72,0,.28,0,1.41,6)
  box(front,0x184933,s*11,6.6,1,3.31,10,1)
  ring(front,gold,s*11,7,1.56,1.23,.114)
  for(let j=0;j<4;j++)rod(front,gold,[s*(10.4+.375*j),2,1.54],[s*(10.4+.375*j),4,1.54],.068)
 }
 c.writing(group(front,0,0,2.4),'EDORAS',13.2,15.8)
 const king=person('theoden',.536,11.95,'idle',4.08,.28,-1.24)
 const wiz=person('wizard',.56,9.95,'restore',3.21,.28,.52)
 const niece=person('eowyn',.516,13.14,'idle',3.74,.28,-.36)
 const nephew=person('eomer',.497,12.63,'idle',3.98,.28,-1.83)
 const whisper=person('grima',.53,14.17,'idle',3.54,.28,-1.84)
 const hair=new T.MeshLambertMaterial({color:0xd9d1bc})
 for(let a of [king,nephew]){
  if(a.custom)continue
  const h=a.joint('Head'),p=group(h),mail=group(a.joint('Torso'))
  for(let k of [-1,1]){
   ball(mail,0x826339,k*.207,.21,.009,.108,.092,.139)
   for(let i=0;i<4;i++)lock(mail,gold,[[.019*k,.082-i*.029,.168,.005],[.149*k,.151-i*.029,.14,.008],[k*.207,.19-i*.031,.049,.004]])
   for(let j=0;j<6;j++){
    const x=k*(.015+.018*j)
    lock(p,a===king?hair:0xae7843,[[x,.052,.131-.34*Math.abs(x),.018],[x,.016,.167,.025],[x*.95,-.082+.009*j,.21,.022],[x*.41,-.181+.016*j,.251,.002]])
   }
  }
  if(a===king){
   ring(p,gold,0,.228,0,.187,.023).rotation.x=PI/2
   for(let i=-3;i<=3;i++)ball(p,gold,.177*sin(i*.41),.234,.179*cos(i*.41),.018,.078-.013*Math.abs(i),.028)
  }else{
   form(p,0x7e6b53,[[.194,.187,.182],[.263,.176,.169],[.344,.101,.125],[.39,.018,.02]],14)
   lock(p,0xb53b23,[[0,.372,0,.067],[0,.487,-.074,.063],[0,.434,-.259,.052],[0,.139,-.332,.012]])
   rod(p,gold,[0,.373,.048],[0,.191,.185],.019)
   rod(a.grip,0xb8c6cb,[0,0,0],[0,1.09,0],.036,4)
  }
  if(a!==king)bake(p)
  bake(mail)
 }
 const light=halo(wiz.p,0xfff3c5,0,4.56,0,14)
 const shadow=site(.536,11.95,3.61),vapour=group(shadow)
 for(let j=0;j<10;j++)ball(vapour,0x251e2a,sin(j*4)*.31,j*.346,cos(j*4)*.43,.29,.49,.28,7)
 bake(vapour)
 const old=new T.Color(0xefebe4),young=new T.Color(0x935022)
 const beard=group(king.joint('Head')),age=group(king.joint('Head'))
 if(!king.custom){
 for(let i=-6;i<=6;i++){
  const x=.018*i
  lock(beard,hair,[[x,.017,.143,.022],[x,-.11,.216,.021],[x*.68,-.271+.011*Math.abs(i),.177,.017],[x*.32,-.54+.02*Math.abs(i),.146,.003]])
 }
 for(const k of [-1,1]){
  for(let i=0;i<4;i++)rod(age,0x805547,[.015*k,.162+.013*i,.146],[.087*k,.159+.013*i,.119],.004,5)
  ball(age,0x796456,.068*k,.071,.146,.046,.018,.012)
 }
 }
 const restored=c.models.t13restored?person('restored',.536,11.95,'idle',4.08,.28,-1.24):null
 const riseBones=[]
 if(restored){
  const throne=c.set(.536,11.95,.28)
  throne.rotation.y-=1.24
  box(throne,oak,0,.63,-.55,2.54,1.26,1.94)
  box(throne,0x295140,0,1.22,-.55,2.42,.21,1.86)
  box(throne,oak,0,2.44,-1.46,2.59,4.82,.32)
  box(throne,0x295140,0,2.79,-1.25,2.24,3.61,.15)
  for(const k of [-1,1]){
   rod(throne,gold,[k*1.24,0,-1.32],[k*1.24,5.18,-1.32],.103)
   ball(throne,gold,k*1.24,5.21,-1.32,.147,.19,.147)
  }
  restored.play(2,0,true)
  restored.body.traverse(b=>{if(b.isBone)riseBones.push([b,b.quaternion.clone(),b.position.clone()])})
 }
 const flashLamp=new T.PointLight(0xffe4a2,0,15,1.42);king.p.add(flashLamp);flashLamp.position.set(-3,4,2)
 const spell=group(c.root)
 const rodTip=wiz.joint('StaffTip'),foot=wiz.p.position.clone(),towards=king.p.position.clone().sub(foot).normalize()
 const dest=group(king.joint('Torso'),0,.14,.13)
 const beam=cone(spell,glow(0xfff1b7,2.2),0,0,0,.087,.021,1)
 const lightUp=new T.Vector3(0,1,0),A=new T.Vector3(),B=new T.Vector3()
 const hand=wiz.joint('HandL'),arm=wiz.joint('ForearmL')
 const wrist=hand.quaternion.clone(),elbow=arm.quaternion.clone(),point=new T.Quaternion()
 const shaft=rodTip.position.clone().normalize()
 const tipLight=halo(rodTip,0xfff4bf,0,0,0,1.24,0)
 
 anim.push((v,t)=>{
  const change=ease(.514,.541,v),expel=ease(.51,.544,v)
  const hit=windowed(v,.509,.52,.004),thrust=ease(.498,.51,v)*(1-ease(.521,.544,v))
  beard.scale.y=1-.79*change;beard.scale.x=1-.37*change;age.visible=change<.39
  flashLamp.intensity=hit*112+change*27
  // Restore the sampled pose first, including when the car stops for a
  // moment and the mixer reuses its previous animation sample.
  hand.quaternion.copy(wrist);arm.quaternion.copy(elbow)
  wiz.sample('StaffRaise',.82*ease(.455,.493,v)+.17*ease(.493,.512,v),true)
  wrist.copy(hand.quaternion);elbow.copy(arm.quaternion)
  wiz.body.rotation.set(.24*thrust,.61+.18*thrust,0,'YXZ')
  wiz.p.position.copy(foot).addScaledVector(towards,1.36*thrust)
  // Bend from the elbow and rotate the wrist about the staff grip.
  arm.rotation.x-=.27*thrust
  king.pose('Torso',.72*(1-change)-.08*change-.22*hit)
  king.pose('Head',.33-.53*change,.14*sin(t))
  if(!king.custom)king.body.scale.y=3.7+.66*change
  if(restored){
   restored.body.visible=change>=.5;king.body.visible=!restored.body.visible
   const stand=ease(.528,.569,v)
   restored.play(1,ease(.538,.682,v),true)
   for(const [b,seat,pos] of riseBones){
    b.quaternion.slerp(seat,1-stand)
    b.position.lerp(pos,1-stand)
   }
   restored.p.position.copy(king.p.position)
   restored.p.position.x+=.65*stand*sin(king.p.rotation.y-1.24)
   restored.p.position.z+=.65*stand*cos(king.p.rotation.y-1.24)
  }
  dest.getWorldPosition(B)
  hand.parent.worldToLocal(B).sub(hand.position).normalize()
  hand.quaternion.slerp(point.setFromUnitVectors(shaft,B),thrust)
  tipLight.material.opacity=.91*thrust
  spell.visible=hit>0
  if(spell.visible){
   rodTip.getWorldPosition(A);dest.getWorldPosition(B)
   beam.position.lerpVectors(A,B,.5);beam.scale.y=A.distanceTo(B)
   beam.quaternion.setFromUnitVectors(lightUp,B.sub(A).normalize())
  }
  light.material.opacity=.34*windowed(v,.506,.522,.009)
  // Sweep the existing haze away from the king rather than over his face.
  king.pose('UpperArmR',-1.89*change,0,.41*change)
  hair.color.lerpColors(old,young,change)
  niece.pose('UpperArmL',-.36-.85*change,0,-.34)
  nephew.pose('ForearmR',-.3-.96*change)
  whisper.pose('Torso',.57-.81*expel)
  whisper.pose('UpperArmR',-1.22*expel)
  const f=at(g,.53-.054*expel,13.97-.9*expel,.28)
  whisper.p.position.set(f.x,f.y,f.z)
  vapour.visible=v>.51&&v<.544
  vapour.position.set(3*expel,10.44*expel,5.21*expel)
  vapour.rotation.z=expel*1.74;vapour.scale.setScalar(.81*sin(expel*PI))
  for(let a of [king,nephew,whisper])if(a.p.visible)plantFeet(a)
 })
}
// The same ground sample places the ramp, horses and sloping skyline.
export function defence(c){
 const {g,set}=c
 for(let i=0;i<19;i++)box(set(.039+i*.008,19),0x62554a,0,-7.12,0,21,14,5.1)
 foot(c,119,(i,v)=>{
  if(v>.29)return
  const f=at(g,.06+i%17*.006+.043*(1-ease(.035,.13,v)),10.43+Math.floor(i/17)*2.71,-.11)
  f.fight=true;f.size=1.12
  return f
 })
 for(let i=0;i<=62;i++){
  const u=.176+i*.008
  const p=set(u,9.87)
  box(p,0x807b73,0,-8.82,0,4.32,20,5.27)
  box(p,0x6b6561,1.79,1.53,0,.87,1.13,5.17)
  box(p,0xb1a18c,1.79,2.41,0,.95,1.09,1.83)
  box(p,0x58483c,15,-10.11,0,26,18,8.4)
  if(i%9===0)c.standard(u,-10.6,0x17493c)
 }
 foot(c,59,i=>{
  const u=.184+i*.0082
  if(u>.218&&u<.592)return
  const f=at(g,u,9.56,1.18)
  f.yaw+=1.55;f.fight=true;f.size=1.24;return f
 },false)
 foot(c,225,(i,v,t)=>{
  const u=.207+i%45*.0095,x=13.46+Math.floor(i/45)*3.27+7*(1-ease(u-.32,u-.039,v))
  const f=at(g,u,x,-1.11+.05*sin(7*t+i))
  f.yaw-=1.57;f.fight=true;f.size=1.28;return f
 })
}
export function relief(c){
 const {g,set,anim}=c
 const slope=set(.951),ride=c.site(.951,0),pos=[],ix=[]
 const ground=x=>.0142*Math.max(0,x-10)**1.81
 for(let i=0;i<=22;i++){
  let x=10+i*3
  pos.push(x,ground(x),-34,x,ground(x),36)
  if(i)ix.push(2*i-2,2*i-1,2*i,2*i,2*i-1,2*i+1)
 }
 model(slope,geometry(pos,ix,Array.from({length:92},(_,i)=>i%2?((i>>1)%2)*6:Math.floor(i/4)*.61)),new T.MeshLambertMaterial({color:0x908258,map:c.maps.grass,side:T.DoubleSide}))
 const sun=halo(ride,0xffdfa3,57,24,0,65,.84)
 const h=c.horse(.951,10,2.31,'white')
 const saddle=group(h.r.body,0,1.16,-.21)
 const rider=c.person('wizard',.951,0,'raise',1.44,0,0,saddle)
 const centre=ride.position,yaw=ride.rotation.y
 function loc(x,z){
  return {x:centre.x+x*cos(yaw)+z*sin(yaw),z:centre.z-x*sin(yaw)+z*cos(yaw),y:centre.y+ground(x),yaw:yaw-1.57,pitch:Math.atan(.0257*Math.max(0,x-10)**.81)}
 }
 // Keep using the race clock once the first horse reaches the foot
 // of the slope. Chapter progress is clamped during the tower pullback.
 let beat=0,began
 anim.push((v,t,dt,cam,s)=>{
  const approach=(s-g.start)/g.len
  if(v<.895){began=undefined;beat=(v-.94)*17}
  else{
   began??=t-(approach-.94)*17
   beat=Math.max(t-began,(approach-.94)*17)
  }
 })
 function charge(i){
  const captain=i<0,row=captain?0:1+Math.floor(i/9),lane=captain?0:i%9-4
  const t=beat-row*.276+.066*sin(i*2.61)
  const dir=lane<0||captain?-1:1
  const z=lane*4.99+.82*sin(i)
  // Ease onto a tight curved pursuit. Riders fan out along the shoulder
  // and come back up the slope. The nearest hoof stays off the road.
  const arc=Math.max(0,t)*1.67,r=5.42+row*.23
  const x=t<0?15.91-19.36*t:15.91-r*sin(arc)+.32*sin(2.67*arc)
  const f=loc(Math.max(9.04,x),z+dir*(r*(1-cos(arc))+3*arc))
  const turn=Math.atan2(dir*(r*sin(arc)+3),r*cos(arc)-.85*cos(2.67*arc))
  f.yaw+=turn*ease(-.24,.25,t)
  f.pitch*=cos(arc)
  f.roll=dir*(.111*sin(arc)+.052*sin(8*t+i))
  return f
 }
 anim.push((v,t)=>{
  const a=charge(-1)
  h.p.position.set(a.x,a.y,a.z);h.p.rotation.set(a.pitch,a.yaw,a.roll,'YXZ');h.p.visible=v>.77&&beat<5
  sun.visible=v>.779
  const strike=beat<0?ease(.788,.904,v):.51+.45*sin(beat*5.4+1.1)
  rider.sample('StaffRaise',strike,true)
  saddle.rotation.z=.14*sin(t*6)+.18*sin(beat*5.4)
 })
 if(c.models.t15){
  const other=c.horse(.951,10,2.31,'bare')
  mounted(c,other.r,'t15')
  anim.push(v=>{
   const a=charge(3)
   other.p.position.set(a.x,a.y,a.z)
   other.p.rotation.set(a.pitch,a.yaw,a.roll,'YXZ')
   other.p.visible=v>.775&&beat<5.6
  })
 }
 cavalryWing(c,36,(i,v)=>{
  if(v<.775||beat>5.6||i===3&&c.models.t15)return
  return charge(i)
 })
 foot(c,48,(i,v,t)=>{
  const line=Math.floor(i/16),x=12.32+2.23*line,z=i%16*2.53-19.17
  const d=beat-.25-.29*line-.23*sin(i*2.2)-.37*(i%5===1)
  const hit=ease(-.08,.44,d),fall=ease(0,.62,d)
  const f=loc(Math.max(10.15,x-.88*hit+.64*sin(6*t+i)*(1-fall)),z+hit*(z>0?1:-1)*2.77)
  f.yaw+=PI+.29*sin(i+t*3)*(1-hit)+1.18*hit
  f.fight=true;f.still=fall;f.bow=-1.58*fall;f.roll=.56*hit*cos(i)
  f.y+=1.86*sin(PI*fall)+.28*hit
  return f
 })
}
export function garrison(c){
 foot(c,99,(i,v)=>{
  const f=at(c.g,.192+i%33*.0094,-(10.21+Math.floor(i/33)*2.93),-.09)
  f.yaw+=1.07;f.fight=true
  f.roll=-1.53*ease(.419+i%33*.012,.49+i%33*.012,v)
  return f
 })
}
