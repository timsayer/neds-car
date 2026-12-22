import {lair} from './lair.js'
import {lock,form} from './sculpt.js'
import {darkTower,blackGate,eruption,volcano} from './shadow.js'
import {battlefield} from './hosts.js'
import {city,skyline} from './citadel.js'
import {assault,ascent} from './last-alliance.js'
import {shelf,trail} from './journey.js'
import {charge} from './charge.js'
import * as T from 'three'
import {V,group,model,solid,anchor,inst,geometry,cone,box,ball,rod,ring,glow,halo,merge,bake} from './kit.js'
import {frame,at,ease,mix,clamp,PI,TAU,windowed} from './route.js'
import {oak} from './land.js'
import {sides,friends} from './cast.js'
import {river,surface,waterfall} from './water.js'
import {stone,base,marble,pale,gold,ebony,bark,linen} from './built.js'
import {guide} from './towers.js'

const {sin,cos}=Math
function mammoth(c,u,k){
 const {site,anim,rand,g}=c
 const creature=site(u,21*k),back=group(creature),head=group(back,0,11.36,5.11),legs=[]
 const hide=0x68564b
 ball(back,hide,0,10,0,5.14,5.7,7.43,16)
 ball(head,hide,0,0,0,4.13,4.13,4.15,13)
 for(const d of sides){
  ball(head,0x79605a,d*4.12,.11,-.17,2.89,4.14,1.64)
  ball(head,ebony,d*2.51,.41,3.02,.4,.49,.39)
  ball(head,0xffb352,d*2.56,.435,3.32,.163,.229,.087)
  rod(head,0x803c2a,[d*.43,.96,3.99],[d*3.12,1.19,2.72],.24)
  for(let j=0;j<5;j++)ball(head,0xd19854,d*(4+j*.47),-1.63+j*.63,1.36,.14,.134,.14,6)
  for(let z of [-3.35,2.31]){
   rod(back,bark,[d*5.21,9,z],[d*3.96,15,z],.26)
   rod(back,0x9b3523,[d*5.21,9,z],[d*4.64,6.8,z],.29)
   ball(back,gold,d*5.24,10,z,.32,.39,.29)
  }
  for(let j=0;j<3;j++){
   const length=1-j*.218
   const path=[[2.01,-.83,2.79,.67],[2.41,-2.46,5.42,.62],[3.24,-3.56,8.67,.46],[4.21,-3.45,11.53,.31],[5.11,-2.03,13.65,.159],[5.37,-.63,14.29,.01]]
   lock(head,0xf1d5a8,path.map(([x,y,z,r])=>[d*(x+j*.598),y*length+j*.93,z*length,r*length]),11)
   ball(head,0x9f7543,d*(2.25+j*.59),-.93+j*.93,3.76*length,.767*length,.819*length,.87*length)
  }
  for(let j=0;j<4;j++)lock(head,0x9e5c46,[[d*3.1,2.79-.39*j,1.46,.097],[d*4.11,2.18-.55*j,1.53,.12],[d*6.12,.13-.57*j,1.29,.019]])
  box(back,bark,4.04*d,16,0,.66,6,10)
  for(let z=-4;z<=4;z+=2){
   box(back,0x9a3824,4.41*d,16,z,.21,3.2,1.79)
   box(back,gold,4.58*d,16,z,.14,1.11,1.11).rotation.x=.785
   cone(back,0x784a32,4*d,19.43,z,.31,0,2.9,6)
  }
  for(let k of sides){
   const leg=group(creature,3.21*d,9,k*4.51)
   form(leg,hide,[[-9.06,1.83,2.07],[-8.41,1.78,1.96],[-7.63,1.46,1.52],[-5.16,1.57,1.48],[-4.37,1.77,1.67],[-3.1,1.66,1.77],[.11,1.96,1.87],[2.6,1.49,1.31]],14,.04)
   for(let j=-2;j<3;j++)ball(leg,0xa88a70,j*.55,-8.72,1.91-.11*j*j,.314,.354,.217,7)
   bake(leg);legs.push(leg)
  }
 }
 const trunk=group(head,0,-.67,3)
 lock(trunk,hide,[[0,1,.01,1.71],[0,-1,1.37,1.32],[0,-2.8,1.94,1.11],[0,-5.12,2.34,.91],[0,-7.17,2.64,.72],[.64,-8.49,3.57,.57],[1.54,-8.52,4.61,.51],[1.81,-7.89,4.79,.391]],13)
 for(let j=0;j<14;j++){
  const y=1.93+j*.366
  ring(trunk,0x58453c,0,-y,1.41+y*.17,1.375-y*.087,.058,12).rotation.x=PI/2-.147
 }
 head.remove(trunk);bake(trunk)
 for(let i=0;i<5;i++){
  const p=group(back,0,15,-4+i*2)
  box(p,bark,0,0,0,9,.61,2.04);rod(p,gold,[3,0,0],[3,7,0],.15)
  box(p,0xb7442b,3,6,-1,.12,2.01,2.12)
  if(i%2===0){
   const sentry=group(p,-2,3.12,0)
   cone(sentry,ebony,0,0,0,.6,.39,1.87);ball(sentry,bark,0,1.13,0,.46,.51,.44)
   cone(sentry,0x4b4140,0,1.55,0,.54,0,.66)
   rod(sentry,bark,[.61,-.42,0],[.61,3.57,1],.081)
   cone(sentry,pale,.61,3.63,1,.15,0,.79)
  }
 }
 back.remove(head);bake(back);back.add(head);bake(head);head.add(trunk)
 const shadow=group(creature)
 const shade=new T.MeshBasicMaterial({color:0x30231f,transparent:true,opacity:.31,depthWrite:false})
 const oval=new T.CircleGeometry(1,21).rotateX(-PI/2)
 model(shadow,oval,shade,0,-.01,0,false).scale.set(5.58,1,7.72)
 const toes=legs.map(leg=>{
  const foot=model(shadow,oval,shade,leg.position.x,.021,leg.position.z,false)
  foot.scale.set(1.98,1,2.25);return foot
 })
 anim.push((v,t)=>{
  const near=ease(u-.29,u-.046,v)
  const f=at(g,u+.046*(1-near),k*(24.5-near*3.5))
  creature.position.set(f.x,f.y-.08,f.z)
  creature.rotation.set(f.pitch,f.yaw-k*.46,0,'YXZ')
  trunk.rotation.z=.32*sin(t*2.8);trunk.rotation.x=-.65*windowed(v,u-.135,u-.053,.053)
  head.rotation.y=sin(t*1.6)*.29-k*.51*ease(u-.21,u,v)
  head.rotation.x=-.35*windowed(v,u-.14,u-.06,.09)
  legs.forEach((p,i)=>{
   const stride=near*PI*5+i*2.14
   p.rotation.x=.217*sin(stride)
   p.position.y=8.94+.54*Math.max(0,cos(stride))
   toes[i].position.z=p.position.z-8.7*sin(p.rotation.x)
  })
  back.position.y=.18*sin(t*4)
 })
}
function field(c){
 const {g,anim,person,horse,site,set,standard,march,bird,rand}=c
 skyline(c);battlefield(c);charge(c)
 mammoth(c,.668,-1);mammoth(c,.729,1);mammoth(c,.803,-1)
 bird(.739,-1)
 const champion=person('guard',.872,9.81,'raise',3.95,.016,1.22)
 const helm=champion.joint('Head')
 for(let i=-3;i<=3;i++)ball(helm,0xdfb957,i*.036,.071,-.086,.046,.173,.069).rotation.x=.21
 cone(helm,0x797475,0,.154,.012,.184,.093,.148,9)

 const king=horse(.874,14.12,2.35,'shadow',-1.38)
 const flash=halo(site(.872,11.8,4),0xffe48a,0,0,0,6)
 anim.push(u=>{
  const strike=ease(.809,.842,u),repel=ease(.829,.873,u)
  flash.material.opacity=windowed(u,.832,.837,.009)
  king.p.rotation.z=-1.41*repel
  king.p.position.y=at(g,.874).y-1.25*repel
  champion.pose('UpperArmR',-2.7+1.64*strike)
  champion.pose('ForearmR',-.36)
 })
}
function doom(c){
 const {root,stat,maps,g,anim,site,set,center,motes,passage,arch,forge,person,flames,beacon,rand}=c
 const crater=center(0,root)
 eruption(c,crater)
 forge(crater,0,-15,0,172)
 passage(.432,.49,0x422e2a,11,false,0xff4308)
 for(let k of sides){
  for(let i=0;i<5;i++)motes(.11+i*.2,k*12,-3,7,14,21,68,0xff7826,.48)
 }
 const u=.722,island=set(u,12)
 box(island,base,0,-2,0,7,4.3,19.42)
 const fissure=group(island,1.32,0,1.41)
 cone(fissure,glow(0xff4306,4),0,.36,0,2.71,2.93,.39)
 halo(island,0xff5c0b,0,1.59,0,12,.62)
 const bearer=person('bearer',u,9.39,'raise',3.82,.85)
 const shadow=person('guide',u+.009,10.75,'crouch',3.51,.7)
 const light=new T.PointLight(0xffc987,191,17,1.48);site(u-.008,7.69,6).add(light)
 const token=site(u,9.64,5.24)
 ring(token,glow(0xffc329,3),0,0,0,.617,.114)
 halo(token,0xffbf2c,0,0,0,2.22,.38)
 const collapse=site(.979,39,-13)
 collapse.scale.setScalar(.73);collapse.rotation.y-=.38
 darkTower(c,collapse)
 const flash=halo(island,0xffc44e,0,5,0,19)
 anim.push((v,t)=>{
  const wrestle=windowed(v,.632,.676,.022),lunge=ease(.609,.65,v),seize=ease(.665,.687,v)
  const fall=ease(.683,.704,v),drop=ease(.698,.721,v)
  const sway=sin(109*v)*wrestle
  const a=at(g,u+.0045+.0019*sway,9.76-.29*sway-.61*seize,.31)
  bearer.p.position.set(a.x,a.y,a.z);bearer.body.rotation.y=.63-.35*sway
  bearer.act=seize>.85?'kneel':'raise'
  bearer.pose('UpperArmR',-1.57-.42*sway-.54*seize)
  bearer.pose('UpperArmL',-1.24-.37*sway)
  bearer.pose('Torso',.41+.27*sway+.41*seize,.35*sway)
  const other=at(g,u-.012+.009*lunge+.0013*sway,11.49+.17*sway+1.87*fall,.47+1.42*sin(PI*fall)-5.25*fall)
  shadow.p.position.set(other.x,other.y,other.z)
  shadow.body.rotation.set(.39-.28*sway-.59*seize,-2.43+1.28*seize,-1.51*fall,'YXZ')
  shadow.act=lunge>.9?'raise':'run';shadow.p.visible=v>.449&&fall<.93
  for(let k of ['R','L'])shadow.pose('UpperArm'+k,-1.38-.39*lunge-.92*seize+.32*sway)
  const f=at(g,u,10.59+1.19*seize+1.51*drop,3.73+.52*sway+1.85*seize+.52*sin(PI*drop)-5.4*drop)
  token.visible=v>.596&&drop<.971;token.position.set(f.x,f.y,f.z)
  token.rotation.y=f.yaw-.48+.3*sin(t*2);token.rotation.z=drop*TAU
  collapse.rotation.z=-1.35*ease(.777,.911,v)
  collapse.position.y=at(g,.979).y-13-18*ease(.821,.943,v)
  flash.material.opacity=.77*windowed(v,.724,.749,.016)
 })
}
export function late(c){
 const {g,id,stat,root,set,site,center,arch,tower,column,passage,person,party,anim,horse,march,bird,lamp,rubble,standard,beacon,motes,rand,debris,forge,flames}=c
 if(id===29)city(c)
 if(id===27){
  assault(c)
  river(c,.12,.954,55,0x3c7a8d,-5.14)
  const ruins=center(-4)
  for(let i=0;i<7;i++){
   tower(ruins,12*cos(i*.91),12*sin(i*.91),rand(12,28),3.83,0x998b77,ebony,false)
   rubble(.08+i*.127,1)
  }
  for(let i=0;i<6;i++)column(set(.237+i*.091,11.88),0,0,rand(4,19),stone)
  person('captain',.517,-10,'run',3.49);march(.37,1,9,0x42546a)
  const post=set(.532,-10.9,-.07)
  cone(post,stone,0,-8,0,3.1,3.62,16,12)
  box(post,marble,0,-.27,0,6.54,.53,14.78)
  const defence=person('wizard',.544,-9.62,'defend',3.27,-.064,.48)
  anim.push((v,t)=>{
   if(v<.372)defence.sample('Guard',t)
   else defence.sample('Strike',ease(.372,.566,v),true)
  })
  bird(.544,1);debris(.688,-14.5,8.51,7,0x998777)
 }
 if(id===28)field(c)
 if(id===30){
  shelf(c,.55,.812,-11.68,0x474641,.045,8.41)
  const fortress=center(8.11)
  tower(fortress,0,0,47,6.63,0x457776,0x122e38)
  for(let j=0;j<6;j++)tower(fortress,12*cos(j*1.05),12*sin(j*1.05),17+(j%3)*6,3.1,0x45706c,ebony)
  for(let k of sides){
   for(let j=0;j<6;j++){
    let p=set(.133+j*.097,k*10.23)
    cone(p,ebony,0,4.51,0,.98,.27,13,6)
    lamp(p,0,8.9,.46,.59,0x58ffcf)
   }
  }
  arch(.248,0x38696a,14);march(.372,1,18)
  bird(.419,-1);if(c.models.river)ascent(c);else guide(c,.622,-10)
  for(let i=0;i<13;i++)box(set(.56+i*.014,11),stone,0,i*.23,0,4.12,.57+i*.47,4.33)
 }
 if(id===31)lair(c)
 if(id===32){
  blackGate(c)
  shelf(c,.51,.773,11.31,0x513e31,.056,7.76)

  for(let i=0;i<7;i++){
   const k=i%2?-1:1;rubble(.04+i*.15,k)
   motes(.05+.144*i,0,0,19,20,19,57,0xff7735,.41)
  }
  const steady=person('friend',.565,9.38,'bow',3.12),tired=person('bearer',.567,11,'kneel',3.12)
  anim.push(u=>{
   const lift=ease(.415,.505,u),go=ease(.492,.69,u)
   tired.act=u<.493?'kneel':'run';steady.act=u<.477?'bow':'run'
   for(const [i,h] of [steady,tired].entries()){
    const f=at(g,.563+.171*go+i*.003,9.13+i*(2.47-.882*lift),.068)
    h.p.position.set(f.x,f.y,f.z);h.body.rotation.y=(i?-1.33:1.33)*(1-go)+PI*go
   }
   steady.pose('UpperArmL',-1.46*windowed(u,.432,.522,.042))
  })

  const peak=set(.972,-59)
  peak.scale.set(1.9,1.43,1.9);volcano(c,peak)
  flames(peak,0,31,0,6.5)
 }
 if(id===33)doom(c)
}
