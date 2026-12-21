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
 const stage=center(0,root);stage.rotation.y=g.gardenYaw;stage.scale.setScalar(2.05)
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
 // The old garden is built at 2.05 metres per unit on the original terrace.
 // Keep the dancers' whole path above the bank, including the final spin.
 cone(yard,solid(0x779b46,{map:maps.grass}),0,.49,0,8.8,9.12,1.56,64)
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
  // The first two riders sweep across the sightline in opposite directions.
  // Each clears the lane ahead of the driver even if the kart stops or reverses.
  for(const [i,from,to,k] of [[0,-.082,.054,-1],[1,.088,.214,1]]){
   const {p}=horse(.15,0,2.2)
   anim.push((u,t,dt,cam,s)=>{
    const v=(s-g.start)/g.len,a=ease(from,to,v)
    const x=k*(15.8-31.6*a),d=g.start+g.len*(from+.12+(to-from)*.67*a)
    const f=frame(d,x,-.12-.46*ease(8,14,Math.abs(x)))
    p.visible=v>from-.06&&v<to+.05
    p.position.set(f.x,f.y,f.z)
    p.rotation.set(.018,f.yaw+PI+k*.96,k*.14*sin(a*TAU),'YXZ')
   })
  }
  // The last horse chases along the jetty, plants its rear hooves and rears.
  const last=horse(.3,-4,2.28)
  anim.push((u,t)=>{
   const dash=ease(.216,.407,u),stop=ease(.367,.421,u),rear=windowed(u,.421,.454,.065)
   // Chase on the verge until the last kart length clears the horse.
   // Even the inside line has room before he swings onto the jetty.
   const lane=ease(.233,.396,u)
   const f=at(g,Math.min(.172+.177*dash,Math.max(.172,u-.044)),-11.5+8.64*lane+.6*stop,.02)
   last.p.position.set(f.x,f.y+1.19*rear,f.z)
   last.p.rotation.set(-.74*rear,f.yaw+PI-.44*(1-stop)+.13*stop,0,'YXZ')
   last.r.head.rotation.x-=.37*rear
   for(let {hip,knee} of last.r.legs){
    hip.rotation.x*=1-stop;knee.rotation.x*=1-stop
    if(hip.position.z>0){hip.rotation.x-=.67*rear;knee.rotation.x+=.86*rear}
   }
  })
  for(let j=0;j<4;j++){
   let f=set(.79+j*.042,j%2?-10:10);lamp(f,0,3.49,0);cone(f,bark,0,1.43,0,.21,.18,4.44)
  }
  house(.91,-21,15,8,0xe6d4a6)
 }
 if(id===3){
  const willow=site(.555,15)
  const verge=set(.555,13)
  const bank=solid(0x607239,{map:maps.grass,normalMap:maps.gn})
  cone(verge,bank,0,-.66,0,5.3,5.11,1.29,28).scale.z=1.9
  const beam=new T.PointLight(0xffc876,76,18,1.5)
  willow.add(beam);beam.position.set(-7,6,4.2)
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
  // Trace each root continuously from the trunk, then curl its fork
  // around a traveller. Only the outer joint lifts out of the ground.
  const roots=[],barkMat=solid(0x865535,{map:maps.wood,normalMap:maps.wn})
  for(let i=0;i<5;i++){
   const z=(i-2)*1.83
   const joint=group(willow,-2.1,.19,z)
   const fixed=new T.CatmullRomCurve3([V(0,4,0),V(-.56,1.39,z*.49),V(-1.39,.55,z*.9),V(-2.1,.19,z)])
   model(willow,new T.TubeGeometry(fixed,10,.67,8,false),barkMat)
   const curl=new T.CatmullRomCurve3([V(),V(-1.6,.47,0),V(-3.27,1.83,.34),V(-4.45,2.38,.62),V(-5.5,1.5,.39)])
   model(joint,new T.TubeGeometry(curl,16,.41,8,false),barkMat)
   for(const k of sides){
    rod(joint,barkMat,[-5.49,1.51,.39],[-5.87,.9,.39+k*.46],.23)
    rod(joint,barkMat,[-5.87,.9,.39+k*.46],[-5.57,.46,.39+k*.71],.12)
    for(let n=0;n<4;n++)ball(joint,0x678135,-3.77+.31*n,2.48,.48+.24*k,.23,.12,.18,6)
   }
   bake(joint);roots.push(joint)
  }
  const travellers=[person('bearer',.548,10.38,'crouch',3.22),person('gardener',.562,10.65,'crouch',3.16)]
  const rescue=[person('keeper',.532,9.53,'kneel',2.99),person('music',.574,9.92,'kneel',2.87)]
  anim.push((u,t)=>{
   const v=windowed(u,.408,.479,.05)
   for(let [i,r] of roots.entries())r.rotation.z=.82*(1-v)-.124*v+.045*sin(3*t+i)
   const free=ease(.479,.526,u)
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
  // A collapsed barrow on the shoulder opens onto the straight.
  for(let k of sides){
   const mound=set(.768,k*22.3)
   ball(mound,solid(0x638148,{map:maps.grass}),0,-1,0,13,9,18,20)
   for(let j=0;j<2;j++)box(mound,dolmen,-k*11,2.93,j*7.6-3.8,2.64,7.5,2.43).rotation.x=(j-.5)*.26
   box(mound,dolmen,-k*11,6.7,0,3.61,2.15,11.13).rotation.x=.04
   for(let n=0;n<3;n++)ring(mound,glow(0x97eed2,1.7),-k*11,6.7,n*1.71,1-.2*n,.06,12).rotation.y=PI*.5
  }
  const ghost=site(.769,0),spirit=group(ghost)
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
  const rescuer=person('gardener',.754,-9.14,'raise',3.17)
  const flare=halo(rescuer.grip,0xffd992,0,.83,0,3.5)
  rod(rescuer.grip,0x73451a,[0,-.18,0],[0,.72,0],.064)
  ball(rescuer.grip,glow(0xffda46),0,.73,0,.142,.22,.11)
  for(let j=0;j<2;j++)person(j?'fiddler':'young-traveller',.783+j*.017,-9.53,'kneel',2.84)
  const cold=new T.PointLight(0x55ffce,0,28,1.53)
  ghost.add(cold);cold.position.set(0,4,2)
  const sun=new T.PointLight(0xffbf51,0,28,1.44)
  rescuer.p.add(sun);sun.position.set(1.6,5,1.3)
  anim.push((u,t)=>{
   const arise=ease(.524,.616,u),lunge=ease(.607,.681,u),power=ease(.68,.711,u),retreat=ease(.705,.754,u)
   const f=at(g,.768-.031*lunge+retreat*.024,10.7-10.65*arise+retreat*13)
   ghost.position.set(f.x,f.y-6.8*(1-arise)+retreat*6.3+.23*sin(t*5),f.z)
   ghost.rotation.set(-.12*lunge,f.yaw-.93*(1-arise)+.11*sin(t*2),-.74*retreat,'YXZ')
   ghost.scale.setScalar((1.11+.39*lunge)*(1-.98*retreat))
   ghost.visible=u>.515&&u<.754
   cold.intensity=arise*(1-retreat)*88
   sun.intensity=power*ease(.803,.729,u)*163
   rescuer.pose('UpperArmR',-1.33-power*1.24,0,.43)
   flare.scale.setScalar(1.41+power*5+.39*sin(t*12))
  })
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
