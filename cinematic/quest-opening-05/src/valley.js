import {stride} from './stride.js'
import {outfit} from './travellers.js'
import * as T from 'three'
import {group,box,ball,rod,cone,ring,glow,halo,bake,solid,model,geometry,V,inst} from './kit.js'
import {oak} from './land.js'
import {at,PI,TAU,ease,windowed,mix} from './route.js'
import {surface,river} from './water.js'
import {castAt} from './summit.js'
import {plantFeet} from './feet.js'
const {sin,cos}=Math
const filigree=solid(0xd59634),archStone=solid(0xfff2de)
const shell=0xffe9bf,stone=0xcabfa6,teal=0x2e716b,jade=0x3c908a,wood=0x824927,gold=0xe4a341
function pinnacle(p,x,y,z,r,h){
 cone(p,teal,x,y+h*.19,z,r,.42*r,.38*h,12)
 cone(p,jade,x,y+h*.69,z,.435*r,.03,.62*h,12)
 cone(p,gold,x,y+.11,z,r*1.01,r*.98,.22,12)
 ball(p,gold,x,y+h,z,.25,.4,.25)
}
function lodge(p,x,y,z,h,r,n=8){
 const house=group(p,x,y,z)
 cone(house,stone,0,(h-27)*.5,0,r*1.28,r,h+27,n)
 for(const f of [h-6,h-1.1])cone(house,shell,0,f,0,r*1.24,r*1.24,.54,n)
 for(let i=0;i<n;i++){
  const a=i/n*TAU,q=group(house,r*sin(a),h-3.59,r*cos(a))
  q.rotation.y=a
  const w=PI*r/n
  box(q,wood,0,0,0,w*1.45,4.26,.31)
  box(q,glow(i%3?0xffc369:0xffedb0,1.34),0,0,.22,w*1.24,3.81,.14)
  box(q,wood,0,0,.37,.14,3.83,.14)
  for(let k of [-1,1]){
   rod(q,shell,[k*w*.66,1.03,.3],[0,2.3,.35],.13)
   cone(q,shell,k*w*.85,0,.16,.21,.14,4.59)
  }
 }
 // Slender recessed openings wrap the lower storeys facing the driver.
 for(let f=h-11;f>=-7;f-=7.6){
  const radius=r*(1+.28*(h-f)/(h+27))
  cone(house,stone,0,f-3.61,0,radius*1.095,radius*1.1,.44,n)
  for(let j=0;j<n;j++){
   const a=TAU*j/n,q=group(house,radius*sin(a),f,radius*cos(a))
   q.rotation.y=a
   const w=radius*.23
   box(q,wood,0,-.4,0,2.21*w,4.33,.37)
   box(q,(j%3?0x28444a:glow(0xffdc99,1.09)),0,-.42,.22,1.77*w,4.07,.16)
   box(q,gold,0,-.42,.32,.128,4.01,.14)
   for(const k of [-1,1]){
    rod(q,shell,[k*w,1.12,.35],[0,2.52,.36],.135,5)
    cone(q,shell,k*w*1.26,-.12,.16,.19,.13,6.68,6)
   }
  }
 }
 pinnacle(house,0,h-.63,0,r*1.48,5.4+r*1.32)
}
function arcade(c,u,roof=false){
 const a=c.set(u)
 for(const k of [-1,1]){
  const x=k*9.73
  cone(a,shell,x,1.03,0,1.26,.56,15.6,10)
  for(const h of [.16,1.08,7.9,8.43])cone(a,gold,x,h,0,h>2?.89:1.33,h>2?.96:1.2,.32)
  for(const j of [0,.86]){
   const pts=[]
   for(let i=0;i<10;i++){
    const f=i/9
    pts.push(V(k*(9.66*(1-f*f)-j*(1-f)),6+8.39*f-j,0))
   }
   model(a,new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,j?.144:.37,7,false),j?filigree:archStone)
  }
  c.lamp(a,x-k*.66,5.56,.58,.31)
  box(a,wood,x,9.1,0,1.51,.81,4.67)
  if(roof){
   const panel=box(a,teal,k*5.4,12.21,0,12.6,.77,8.2)
   panel.rotation.z=-k*.48
   rod(a,gold,[0,15.46,4.11],[11.2*k,9.54,4.11],.158)
  }else pinnacle(a,x,9.2,0,1.56,4)
 }
 const jewel=ring(a,gold,0,12.68,.12,1.1,.153);jewel.scale.y=1.38
 cone(a,glow(0xffd176,2),0,12.5,.12,.43,.01,1.52,7)
}
function falls(c,u,x,width,h){
 const {site,anim,rand}=c,p=site(u,x,-2.5),rock=group(p)
 p.rotation.y+=x<0?1.13:-1.19
 const shale=solid(0x8c968f,{map:c.maps.stone,normalMap:c.maps.sn})
 for(let i=-4;i<=4;i++){
  const y=h*(.82+.19*cos(i*1.6))
  cone(rock,shale,i*width*.223,(y-26)*.5,-12,6.91,5.56,y+26,8)
  ball(rock,0x598440,i*width*.225,y-.11,-11.71,5.71,1.13,5.88)
 }
 for(const k of [-1,1])for(let i=0;i<12;i++){
  const size=rand(2.31,4.36)
  ball(rock,shale,k*(width*.52+1.6),h*i/12,-5.71+rand(-1,1),size,6.2,size,7)
 }
 bake(rock)
 const mat=surface(c,0x8accdf,.68,true)
 // Narrow overlapping curtains leave the rock visible between streams. Use
 // the square of fall time for height and a linear runout from the lip.
 for(let i=0;i<9;i++){
  const offset=(i-4)*width*.102,span=rand(.087,.188)*width,reach=rand(6.22,9.82)
  const pos=[],uv=[],ix=[]
  for(let j=0;j<=32;j++)for(let k=0;k<5;k++){
   const t=j/32,a=j*5+k
   pos.push(offset+(k/4-.5)*span*(.75+.63*t)+.13*sin(j*.67+i),h*(1-t*t)+.13*cos(i),-7.15+t*reach+.19*cos(k*4+i))
   uv.push((offset+k*span/4)*.39,9.88*(1-t)+i*4.23)
   if(k&&j)ix.push(a-6,a-5,a,a-6,a,a-1)
  }
  model(p,geometry(pos,ix,uv),mat,0,0,0,false)
 }
 const pool=surface(c,0x317f85,.26)
 const basin=model(p,new T.CircleGeometry(1,60),pool,0,.11,2.71,false)
 basin.rotation.x=-PI/2;basin.scale.set(width*.91,Math.min(10,Math.abs(x)-11),1)
 const drops=new T.InstancedMesh(new T.SphereGeometry(1,5,4),new T.MeshBasicMaterial({color:0xecfffe,opacity:.28,transparent:true,depthWrite:false}),119)
 p.add(drops);drops.frustumCulled=false
 const o=new T.Object3D()
 anim.push((v,t)=>{
  for(let i=0;i<drops.count;i++){
   const f=(t*(.63+.15*cos(i))+i*.391)%1
   o.position.set(width*(i/drops.count-.5)+sin(i+f),.24+sin(f*2.73)*(1.2+i%4),1.75+3.87*f+cos(i*2.88))
   o.scale.set(1.36,1.68,.98).multiplyScalar(1-f*f)
   o.updateMatrix();drops.setMatrixAt(i,o.matrix)
  }
  drops.instanceMatrix.needsUpdate=true
 })
}
function council(c){
 const u=.514,deck=c.site(u,-19.85,.17),base=group(deck),role=castAt(c,deck,u)
 for(let j=0;j<3;j++){
  cone(base,j===1?gold:shell,0,-.32-j*.57,0,10.62+j*.28,10.48+j*.28,.61,48)
  ring(base,wood,0,0,0,[2.4,6.28,9.81][j],.089,56).rotation.x=PI/2
 }
 cone(base,stone,0,-14.3,0,13.1,10.79,26.01,24)
 for(let i=0;i<24;i++){
  const a=TAU*i/24,p=group(base,8.24*sin(a),0,8.24*cos(a))
  p.rotation.y=a
  for(const k of [-1,1])rod(p,gold,[0,.018,-1.74],[k*.64,.018,.61],.072)
 }
 // High-backed seats and a half colonnade only occupy the far rim of the dais.
 for(let j=0;j<8;j++){
  const a=2.39+j*.335,p=group(base,9.87*sin(a),0,9.87*cos(a))
  p.rotation.y=a
  cone(p,shell,0,5.51,0,.43,.29,11.02)
  for(const k of [-1,1])rod(p,gold,[0,7.7,0],[k*1.68,10.67,-.31],.14)
  box(p,wood,0,11,0,3.52,.36,1.63)
  cone(p,teal,0,12.8,0,1.83,.02,3.51,8)
  c.lamp(p,0,6.4,-.46,.219)
 }
 cone(base,wood,0,1.02,0,1.52,.87,2.12,12)
 cone(base,gold,0,2.14,0,1.71,1.56,.29,16)
 cone(base,0x321e23,0,2.32,0,1.47,1.46,.13,16)
 const elder=role('elder',-.93,-3.96,5.59,.36)
 const courier=role('bearer',3.9,.55,3.1,-1.81)
 const token=ring(deck,glow(0xffb41f,2.58),0,3,0,.765,.146,48)
 const glint=halo(deck,0xffc540,0,3,0,3.14,.49)
 const light=new T.PointLight(0xffc160,65,13,1.63)
 deck.add(light);light.position.set(0,4.21,1.4)
 const members=['friend','keeper','legolas','captain','wizard','aragorn','gimli','music'].map((part,i)=>{
  const a=2.37+i*.358+(i>=4?.51:0),x=7.44*sin(a),z=7.44*cos(a)
  const chair=group(base,x,0,z);chair.rotation.y=a+PI
  const height=[1.05,1.06,1.38,1.36,1.56,1.21,1.04,1.06][i]
  box(chair,wood,0,height*.5,0,1.86,height,1.54)
  box(chair,teal,0,height,-.05,1.86,.21,1.62)
  box(chair,wood,0,height+1.21,-.77,1.86,2.64,.21)
  for(let k of [-1,1])cone(chair,gold,k*.91,height+1.21,-.77,.082,.067,3.11)
  const r=role(part,x,z,[2.69,2.77,3.65,3.87,4.48,3.6,3.74,2.72][i],a+PI,'sit')
  return {a,r,x,z,height}
 })
 bake(base)
 c.anim.push((v,t)=>{
  const step=ease(.347,.404,v),offer=ease(.395,.434,v),lower=ease(.437,.458,v),pledge=ease(.443,.481,v)
  courier.p.position.x=4.46-2.13*step+1.48*pledge
  courier.pose('Torso',.42*offer-.46*pledge)
  courier.pose('UpperArmR',-.43-1.54*offer+1.68*pledge,0,-.29)
  courier.pose('Head',-.24+.59*step-.54*pledge)
  elder.pose('UpperArmR',-.37-1.02*pledge,0,-.74*pledge)
  elder.pose('ForearmR',-.33-.58*pledge)
  elder.pose('Head',.31*offer-.41*pledge,.26*step-.48*pledge)
  elder.pose('Torso',.106*offer-.14*pledge,.12*step-.24*pledge)
  elder.pose('Tresses',-.09+.075*sin(t*2.56),.073*cos(t*2.23))
  elder.pose('Panels',-.027+.024*sin(t*3.1),.035*sin(t*2))
  plantFeet(elder);plantFeet(courier)
  token.position.set(courier.p.position.x*(1-offer),2.31+.82*offer+.78*sin(offer*PI)-.56*lower,.59*(1-offer))
  token.rotation.set(.65*lower+.17,.21+.41*offer+.52*pledge,.2*cos(2*t))
  token.visible=glint.visible=v>.347
  glint.position.copy(token.position);glint.material.opacity= .17+.19*sin(PI*lower)
  light.intensity=27+34*offer-26*pledge
  for(let [i,{r,x,z,a,height}] of members.entries()){
   const rise=ease(.452+i*.004,.482+i*.004,v)
   r.act=rise>.64?'idle':'sit'
   r.p.position.set(x-1.63*rise*sin(a),0,z-1.63*rise*cos(a))
   if(r.council){
    r.council(t,height,rise,offer,step,.24*cos(i+5*pledge))
    continue
   }
   if(r.sample){
    r.sample('Idle',t)
    r.pose('Torso',.14*offer-.17*rise)
    r.pose('Head',.21*step-.22*rise,.24*cos(i+5*pledge))
    for(const side of ['L','R']){
     r.pose('Thigh'+side,-1.1*(1-rise))
     r.pose('Shin'+side,1.12*(1-rise))
     r.pose('Hem'+side,1.12*(1-rise))
    }
    r.body.position.y=(height-.68*r.body.scale.y)*(1-rise)
    continue
   }
   r.pose('Torso',.34*offer-.38*rise)
   r.pose('Head',.26*step-.43*rise,.32*cos(i+5*pledge))
   for(const limb of ['L','R']){
    r.pose('Thigh'+limb,-1.39*(1-rise));r.pose('Shin'+limb,1.41*(1-rise))
   }
   r.body.position.y=(height-.38*r.body.scale.y)*(1-rise)
   if(rise===1)plantFeet(r)
  }
 })
}
export function valley(c){
 const {set,center,site,anim,rand,person}=c
 const court=center(11)
 cone(court,0x75845f,0,-15,0,32,31,30,48)
 // Retaining arcade below the first terrace, directly beside the ascent.
 for(let j=0;j<32;j++){
  const a=TAU*j/32,q=group(court,31.05*sin(a),0,31.05*cos(a))
  q.rotation.y=a
  box(q,stone,0,-.76,.12,6.35,1.16,1.57)
  box(q,teal,0,-7.79,.31,4.74,9.96,.36)
  for(const k of [-1,1]){
   cone(q,shell,k*2.63,-7,.69,.39,.28,13.3)
   rod(q,shell,[k*2.39,-4.8,.66],[0,-2.04,.66],.31)
  }
  if(j%2)for(let i=-2;i<=2;i++)ball(q,0x65903d,1.13*i,-.45,.68,.99,1+cos(i*3+j)*.49,.86,6)
 }
 for(let j=0;j<14;j++){
  const a=TAU*j/14,q=group(court,26.5*sin(a),0,26.5*cos(a))
  q.rotation.y=a
  ball(q,j%2?0x93a94c:0x5a8b4a,0,.28,0,6.52,1.15,3.81)
  // Keep the western side clear through the presentation and vote.
  if(j%3===0&&j<9)oak(q,0,.3,0,.54,1,0xf9bc34)
 }
 // The inhabited terraces are on the cliff across the water. Preserve clear
 // views under the upper bridge and beside the council platform.
 for(let j=0;j<11;j++){
  const angle=-1.88+j*.315
  const p=group(court,-4+15*cos(angle),1.9,15*sin(angle))
  lodge(p,0,0,0,10.6+(j%4)*4.08,2.98+j%3*.43)
 }
 for(const [u,x,y,h,r] of [[.065,-36,0,21,6],[.092,55,0,34,7],[.219,44,4,28,7],[.244,30,1,23,5],[.312,35,4,38,6],[.443,32,0,27,6],[.555,42,0,35,7],[.689,48,0,18,5],[.825,-34,0,26,6],[.935,-37,2,31,7],[.885,36,-1,24,5]]){
  const p=set(u,x,y)
  lodge(p,0,0,0,h,r)
  for(let k of [-1,1])lodge(p,k*7,0,-6,h*.74,r*.72)
 }
 for(const u of [.054,.095,.214,.266,.281,.296,.311,.326,.615,.631,.647,.684,.799,.966])arcade(c,u,u>.25&&u<.33||u>.61&&u<.66)
 for(const k of [-1,1])for(let i=0;i<2;i++){
  const p=set(.157,k*13)
  box(p,stone,0,8.63,(i-.5)*11,3.4,22,3.81)
  rod(p,shell,[0,10,(i-.5)*11],[-k*8,20,(i-.5)*11],.94)
  box(p,gold,0,11,(i-.5)*11,3.97,.7,4.04)
 }
 falls(c,.074,32,21,46);falls(c,.232,-28,17,37);falls(c,.374,32,22,61)
 falls(c,.86,29,22,54);falls(c,.924,-23,16,38)
 river(c,.018,.143,19,0x408e92,-1.87,18)
 river(c,.854,.925,46,0x459694,.054)
 for(const [u,k] of [[.069,1],[.203,1],[.326,1],[.416,1],[.557,1],[.617,1],[.658,-1],[.826,1],[.962,-1]]){
  const plot=site(u,k*18.9,-1.4)
  ball(plot,0x789241,0,-2,0,7.16,2.37,6.7)
  oak(plot,0,0,0,1.04,1,0xffb832)
 }
 council(c)
 const pavement=[]
 const walkers=['bearer','friend','music','keeper','aragorn','wizard','legolas','gimli','captain'].map((r,i)=>{
  const k=i%2?1:-1,fig=person(r,.83+i*.009,k*10.32,'run',i<4?2.75:i===5?4.46:3.73,0,PI)
  if(i<2){
   const slab=set(.872,k*11.69)
   pavement[i]=slab.matrixWorld.clone();slab.updateWorldMatrix(true,false);pavement[i].copy(slab.matrixWorld)
   box(slab,stone,0,-1.21,0,7.75,3.42,73)
   for(let j=-4;j<=4;j++){
    const x=k*2.71
    cone(slab,shell,x,1.43,8*j,.27,.19,2.46)
    ball(slab,gold,x,2.7,8*j,.36,.43,.36)
   }
   box(slab,wood,k*2.71,1.71,0,.18,.21,67)
  }
  return {fig,i,k,animate:fig.hero?()=>{}:outfit(fig,i,k)}
 })
 anim.push((v,t)=>{
  for(const {fig,i,k,animate} of walkers){
   // Keep both groups on the actual 73 metre pavement, even after
   // the car has passed. They continue running in the rear-view mirror.
   const station=.814+i*.0091+.051*ease(.639,1.036,v)
   const f=at(c.g,station,k*(9.48+.76*sin(i*3.35+t*.62)),.505)
   const plane=pavement[i%2].elements
   const y=plane[13]+(.5-plane[4]*(f.x-plane[12])-plane[6]*(f.z-plane[14]))/plane[5]
   fig.p.position.set(f.x,y,f.z);fig.p.rotation.y=f.yaw
   fig.p.visible=v>.632&&v<.997
   if(fig.p.visible){
    if(fig.sample)stride(fig,t+.083*i)
    animate(t,v-station)
   }
  }
 })
 c.motes(.512,3,1,19,23,12,83,0xf5aa31,.16,'leaf')
}
