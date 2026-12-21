import * as T from 'three'
import {V,group,model,solid,anchor,inst,geometry,cone,box,ball,rod,ring,glow,halo,merge,bake} from './kit.js'
import {frame,at,ease,mix,clamp,PI,TAU,windowed} from './route.js'
import {oak} from './land.js'
import {FireworkShow} from './fireworks.js'
import {sides,friends} from './cast.js'
import {waterfall,river,surface} from './water.js'
import {stone,base,marble,pale,gold,ebony,bark,linen} from './built.js'
import {decorate} from './garden/garden.js'
import {duet} from './garden/duet.js'
const {sin,cos}=Math
function birthday(ctx){
 const {g,root,site,set,stat,person,party,horse,homes,modelsClone,lamp,rand,anim,passage,center,maps}=ctx
 const wagon=site(.18,-5),cab=group(wagon)
 const horse1=horse(.18,-5,1,'bare')
 wagon.add(horse1.p);horse1.p.position.set(0,0,2.93);horse1.p.rotation.y=0
 box(cab,bark,0,.94,0,2,.19,2.94)
 for(let k of sides){
  rod(cab,bark,[k*.9,.83,.17],[k*.58,1.24,3.6],.065)
  rod(cab,base,[k*.28,1.88,.46],[k*.22,1.78,4.05],.024)
  for(let i=0;i<3;i++)box(cab,i%2?bark:0xae7046,k*.96,1.15+.21*i,-.18,.11,.169,2.69)
  lamp(cab,k*.91,1.8,.78,.13)
  for(let z of [-.92,.81]){
   const wheel=group(wagon,k*1.04,.67,z);wheel.rotation.y=PI*.5
   ring(wheel,bark,0,0,0,.58,.086);ring(wheel,base,0,0,0,.65,.04)
   for(let j=0;j<6;j++)rod(wheel,0xa56c3b,[-.58*cos(j*.526),-.58*sin(j*.526),0],[.58*cos(j*.526),.58*sin(j*.526),0],.04)
   bake(wheel);anim.push((u,t)=>wheel.rotation.z=-t*4.5)
  }
 }
 for(let i=0;i<13;i++){
  const rocket=group(cab,(i%2?-1:1)*rand(.42,.86),1.49+rand(0,.68),rand(-1.41,-.13));rocket.rotation.z=-.53*rocket.position.x
  cone(rocket,[0xc7391d,0x24436b,0xdcb452][i%3],0,.48,0,.11,.11,1.21)
  cone(rocket,gold,0,1.21,0,.2,0,.43)
 }
 bake(cab)
 const driver=person('wizard',.16,0,'sit',1.47,0,0,group(wagon,0,.56,.53))
 wagon.scale.setScalar(2.06)
 anim.push((u,t)=>{
  wagon.visible=t>1.03&&u<.24
  const f=at(g,.19-.063*ease(0,.218,u),-5+.6*sin(PI*u*4))
  wagon.position.set(f.x,f.y,f.z);wagon.rotation.set(f.pitch,f.yaw,0,'YXZ')
  driver.pose('Head',.04*sin(t*5),.44)
 })
 const hill=center()
 ball(hill,solid(0x8bb74e,{map:maps.grass}),0,-1,0,19,9,18,22)
 oak(root,g.centre.x,g.centre.y+6,g.centre.z,1.07,2)
 for(const a of [[.074,18,1.34],[.225,20,1.8],[.318,19,1.56],[.417,22,1.79],[.502,21,1.31],[.98,-20,1.4]])homes(...a)
 const b=(g.b-g.start)/g.len
 const grass=solid(0x9eb461,{map:maps.grass})
 for(let k of sides){
  const roof=set(b,k*14,10.68)
  ball(roof,grass,0,-1,0,7.41,2.02,20.52,15)
  ball(roof,grass,0,-.12,0,5.69,1.68,25.34,18)
  for(let j=-10;j<=10;j++){
   if(Math.abs(j)<5)continue
   const x=k*(.5+Math.sin(7*j))
   ball(roof,j%2?0x55702d:0x678038,x,.49,2.17*j,2.3,1.37+.32*cos(j),2.26,8)
  }
 }
 passage(b-.046,b+.046,0x9c6943,10,true)
 const turf=set(b,0,11.37)
 ball(turf,grass,0,0,0,18,1.20,30.5,28)
 for(let k of sides)for(let z=9;z<23;z+=.94){
  for(let j=-5;j<=5;j++){
   const h=1.12-.032*(z-10)-.018*j*j
   ball(turf,grass,j*2.01,h-.56,k*z,2.24,1.14,1.72,8)
   for(let i=0;i<3;i++)ball(turf,[0xfbbf25,0xfffae3,0xff8772][i],j*2.01+cos(i+z),h+.67+.17*sin(j),k*z+.4*sin(i*4+j),.23,.32,.23,6)
  }
 }
 for(let k of [-1,1]){
  const end=set(b+k*.046),h=ring(end,0x3d704c,0,1,0,10.74,1.03);h.scale.y=.98
  ring(end,0xdfaf5d,0,1,.64,10.36,.22)
  for(let i of sides)ball(end,solid(0x7a953b,{map:maps.grass}),i*14,0,0,5.3,11,6.8,15)
 }
 const partyTree=at(g,.855,18)
 oak(root,partyTree.x,partyTree.y-.5,partyTree.z,1.4,1)
 for(let i=0;i<5;i++){
  const u=.661+i*.059,k=i%2?1:-1
  modelsClone('pavilion',set(u,k*21,-.31),1.11+.22*(i%2))
  modelsClone('banquet',set(u,-k*14),1.37)
  const string=set(u)
  for(let j=-8;j<=8;j++){
   const x=j*1.43,y=9.93+.047*x*x
   if(j<8)rod(string,base,[x,y,0],[x+1.43,9.93+.047*(x+1.43)**2,0],.034)
   if(j%2===0)lamp(string,x,y-.47,0,.294)
   else cone(string,j%3?0xc34d26:linen,x,y-.52,0,.01,.59,1.07,3)
  }
  for(const z of sides)cone(string,bark,11.58*z,7.29,0,.195,.14,17)
 }
 for(const k of sides)for(let i=0;i<12;i++){
  const u=.642+i*.023
  if(k===1&&u>.79||k===-1&&u<.72)continue
  person(friends[(i+(k+1))%4],u,k*rand(9.45,12.73),'dance',rand(2,2.7))
 }
 person('wizard',.69,-9.19,'raise',3.14)
 person('host',.75,9.1,'wave',3.24)
 const host=person('host',.911,-9.19,'wave',3.88,1.11)
 const podium=set(.911,-9.19);box(podium,bark,0,.32,0,4.01,1.49,4.01);box(podium,gold,0,1.04,0,4.07,.13,4.13)
 const token=ring(host.grip,glow(0xffcd54,3),0,0,.065,.092,.022)
 const warm=new T.PointLight(0xffbf72,65,18,1.73)
 warm.position.set(2.98,5.16,4.7);host.p.add(warm)
 const glitter=halo(host.p,0xffda87,0,2.4,0,7.9)
 const sparkle=group(host.p)
 for(let j=0;j<44;j++)ball(sparkle,glow(gold,2),rand(-1.56,1.56),rand(0,5.3),rand(-.49,.47),.049,.073,.046)
 bake(sparkle)
 anim.push((u,t)=>{
  const slip=ease(.838,.87,u),gone=ease(.87,.88,u)
  host.body.visible=u<.879;host.pose('UpperArmR',-2.31+.86*slip,0,-.58+slip*.57);host.pose('ForearmR',-.47,0,.23)
  host.pose('UpperArmL',-1.15*slip,0,.11);host.pose('ForearmL',-.5-slip,0,-.29)
  token.visible=u>.804;glitter.material.opacity=windowed(u,.869,.881,.014)*.73
  sparkle.visible=u>.867&&u<.904;sparkle.rotation.y=t*1.1;sparkle.scale.setScalar(.86+gone*.36)
 })
 const pyros=group(root);pyros.scale.setScalar(2)
 const course=(u,x=0)=>{const f=at(g,u,x*2);return {p:V(f.x,f.y,f.z).multiplyScalar(.5),d:V(-sin(f.yaw),0,-cos(f.yaw))}}
 const display=new FireworkShow(pyros,course,course(.721,6).p,{partyStart:.617,partyEnd:.934,wizardAt:.683,secondWizard:.82,dragonAt:.664,routeLength:g.len/2})
 anim.push((u,t,dt)=>{if(dt>0&&u>.49){
  display.program.dragonAt=document.body.dataset.state==='home'?2:.664
  display.update(dt,u)
 }})
}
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
 if(id===2){
  homes(.068,17,1.26)
  for(let i=0;i<3;i++){
   const {p}=horse(.32,-12-i*2,2.14)
   anim.push(u=>{
    const v=ease(.04,.28,u),f=at(g,.12+v*.237-i*.045,-9.3-i*2.78)
    p.position.set(f.x,f.y,f.z);p.rotation.set(-.27*windowed(u,.26,.33,.04),f.yaw+PI-.56,0,'YXZ')
   })
  }
  for(let j=0;j<4;j++){
   let f=set(.79+j*.042,j%2?-10:10);lamp(f,0,3.49,0);cone(f,bark,0,1.43,0,.21,.18,4.44)
  }
  party(.839,1);house(.91,-21,15,8,0xe6d4a6)
 }
 if(id===3){
  const willow=site(.56,15)
  oak(willow,0,-1,0,1.5,2,0x77aa68)
  for(let i=0;i<30;i++){
   const a=i*TAU/30
   rod(willow,0x485b32,[6.65*cos(a),14+sin(i),6.65*sin(a)],[6.9*cos(a),2+cos(i)*1.82,6.9*sin(a)],.23)
  }
  const roots=[]
  for(let k of sides)for(let i=0;i<5;i++){
   const q=site(.55+k*i*.013,11.43)
   rod(q,0x523725,[1,-.35,0],[-1,2.9,1],.56);rod(q,0x765439,[-1,2.9,1],[-2.56,2.85,1],.35)
   roots.push(q)
  }
  const travellers=party(.55,1,2,'crouch'),tom=person('tom',.638,-9,'run',3.4)
  anim.push((u,t)=>{
   const v=windowed(u,.344,.432,.088)
   for(let [i,r] of roots.entries())r.rotation.z=-1.13+1.13*v+.061*sin(3*t+i)
   travellers.forEach(h=>h.act=u>.486?'wave':'crouch')
   tom.p.position.y=at(g,.63).y+.73*sin(PI*ease(.39,.51,u));tom.act=u>.454?'raise':'run'
  })
  for(let j=0;j<5;j++){const r=set(.738+j*.05,j%2?-9:9);lamp(r,0,2,0,.41);cone(r,bark,0,.7,0,.18,.13,2.24)}
 }
 if(id===4)garden(c)
 if(id===5){
  ball(center(-12),solid(0x939153,{map:maps.grass}),0,0,0,19,24,19,18)
  for(let i=0;i<9;i++)cone(set(.09+i*.056,-g.side*12),stone,0,2,0,1.79,.97,rand(4,9),6).rotation.z=rand(-.2,.2)
  const b=(g.b-g.start)/g.len;passage(b-.095,b+.045,0x564d4a,10,false,0x8eeedb)
  const ghost=site(.868,10.9),mist=new T.MeshBasicMaterial({color:0xa5ffe4,transparent:true,opacity:.64})
  cone(ghost,mist,0,2.6,0,1.97,1.11,5.3);ball(ghost,mist,0,5.68,0,1.14,1.31,1.13)
  for(let k of sides){rod(ghost,mist,[0,4,0],[k*2.86,6,1],.46);ball(ghost,ebony,k*.47,5.86,1,.21,.35,.16)}
  halo(ghost,0x8cf8ee,0,4,0,11)
  person('tom',.891,-9.7,'raise',3.77)
  anim.push((u,t)=>{ghost.scale.setScalar(windowed(u,.729,.795,.067));ghost.rotation.y=-.34+.16*sin(t*2)})
 }
 if(id===6){
  arch(.058,base,10,false)
  const names=['The Forge','Candlemaker','Bree Bakery','Cooper','Stables','The Old Well','Apple Press','Weaver']
  for(let j=0;j<8;j++)house(.117+j*.052,j%2?-15.9:16.7,rand(12,18),rand(8,14),[0xedd5a9,0xc2956d,0xe8c79d][j%3],[0x723824,0x413d47,0x6a4d34][j%3],names[j])
  gate(.58,bark,11);gate(.857,bark,10)
  const inn=set(.58);box(inn,0xb38c66,0,14.43,0,42,7,6)
  const sign=group(inn,0,0,3.65);writing(sign,'The Prancing Pony',13.54,23,true)
  for(let k of sides){
   tower(inn,17*k,-1,17,5.28,0xae795a,0x472d2a);house(.715,k*16.5,26,12,0xb08057,0x533024)
   for(let j=0;j<6;j++)lamp(set(.62+j*.04,k*9.4),0,6.2,0,.37)
  }
  modelsClone('banquet',set(.731,11),1.4)
  box(set(.711,10.4),bark,0,.78,0,3.72,1.68,11.5)
  party(.711,1,4,'dance',2.81,1.69)
  person('warden',.732,-9.27,'sit',3.54,.13)
  person('herald',.818,-10.1,'wave',3.36)
  horse(.934,10.4,1.94,'bare')
 }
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
