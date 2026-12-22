import {assault,ascent,memory} from './last-alliance.js'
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
import {prism} from './wild.js'
const {sin,cos}=Math
function city(c){
 const {g,set,stat,site,center,arch,beacon,standard,person,tower,anim,motes,lamp}=c
 const citadel=center()
 for(let i=0;i<7;i++){
  const r=26.6-2.44*i,y=5.8*i
  cone(citadel,i%2?marble:0xcbbca1,0,y,0,r+1,r,12,28)
  for(let j=0;j<15;j++){
   const a=TAU*j/15+i*.228
   const p=group(citadel,sin(a)*r,y+3,r*cos(a));p.rotation.y=a
   box(p,0xc8c1ad,0,.58,0,2.35,6,2.77);box(p,0x415663,0,1.54,1.43,.81,2.02,.16)
   cone(p,0x5b6770,0,4.3,0,1.92,.21,2.31,6)
  }
 }
 tower(citadel,0,0,71,6.8,marble,0x98a2a3);tower(citadel,5,7,49,2.72,pale,0x63727c)
 const stages=[.074,.182,.283,.391,.529,.642,.761]
 for(let [i,u] of stages.entries()){
  const p=arch(u,marble,10.7,false)
  box(p,0xc1b692,0,11.48,0,22,1.97,4.44)
  for(let k of sides){
   lamp(p,k*9.34,6.27,2.29,.47)
   for(let m=0;m<3;m++)box(p,marble,k*(4+3.14*m),13.21,0,1.91,2.39,3.67)
  }
  const name=['I','II','III','IV','V','VI','VII'][i]
  const plaque=group(p,0,0,2.46);c.writing(plaque,name,11.51,6.47)
  if(i>0&&i<6){standard(u+.052,-9.6,0x284068);standard(u+.058,10.4,0x284064)}
 }
 for(let j=0;j<11;j++){if(j===7)continue;
  const p=set(.171+j*.043,j===7?-44:-22.9)
  tower(p,0,0,13+(j%3)*5,4.5,marble,0x4e6373)
  if(j%3===1)beacon(group(p,0,15+(j%3)*5,0))
 }
 const wood=set(.815,13.44)
 cone(wood,marble,0,-.6,0,5.81,5.45,1.41,12)
 rod(wood,linen,[0,0,0],[0,8,0],.73)
 for(let j=0;j<10;j++){
  const a=j*2.41,r=4.16+sin(j)
  const tip=[r*cos(a),9.4+3.1*sin(j*7),r*sin(a)]
  rod(wood,linen,[0,4+j*.39,0],tip,.27)
  for(let k of sides)rod(wood,linen,tip,[tip[0]+k,tip[1]+2.61,tip[2]-.82],.13)
 }
 person('wizard',.803,9.42,'raise',3.25,.11)
 person('music',.826,9.41,'wave',3.33)
 motes(.816,14,7,6,5,6,80,0xffefd8,.16,'snow')
}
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
  rod(head,pale,[d*2.2,-1,3],[d*2.57,-4,9.2],.58)
  cone(head,pale,d*2.57,-3.38,10.58,.53,0,4).rotation.x=1.06
  box(back,bark,4.04*d,16,0,.66,6,10)
  for(let z=-4;z<=4;z+=2){
   box(back,0x9a3824,4.41*d,16,z,.21,3.2,1.79)
   box(back,gold,4.58*d,16,z,.14,1.11,1.11).rotation.x=.785
   cone(back,0x784a32,4*d,19.43,z,.31,0,2.9,6)
  }
  for(let k of sides){
   const leg=group(creature,3.21*d,9,k*4.51)
   cone(leg,hide,0,-4.11,0,1.63,1.91,8.93,9)
   ball(leg,0x483b36,0,-8.42,.21,1.95,.89,2.27);bake(leg);legs.push(leg)
  }
 }
 for(let j=0;j<8;j++)ball(head,hide,0,-j*1.12,3.38+sin(j*.42)*2.04,1.51-j*.122,1.17,1.41-j*.1)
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
 back.remove(head);bake(back);back.add(head);bake(head)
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
 charge(c)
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
function lair(c){
 const {g,root,anim,site,set,rand,arch,passage,person}=c
 trail(c,.255,-9.41)
 arch(.129,base,11,false)
 for(let i=0;i<14;i++){
  const p=set(.261+i*.036,i%2?11:-11)
  for(let j=0;j<7;j++){
   const a=TAU*j/7
   rod(p,0xa49fb1,[0,4,0],[0,4+sin(a)*6,cos(a)*6],.048)
  }
  for(let j=0;j<4;j++)ring(p,0x968da1,0,4,0,1.15*j+.48,.055,7).rotation.y=PI/2
 }
 for(let i=0;i<7;i++){
  const p=set(.336+i*.046)
  const k=i%2?1:-1
  rod(p,0xc1c0c5,[-11,9,0],[11,14,0],.063)
  rod(p,0xd7d4ca,[k*8.4,11.5+k*1.91,0],[k*8.4,7.21,0],.051)
  ball(p,0xbab5ad,k*8.4,6.37,0,.754,1.41,.754)
  for(let j=0;j<4;j++)ring(p,0x88888e,k*8.4,5.86+j*.33,0,.74,.071,11).rotation.x=PI*.5+.27*cos(j)
 }
 shelf(c,.484,.649,14.15,0x453d48,.09,13.5)
 const spider=prism(root,g.start+g.len*.579)
 const frodo=person('bearer',.575,9.89,'run',3.11),sam=person('friend',.551,9.25,'raise',3.49)
 const vial=ball(sam.grip,glow(0xbbfcff,6),0,0,0,.085,.14,.096)
 const pulse=halo(sam.grip,0x9beefa,0,0,0,2.64)
 cone(sam.joint('HandL'),0xd9e7f6,0,.512,.02,.062,0,1.04)
 anim.push((u,t)=>{
  spider({s:2202+(u-.28)*677,time:t})
  const q=ease(.418,.49,u)
  pulse.material.opacity=q*.84;vial.visible=q>0
  frodo.act=u>.404?'kneel':'run';sam.act=u>.425?'raise':'run'
  sam.pose('UpperArmL',-1.22*q)
 })
 const b=(g.b-g.start)/g.len;passage(b-.118,b+.057,0x413a4b,11,false,0xc69dff)
 person('friend',.89,-10,'run',3.32);arch(.951,0x474251,14,false)
}
function watchTower(p,c){
 const {tower}=c
 tower(p,0,0,66,7.11,0x34303c,ebony,false)
 for(let k of sides){
  cone(p,0x251e28,7.37*k,70,0,3,0,32,6).rotation.z=-k*.11
  tower(p,k*8,2,46,4.86,0x352a2a,ebony,true)
 }
 const crown=group(p,0,76,0)
 const a=ring(crown,glow(0xff5305,4),0,0,0,6.16,.8);a.scale.y=.59
 ball(crown,glow(0xffd359,2),0,0,0,4.51,2.49,1.65)
 cone(crown,ebony,0,0,1.73,.84,.25,4.03,6)
 halo(crown,0xff6210,0,0,0,38,.69)
}
function doom(c){
 const {root,stat,maps,g,anim,site,set,center,motes,passage,arch,forge,person,flames,beacon,rand}=c
 const crater=center(0,root),obsidian=solid(0x503330,{map:maps.stone})
 cone(crater,obsidian,0,7,0,23.3,13.6,48,20)
 for(let j=0;j<16;j++){
  const a=TAU*j/16
  rod(crater,glow(0xff4905,2.1),[23.4*cos(a),-11,23.4*sin(a)],[14.49*cos(a+.06),31,14.49*sin(a+.06)],.16+.16*sin(j)**2)
 }
 forge(crater,0,-15,0,172)
 for(let k of sides){
  passage(k===1?.432:.807,k===1?.49:.842,0x422e2a,11,false,0xff4308)
  for(let i=0;i<5;i++)motes(.11+i*.2,k*12,-3,7,14,21,68,0xff7826,.48)
 }
 const u=.722,island=set(u,12)
 box(island,base,0,-2,0,7,4.3,19.42)
 const fissure=group(island,1,0,0)
 cone(fissure,glow(0xff4306,4),0,.36,0,2.71,2.93,.39)
 halo(island,0xff5c0b,0,1.59,0,12,.62)
 const bearer=person('bearer',u,9.39,'raise',3.82,.85)
 const shadow=person('guide',u+.009,10.75,'crouch',3.51,.7)
 const token=site(u,9.64,7.53)
 ring(token,glow(0xffc329,4),0,0,0,1.11,.211)
 halo(token,0xffbf2c,0,0,0,4.72,.42)
 const plume=flames(crater,0,30,0,7.46)
 const collapse=site(.819,-76,-24);watchTower(collapse,c)
 const flash=halo(island,0xffc44e,0,5,0,19)
 anim.push((v,t)=>{
  const lunge=ease(.588,.634,v),fall=ease(.647,.705,v),blast=ease(.696,.805,v)
  const f=at(g,u,10.23+3*fall,7.23+2.24*sin(PI*fall)-7.3*fall)
  token.visible=v>.553&&v<.698;token.position.set(f.x,f.y,f.z);token.rotation.y=f.yaw+.78*sin(t*2);token.rotation.z=fall*TAU
  bearer.act=lunge>.85?'kneel':'raise';shadow.body.position.z=-7+7*lunge
  shadow.act=lunge>.9?'raise':'run'
  shadow.body.position.x=1.65*fall;shadow.body.position.y=-4.7*fall
  shadow.body.rotation.z=-1.35*fall
  shadow.p.visible=fall<.91
  shadow.pose('UpperArmR',-2.43*lunge)
  plume.scale.setScalar(2.76+13*blast)
  collapse.rotation.z=1.52*ease(.707,.854,v);flash.material.opacity=.77*windowed(v,.693,.724,.036)
 })
}
export function late(c){
 const {g,id,stat,root,set,site,center,arch,tower,column,passage,person,party,anim,horse,march,bird,lamp,rubble,standard,beacon,motes,rand,debris,forge,flames}=c
 if(id===27)city(c)
 if(id===28){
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
 if(id===29)field(c)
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
  memory(c)
  shelf(c,.51,.773,11.31,0x513e31,.056,7.76)
  const towerBase=set(.39,-42,-2);towerBase.rotation.y+=.63;watchTower(towerBase,c)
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
  march(.762,-1,23)
  const volcano=set(.94,65)
  cone(volcano,0x4e3931,0,12,0,49,13,75,18)
  for(let i=0;i<8;i++)rod(volcano,glow(0xff6312,2),[13*cos(i),49,13*sin(i)],[39*cos(i),-2,39*sin(i)],.47)
  flames(volcano,0,49,0,6.5)
 }
 if(id===33)doom(c)
}
