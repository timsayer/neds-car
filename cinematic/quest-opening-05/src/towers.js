import {plantFeet} from './feet.js'
import * as T from 'three'
import {V,group,model,solid,anchor,inst,geometry,cone,box,ball,rod,ring,glow,halo,merge,bake} from './kit.js'
import {frame,at,ease,mix,clamp,PI,TAU,windowed} from './route.js'
import {oak} from './land.js'
import {sides,friends} from './cast.js'
import {river,surface,waterfall} from './water.js'
import {stone,base,marble,pale,gold,ebony,bark,linen} from './built.js'
const {sin,cos}=Math
export function guide(ctx,u,x=10.2){
 const {person,anim,set,g}=ctx
 // A hunched, russet-scarfed pathfinder, using the existing fiddler rig.
 const helper=person('guide',u,x,'crouch',2.93),a=person('bearer',u-.033,x,'idle',2.86),b=person('friend',u-.051,x,'idle',2.92)
 const p=helper.p
 anim.push((v,t)=>{
  const go=ease(u-.17,u-.034,v),f=at(g,u+go*.09,x,0)
  p.position.set(f.x,f.y,f.z);p.rotation.y=f.yaw+PI*.76*Math.sign(x)*go
  helper.act=go<.46?'crouch':'run';helper.pose('UpperArmR',-1.55*go,0,-.93);helper.pose('Head',.17,-.72*go)
  if(ctx.id===23||ctx.id===30)a.act=b.act=go<.37?'crouch':'run'
  if(ctx.id===31)helper.p.visible=go<.97
 })
 return [helper,a,b]
}
function defence(c){
 const {root,g,person,march,party,set,site,arch,rand,anim,standard,modelsClone,sail}=c
 const seat=set(.241,-16)
 for(let i=0;i<5;i++)box(seat,stone,0,i*.88,0,12-i,1.2,14-i*1.73)
 box(seat,stone,0,8,0,9,6.8,2)
 for(let k of sides)cone(seat,stone,k*3.8,8.3,0,1.36,1.48,13)
 for(let i=0;i<41;i++){
  const a=rand(0,TAU),r=rand(4,7.6)
  ball(seat,i%3?0x676951:0x827b69,r*cos(a),rand(-.31,.74),r*sin(a),rand(.4,1.6),rand(.48,1.31),rand(.68,1.37),6)
 }
 ring(seat,gold,0,9.42,1.07,1.57,.12)
 for(let j=0;j<9;j++)cone(seat,0x4b673a,j-4,10.97,1.08,.026,.26,rand(.7,2.67))
 const shield=person('captain',.58,-10,'raise',3.56)
 // Keep the defence on a level turf bank as the ground drops to the water.
 for(let j=0;j<9;j++)ball(set(.561+.014*j,-11.68),0x788149,0,-1.29,0,4.23,1.29,4.8,10)
 const pair=party(.628,-1,2,'crouch',2.6,0)
 for(const u of [.393,.496,.66,.692]){
  const bank=set(u,-rand(20,24),-2.31)
  oak(bank,0,0,0,rand(.91,1.28),Math.floor(rand(0,3)))
 }
 c.motes(.572,-11,.25,6,22,12,149,0xf7d986,.29,'snow')
 march(.564,1,12)
 for(let j=0;j<4;j++){
  const shaft=site(.573,0),f=at(g,.58)
  rod(shaft,0x503c27,[-1.41,0,0],[1.41,0,0],.068)
  cone(shaft,pale,-1.44,0,0,.15,0,.61).rotation.z=PI/2
  anim.push(u=>{
   const v=ease(.305+j*.043,.407+j*.043,u)
   shaft.visible=v>0&&v<1
   const a=at(g,.58,-10+23*(1-v),2.84+5.2*sin(v*PI));shaft.position.set(a.x,a.y,a.z)
   shaft.rotation.z=-.79+v*1.59
  })
 }
 anim.push((v,t)=>{
  shield.act=v>.51?'kneel':v>.416?'idle':'raise'
  shield.pose('Torso',.1+.53*windowed(v,.424,.435,.024)+.47*ease(.511,.54,v))
 })
 const ally=person('warden',.664,-9.6,'run',3.61)
 anim.push(v=>{
  const r=ease(.417,.585,v),f=at(g,.664-.067*r,-10.4,.05)
  ally.p.position.set(f.x,f.y,f.z)
  ally.act=r<1?'run':'kneel'
  shield.pose('UpperArmL',-1.31+.87*ease(.492,.54,v))
  if(v>.2&&v<.92){
   plantFeet(shield,-.19);plantFeet(ally,-.09)
   for(const friend of pair)plantFeet(friend,-.16)
  }
 })
 march(.748,1,7)
 // A boat pushes off as the last car-lengths of the forest open onto the cove.
 river(c,.672,1.045,44,0x216675,-.77,-27,.24)
 const jetty=set(.859,-11.2)
 for(let i=-5;i<=5;i++)box(jetty,i%2?0x8e6744:0xa68254,i*.69,-.15,0,.65,.31,2.7)
 for(const k of sides)for(const x of [-3,1.5])cone(jetty,bark,x,-1.3,k*1.25,.19,.16,4.25)
 for(let i=0;i<98;i++){
  const u=rand(.707,.974)
  if(Math.abs(u-.87)<.034)continue
  const bank=set(u,-rand(8.3,10.18),-.92)
  ball(bank,0x64624e,0,-.41,0,.83,.77,.93,6)
  for(let j=0;j<4;j++)cone(bank,j%2?0x647032:0x899140,j*.19,.44,0,.09,0,rand(.72,2.15),4).rotation.z=rand(-.39,.39)
 }
 const ship=sail(.878,-16,-.9),oars=[]
 for(const k of sides){
  const rower=person(k===1?'bearer':'friend',.88,0,'sit',3.31,0,PI,group(ship,0,.55,k*2.25))
  const oar=group(ship,k*1.42,2.28,k*2.25)
  rod(oar,bark,[-k,0,0],[k*3.8,-2.66,0],.106)
  ball(oar,0xbe9259,k*3.5,-2.56,0,.35,.92,.14).rotation.z=k*.79
  oars.push([k,rower,oar])
 }
 anim.push((v,t)=>{
  const r=ease(.766,.973,v),f=at(g,.879+.059*r,-16.5-12*r,-.96+.11*sin(3*t))
  ship.position.set(f.x,f.y,f.z);ship.rotation.y=f.yaw+.62+.17*r;ship.rotation.z=.054*sin(3*t)
  for(const [k,actor,oar] of oars){
   oar.rotation.set(.51*cos(4*t),k*.56*sin(4*t),.12*k*cos(4*t))
   actor.pose('Torso',.29+.23*cos(4*t))
   actor.pose('UpperArmR',-.92+.32*sin(4*t));actor.pose('UpperArmL',-.94+.36*sin(4*t))
  }
 })
 for(const k of sides)standard(.977,8.32*k,0x29545a,8)
}
function fortress(c){
 const {g,root,set,stat,tower,column,center,arch,passage,person,party,horse,site,anim,rand,march,standard,flames,debris,motes}=c
 const fort=center(8)
 cone(fort,stone,0,-11,0,31,26,27,17)
 for(let i=0;i<9;i++){
  const a=i/9*TAU
  tower(fort,21*cos(a),21*sin(a),17+(i%3)*6.2,4,0x726b63,0x3e3d38,false)
 }
 for(let i=0;i<11;i++){
  const u=.204+i*.043
  const parapet=set(u,-g.side*9.11)
  box(parapet,stone,0,-14,0,3,30,19)
  for(let j=-2;j<=2;j++)box(parapet,stone,0,1.52,j*3.69,1.96,1.97,1.87)
  if(i%2===0){person('guard',u,-g.side*9.72,'raise',3.27,2.41);standard(u,g.side*10.6,0x17493c)}
 }
 for(let j=0;j<4;j++){
  const u=.347+j*.066,hinge=site(u,-g.side*10.29,1.7),ladder=group(hinge)
  for(let k of sides)box(ladder,0x915630,0,-8,k*1.15,.27,17.63,.27)
  for(let r=0;r<18;r++)box(ladder,0x714227,-.1,-r*.89,0,.29,.18,2.53)
  bake(ladder)
  anim.push(v=>{ladder.rotation.z=-g.side*(1.04-.82*ease(u-.26,u-.132,v)+1.24*ease(u-.12,u-.03,v))})
  march(u,-g.side,9).position.y-=9
 }
 for(let i=0;i<4;i++)motes(.16+i*.215,0,-2,51,41,34,312,0xc9d7fd,.95,'rain')
 debris(.641,g.side*11,8,5,0x9b886d,.503)
 const burst=flames(site(.638,g.side*12),0,0,0,2.37)
 anim.push(v=>burst.visible=v>.505)
 arch(.123,0x8c8171,15,false);passage(.822,.924,0x5a514c,11)
 const relief=person('wizard',.973,-9.13,'relief',3.3,-.14,.27)
 anim.push((v,t)=>{
  const q=ease(.846,.988,v),f=at(g,.995-.05*q,-9.13,-.14)
  relief.p.position.set(f.x,f.y,f.z)
  relief.sample('Run',(q*.05*g.len/3.71)%1,true,t)
 })
 horse(.966,9.3,2.22,'rider',PI);horse(.948,-14.82,2.05,'rider',PI)
}
function flood(c){
 const {g,stat,root,set,site,center,arch,tower,ent,anim,person,lamp,forge,motes,rand,beacon,flames,debris}=c
 const q=center(0,root),obsidian=solid(0x343343,{map:c.maps.stone,normalMap:c.maps.sn}),slab=group(q)
 box(slab,obsidian,0,35,0,15,89,15)
 for(let a=0;a<4;a++){
  const p=group(slab,0,0,0);p.rotation.y=PI*.5*a
  box(p,ebony,0,38,8,4,84,3)
  for(let k of sides){
   cone(p,0x151b27,6.94*k,37,7,3.91,1.98,95,5)
   cone(p,0x191822,6.92*k,89,7,2.12,0,12.6,5)
   for(let j=0;j<10;j++)box(p,glow(0xff9737,1.71),3.91*k,6+j*6.51,7.64,.47,3,.53)
  }
  box(p,stone,0,49,9.75,12,1.46,4.13)
 }
 bake(slab);arch(.033,ebony,16,false)
 for(let [j,u] of [.295,.419,.714].entries()){
  ent(u,-g.side*17.63,1.27)
  debris(u+.028,-g.side*12.7,6.12,6.8,stone,u-.044)
 }
 const y=g.centre.y
 const p=site(.705,g.side*14.8,2.43),watch=person('herald',.705,g.side*14.8,'raise',3.56,0,undefined,p)
 box(p,ebony,0,-1,0,5.11,1.75,8.13)
 const water=model(q,new T.PlaneGeometry(106,101,22,22).rotateX(-PI/2),surface(c,0x39727e,.58),0,-5,0,false)
 const wall=site(.844,-g.side*15)
 for(let i=-14;i<15;i++)ball(wall,i%2?0xceecf5:0x5b9da9,sin(i)*1.85,1.09,i*1.65,4.62,rand(1.49,4.61),2.91,7)
 bake(wall)
 anim.push(u=>{
  const v=ease(.577,.842,u)
  water.position.y=-4.3+6.67*v
  const a=at(g,.844,-g.side*(43-27*v),-3.9+v*3.95)
  wall.visible=v>.14;wall.position.set(a.x,a.y,a.z)
 })
}
export function middle(c){
 const {g,id,stat,maps,root,set,site,center,arch,gate,tower,house,passage,person,party,ent,anim,horse,march,bird,lamp,rubble,standard,beacon,motes,rand}=c
 if(id===17)defence(c)
 if(id===18){
  for(let i=0;i<15;i++){
   const k=i%2?1:-1,p=set(.033+i*.068,k*(14+i%3*1.98))
   cone(p,solid(0xb4a595,{map:maps.stone}),0,3,0,6.3,2.11,rand(11,32),7).rotation.z=k*.17
  }
  guide(c,.557,-9.59);rubble(.534,-1,6)
 }
 if(id===19){
  party(.233,-1,2,'idle')
  for(let j=0;j<5;j++){
   const k=j%2?1:-1
   ent(.332+.132*j,k*18.6,1.06+j*.117)
   for(let l=0;l<3;l++){const q=at(g,.36+j*.126,k*(26+l*4));oak(stat,q.x,q.y,q.z,1.26,l,0xb09e64)}
  }
  // The first white silhouette is revealed by the trees, after the Ents.
  const returning=person('wizard',.754,-10.3,'reveal',3.21,0,.34)
  const glade=set(.755,-12.28)
  box(glade,0x545039,0,-1.24,0,8.92,2.26,19)
  for(let k of sides)for(let j=0;j<5;j++)ball(glade,0x62614a,-2+j*1.24,-.39,k*8.73,.81,.72,1.16,6)
  const dawn=halo(returning.p,0xfff9ca,0,3,-1.1,16,.72)
  motes(.754,-11,0,4,8,9,91,0xfff2cf,.38,'leaf')
  anim.push((v,t)=>{
   const approach=ease(.47,.602,v),f=at(g,.771-.021*approach,-10.3,-.11)
   returning.p.position.set(f.x,f.y,f.z)
   returning.body.rotation.y=.14+.79*ease(.59,.731,v)
   if(v<.602)returning.sample('Walk',(approach*.021*g.len/2.72)%1,true)
   else returning.sample('StaffRaise',ease(.602,.772,v),true,t)
   dawn.material.opacity=.86*windowed(v,.645,.696,.067)
  })
  motes(.54,0,.8,28,78,13,130,0xffca56,.16,'fire')
 }
 if(id===20){
  for(let k of sides){
   const h=horse(.15,k*9.1,1.94,'rider',PI)
   anim.push(v=>{const f=at(g,.081+v*.97,k*10);h.p.visible=v<.282;h.p.position.set(f.x,f.y,f.z);h.p.rotation.y=f.yaw+PI})
  }
  const hall=center(8.4)
  box(hall,0x8d5934,0,-4,0,24,24,25)
  for(let k of sides)box(hall,0xeab94e,k*6,12.1,0,15.9,1.1,28).rotation.z=-k*.56
  for(let i=-3;i<=3;i++){
   cone(hall,gold,3.7*i,5,13,.61,.55,12);box(hall,0x8b3328,i*3.62,5,12.67,2.88,9,.23)
  }
  for(let i=0;i<5;i++)standard(.27+i*.108,-g.side*10.41,0x184c31)
  const king=person('king',.54,g.side*9,'kneel',3.76,-.14)
  person('lady',.561,g.side*11,'wave',3.56)
  const wiz=person('wizard',.527,g.side*14,'restore',3.33,-.78,-1.98)
  anim.push((u,t)=>wiz.sample('StaffRaise',ease(.313,.573,u),true,t))
  const aura=halo(wiz.p,0xfff0cb,0,4,0,12)
  anim.push(u=>{king.act=u<.443?'kneel':'raise';aura.material.opacity=.72*windowed(u,.407,.469,.047)})
  house(.873,17,19,8,0xa7854d,0xd9a348);horse(.901,-11,2.16,'rider')
 }
 if(id===21)fortress(c)
 if(id===22)flood(c)
 if(id===23){
  guide(c,.511)
  for(let i=0;i<53;i++){
   const p=set(rand(.12,.94),rand(10,27)*(i%2?1:-1),-1.54)
   const a=group(p)
   ball(a,i%2?0xb5d9b8:0x9bcea9,0,0,0,.52,.169,.88)
   for(let k of sides)ball(a,0x3a4748,k*.21,.14,.09,.11,.054,.18)
   if(i%3===0){halo(a,0x9affda,0,.59,0,5.84);cone(a,glow(0x87f6cb,1.4),0,.78,0,.21,0,1.49)}
   if(i%4===0)for(let j=0;j<9;j++)cone(a,0x776b47,j*.25,0,2.4*sin(j),.118,.014,4.3)
  }
  bird(.656,-1);motes(.512,0,-1,44,83,5,115,0x80ffd6,.22,'fire')
 }
 if(id===24){
  const wall=set(.523)
  gate(.523,ebony,21)
  for(let k of sides){
   box(wall,0x393339,k*32,7,0,39,29,9)
   tower(wall,k*20,0,34,7.21,0x332d31,ebony,false)
   for(let j=0;j<13;j++)cone(wall,ebony,k*(13+2*j),26,0,1,0,7,5)
   march(.412,k,13)
  }
  guide(c,.323,-10.5);passage(.773,.89,0x504747,14)
 }
 if(id===25){
  for(let k of sides){rubble(.13,k);person('scout',.198,9.72*k,'raise',3.41)}
  passage(.327,.638,0x584b3e,14)
  person('captain',.535,-10.11,'idle',3.56);party(.506,-1,2,'bow',2.65)
  beacon(set(.477,9.64))
  river(c,.63,.852,14,0x3c979c,-.48,15)
  person('guide',.77,11,'crouch');person('bearer',.75,9.5,'raise')
  for(let j=0;j<3;j++)person('scout',.708+j*.029,-10,'run')
  waterfall(c,.872,0,23,31,true)
 }
 if(id===26){
  arch(.174,0x55605c,15,false);passage(.194,.398,0x2e383e,13,false,0x65cb89)
  const mist=new T.MeshStandardMaterial({color:0x7edeba,emissive:0x44987e,emissiveIntensity:.98,opacity:.58,transparent:true,depthWrite:false})
  for(let i=0;i<26;i++){
   const k=i%2?-1:1,u=.411+i*.019,p=site(u,k*rand(9.41,16.34))
   cone(p,mist,0,1.4,0,1,.64,3.16);ball(p,mist,0,3.87,0,.65,.87,.65)
   cone(p,mist,0,4.61,0,.72,.12,.76);rod(p,mist,[.86,0,1],[.87,5,1],.081)
   for(let k of sides)ball(p,ebony,k*.26,4,.62,.1,.13,.06)
   bake(p)
   const height=p.position.y
   anim.push((v,t)=>{p.position.y=height+.31*sin(t*3+i)-6+6*ease(u-.24,u-.07,v);p.rotation.y=at(g,u).yaw+PI*ease(.56,.76,v)})
  }
  person('warden',.643,-9.32,'raise',4);motes(.672,0,.3,21,69,11,124,0x99ffd6,.19,'fire')
 }
}
