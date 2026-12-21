import * as T from 'three'
import {V,group,model,solid,anchor,inst,geometry,cone,box,ball,rod,ring,glow,halo,merge,bake} from './kit.js'
import {frame,at,ease,mix,clamp,PI,TAU,windowed} from './route.js'
import {oak} from './land.js'

import {sides,friends} from './cast.js'
import {waterfall,river,surface} from './water.js'
import {stone,base,marble,pale,gold,ebony,bark,linen} from './built.js'
import {decorate} from './garden/garden.js'
import {duet} from './garden/duet.js'
const {sin,cos}=Math
import {woodland} from './woodland.js'
import {ferry} from './ferry.js'
import {birthday,bree} from './celebration.js'
function garden(ctx){
 const {g,root,stat,models,maps,rand,anim,center,lamp,set}=ctx
 const stage=center(-2.64,root);stage.rotation.y+=PI*.5;stage.scale.setScalar(2.05)
 const mesh=(geo,material,q,p=stage,cast=false)=>model(p,geo,material,q.x,q.y,q.z,cast)
 const smoke=decorate({scene:stage,maps,solid,mesh,rand,rnd:rand})
 const cottage=stage.children[0];bake(cottage)
 const pair=duet(stage,models.rowan,models.iris)
 const yard=group(stage);cone(yard,solid(0x9fbd5d,{map:maps.grass}),0,.721,0,8.89,8.65,1.11,46)
 const green=[],pink=[],leaf=new T.DodecahedronGeometry(1,0)
 for(let i=0;i<980;i++){
  const a=rand(-PI,PI),r=rand(5.87,8.49),x=r*sin(a),z=r*cos(a),f=rand(.087,.255)
  if(x>1&&x<6&&z>0&&z<6||x<-4&&z>3)continue
  green.push([x,1.18,z,f*1.52,f*1.87,f*1.82,0x4e7e2d,i])
  if(i%2===0)pink.push([x,1.17+f*1.77,z,f*.48,f*.52,f*.51,[0xff2748,0xffe791,0xfa99aa,0xffffff,0x8d73ed][i%5],i])
 }
 inst(yard,leaf,solid(0xffffff),green);inst(yard,leaf,solid(0xffffff),pink)
 for(let k of sides){
  const bridge=set((g.b-g.start)/g.len,k*7.7)
  for(let j=-6;j<=6;j++){
   cone(bridge,bark,0,-.55,j*2.24,.26,.25,4.48)
   if(j%3===0)lamp(bridge,0,2,j*2.24,.27)
  }
  box(bridge,bark,0,1.31,0,.41,.29,28)
 }
 stage.updateMatrixWorld(true)
 anim.push((u,t,dt,camera)=>{smoke(t);pair.update(u*g.len/218.63,t,camera.position)})
}
function ford(ctx){
 const {site,horse,g,root,anim,rand,stat}=ctx
 const storm=site(.592),wave=group(storm)
 const body=surface(ctx,0x2486af,.91)
 for(let i=0;i<30;i++){
  const z=i*1.82-26,a=1.45*sin(z*.23),h=rand(2,3.18)
  ball(wave,body,a-2.87,1.2,z,4.86,h,3.67)
  for(let j=0;j<5;j++)ball(wave,0xe1faff,a+.44+rand(-1,1.14),h+rand(.3,1.88),z+rand(-.88,.71),rand(.59,1.33),.73,1.21,6)
 }
 bake(wave)
 const foam=[]
 for(let i=0;i<95;i++){
  const p=ball(storm,glow(0xc4edff,1.47),0,0,rand(-24,22),.16,.39,.17,5);foam.push(p)
 }
 const company=[]
 for(let i=0;i<7;i++)company.push(horse(.596+i*.012,0,2.21,'shadow',.04))
 anim.push((u,t)=>{
  const rush=ease(.355,.555,u)
  storm.visible=u>.151&&u<.665
  storm.position.copy(V(...['x','y','z'].map(k=>at(g,.586,-39+90*rush)[k])))
  wave.position.y=sin(t*5)*.29
  foam.forEach((p,i)=>{let q=(t*1.42+i*.414)%1;p.position.x=1.2+q*6+sin(i);p.position.y=3+(i%6)*4*q*(1-q)})
  company.forEach(({p,r},i)=>{
   const x=-10+i*3.7,hit=clamp((rush*90-37-x)/31),surge=hit**.68
   const f=at(g,.666-i*.009-.069*ease(.13,.348,u),x+34*surge,1.9*sin(PI*hit)-hit*2)
   p.visible=hit<.979&&u<.558;p.position.set(f.x,f.y,f.z)
   p.rotation.set(-.47*surge,f.yaw-1.7*hit,-1.27*surge,'YXZ')
  })
 })
 const pair=horse(.23,4,2.08,'rider',PI)
 anim.push(u=>{const a=at(g,.095+u*1.44,4.4);pair.p.visible=u<.3;pair.p.position.set(a.x,a.y,a.z);pair.p.rotation.y=a.yaw+PI})
}
export function first(c){
 const {id,stat,root,g,site,set,center,anim,person,horse,party,arch,passage,gate,lamp,modelsClone,house,writing,ent,rand,homes,tower,rubble,models,maps}=c
 if(id===1)birthday(c)
 if(id===3||id===4)woodland(c)
 if(id===2){
  ferry(c)
  const partyGroup=party(.194,1,4,'crouch',2.81)
  // Sheltered by the upturned roots on the near bank.
  const snag=set(.202,14.86)
  for(let i=0;i<9;i++){
   const a=i*1.54-6
   rod(snag,0x3b2b19,[.7,-.44,a],[0,3.86,a*.74],.71)
   rod(snag,0x523324,[0,3.86,a*.74],[-5.96,3.36+.28*cos(i),a*1.23],.57)
   ball(snag,0x43612c,-3.93,4.51,a*.94,3.72,1.31,1.97)
  }
  anim.push((u,t)=>partyGroup.forEach((h,i)=>{h.pose('Head',-.44,-.68+.52*ease(.109,.168,u)+.12*sin(2*t+i));h.pose('ForearmR',-1.69)}))
  for(let i=0;i<3;i++){
   const {p}=horse(.32,-12-i*2,2.14)
   anim.push(u=>{
    const v=ease(.04,.28,u),f=at(g,.104+v*.174-i*.041,-10.71-i*2.3,-.31)
    p.position.set(f.x,f.y,f.z);p.rotation.set(-.27*windowed(u,.26,.33,.04),f.yaw+PI-.56,0,'YXZ')
   })
  }
  for(let j=0;j<4;j++){
   let f=set(.79+j*.042,j%2?-10:10);lamp(f,0,3.49,0);cone(f,bark,0,1.43,0,.21,.18,4.44)
  }
  house(.91,-21,15,8,0xe6d4a6)
 }
 if(id===3){
  const willow=site(.56,15)
  oak(willow,0,-1,0,1.5,2,0x77aa68)
  const fringe=group(willow),foliage=[]
  for(let i=0;i<51;i++){
   const a=i*TAU/51,r=5.93+.83*cos(a*5),h=rand(.9,6.9)
   const from=[r*cos(a),14+sin(i),r*sin(a)],to=[r*cos(a)+.33*sin(i),h,r*sin(a)+.81*sin(i)]
   rod(fringe,0x485b32,from,to,.055,4)
   for(let j=0;j<17;j++){
    const f=(j+.56)/17,phase=j*2.4+i
    foliage.push([mix(from[0],to[0],f)+.17*sin(phase),mix(from[1],h,f),mix(from[2],to[2],f)+.16*cos(phase),.15,.7,.06,j%2?0x526e38:0x729148,phase,.44,.21])
   }
  }
  bake(fringe);inst(willow,new T.OctahedronGeometry(1),solid(0xffffff),foliage)
  const roots=[]
  for(let k of sides)for(let i=0;i<5;i++){
   const q=site(.55+k*i*.013,11.43)
   const r=rand(1.74,3.17)
   const spine=new T.CatmullRomCurve3([V(1.13,-1.35,0),V(.07,.91,.42),V(-1.03,r,1),V(-2.19,r+.07,1.27),V(-2.86,r-.68,1.8)])
   model(q,new T.TubeGeometry(spine,14,.39,7,false),solid(0x63462e,{map:maps.wood}),0,0,0)
   for(let j=0;j<3;j++){
    const a=spine.getPoint(.51+j*.15)
    ball(q,0x647431,a.x,a.y+.33,a.z,.49,.28,.41,6)
   }
   roots.push(q)
  }
  const travellers=party(.55,1,2,'crouch',2.91)
  const rescue=[person('keeper',.532,9.53,'kneel',2.99),person('music',.574,9.92,'kneel',2.87)]
  anim.push((u,t)=>{
   const v=windowed(u,.344,.432,.088)
   for(let [i,r] of roots.entries())r.rotation.z=-1.13+1.13*v+.061*sin(3*t+i)
   const free=ease(.472,.526,u)
   travellers.forEach((h,i)=>{
    h.act=u>.5?'wave':'crouch'
    h.pose('Torso',.68*(1-free),.28*sin(t*3));h.pose('Head',-.28,.6*(i?1:-1))
    h.pose('UpperArmR',-1.42-.29*sin(4*t+i),0,.43)
   })
   rescue.forEach((h,i)=>{
    const k=i?1:-1
    h.act=u>.489?'wave':'kneel';h.body.rotation.y=i?-.45:-2.63
    h.pose('Torso',.63-.73*free,0,k*.15);h.pose('Head',-.27)
    for(let j of sides)h.pose('UpperArm'+(j>0?'L':'R'),-1.23-.46*free,-.34*j,-j*.39)
   })

  })
  for(let j=0;j<5;j++){const r=set(.738+j*.05,j%2?-9:9);lamp(r,0,2,0,.41);cone(r,bark,0,.7,0,.18,.13,2.24)}
 }
 if(id===4)garden(c)
 if(id===5){
  ball(center(-12),solid(0x939153,{map:maps.grass}),0,0,0,19,24,19,18)
  const dolmen=solid(0xb1bea7,{map:maps.stone,normalMap:maps.sn})
  for(let i=0;i<9;i++){
   const p=set(.093+i*.056,-g.side*12.6),height=rand(4.84,8.76)
   const monolith=group(p);monolith.rotation.z=rand(-.164,.164)
   cone(monolith,dolmen,0,height*.5-1.23,0,1.64,1.08,height+1.3,7)
   ball(monolith,dolmen,0,height-.85,0,1.1,.72,1.07,7)
   const face=group(monolith,0,height-2.23,0)
   face.rotation.y=-.42
   for(let j=0;j<2;j++)ring(face,j?0x55644b:0x364136,0,0,1.173,.42+j*.26,.063,9)
   for(let k of sides)rod(face,0x49533f,[0,.61,1.26],[k*.72,-.84,1.19],.073)
   for(let n=0;n<10;n++)ball(p,n%2?dolmen:0x4c552d,1.94*cos(n*2.4),rand(-.92,-.24),1.94*sin(n*2.4),1.11,rand(.69,1.28),1,7)
  }
  const b=(g.b-g.start)/g.len
  passage(b-.095,b+.045,dolmen,10,false,0x8eeedb)
  // The earth mound runs right over the lane. Dressed stone rings make
  // successive pools of green light inside, with a broken cairn at the exit.
  for(let j=0;j<7;j++){
   const r=set(b-.097+j*.0232)
   for(const k of sides){
    for(let i=0;i<3;i++){
     box(r,dolmen,k*8.82,i*2.49+.93,0,1.62,2.42,1.84)
     if(i===1)ring(r,glow(0x73caba,1.7),k*8.79,3.74,.94,.58,.059,10)
    }
    for(let i=0;i<4;i++){
     const a=(i+.49)*PI/8
     box(r,dolmen,k*7.92*cos(a),6.75+2.39*sin(a),0,1.04+3.15*sin(a),1.21,2.27).rotation.z=-k*.41*cos(a)
    }
    if(!j||j===6)for(let n=0;n<9;n++){
     const a=rand(1.06,2.71)
     ball(r,dolmen,k*rand(11.38,16.9),rand(-1,4),rand(-2.53,3.17),a,a*1.12,a,7)
    }
   }
   if(j%2===1)ring(r,glow(0x98c9a0),0,8.72,1.21,.67,.092)
  }
  const ghost=site(.879,11.34),spirit=group(ghost)
  const mist=new T.MeshStandardMaterial({color:0x2c756c,emissive:0x0e6767,transparent:true,opacity:.76,depthWrite:false})
  const bronze=0x90744b,sheen=glow(0x97fdee,2.82)
  cone(spirit,mist,0,3.51,0,1.84,1.21,5.62,14)
  for(let i=0;i<15;i++){
   const a=i*TAU/15
   cone(spirit,mist,1.3*cos(a),2.38+.59*sin(i*31),1.3*sin(a),.015,.48,4.6,6).rotation.z=.21*cos(a)
  }
  ball(spirit,0x22564c,0,6.35,0,1.17,1.34,1.06)
  ball(spirit,0x132322,0,6.23,.65,.81,1.03,.65)
  ring(spirit,bronze,0,6.96,0,1.08,.149).rotation.x=PI*.5
  for(let n=0;n<9;n++){
   const a=TAU*n/9
   cone(spirit,bronze,1.08*sin(a),7.45,1.08*cos(a),.19,.012,n%2?.95:1.52,5)
  }
  for(let k of sides){
   ball(spirit,sheen,k*.32,6.41,1.26,.18,.12,.08)
   rod(spirit,mist,[k*.91,5.21,0],[k*2.2,4.31,.81],.59)
   rod(spirit,mist,[k*2.2,4.31,.81],[k*2.81,5.57,1.78],.43)
   for(let j=0;j<4;j++)rod(spirit,sheen,[k*(2.58+.12*j),5.48,1.76],[k*(2.55+.21*j),5.92+.19*cos(j),2.34],.058)
   rod(spirit,bronze,[k*1.28,5.42,.77],[0,4.21,1.47],.092)
  }
  ring(spirit,sheen,0,4.2,1.47,.31,.069)
  bake(spirit);halo(ghost,0x8cf8ee,0,4,0,14,.5)
  const rescuer=person('gardener',.86,-9.77,'raise',3.17)
  const flare=halo(rescuer.grip,0xffd992,0,.83,0,3.5)
  rod(rescuer.grip,0x73451a,[0,-.18,0],[0,.72,0],.064)
  ball(rescuer.grip,glow(0xffda46),0,.73,0,.142,.22,.11)
  for(let j=0;j<2;j++)person(j?'fiddler':'young-traveller',.879+j*.017,-9.53,'kneel',2.84)
  anim.push((u,t)=>{
   const power=ease(.76,.823,u)
   rescuer.pose('UpperArmR',-1.33-power*1.24,0,.43)
   flare.scale.setScalar(1.41+power*3+.39*sin(t*12))
   spirit.position.y=power*3.31+.23*sin(t*5);ghost.rotation.z=-.7*power
  })
  anim.push((u,t)=>{ghost.scale.setScalar(windowed(u,.741,.81,.049));ghost.rotation.y=-.34+.16*sin(t*2)})
 }
 if(id===6)bree(c)
 if(id===7){
  const hill=center(13)
  cone(hill,0x685e50,0,-16,0,25,19,32,15)
  for(let j=0;j<17;j++){
   const a=j/17*TAU,r=12.6,k=group(hill,r*cos(a),0,r*sin(a));k.rotation.y=-a
   box(k,stone,0,rand(-3,0),0,3.51,rand(5,12),3)
   cone(k,0x908673,0,2,0,1.61,1.24,rand(1,6),7)
  }
  const u=.532,x=g.side*10.65
  const terrace=set(u,x);box(terrace,stone,0,-2,0,6.27,4,15)
  const f=person('bearer',u,x,'idle',3.91),enemy=horse(u+.012,x+g.side*3.1,2.43,'shadow',-.8*g.side)
  for(let i of [-1,1])horse(u+i*.049,x+g.side*5.8,1.97,'shadow',-.8*g.side)
  const sword=group(enemy.r.rider,-.37*g.side,.71,.38)
  cone(sword,glow(0xc4deff,1.5),0,.891,0,.097,.01,1.76,5);box(sword,gold,0,.1,0,.55,.07,.06)
  const ranger=person('warden',u-.026,x,'run',3.83)
  const firelight=new T.PointLight(0xffb25a,92,23,1.65);firelight.position.set(-2.54,6.71,4.12);terrace.add(firelight)
  const torch=halo(ranger.grip,0xff8328,0,1,0,2.1);ball(ranger.grip,glow(0xff9424,4),0,1,0,.107,.26,.11)
  anim.push((v,t)=>{
   const strike=ease(.375,.418,v),block=ease(.417,.482,v)
   sword.rotation.z=g.side*(.65+strike*1.5-block*1.78)
   enemy.p.rotation.z=-g.side*block*.44
   f.act=strike>.75?'kneel':'idle';ranger.act=block>.46?'raise':'run'
   ranger.body.position.z=5.5*(1-block);torch.material.opacity=.71+.21*sin(t*17)
  })
  party(.682,-g.side,2,'run')
 }
 if(id===8){
  for(let j=0;j<3;j++){
   const k=j%2?-1:1,p=set(.29+j*.168,k*16.4)
   p.rotation.y-=k*.61;p.scale.setScalar(1.26+j*.21)
   const c=solid(0x9f9582,{map:maps.stone,normalMap:maps.sn})
   for(let e of sides){
    cone(p,c,e*1.13,2,0,1.18,.91,5.85)
    rod(p,c,[e*2.54,8.14,0],[e*3.21,5.41,1.65],.88)
    ball(p,ebony,e*.71,10.4,1.68,.23,.151,.17)
   }
   ball(p,c,0,5.69,0,3.22,3.67,2.69);ball(p,c,0,10,0,1.93,2.33,1.84)
   ball(p,c,0,10,1.79,.58,.82,.63);ball(p,c,0,9.01,1.19,1.22,.65,.83)
  }
  arch(.612,stone,13,false);horse(.835,-9.65,2.29,'rider',PI);horse(.893,10)
 }
 if(id===9)ford(c)
 if(id===10){
  const court=center(10.7)
  cone(court,marble,0,-9,0,33,31,18,24)
  for(let j=0;j<11;j++){
   const a=j/11*TAU;tower(court,17*cos(a),17*sin(a),13+(j%4)*4,2.76,marble,0x568076)
  }
  for(let j=0;j<5;j++)arch(.076+j*.056,marble,13)
  const u=.532,k=g.side
  const plinth=set(u,14.5*k)
  cone(plinth,pale,0,-2,0,6.93,6.81,4)
  cone(plinth,gold,0,1,0,1.33,.91,2)
  ring(plinth,glow(0xffb41b,3),0,3,0,.84,.133)
  person('king',u,17*k,'raise',4.1);person('bearer',u-.012,10*k,'bow',3.2)
  for(let j=0;j<6;j++)person(['lady','scout','guard','keeper','friend','wizard'][j],u+(j<3?-1:1)*(.022+(j%3)*.014),k*10.5,'idle',3)
  party(.826,-k);arch(.947,marble,15)
 }
}
