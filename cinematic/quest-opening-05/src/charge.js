import {mounted} from './cast-library.js'
import {cavalryWing} from './hosts.js'
import {riders,fieldState,sampleField} from './field.js'
import {limit} from './opening.js'
import * as T from 'three'
import {group,box,ball,rod,cone,bake,glow,halo} from './kit.js'
import {at,PI,ease,clamp} from './route.js'
import {form} from './sculpt.js'
const {sin,cos}=Math
// Infantry on the two shoulders, with a shield arm and a pivoting axe arm.
function defender(c,u,x,i){
 const a=c.site(u,x,-.12),p=group(a)
 form(p,0x41383a,[[.06,.63,.49],[1,.55,.45],[1.44,.49,.36],[2.12,.71,.46],[2.48,.29,.33]],9,.094)
 ball(p,0x615043,0,2.7,0,.375,.445,.364)
 form(p,0x292b34,[[2.69,.425,.422],[3,.397,.412],[3.26,.24,.243],[3.52,.01,.01]],9)
 for(const k of [-1,1]){
  ball(p,0xffba5b,k*.149,2.638,.332,.089,.031,.052)
  cone(p,0x58515a,k*.673,2.141,0,.34,.19,.51,7)
  rod(p,0x655248,[k*.671,2.01,0],[k*.842,1.48,.42],.157)
  rod(p,0x2e2931,[k*.11,3.04,.396],[k*.258,2.39,.299],.07)
 }
 const shield=group(p,-.556,1.36,.67)
 box(shield,0x322d33,0,0,0,1.507,2.24,.217)
 box(shield,0x6c493a,0,0,.121,1.28,2.021,.077)
 for(const k of [-1,1]){
  box(shield,0x3f3742,k*.592,0,.137,.105,2.32,.18)
  box(shield,0xd39666,k*.196,0,.22,.112,.839,.121).rotation.z=k*.592
 }
 p.remove(shield);a.add(shield);bake(shield);bake(p)
 const hand=group(a,.826,1.68,.427)
 rod(hand,0x5b3f2e,[0,-1.37,0],[0,2.97,0],.065)
 cone(hand,0x979599,0,3.05,0,.171,.014,.833,6)
 if(i%2===0)box(hand,0x8b8b92,-.281,2.711,0,.535,.663,.117).rotation.z=.226
 bake(hand)
 return {a,hand,shield}
}
export function charge(c){
 const {g,anim,horse,standard,march,rand}=c
 // Distances along the road keep all nine horses on each flank in step
 // with the kart, even on the tight inside line. Each rank hits separately.
 const slots=[[9.32,10],[13.25,4],[17.48,13],[10.21,23],[14.59,30],[18.9,35],[11.73,43],[21.71,49],[16.56,55]]
 // Replay seeking uses a sampled formation. Live karts and the rider
 // instances read the exact same race-clock snapshot, even after contact.
 const preview=fieldState()
 // A lance can fill the chase camera as the kart pulls ahead. Only omit
 // a passed horse between lens and kart. Leave physics and rear view alone.
 let eyeX,eyeZ,lineX,lineZ,lengthSq
 anim.push((v,t,dt,cam,s,cars)=>{
  if(!cars[0]?.battle)sampleField(preview,v*g.len/31.2,0)
  const car=at(g,v,cars[0]?.x||0)
  eyeX=cam.position.x;eyeZ=cam.position.z
  lineX=car.x-eyeX;lineZ=car.z-eyeZ
  lengthSq=lineX*lineX+lineZ*lineZ
 })
 cavalryWing(c,riders.length,(i,v,t,cars)=>{
  const h=(cars[0]?.battle||preview).riders[i],d=h.s-g.start-v*g.len
  if(!h.live||d< -35||d>143)return
  const f=at(g,(h.s-g.start)/g.len,h.x,-.05)
  if(d< -3.5&&d> -24&&lengthSq>16){
   const dx=f.x-eyeX,dz=f.z-eyeZ
   const a=clamp((dx*lineX+dz*lineZ)/lengthSq,0,1)
   if((dx-a*lineX)**2+(dz-a*lineZ)**2<2.26**2)return
  }
  f.yaw+=PI+h.turn;f.pitch*=-1
  f.roll=.12*h.turn+.036*sin(t*4+i);f.size=.99+.042*sin(i)
  return f
 })
 for(const k of [-1,1])standard(.67,k*10.3,0x77372a)
 volley(c)
 for(let i=0;i<6;i++)duel(c,.681+i*.024,i%2?1:-1,i)
 const floor=new T.CircleGeometry(1,14).rotateX(-PI/2)
 const umbra=new T.MeshBasicMaterial({color:0x291916,transparent:true,depthWrite:false,opacity:.334})
 const count=slots.length*2*10
 const pos=new Float32Array(count*3),dust=new T.BufferGeometry()
 dust.setAttribute('position',new T.BufferAttribute(pos,3))
 const plume=new T.Points(dust,new T.PointsMaterial({color:0xffda97,size:.57,transparent:true,opacity:.66,depthWrite:false}))
 plume.frustumCulled=false;c.root.add(plume)
 for(const k of [-1,1]){
  for(let i=0;i<5;i++)standard(.029+i*.098,25*k,0x1c5135)
  for(let i=0;i<3;i++)march(.674+.046*i,k,14,i%2?0x3e3441:0x493a32).position.y-=.15
  for(const [i,[lane,lead]] of slots.entries()){
   const key=i===1?(k>0?'t13restored':'t15'):null
   const named=key&&c.models[key]
   const scale=1.87+rand(-.09,.147),{p,r}=horse(.18,k*lane,scale,named?'bare':'rider',PI),phase=rand(0,6)
   if(named)mounted(c,r,key)
   const footprint=new T.Mesh(floor,umbra)
   footprint.scale.set(1.316,1,2.791);c.root.add(footprint)
   const hit=.602+.014*(i%3)+.009*k+.077*(i===0||i===1)+.093*(i===2||i===4)
   const down=i===3||i===8||i===0&&k>0||i===(k>0?4:6)
   const {a,hand,shield}=defender(c,hit,k*lane,i),spark=halo(a,0xffcd71,0,2.58,1,5.81,0)
   const clash=c.site(hit,k*lane,2.41)
   for(let j=0;j<10;j++){
    const f=j*2.4
    rod(clash,glow(0xffc55d,2.4),[.48*cos(f),.42*sin(f),0],[1.98*cos(f),2.27*sin(f),sin(3*f)],.036,4)
   }
   bake(clash)
   const ground=at(g,hit,k*lane),y=ground.y-.132,yaw=ground.yaw
   const offset=(i+(k===1?slots.length:0))*10
   anim.push((u,t)=>{
    const pace=u*g.len,metres=pace+lead+2.71*sin(phase+u*12)+5.32*ease(.314,.556,u)
    const d=metres-hit*g.len,blow=ease(-5,1,d),fall=ease(-1,21,d),settle=ease(8,24,d)
    const drift=sin(phase+t*1.8)*.39
    const s=down?Math.min(metres,hit*g.len+12):Math.min(metres-8.4*ease(0,19,d),hit*g.len+13)
    const f=at(g,s/g.len,k*(lane+drift+(limit(g.start+s)-6.04)*.41*(1-ease(.47,.586,s/g.len))+(down?1.83*fall:3.52*fall)), -.14)
    p.visible=metres>0&&s<.806*g.len&&s-pace> -15&&lane+lead*.08<26
    footprint.visible=p.visible
    footprint.rotation.set(f.pitch,f.yaw,0,'YXZ')
    footprint.position.set(f.x,f.y+.107,f.z)
    const tumble=down?fall:0
    p.position.set(f.x,f.y+1.46*sin(tumble*PI)+.63*tumble,f.z)
    p.rotation.set(-f.pitch-.37*blow+.38*settle+.995*sin(PI*tumble),f.yaw+PI-k*(.22*fall+.09*sin(t*3+phase)),k*(1.568*tumble+.054*sin(t*4+phase)),'YXZ')
 if(!named){
    r.rider.position.set(k*1.04*tumble,1.67-.95*tumble,-.173+2.08*tumble)
    r.rider.rotation.z=k*(.14*sin(t*6+phase)-1.31*tumble)
    r.rider.rotation.x+=.437*blow-.52*settle
 }
    if(down){
     for(const {hip,knee} of r.legs){hip.rotation.x*=1-settle;knee.rotation.x+=settle*.518}
    }else{
     if(settle>0)for(const {hip,knee} of r.legs){hip.rotation.x*=1-.82*settle;knee.rotation.x*=1-.82*settle}
     r.head.rotation.z=.16*settle*sin(3*t)
    }
    a.visible=d> -106&&d<lead+18
    hand.rotation.x=.32+.24*sin(t*4+phase)+1.25*ease(-17,-4,d)-1.82*fall
    const launch=ease(-1,16,d),flight=sin(PI*launch)
    const thrown=at(g,hit+launch*.012,k*(lane+(down?1.2:3.44)*launch))
    a.position.set(thrown.x,y+(down?1.21:2.54)*flight+.41*launch,thrown.z)
    a.rotation.set(-1.45*launch,yaw-.23*k+k*launch*1.42,k*.81*launch,'YXZ')
    // Let some shields spin loose and land outside the racing line.
    const toss=i%3===2?0:ease(-.8,25,d)
    if(toss>0){
     const point=at(g,hit+.016*toss,k*(lane+5.67*toss),1.3*(1-toss)+6.23*sin(PI*toss)+.16)
     shield.position.copy(a.worldToLocal(new T.Vector3(point.x,point.y,point.z)))
     shield.rotation.set(toss*7.8,k*toss*4,toss*6)
    }else{shield.position.set(-.556,1.36,.67);shield.rotation.set(0,0,0)}
    const burst=ease(-3,3,d)*(1-ease(3,10,d))
    spark.material.opacity=burst;clash.visible=burst>.02;clash.scale.setScalar(1.53*burst);clash.rotation.z=3*burst
    for(let j=0;j<10;j++){
     const q=(t*1.8+phase+.1*j)%1
     dust.attributes.position.setXYZ(offset+j,p.visible?f.x+sin(j+phase)*q*(2.05+3.81*flight)+sin(f.yaw)*q*6:0,p.visible?f.y+.18+q*(1.77+2.21*tumble+4.49*flight): -10000,f.z+q*cos(f.yaw)*6)
    }
   })
  }
 }
 anim.push(()=>{dust.attributes.position.needsUpdate=true})
}

// Small melees behind the broken ranks. Shields stay on the outer arms so
// that the silhouettes of the two swords are readable from the road.
function duel(c,u,k,index){
 const p=c.site(u,k*10.93,-.13),men=[]
 for(const side of [-1,1]){
  const soldier=group(p,0,0,side*1.738),coat=side===1?0x315945:0x4b3834,metal=side===1?0xb1a483:0x716572
  soldier.rotation.y=side===1?PI:0
  for(const d of [-1,1]){
   rod(soldier,0x4b3831,[d*.29,.11,d*.37],[d*.231,1.39,0],.163)
   ball(soldier,0x271d19,d*.29,.14,d*.37+.102,.211,.177,.394)
  }
  const chest=group(soldier,0,1.26,0)
  form(chest,coat,[[-.28,.625,.45],[.44,.409,.354],[1.17,.667,.391],[1.39,.341,.262]],10,.06)
  ball(chest,side===1?0xcf9666:0x736056,0,1.637,0,.344,.417,.338)
  form(chest,metal,[[1.69,.397,.384],[1.871,.394,.369],[2.074,.271,.264],[2.189,.066,.086]],9)
  for(let d of [-1,1])ball(chest,metal,d*.566,1.19,0,.293,.256,.392)
  rod(chest,metal,[0,1.872,.339],[0,1.49,.371],.051)
  cone(chest,coat,0,.316,0,.533,.517,.178,10)
  const shield=group(chest,-.693,.561,.386)
  for(let [r,z,col] of [[.829,0,metal],[.744,.07,coat],[.193,.16,metal]])cone(shield,col,0,0,z,r,r,.127,12).rotation.x=PI*.5
  bake(chest)
  const arm=group(chest,.567,1.122,.061)
  rod(arm,coat,[0,0,0],[.05,-.236,.47],.154)
  rod(arm,metal,[.05,-.236,.47],[-.36,0,.939],.121)
  ball(arm,0x694b37,-.35,0,1,.145,.144,.151)
  rod(arm,metal,[-.711,.116,1.159],[-.03,.116,1.159],.056)
  rod(arm,0xdad6c9,[-.351,.121,1.16],[-.35,1.45,2.173],.078,5)
  bake(arm);men.push({arm,chest,side})
 }
 const bright=halo(p,0xffbc47,0,2.69,0,4.32,0)
 c.anim.push((v,t)=>{
  const d=(v-u)*c.g.len
  p.visible=d> -76&&d<16
  if(!p.visible)return
  const beat=t*5.631+index*2.11
  for(const {chest,arm,side} of men){
   const attack=side*sin(beat)
   arm.rotation.x=-.406+.896*attack
   arm.rotation.y=-.246+.118*cos(beat)
   chest.rotation.x=.094+.21*attack
   chest.rotation.y=.234*sin(beat+.648)*side
   chest.position.z=.19*attack
  }
  bright.material.opacity=.86*Math.pow(Math.abs(cos(beat)),10)
 })
}
function volley(c){
 const arrows=group(c.root)
 for(let j=0;j<23;j++){
  const x=c.rand(-15,15),y=c.rand(-3,3),z=c.rand(-18,18)
  rod(arrows,0x352619,[x,y,z],[x,y,z+2.51],.046,4)
  ball(arrows,glow(0xff9148,2),x,y,z+2.51,.108,.097,.281,5)
 }
 bake(arrows)
 c.anim.push((u,t)=>{
  const q=(u-.226)/.286
  arrows.visible=q>0&&q<1
  if(!arrows.visible)return
  const f=at(c.g,.654-.413*q,0,10+24*sin(q*PI))
  arrows.position.set(f.x,f.y,f.z)
  arrows.rotation.set((q-.54)*.51,f.yaw,0,'YXZ')
 })
}
