import {canopy,marcher} from './forest-march.js'
import {strikes,release,arrowFlight,kneel,bow} from './amon-hen.js'
import {ancient} from './workshop.js'
import {highSeat} from './ruins.js'
import {courtOfRohan,defence as wallGuard,relief,garrison} from './rohan.js'
import {dead} from './oath.js'
import {siege,mill,watchTower,ranks} from './siege.js'
import {trail,goldenHall,refuge} from './journey.js'
import {stride} from './stride.js'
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
 const centre=g.clearing,p=group(root,centre.x,centre.y+.14,centre.z)
 p.rotation.y=g.angle
 const bank=group(p)
 cone(bank,0x72774a,0,-1.71,0,16.33,14.4,3.36,44)
 highSeat(c,bank)
 for(let i=0;i<60;i++){
  const a=rand(0,TAU),r=rand(12.55,14)
  ball(bank,i%3?0x646b37:0x827b69,r*cos(a),-.12,r*sin(a),rand(.3,.83),rand(.25,.78),rand(.55,1.29),6)
 }
 bake(bank)
 const shield=person('captain',.5,0,'idle',4.54,0,.34,group(p,3,0,0))
 const pair=['keeper','music'].map((name,i)=>person(name,.5,0,'crouch',3.21,0,.67,group(p,-2.2+2.96*i,0,-3.89-i*.26)))
 const carriers=[]
 // The attackers step in alternately. Their blades and the shield share
 // a beat so that the two sides never need to cross a racing lane.
 const guard=[-1,1,-.24,0].map((k,i)=>{
  const a=group(p),chest=group(a,0,2.57,0),hand=group(chest,-.95,1.49,0)
  for(const j of sides){
   rod(a,0x403435,[j*.39,2.71,0],[j*.67,1.24,j*.44],.406)
   rod(a,ebony,[j*.67,1.24,j*.44],[j*.69,.27,j*.38],.32)
   ball(a,ebony,j*.69,.25,j*.38+.19,.38,.32,.54)
   ball(chest,0x525159,j*.88,1.55,0,.64,.48,.64)
   for(let h=1;h<4;h++)cone(chest,0x635f5c,j*(.42+.22*h),2,.22,.103,.003,.73-.086*h,4)
   ball(chest,0xfe9416,j*.19,2.26,.478,.092,.042,.07)
  }
  cone(chest,0x373438,0,.79,0,.663,1.117,1.86,7)
  cone(chest,0x312626,0,-.11,0,.98,.664,.876,8)
  ball(chest,0x583e31,0,2.22,0,.52,.62,.543,7)
  cone(chest,0x37343a,0,2.69,0,.674,.423,.598,8)
  box(chest,linen,0,2.49,.607,.109,.81,.12)
  rod(chest,0x514136,[.97,1.61,0],[1.38,.42,.53],.269)
  rod(hand,0x403335,[0,0,0],[-.27,-1.12,.19],.281)
  rod(hand,0x564d42,[-.27,-1.12,.19],[0,-1.46,1.08],.226)
  if(k){
   rod(hand,bark,[0,-1.61,.82],[0,-1.61,2.18],.111)
   box(hand,0x87847e,0,-1.61,2.79,.17,.438,2.67)
   box(hand,0xc2bdb0,0,-1.81,3.94,.18,.622,.33)
  }else{
   for(const j of sides){
    rod(hand,bark,[0,-1.43,1.18],[0,-1.43+j*1.91,.624],.087)
    rod(hand,linen,[0,-1.43+j*1.91,.624],[0,-1.43,-.568],.016)
   }
  }
  merge(hand)
  if(i<2){
   // Two unarmed escorts enter from the tree line. Give the lifted
   // travellers their own moving shoulder support through the exit.
   const escort=group(p),body=chest.clone()
   body.remove(body.children[0])
   escort.add(body)
   const legs=sides.map(k=>{
    const hip=group(escort,k*.48,2.61,0),knee=group(hip,0,-1.26,0)
    rod(hip,0x403435,[0,0,0],[0,-1.26,0],.39)
    rod(knee,ebony,[0,0,0],[0,-1.09,0],.35)
    ball(knee,ebony,0,-1.13,.21,.42,.28,.62)
    return {hip,knee,k}
   })
   const arm=group(body,-.94,1.48,0)
   rod(arm,0x403435,[0,0,0],[-.21,-1.3,.1],.29)
   rod(arm,0x574c40,[-.21,-1.3,.1],[-.17,-1.43,1.37],.23)
   carriers.push({escort,body,legs,arm})
  }
  const arc=halo(a,0xffe695,0,3.62,-.68,4,0)
  anim.push((v,t)=>{
   if(!k){
    a.position.set(-5.82,0,9.64);a.rotation.y=PI-.67
    chest.rotation.x=.14;hand.rotation.x=-.94-.23*ease(release-.032,release,v)+.19*ease(release,release+.012,v)
    return
   }
   const contact=strikes[i],close=ease(contact-.045,contact-.003,v)
   const fall=ease(contact,contact+.039,v),recoil=sin(fall*PI)
   const flank=i===2?1:k
   // Give the last attacker room for the full-length overhead stroke.
   const reach=shield.defend&&i===2?.78:0
   a.position.set(3+(i===2?-8:k*6.62)*(1-close)+k*2.19*close+flank*2.19*fall,.43*fall+1.14*recoil,6.57+i*1.54-(3.35+i*1.54-reach)*close+4.23*fall)
   a.rotation.set(-1.51*fall,PI+.47*k-.21+.47*fall,k*.48*fall,'YXZ')
   chest.rotation.x=.28*close-.24*fall
   hand.rotation.x=-1.78+1.59*close-1.57*fall
   arc.material.opacity=windowed(v,contact-.002,contact+.002,.006)
  })
  return hand
 })
 // The last attacker releases only after the third swordsman falls.
 const arrow=group(p)
 rod(arrow,0x59351b,[0,0,0],[2.89,0,0],.078)
 cone(arrow,pale,.09,0,0,.139,0,.39).rotation.z=PI/2
 for(const k of sides)box(arrow,0xe9d8ab,2.67,k*.093,0,.51,.136,.06).rotation.z=k*.24
 bake(arrow)
 const spark=halo(shield.joint('HandL'),0xffd68a,0,0,.19,.51,0)
 const plusX=V(1,0,0),up=V(0,1,0),tip=V(),ray=V(),from=V()
 anim.push((v,t)=>{
  p.visible=v>.17&&v<.791
  if(!p.visible)return
  const fall=kneel(v)
  const swing=strikes.reduce((sum,hit)=>sum+windowed(v,hit-.003,hit+.003,.019),0)
  for(const [i,friend] of pair.entries()){
   const {escort,body,legs,arm}=carriers[i],a=v-i*.007
   const arrive=ease(.418,.508,a),lift=ease(.513,.555,a),turn=ease(.546,.578,a),leave=ease(.562,.698,a)
   const walk=sin(PI*arrive)+sin(PI*leave),stride=arrive*13.4+leave*23.4
   const lane=-2.2+2.96*i,back=-3.89-i*.26
   const bob=.14*walk*Math.abs(sin(stride)),dip=sin(PI*lift)
   escort.position.set(lane+.83-4.7*leave,bob,back-1.19-(1-arrive)*10.4-9.8*leave)
   escort.rotation.y=turn*(PI+.45)
   body.rotation.x=.23*walk+.64*dip
   arm.rotation.x=-.34-1.02*lift+.27*dip
   for(const {hip,knee,k} of legs){
    hip.rotation.x=k*.58*sin(stride)*walk-.34*dip
    knee.rotation.x=.64*walk*Math.max(0,k*cos(stride))+.59*dip
   }
   friend.p.position.set(lane-4.7*leave+.83*lift*(1-cos(escort.rotation.y)),
    (3.97+bob)*lift,back-9.8*leave+lift*(.83*sin(escort.rotation.y)-1.19))
   friend.p.rotation.set(-.97*lift,escort.rotation.y,.36*lift,'YXZ')
   friend.pose('Head',.11+.46*bow(v))
   friend.pose('UpperArmL',-.83-.6*lift,0,-.46)
   friend.pose('UpperArmR',-.74-.65*lift,0,.41)
   plantFeet(friend)
  }
  if(shield.defend)shield.defend(v,strikes,fall)
  else{
   shield.body.rotation.y=.47+.49*swing+1.48*fall
   shield.pose('Torso',.078+.82*fall,.32*swing,.12*fall)
   shield.pose('Head',-.079+.57*fall,-.31+.55*fall)
   shield.pose('UpperArmR',-2.17+.97*swing+1.79*fall,.96*swing,-.38)
   shield.pose('ForearmR',-.37-.33*swing)
   shield.pose('UpperArmL',-.49+.42*fall,-.26,.13)
   shield.pose('ForearmL',-.089+.31*fall)
   shield.pose('ThighR',-1.26*fall);shield.pose('ShinR',1.71*fall)
   shield.pose('ThighL',-.65*fall);shield.pose('ShinL',1.53*fall)
   if(shield.shield)shield.shield.rotation.set(1.01-.64*fall,-.12,.09)
   if(shield.sword)shield.sword.rotation.set(2.39-.88*swing,-.26,-.44)
  }
  plantFeet(shield)
  spark.material.opacity=.5*swing
  const f=arrowFlight(v)
  arrow.visible=f>0
  if(arrow.visible){
   p.worldToLocal(guard[3].localToWorld(from.set(0,-1.43,1.18)))
   if(shield.defend)tip.set(-.073,.065,.127)
   else tip.set(-.049,.175,.089)
   p.worldToLocal(shield.joint('Torso').localToWorld(tip))
   arrow.position.copy(from).lerp(tip,f)
   arrow.position.y+=.72*sin(f*PI)
   ray.copy(from).sub(tip);ray.y-=.72*PI*cos(PI*f)
   // Let the embedded shaft follow the turn of the chest.
   if(f===1)ray.applyAxisAngle(up,shield.body.rotation.y-(shield.defend ? .01 : .47))
   arrow.quaternion.setFromUnitVectors(plusX,ray.normalize())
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
 wallGuard(c)
 siege(c)

 for(let i=0;i<4;i++)motes(.16+i*.215,0,-2,51,41,34,312,0xc9d7fd,.95,'rain')
 debris(.641,g.side*11,8,5,0x9b886d,.503)
 const burst=flames(site(.638,g.side*12),0,0,0,2.37)
 anim.push(v=>burst.visible=v>.505)
 arch(.123,0x8c8171,15,false);passage(.797,.841,0x5a514c,11)
 relief(c)
}
function flood(c){
 const {g,stat,root,set,site,center,arch,tower,ent,anim,person,lamp,forge,motes,rand,beacon,flames,debris}=c
 const q=center(0,root),obsidian=solid(0x343343,{map:c.maps.stone,normalMap:c.maps.sn}),slab=group(q)
 // Four faceted buttresses climb past the upper platform. The inside
 // notches read against the sky from the opening Isengard flyover.
 if(c.models['black-spire']){
  const tower=c.models['black-spire'].clone()
  tower.scale.setScalar(107);tower.position.y=18.95;tower.rotation.y=.41
  tower.traverse(m=>{
   if(!m.isMesh)return
   m.material=solid(0x4e535f,{vertexColors:true,metalness:.39,roughness:.42,emissive:0x090a11,normalMap:c.maps.sn,normalScale:new T.Vector2(.094,.094)})
   m.receiveShadow=true
  })
  q.add(tower)
  const rimLight=new T.DirectionalLight(0xdadaff,2.28)
  rimLight.position.set(-35,112,-56);q.add(rimLight,rimLight.target)
 }else{
 const shaft=group(slab)
 const iron=solid(0x121822,{map:c.maps.stone,normalMap:c.maps.sn})
 const rim=0x424352
 cone(shaft,iron,0,40,0,11,7.3,78,8).rotation.y=PI/8
 for(let a=0;a<4;a++){
  const p=group(shaft);p.rotation.y=PI*.5*a
  for(const k of sides){
   for(let j=0;j<4;j++){
    const z=10.26-j*.55
    box(p,j===3?rim:iron,k*(2.11+j*1.28),44-j*2,z,1.07,62-j*3,2.12)
    cone(p,iron,k*(2.11+j*1.28),77-j*3.5,z,.83,.024,5,4)
   }
   for(let j=0;j<8;j++)box(p,glow(0xff982e,1.38),k*.96,28+j*5.62,10.01,.28,2.62,.38)
   rod(p,rim,[k*6.2,69,8.6],[k*2.16,75,10.66],.48,4)
   rod(p,iron,[k*7,68,8],[k*2.16,73,10.16],1.1,4)
  }
  box(p,ebony,0,46,9.28,2.62,57,1.4)
  const spire=group(p);spire.rotation.y=PI/4
  for(let k of sides){
   rod(spire,iron,[k*2.21,12,12.7],[k*1.1,78,10.47],2.43,5)
   rod(spire,rim,[k*2.45,19,14.1],[k*1.39,82,11.85],.38,4)
  }
  box(spire,iron,0,79,10.6,4.64,11,5.19)
  const crown=group(spire,0,83.44,10.66)
  crown.rotation.x=.142
  cone(crown,iron,0,6.46,.79,3.46,.047,17.52,4).rotation.y=PI/4
  cone(crown,rim,0,4.78,-1.08,1.34,.027,13,4)
  box(p,rim,0,73.6,8.8,13.46,.77,4.2)
  for(let j=-3;j<=3;j++)cone(p,iron,j*1.58,75,9.94,.64,.02,3.3,4)
 }
 cone(shaft,rim,0,77,0,11.09,11.3,1.12,8).rotation.y=PI/8
 // A narrow fluted shaft and lancet arches above the old foundations.
 shaft.scale.set(.758,1.105,.758)
 for(let i=0;i<8;i++){
  const rib=group(shaft);rib.rotation.y=PI*i/4
  for(const k of sides){
   rod(rib,0x505064,[k*1.54,14,12.91],[k*1.07,60,11.74],.22,5)
   rod(rib,0x505064,[k*1.07,60,11.74],[0,67,11.46],.17,5)
   cone(rib,iron,k*1.57,29,13.4,.77,.01,26,5)
  }
 }
 }
 // A continuous bastion carries the rising inner edge of the ramp.
 // Leave a viewing bay at the balcony and space for the mill and flood.
 cone(slab,obsidian,0,2,0,18.25,17.64,36,48)
 for(let i=0;i<28;i++){
  const pier=group(slab);pier.rotation.y=TAU*i/28
  box(pier,ebony,0,1,17.83,2.07,39,2.62)
  for(let floor of [6,12,18]){
   box(pier,0x1b1720,0,floor,19.19,1.62,4.62,.34)
   box(pier,glow(0xef7123,1.64),0,floor,19.4,.22,2.73,.14)
   cone(pier,ebony,0,floor+2.64,19.32,1.08,.04,1.67,4)
  }
  rod(pier,ebony,[0,12,18.1],[0,28,8],1.64,6)
 }
 // The ribs land on the inner drum, leaving the attacking army in view.
 for(let i=0;i<12;i++){
  const u=.166+i*.029
  if(u>.336&&u<.429)continue
  const vault=set(u)
  box(vault,ebony,0,9.91,0,18,.98,.86)
  rod(vault,obsidian,[9.58,3.4,0],[5.87,9.79,0],.63)
  rod(vault,obsidian,[-9.58,3.4,0],[-5.87,9.79,0],.63)
  box(vault,obsidian,9.81,1,0,2.63,15,2.44)
  c.lamp(vault,8.51,4.79,.09,.32,0xff8321)
 }
 bake(slab);arch(.033,ebony,16,false)
 // A pair of figures against the gate set the scale of the tower.
 marcher(c,0,.128,-15.36)
 marcher(c,1,.495,-15.17)
 for(const [i,u] of [.295,.419,.549].entries()){
  marcher(c,i+2,u,-g.side*17.63)
  mill(c,u+.036)
  debris(u+.028,-g.side*12.7,6.12,6.8,stone,u-.044)
 }
 if(c.models.elderwood)ancient(c,.602,-g.side*15.17,1.29,false)
 garrison(c);watchTower(c)
 const water=model(q,new T.PlaneGeometry(106,101,22,22).rotateX(-PI/2),surface(c,0x39727e,.58),0,-5,0,false)
 const jump=(g.b-g.start)/g.len,wall=site(jump,-g.side*15)
 const crest=group(wall),pos=[],ix=[],uv=[]
 const curve=[[-19,-8],[-15,0],[-8,1],[-4,3.18],[-1.9,4.6],[.36,4.9],[1.6,4.2],[1.8,3.51],[.9,2.85],[.51,1.24],[2,-6]]
 for(let i=0;i<=60;i++){
  const z=i-30,h=(.87+.24*sin(i*.71)+.22*cos(i*1.14))*ease(30,21,Math.abs(z)),dx=sin(i*.63)*1.56
  for(const [j,[x,y]] of curve.entries()){
   const n=pos.length/3,m=n-curve.length
   pos.push(x+dx,y*h,z);uv.push(j*.19,i*.19)
   if(i&&j)ix.push(m-1,m,n,m-1,n,n-1)
  }
  if(h>.1)for(let l=0;l<5;l++)
   ball(crest,l%2?0xd5eff3:0x8bbac7,dx+rand(-1.33,1.43),4.68*h+rand(-.42,.32),z,.81,rand(.24,.61),rand(.59,1.23),6)
 }
 model(wall,geometry(pos,ix,uv),surface(c,0x194955,.36),0,0,0,false)
 bake(crest)
 // Cross the road at the jump apex. The lip folds under the wheels
 // while the spray continues over the far bank.
 const spray=group(root),drops=Array.from({length:82},(_,j)=>{
  const r=rand(.06,.23)
  return [ball(spray,j%3?0xd8f7ff:0x85bacc,0,0,0,r,r*1.8,r,5),rand(-11,11),rand(-9,9),rand(2,8),rand(0,.31)]
 })
 anim.push((u,t)=>{
  const d=(u-jump)*g.len,breaks=ease(-23,0,d)
  water.position.y=-4.3+6.67*ease(.577,jump,u)
  const x=mix(-46,0,ease(-70,0,d))+24*ease(0,33,d)
  const a=at(g,jump,x,-4.1+4.15*ease(-70,-27,d)-2.9*breaks)
  wall.visible=d>-71&&d<39;wall.position.set(a.x,a.y,a.z)
  wall.scale.y=1-.33*breaks;wall.rotation.x=.038*sin(t*4)
  crest.position.y=.18*sin(t*5);crest.position.x=1.46*breaks
  spray.visible=d>-18&&d<34
  if(!spray.visible)return
  const f=at(g,jump,0,.04);spray.position.set(f.x,f.y,f.z);spray.rotation.y=f.yaw
  for(const [m,x,z,h,lag] of drops){
   const v=clamp((d+18)/36-lag)
   m.position.set(x-10+20*v,4*h*v*(1-v)-.44,z+v*4)
   m.visible=v>0&&v<1
  }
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
  trail(c,.557,-10.15)
 }
 if(id===19){
  canopy(c)
  ent(.326,-11.86,1.11)
  const pair=[person('keeper',.265,-10.7,'idle',2.77),person('music',.252,-9.63,'idle',2.67)]
  anim.push(v=>pair.forEach((a,i)=>{a.pose('Head',-.53*ease(.1,.236,v),-.84);a.pose('UpperArmR',-1.65*ease(.18,.268,v))}))
  for(let j=0;j<5;j++){
   const k=j%2?1:-1
   marcher(c,j,[.133,.476,.558,.695,.866][j],(j%2===0?1:-1)*[16.3,26.1,14.8,21.7,16.2][j])
   for(let l=0;l<3;l++){const q=at(g,.36+j*.126,k*(32+l*4));oak(stat,q.x,q.y,q.z,.92,l,0xb09e64)}
  }
  // The first white silhouette is revealed by the trees, after the Ents.
  const returning=person('wizard',.754,-10.3,'reveal',3.21,0,.34)
  const glade=set(.755,-12.28)
  box(glade,0x545039,0,-1.24,0,8.92,2.26,19)
  for(let k of sides)for(let j=0;j<5;j++)ball(glade,0x62614a,-2+j*1.24,-.39,k*8.73,.81,.72,1.16,6)
  const dawn=halo(returning.p,0xfff9ca,0,3,-1.1,16,.72)
  motes(.754,-12,0,2.1,4,6,44,0xfff2cf,.38,'leaf')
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
  goldenHall(c)
  const hall=center(8.4)
  box(hall,0x8d5934,0,-4,0,24,24,25)
  for(let k of sides)box(hall,0xeab94e,k*6,12.1,0,15.9,1.1,28).rotation.z=-k*.56
  for(let i=-3;i<=3;i++){
   cone(hall,gold,3.7*i,5,13,.61,.55,12);box(hall,0x8b3328,i*3.62,5,12.67,2.88,9,.23)
  }
  for(let i=0;i<5;i++)standard(.27+i*.108,-g.side*10.41,0x184c31)
  courtOfRohan(c)
  house(.873,17,19,8,0xa7854d,0xd9a348);horse(.901,-11,2.16,'rider')
 }
 if(id===21)fortress(c)
 if(id===22)flood(c)
 if(id===23){
  trail(c,.511,15.74)
  // Pale faces sit just below the reeds along the broken left bank.
  for(let i=0;i<15;i++){
   const mask=set(.337+i*.023,-10.4-1.82*sin(i*4),-1.43)
   ball(mask,0x89c9b6,0,0,0,.59,.21,.85,11)
   for(const k of sides){
    ball(mask,0x20393b,k*.24,.171,-.17,.129,.056,.184,7)
    rod(mask,0xb7e0c4,[k*.09,.213,-.31],[k*.38,.156,-.34],.042)
   }
   ball(mask,0x51736a,0,.172,.33,.163,.048,.073)
   ball(mask,0x9ed3c4,0,.215,.04,.074,.108,.185)
  }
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
  for(let j=0;j<3;j++)motes(.455+.066*j,0,1,18,21,12,51,0xff873e,.25)
  for(let k of sides){
   box(wall,0x393339,k*32,7,0,39,29,9)
   tower(wall,k*20,0,34,7.21,0x332d31,ebony,false)
   for(let j=0;j<13;j++)cone(wall,ebony,k*(13+2*j),26,0,1,0,7,5)
   for(let j=0;j<4;j++){
    const brace=set(.523,11.1*k)
    box(brace,0x47393b,0,2+5*j,1.67,2.4,1.4,3.6)
    lamp(brace,-k*.65,3.1+5*j,3.54,.48,0xff641e)
   }
   ranks(c,k)
  }
  trail(c,.282,-10.5);passage(.773,.89,0x504747,14)
 }
 if(id===25)refuge(c)
 if(id===26)dead(c)
}
