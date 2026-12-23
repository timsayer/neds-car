import * as T from 'three'
import {at,ease,clamp,TAU,PI,windowed} from './route.js'
import {group,model,ring,glow,halo,inst,solid,geometry,ball,bake} from './kit.js'
import {lock} from './sculpt.js'
import {darkTower,eruption} from './shadow.js'
import {heat} from './heat.js'
const {sin,cos}=Math

// All actors, pit and camera refer to this shelf. x decreases towards
// the open throat. The handoff to the upper road is at x = -7.7.
export const shelfU=.724
export function doom(c){
 const {root,site,anim,g,person,maps,rand}=c
 const crater=group(root,g.centre.x,g.centre.y,g.centre.z)
 const shock=heat(c,group(crater,0,31,0))
 eruption(c,crater)
 const shelf=site(shelfU),fixed=group(shelf)
 const surface=solid(0x874c36,{map:maps.dirt,normalMap:maps.dn,side:T.DoubleSide,flatShading:true})
 const crest=[[-7.73,-.18,5.29],[-9.8,.86,5.12],[-11.7,1.04,4.12],[-13.9,1.02,2.34],[-14.8,.94,.42],[-13.94,1.04,-2.53],[-12.14,1.08,-3.41],[-10.3,1.05,-4.92],[-7.76,.23,-5.61]]
 const pos=[-11,1.08,0],ix=[],uv=[0,0]
 for(let k=0;k<3;k++)for(let [j,[x,y,z]] of crest.entries()){
  const i=pos.length/3,l=j===crest.length-1?i-j:i+1
  pos.push(x+k*k*1.06,y-[0,2+sin(j*3),17][k],z*(1+.15*k));uv.push((x+11)*.22+k,z*.22+k)
  if(!k)ix.push(0,i,l)
  else ix.push(i-9,i,l,l,l-9,i-9)
 }
 model(fixed,geometry(pos,ix,uv),surface)
 const stone=solid(0x493637,{flatShading:true})
 for(let j=0;j<7;j++)for(const k of [-1,1])ball(fixed,stone,-9.5-j*.56,.97-.43*rand(),k*(5.2-.35*j),.95,rand(.21,.76),.74,6)
 bake(fixed)
 const molten=glow(0xec3204,1.34)
 const fissures=group(crater)
 for(let j=0;j<21;j++){
  let a=j*TAU/21
  const row=[]
  for(let k=0;k<6;k++){
   const r=16.8+k*.163+rand(-.12,.1)
   a+=rand(-.042,.042)
   row.push([r*cos(a),30+.68*k,r*sin(a),.039+rand()*.1])
  }
  lock(fissures,molten,row,5)
 }
 bake(fissures)
 for(let k of [-1,1])for(let j=0;j<5;j++)c.motes(.08+j*.2,k*11,-3,9,16,24,52,0xff8738,.21)
 const bearer=person('bearer',shelfU,-10,'raise',3.74,1.1)
 const shadow=person('guide',shelfU,-12,'crouch',3.52,1.1)
 const flame=new T.PointLight(0xff9a47,245,22,1.61)
 shelf.add(flame);flame.position.set(-12,4,3.78)
 const token=group(shelf)
 ring(token,0x3d1806,0,0,-.035,.61,.191,56)
 for(const face of [-1,1])ring(token,glow(0xffb821,2.31),0,0,.137*face,.61,.098,56)
 ring(token,glow(0xfff3b8,3.3),0,0,.231,.619,.033,56)
 const spark=halo(token,0xffa22b,0,0,0,3.98,.38)
 const poolY=g.centre.y+31-shelf.position.y
 const flash=halo(shelf,0xffba3e,-21,poolY+.89,6.8,31,0)
 const blast=group(shelf,-21,poolY+.3,6.8)
 const wave=ring(blast,glow(0xffd64a,2),0,0,0,1,.034,80);wave.rotation.x=PI/2
 // The defenders stand on the rock on both sides of the final ridge.
 for(const k of [-1,1]){
  const ledge=c.set(.942,13.6*k,-.52)
  const top=solid(0x604239,{map:c.maps.dirt,normalMap:c.maps.dn})
  const p=[],uv=[],ix=[]
  for(let i=0;i<=31;i++)for(let [j,d] of [7.6,12,17.2,21.4,24.1].entries()){
   const h=[.32,.29,.15,-5.8,-54][j]
   const n=p.length/3
   p.push((d-13.6)*k,h+.064*sin(i*4+j),31-2*i);uv.push(d/5,i*.41)
   if(i&&j)ix.push(n-6,n-5,n,n-6,n,n-1)
  }
  top.side=T.DoubleSide
  model(ledge,geometry(p,ix,uv),top)
 }
 const collapse=site(.978,37,-15)
 collapse.scale.setScalar(.77);collapse.rotation.y-=.38
 darkTower(c,collapse)
 const footing=collapse.position.y
 const dust=Array.from({length:17},(_,i)=>halo(collapse,0x916d5a,rand(-17,16),rand(6,52),rand(-7,18),rand(23,46),0))
 const stoneFall=Array.from({length:91},(_,i)=>[rand(-11,11),rand(10,68),rand(-9,10),rand(.4,2),rand(1,5),rand(.5,2),0x231d25,i])
 const rubble=inst(collapse,new T.DodecahedronGeometry(),stone,stoneFall)
 // Position relative to the ledge, independent of the banking of the track.
 const local=(actor,x,y,z)=>{
  actor.p.position.set(x,y,z).applyQuaternion(shelf.quaternion).add(shelf.position)
 }
 anim.push((v,t)=>{
  const lunge=ease(.615,.653,v),wrestle=windowed(v,.646,.676,.015),sway=sin(245*v)*wrestle
  const take=ease(.669,.683,v),fall=clamp((v-.682)/.023),drop=clamp((v-.696)/.027)
  const slip=ease(.68,.697,v)
  const light=ease(.721,.726,v)*(1-ease(.736,.777,v))
  shock.value=light
  bearer.p.visible=v>.457
  local(bearer,-10.54-.36*sway+.14*take,1.11,-1.44-.41*sway-.73*take)
  bearer.body.rotation.y=-.76+.41*sway-.43*take
  bearer.act=take>.85?'kneel':'raise'
  bearer.pose('UpperArmR',-1.47-.52*sway-.98*take,0,.22)
  bearer.pose('UpperArmL',-1.42+.44*sway-.44*take)
  bearer.pose('Torso',.32+.28*sway+.46*take,.42*sway)
  local(shadow,-11.73-.49*take-.32*sway-8.07*fall,1.13+1.52*sin(PI*fall)-12.21*fall**2.61,3.51-2.78*lunge+.21*sway+1.89*fall)
  shadow.body.rotation.set(.38-.23*sway-.57*take+1.76*fall,2.52-.98*take+.48*fall,1.21*fall,'YXZ')
  shadow.act=lunge>.8?'raise':'run';shadow.p.visible=v>.456&&fall<1
  for(let k of ['R','L']){
   const hand=k==='R'?1:-1
   shadow.pose('UpperArm'+k,-1.24-.44*lunge-.87*take+.32*sway+.79*fall,0,hand*fall*1.14)
   shadow.pose('Forearm'+k,-.72+.28*fall,.31*hand)
  }
  token.visible=v>.548&&drop<1
  token.position.set(-11.32-.31*sway-.93*take-4*slip-4.75*drop,4.54+.43*sway+2.38*take+.74*sin(PI*drop)-(6.96-poolY)*drop**1.64,1.19+1.61*slip+4.01*drop)
  token.rotation.set(-.23-.54*drop+.39*sin(TAU*drop),.91-.31*drop+.25*sin(t*3),drop*TAU,'YXZ')
  token.scale.setScalar(.86+.35*take+.14*sin(PI*drop))
  spark.material.opacity=.37+.21*take
  flash.material.opacity=.96*light
  flame.intensity=92+27*cos(t*13)+470*light
  const spread=ease(.723,.75,v)
  blast.visible=spread>0&&spread<1;blast.scale.setScalar(.38+spread*14)
  const crumble=ease(.804,.927,v)
  collapse.rotation.z=-.93*crumble+.026*sin(t*34)*windowed(v,.798,.863,.04)
  collapse.position.y=footing-45*ease(.837,.951,v)
  rubble.visible=crumble>0&&crumble<1
  if(rubble.visible){
   const o=new T.Object3D()
   for(let [i,[x,y,z,s,h,d]] of stoneFall.entries()){
    o.position.set(x*(1+1.94*crumble),y+sin(i)*crumble*16-47*crumble**2,z*(1+crumble))
    o.rotation.set(i+7*crumble,i+5*crumble,9*crumble)
    o.scale.set(s,h,d);o.updateMatrix();rubble.setMatrixAt(i,o.matrix)
   }
   rubble.instanceMatrix.needsUpdate=true
  }
  dust.forEach((a,i)=>a.material.opacity=.44*ease(.818+.003*i,.915,v))
 })
}
