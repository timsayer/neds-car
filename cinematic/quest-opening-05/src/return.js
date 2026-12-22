import * as T from 'three'
import {group,ball,box,rod,ring,cone,glow,halo,bake} from './kit.js'
import {PI,TAU,ease,windowed,at} from './route.js'
import {gold,marble,pale} from './built.js'
const {cos,sin}=Math
export function court(c){
 const {set,site,models,person,arch,party,lamp,standard,tower,anim,motes}=c
 for(const k of [-1,1]){
  for(let i=0;i<3;i++)tower(set([.069,.22,.93][i],k*28),0,0,24+i*4,6.3,marble,0x394f65)
  for(let i=0;i<5;i++)standard(.132+i*.024,k*10,0x1f3d5d)
 }
 arch(.096,marble,15);arch(.91,marble,14)
 party(.157,-1,6,'wave');party(.213,1,6,'wave')
 const hall=site(.49,0,-1.09)
 if(models.court){
  const nave=models.court.clone(true)
  hall.add(nave);nave.scale.setScalar(42)
  anim.push(u=>hall.visible=u<.793)
 }else for(let j=0;j<5;j++)arch(.295+j*.095,marble,16)
 const cross=set(.49)
 for(const k of [-1,1]){
  box(cross,gold,6.65*k,.026,0,.19,.037,118)
  for(let j=-3;j<=3;j++){
   const p=group(cross,8.327*k,.18,17.18*j)
   cone(p,0x776354,0,1.96,0,.376,.236,4.11,8)
   for(let a=0;a<3;a++){
    const b=a*.791-.791
    rod(p,gold,[0,2.82,0],[0,4.46-b*b,b],.077)
    lamp(p,0,4.55-b*b,b,.247)
   }
   box(p,0x1a3658,1.04*k,9.72,0,.152,6.35,3.12)
   for(let l of [-1,1])box(p,gold,1.04*k,9.72,1.43*l,.175,6.35,.115)
   rod(p,pale,[.931*k,8,0],[.931*k,11,0],.119)
   for(let n=0;n<3;n++)for(let l of [-1,1])rod(p,pale,[.93*k,8.77+n*.42,0],[.93*k,9.67+n*.524,.925*l],.087)
  }
  for(let j=0;j<4;j++)person('guard',.348+j*.092,8.31*k,'idle',2.88,0,-k*1.57)
 }
 for(const u of [.337,.509,.672]){
  const light=new T.PointLight(0xffdeb3,171,28,1.35)
  site(u,0,9.5).add(light)
 }
 const stage=set(.778,13.47)
 for(let i=0;i<4;i++)box(stage,i%2?0xb58d50:marble,0,i*.51,0,11.61-i*.66,.54,22.5-i*.81)
 tower(stage,13,0,38,6.8,pale,0x537384)
 const king=person('aragorn',.764,11.62,'idle',4.06,1.83,-.84)
 const crown=group(king.joint('Head'))
 ring(crown,gold,0,0,0,.076,.008,16).rotation.x=PI/2
 for(let i=0;i<9;i++){
  const a=i*TAU/9
  cone(crown,gold,.076*sin(a),.014,.076*cos(a),.011,.001,i%3?.038:.062,5)
 }
 bake(crown)
 person('lady',.791,11.42,'wave',3.91,1.83)
 person('wizard',.778,14.44,'raise',3.51,1.83)
 party(.797,-1,4,'bow',3.1)
 const sunrise=halo(king.p,0xffdb6d,0,5,0,5,.56)
 anim.push(u=>{
  const lower=ease(.667,.74,u)
  crown.position.y=.118+(.188*(1-lower))
  king.pose('Head',.36*windowed(u,.679,.735,.026))
  king.act=u>.743?'wave':'idle'
  sunrise.material.opacity=.74*windowed(u,.733,.744,.012)
 })
 motes(.79,0,2,24,37,18,159,0xffde71,.21,'snow')
}
export function rescue(c){
 const {site,person,party,anim,bird}=c
 const pair=[person('friend',.561,11.07,'kneel',3.03,1.49),person('bearer',.594,18.38,'kneel',3.09,1.49)]
 // Carry the same two figures from the ledge into the ascent. Blend in
 // world coordinates, keeping the model scale independent of the eagles.
 for(const [i,h] of pair.entries()){
  const origin=h.p.position.clone(),pivot=bird(.697+i*.036,1,true)
  const offset=new T.Vector3()
  anim.push((u,t)=>{
   const approach=ease(.243+i*.053,.456+i*.102,u),rise=ease(.455+i*.102,.742+i*.052,u)
   const side=15+i*4
   const p=origin.clone()
   p.y+=3.56+22*(1-approach)**2+36*rise*rise
   const yaw=at(c.g,.58).yaw,across=side*(1-approach)-45*rise,z=33*(1-approach)-73*rise
   p.x+=across*cos(yaw)+z*sin(yaw);p.z+=z*cos(yaw)-across*sin(yaw)
   pivot.position.copy(p);pivot.rotation.set(-.21+.58*rise,yaw+.57-.58*rise,.238*cos(PI*rise),'YXZ')
   pivot.visible=u>.274&&rise<1
   h.p.visible=u<.81&&rise<1
   h.p.position.copy(origin).lerp(offset.copy(p).add(new T.Vector3(0,-3.12,0)),ease(.408+i*.102,.463+i*.102,u))
  })
 }
}

export function sendoff(c,boat){
 const {person}=c
 box(boat,0x79573a,0,1.83,0,3.4,.24,7.01)
 for(let [i,who] of ['host','bearer','wizard'].entries()){
  const spot=group(boat,-1.23,1.946,1.78-i*1.77)
  person(who,.667,15,'wave',i===2?2.17:1.52,0,-1.41,spot)
 }
 for(let [i,who] of ['friend','music','keeper'].entries())person(who,.607+i*.018,9.95,'wave',2.94,0,1.56)
}
export function celebration(c){
 // Seed the stars once. Ballistic arcs rewind deterministically on replay.
 for(let i=0;i<6;i++){
  const u=.808+i*.046,k=i%2?1:-1,p=c.site(u,k*(8+i%3*4),17+i%3*5)
  const N=68,geo=new T.BufferGeometry(),a=new T.BufferAttribute(new Float32Array(N*3),3)
  geo.setAttribute('position',a)
  const mat=new T.PointsMaterial({color:[0xffcd46,0xff7448,0x89fff0][i%3],size:.61,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const stars=new T.Points(geo,mat)
  stars.frustumCulled=false;p.add(stars)
  const flash=halo(p,mat.color,0,0,0,10)
  c.anim.push((v,t)=>{
   const q=(t*.641+i*.47)%1
   p.visible=v>.568&&u>v-.16
   if(!p.visible)return
   mat.opacity=ease(1,.43,q);flash.material.opacity=.71*ease(.31,0,q)
   for(let j=0;j<N;j++){
    const f=2*j/N-1,r=11*Math.sqrt(1-f*f)*q,ang=j*2.4
    a.setXYZ(j,r*cos(ang),11*q*f-8*q*q,r*sin(ang))
   }
   a.needsUpdate=true
  })
 }
}
