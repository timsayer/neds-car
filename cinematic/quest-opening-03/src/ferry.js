// A cable ferry with two fixed slips. Board and leave across the end ramps.
// All distances use the same metre stations as the road and the wheel contact.
import * as T from 'three'
import {at,clamp,ease,windowed,PI} from './route.js'
import {V,group,box,ball,rod,cone,ring,inst,bake,glow,solid,random} from './kit.js'
import {river} from './water.js'
const {sin,cos}=Math
import {deckHalfLength as reach,deckHalfWidth} from './opening.js'
const rail=deckHalfWidth-.41,pitch=(reach-.87)/2
export const departure=.37,arrival=.71
export const berth=(g,u)=>clamp(g.len*u,g.len*departure+reach,g.len*arrival-reach)
export const swell=(u,t)=>windowed(u,.445,.635,.046)*sin(t*3.45)*.062
export function ferry(c){
 const {g,root,anim,site,set,lamp,maps,writing}=c,rnd=random(758)
 const planks=solid(0xcca575,{map:maps.wood,normalMap:maps.wn})
 const dark=0x54321e,rope=0xb69b64,iron=0x242d34,cream=0xffda90
 river(c,.303,.764,162,0x195666,-.63,0,.235)
 const sign=set(.278)
 for(const k of [-1,1]){
  cone(sign,dark,k*8.61,3.5,0,.25,.2,8.75)
  rod(sign,dark,[k*8.61,5.9,0],[k*5.52,8.64,0],.21)
  lamp(sign,k*7.9,6.15,0,.31)
 }
 box(sign,dark,0,8.58,0,17.7,.35,.41)
 writing(sign,'BUCKLEBURY FERRY',8.21,11.98)
 const stones=[],rushes=[],heads=[]
 for(const [u,k] of [[departure,1],[arrival,-1]]){
  const slip=set(u)
  for(const h of [-1,1]){
   for(let j=0;j<=5;j++){
    const x=h*(8.83+.05*cos(j)),z=j*k*3.32
    cone(slip,dark,x,.15,z,.41,.37,4.65)
    for(let i=0;i<3;i++)cone(slip,rope,x,1.44+i*.152,z,.419,.415,.126)
    if(!j){lamp(slip,x,3.21,z,.38);cone(slip,iron,x,2.62,z,.29,.3,.62)}
   }
   box(slip,planks,h*8.75,-.41,k*7.3,2.49,.83,15.04)
   const cable=set(departure,(rail+1.36)*h)
   if(k===1){
    const D=g.len*(arrival-departure)
    for(let i=0;i<3;i++)rod(cable,i===1?rope:dark,[0,1.03+i*.078,0],[0,1.03+i*.078,-D],.055,5)
   }
  }
  for(let i=0;i<204;i++){
   const x=(i%2?1:-1)*rnd(10.18,53),f=at(g,(k>0?.309:.755)+rnd(-.027,.026),x)
   const r=rnd(.31,1.52)
   stones.push([f.x,f.y-.69,f.z,1.47*r,r,r*1.18,i%2?0x595443:0x756451,i])
   for(let j=0;j<4;j++){
    const dx=f.x+rnd(-.76,.71),dz=f.z+rnd(-.81,.72),h=rnd(1.15,3.37)
    rushes.push([dx,f.y-.83+h*.44,dz,.116,h,.076,j%2?0x87923c:0x434e28,i,.26*sin(i+j)])
    if(i%3===0)heads.push([dx,f.y-.98+h*.9,dz,.085,.39,.085,0x6e3f24])
   }
  }
 }
 inst(root,new T.IcosahedronGeometry(1),solid(0xffffff),stones)
 inst(root,new T.ConeGeometry(1,1,4),solid(0xffffff),rushes)
 inst(root,new T.CylinderGeometry(1,1,1,5),solid(0xffffff),heads)
 const boat=group(root),fixed=group(boat)
 box(fixed,dark,0,-.65,0,deckHalfWidth*2-.29,1,reach*2-.08)
 for(let i=0;i<35;i++){
  const z=reach*((2*i+1)/35-1)
  box(fixed,i%3===1?0x967454:planks,0,-.097,z,deckHalfWidth*2,.19,reach*2/35-.014)
  for(const k of [-1,1])cone(fixed,iron,k*(rail-.94),.014,z,.063,.064,.016,6)
 }
 for(const k of [-1,1]){
  const x=k*rail
  box(fixed,0x173b36,x,-.38,0,.91,1.27,reach*2)
  box(fixed,cream,x,.36,0,.91,.14,reach*2)
  for(let j=0;j<5;j++){
   const z=(j-2)*pitch
   cone(fixed,dark,x,.84,z,.27,.24,2.18)
   cone(fixed,rope,x,1.51,z,.284,.285,.33)
   if(j<4){
    for(let n=0;n<5;n++){
     const P=f=>[x,1.57-.44*sin(f*PI),z+pitch*f]
     rod(fixed,rope,P(n/5),P((n+1)/5),.063)
    }
   }
   if(!j||j===4){
    cone(fixed,iron,x,2.39,z,.14,.13,1.41);lamp(fixed,x,3.36,z,.38)
    box(fixed,iron,x,3.99,z,.84,.13,.86)
   }
   if(j%2)ring(fixed,0xcd562c,x,.84,z-1.56,.77,.18).rotation.y=PI/2
  }
  const side=group(fixed,x,1.2,-4.13)
  for(const h of [-.48,.48])box(side,dark,k*.57,.06,h,.43,.78,.12)
  rod(side,iron,[k*.31,.04,0],[k*1.59,.04,0],.155)
  ring(side,rope,k*1.36,0,0,.56,.115).rotation.y=PI/2
 }
 bake(fixed)
 const wheel=group(boat,rail-.55,1.45,-4.13)
 ring(wheel,dark,0,0,0,.74,.098).rotation.y=PI/2
 for(let i=0;i<8;i++){const a=PI*i/4;rod(wheel,rope,[0,0,0],[0,.91*cos(a),.91*sin(a)],.058)}
 bake(wheel)
 // Spray moves backwards along both sides and expands out from the bow.
 const foam=new T.InstancedMesh(new T.IcosahedronGeometry(1),new T.MeshBasicMaterial({color:0xe4faff,transparent:true,opacity:.72,depthWrite:false}),294)
 const temp=new T.Object3D()
 foam.frustumCulled=false;boat.add(foam)
 anim.push((u,t)=>{
  const pos=berth(g,u),a=at(g,pos/g.len)
  boat.position.set(a.x,a.y+swell(u,t),a.z);boat.rotation.y=a.yaw
  wheel.rotation.x=-pos*.68
  const underway=windowed(u,.443,.629,.032)
  foam.visible=underway>0
  if(!foam.visible)return
  for(let j=0;j<foam.count;j++){
   const f=(j*.61803+t*.72)%1,h=sin(f*PI)
   temp.position.set((j%2?-1:1)*(deckHalfWidth+f*(1.93+.86*cos(j))),-.64+.76*h*h*Math.abs(sin(j*47.2)),-reach+f*reach*2)
   temp.scale.set(.32,.113,.62).multiplyScalar(h*underway)
   temp.updateMatrix();foam.setMatrixAt(j,temp.matrix)
  }
  foam.instanceMatrix.needsUpdate=true
 })
}
