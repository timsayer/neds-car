import {giantU} from './field.js'
import {lastStand} from './last-stand.js'
import {lair} from './lair.js'
import {lock,form} from './sculpt.js'
import {doom} from './crater.js'
import {blackGate} from './shadow.js'
import {battlefield,swarm} from './hosts.js'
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
 const crossing=k===0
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
   const leg=group(creature,(crossing?4.27:3.21)*d,9,k*4.51)
   form(leg,hide,[[-9.06,1.83,2.07],[-8.41,1.78,1.96],[-7.63,1.46,1.52],[-5.16,1.57,1.48],[-4.37,1.77,1.67],[-3.1,1.66,1.77],[.11,1.96,1.87],[2.6,1.49,1.31]],14,.04)
   for(let j=-2;j<3;j++)ball(leg,0xa88a70,j*.55,-8.72,1.91-.11*j*j,.314,.354,.217,7)
   bake(leg);legs.push(leg)
  }
 }
 // Heavy harness, linked cheek guards and a stepped fighting platform.
 const ears=[]
 for(const d of sides){
  const ear=group(head,d*3.5,1.4,-.54)
  ball(ear,0x614b41,1.6*d,-.93,0,2.32,4.41,.91,15)
  for(let i=0;i<6;i++)lock(ear,0x896252,[[d*.04,1,.23,.12],[1.37*d,.71-i*.45,.91,.074],[3.24*d,.86-i*.69,.6,.008]])
  bake(ear);ears.push(ear);head.remove(ear)
  for(let n=0;n<9;n++){
   const a=1.35+n*.47
   ring(head,n%2?gold:0x8c5732,d*(2.43+n*.186),-.19-a*.54,3.41+a*.62,.41,.074,12).rotation.y=n%2?1.37:.13
  }
  for(const z of [-3,2.7]){
   rod(back,bark,[d*4.28,15,z],[d*2.87,20.93,z],.26)
   box(back,bark,d*3.69,19.91,z,1.75,.23,3.87)
   box(back,0x94271e,d*4.61,18.42,z,.16,2.94,2.36)
   box(back,gold,d*4.72,18.45,z,.14,1.13,1.13).rotation.x=.79
  }
  for(let i=0;i<4;i++)rod(back,0xac8859,[d*4.15,15.5,i*2-3.52],[d*5.17,7.4,i*2-3.52],.109)
 }
 for(let j=0;j<5;j++){
  const y=3.13-.55*j
  box(head,j%2?gold:0x95351d,0,y,Math.sqrt(17-y*y),1.27-j*.105,.72,.25).rotation.x=-.2*y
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
 back.remove(head);bake(back);back.add(head);bake(head);head.add(trunk,...ears)
 const shadow=group(creature)
 const shade=new T.MeshBasicMaterial({color:0x30231f,transparent:true,opacity:.31,depthWrite:false})
 const oval=new T.CircleGeometry(1,21).rotateX(-PI/2)
 model(shadow,oval,shade,0,-.01,0,false).scale.set(5.58,1,7.72)
 const toes=legs.map(leg=>{
  const foot=model(shadow,oval,shade,leg.position.x,.021,leg.position.z,false)
  foot.scale.set(1.98,1,2.25);return foot
 })
 const dust=group(creature)
 if(crossing){
  for(let i=0;i<16;i++)halo(dust,0xc5965c,6+6*sin(i*2.4),.91+cos(i),6*cos(i*1.21),6.8,.23,3.5)
 }
 anim.push((v,t,dt,cam,s,cars)=>{
  const near=ease(u-.29,u-.046,v)
  // One animal folds at its front knees before settling outwards in dust.
  const live=cars[0]?.battle
  const kneel=crossing?(live?.kneel??ease(.627,.65,v)):k>0?ease(.655,.689,v):0
  const down=crossing?(live?.down??ease(.637,.674,v)):k>0?ease(.675,.717,v):0
  const f=at(g,crossing?u:u+.046*(1-near),k*(24.5-near*3.5+2.65*down))
  creature.position.set(f.x,f.y-.08,f.z)
  creature.rotation.set(f.pitch,f.yaw-k*.46,-k*.39*down,'YXZ')
  trunk.rotation.z=.32*sin(t*2.8);trunk.rotation.x=-.65*windowed(v,u-.135,u-.053,.053)
  head.rotation.y=sin(t*1.6)*.29-k*.51*ease(u-.21,u,v)
  head.rotation.x=-.35*windowed(v,u-.14,u-.06,.09)+.26*kneel
  ears.forEach((ear,i)=>{ear.rotation.y=(i?1:-1)*(.31+.38*sin(3.61*t+.27*i)+.34*kneel)})
  legs.forEach((p,i)=>{
   const stride=near*PI*5+i*2.14
   p.rotation.x=.217*sin(stride)*(1-kneel)+(i%2?.81*kneel:-.69*down)
   p.position.y=8.94+.54*Math.max(0,cos(stride))*(1-down)-(i%2?3.21*kneel:2.65*down)
   toes[i].position.z=p.position.z-8.7*sin(p.rotation.x)
  })
  back.position.y=.18*sin(t*4)*(1-down)-2.79*down-1.23*kneel
  back.rotation.x=.244*kneel-.175*down
  if(crossing){
   // Plant all four feet before the charge, keep the trunk out of the
   // opening. The first tail through releases a single fall for the field.
   creature.visible=v>.349&&v<.711
   trunk.rotation.x=-.97+.82*kneel
   trunk.rotation.z=.85+.17*sin(t*3.2)
   head.rotation.x=-.17+.24*kneel
   head.rotation.y=.17*sin(t*2.1)
   back.rotation.z=-1.24*down
   back.position.x=-1.9*down
   back.position.y=-1.63*kneel+4.33*down
   legs.forEach((leg,i)=>{
    const d=i<2?-1:1
    leg.position.x=d*4.27*(1-.52*down)+4.19*down
    leg.position.y=9-1.71*kneel-2.43*down
    leg.rotation.z=-1.29*down
    leg.rotation.x=.058*sin(t*3+i)*(.5-.5*down)+(i%2?.67*kneel:-.41*down)
    toes[i].visible=down<.38
   })
   shadow.position.x=5.3*down
   dust.visible=down>.01&&down<1
   dust.scale.setScalar(.31+1.21*Math.sin(down*PI))
  }
 })
}
function field(c){
 const {g,anim,person,horse,site,set,standard,march,bird,rand}=c
 skyline(c);battlefield(c);charge(c)
 c.motes(.73,23,.31,8,13,4,78,0xdfbd90,.29,'snow')
 mammoth(c,giantU,0);mammoth(c,.668,-1);mammoth(c,.729,1);mammoth(c,.803,-1)

 // Reuse the Edoras portrait and joints so the same rider is recognisable.
 const arena=site(.859,14.2,.01)
 const champion=c.models.t20&&c.models.t14duel?null:reserveChampion(c,arena)
 if(c.models.t09cavalry){
  const ally=person('keeper',.859,0,'kneel',3.2,0,2.65,group(arena,-4.19,0,1.18))
  anim.push(v=>{ally.act=v<.823?'kneel':'raise'})
 }
 lastStand(c,arena,champion)
}
// Only used if a paired clip failed to load. Keep a single cast for the whole shot.
function reserveChampion({person},arena){
 const champion=person('eowyn',.859,0,'idle',4.12,0,PI,group(arena,0,0,4.62))
 if(!champion.tailored){
 const mail=group(champion.joint('Torso'))
 form(mail,0x465d63,[[-.116,.19,.166],[-.031,.16,.136],[.134,.196,.156],[.22,.22,.145],[.265,.136,.114]],18,.02)
 for(const k of sides){
  ball(mail,0x9c9067,k*.209,.207,0,.109,.085,.14)
  rod(mail,gold,[0,.017,.152],[k*.175,.18,.106],.009)
 }
 for(let i=0;i<5;i++)rod(mail,0xbfad7f,[0,.012+i*.034,.158],[0,.031+i*.034,.158],.008)
 for(const d of sides){
  for(let i=0;i<4;i++){
   const y=.21-.028*i
   lock(mail,i%2?0x9b945c:0x657879,[[.145*d,y+.057,.066,.022],[.228*d,y+.018,.063,.034],[.292*d,y,.015,.016]])
  }
  lock(mail,0x234132,[[.13*d,.234,-.04,.086],[.184*d,-.02,-.15,.082],[.223*d,-.393,-.29,.036]])
 }
 bake(mail)
 }
 if(!champion.custom){
 const blade=champion.grip
 rod(blade,bark,[0,-.16,0],[0,.12,0],.027)
 rod(blade,gold,[-.144,.06,0],[.144,.06,0],.023)
 cone(blade,glow(0xcde5ef,1.14),0,.55,0,.077,.009,.97,5)
 const shield=group(champion.joint('HandL'),0,0,.081)
 cone(shield,0x26493b,0,0,0,.248,.249,.069,16).rotation.x=PI/2
 ring(shield,gold,0,0,.038,.232,.013,18)
 ball(shield,0xcfac62,0,0,.047,.074,.074,.04)
 for(let i=0;i<12;i++){
  const a=i*PI/6
  ball(shield,gold,.211*sin(a),.211*cos(a),.046,.009,.009,.01,6)
  rod(shield,0xbcaa73,[.089*sin(a),.089*cos(a),.043],[.19*sin(a+.16),.19*cos(a+.16),.043],.007)
 }
 bake(shield)
 }
 if(!champion.tailored){
 const helm=champion.joint('Head')
 for(let i=-3;i<=3;i++)ball(helm,0xdfb957,i*.036,.072,-.126,.038,.173,.046).rotation.x=.21
 ring(helm,gold,0,.219,0,.158,.012,18).rotation.x=PI/2

 }
 return champion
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
   // Broken parapet supported from the bed, clear of the lower crossing.
   const u=.08+i*.127,p=set(u,13.4)
   if(i!==5){
    box(p,stone,0,-17.7,0,7,35.16,12.4)
    for(let j=0;j<8;j++)ball(p,j%2?0x817a70:0x635f60,rand(-2,2),.31,rand(-5,5),rand(.72,2),rand(1.1,2.45),rand(.7,2.2),6)
   }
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
    if(k>0&&j===5)continue
    let p=set(.133+j*.097,k*10.23)
    cone(p,ebony,0,4.51,0,.98,.27,13,6)
    lamp(p,0,8.9,.46,.59,0x58ffcf)
   }
  }
  arch(.248,0x38696a,14);swarm(c,true)
  bird(.419,-1);if(c.models.t04||c.models.river)ascent(c);else guide(c,.622,-10)
  for(let i=0;i<13;i++)box(set(.56+i*.014,11),stone,0,i*.23,0,4.12,.57+i*.47,4.33)
 }
 if(id===31)lair(c)
 if(id===32){
  blackGate(c)
  if(c.models.t08armour){
   const fighter=person('aragorn',.351,10.7,'idle',3.41,0,-.64)
   anim.push(v=>fighter.play(18,ease(.264,.413,v),true))
  }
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

 }
 if(id===33)doom(c)
}
