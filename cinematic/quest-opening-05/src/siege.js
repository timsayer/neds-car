import {relay,ladders,contact} from './parapet.js'
import {adult} from './rohan.js'
import {group,box,rod,ball,cone,ring,merge,glow} from './kit.js'
import {ease,at,PI} from './route.js'
import {form,lock} from './sculpt.js'
const iron=0x42444e,rust=0x99553b,oak=0x75442b,steel=0xa6adba
const sides=[-1,1],{sin,cos}=Math

// The ladder pivots below the outer parapet. Its upper end can never
// swing through the driving surface, even when the race is rewound.
export function siege(c){
 const {site,set,anim,person,horse,g}=c
 relay(c)
 for(const [j,u] of ladders.entries()){
  const pivot=site(u,13.6,-4.5),wood=group(pivot)
  for(const k of sides){
   box(wood,oak,0,5.08,k*1.17,.31,10.22,.31)
   for(let i=0;i<4;i++)box(wood,iron,0,1.1+3*i,k*1.17,.34,.37,.34)
  }
  for(let r=0;r<11;r++)box(wood,0xc19056,0,1+r*.91,0,.25,.22,2.42)
  merge(wood)
  const soldier=group(pivot,.61,0,0)
  form(soldier,iron,[[0,.47,.71],[.49,.43,.53],[1.33,.61,.85],[1.76,.49,.71],[1.8,.26,.28]])
  ball(soldier,0x473329,0,2.15,0,.5,.6,.5)
  cone(soldier,steel,0,2.52,0,.59,.08,.76,8)
  for(const k of sides){
   ball(soldier,iron,0,1.55,k*.72,.54,.56,.48)
   rod(soldier,rust,[.1,1.48,k*.76],[-.55,2.21+.34*k,k*1.12],.17)
   ball(soldier,0xb79764,-.56,2.25+.34*k,k*1.12,.22,.27,.24)
   rod(soldier,iron,[0,.34,k*.33],[.3,-.76,k*.55],.24)
  }
  for(const k of sides){
   ball(soldier,0xffc15e,-.45,2.16,k*.174,.094,.068,.109)
   rod(soldier,steel,[-.37,2.51,k*.378],[-.436,1.86,k*.34],.091)
   cone(soldier,steel,-.04,1.89,k*.679,.22,.023,.62,6)
  }
  merge(soldier)
  const sparks=group(pivot,-.94,9.5,1.08)
  for(let i=0;i<11;i++){
   const s=group(sparks)
   s.rotation.x=i*2.8;s.rotation.z=.28+.15*i
   rod(s,glow(i%2?0xfdb74b:0xffefa5,2),[0,.23+.05*i,0],[0,.58+.09*i,0],.037,4)
  }
  const torch=set(u+.017,11.89)
  cone(torch,iron,0,2.21,0,.14,.19,4.51)
  c.lamp(torch,0,4.48,0,.36,0xff8314)
  anim.push((v,t)=>{
   const a=v-u,lift=ease(-.192,-.091,a),fall=ease(-contact,.033,a)
   pivot.visible=a>-.225&&a<.036
   pivot.rotation.z=-1.36+1.58*lift-1.89*fall
   // Step round the stile and onto the parapet, in sight of the car.
   const crest=ease(-.068,-.029,a)*(1-ease(-contact,.011,a))
   soldier.position.y=3.41+4.73*ease(-.137,-contact,a)+.15*sin(t*10+j)-2*fall
   soldier.position.x=.75-1.66*crest
   soldier.position.z=1.94*ease(-.092,-.053,a)-.58*crest
   sparks.visible=a>=-contact&&a<-.008
   sparks.scale.setScalar(1-ease(-.018,-.008,a))
   soldier.rotation.x=(j%2?-1:1)*.67*fall
  })
 }
 if(c.models.t08armour){
  const archer=person('aragorn',.572,9.18,'idle',3.5,1.18,1.32)
  anim.push(v=>archer.play(15,ease(.474,.59,v),true))
 }
 const flank=site(.641,-12.35)
 for(const k of sides){
  const wing=group(flank,0,0,6*k)
  for(let j=0;j<7;j++)for(let i=0;i<3;i++)box(wing,j%2?0x776966:0x94857c,0,.69+1.31*j,k*(3.17*i-2.4+j%2),2.74,1.26,3.09)
  merge(wing)
  anim.push(v=>{
   const f=ease(.516,.602,v)
   wing.rotation.z=f*.88;wing.rotation.x=k*f*.63;wing.position.y=-3.9*f
  })
 }
}

// Each mill is outside the racing deck. The lifting gear gives way in
// sequence, the wheel coasts to a stop and the furnace goes dark.
export function mill(c,u){
 const bed=c.set(u,-15),frame=c.site(u,-15),wheel=group(frame,1.52,3.81,0)
 box(bed,iron,0,-7,0,7,14,10)
 for(const k of sides){
  box(frame,oak,0,3.93,4*k,.51,8,.55)
  rod(frame,oak,[0,.1,k*4],[0,6.56,-k*4],.19)
  cone(bed,iron,-2.54,3.54,k*3.3,.91,.63,7.1)
  for(let n=0;n<4;n++)cone(bed,rust,-2.54,1+1.92*n,k*3.3,.97,.96,.25)
 }
 box(frame,oak,0,8,0,.83,.84,9.8)
 wheel.rotation.y=PI/2
 ring(wheel,rust,0,0,0,2.89,.34)
 for(let i=0;i<12;i++){
  const a=i*PI/6
  rod(wheel,0xbe9557,[0,0,0],[cos(a)*2.9,sin(a)*2.9,0],.13)
  box(wheel,0x65443a,3.17*cos(a),3.17*sin(a),0,.74,.47,1.08).rotation.z=a
 }
 ball(wheel,steel,0,0,0,.63,.63,.76)
 merge(wheel)
 const fire=c.flames(frame,0,.12,0,1.37)
 c.anim.push((v,t)=>{
  const tip=ease(u-.034,u+.058,v)
  wheel.rotation.z=t*.96*(1-tip)+tip*PI*2
  frame.rotation.z=1.17*tip
  frame.position.y=bed.position.y-1.9*tip
  fire.visible=v<.79
  fire.scale.setScalar(.1+1.31*(1-ease(.558,.79,v)))
 })
}
export function watchTower(c){
 const p=c.site(.705,14.8,4.65),look=c.person('watcher',.705,14.8,'idle',4.31,0,-.94,p)
 box(p,iron,2,-.58,0,10,1.14,9)
 for(const k of sides){
  rod(p,iron,[-2,-1,3*k],[6,-9,3*k],.79)
  cone(p,iron,-2.55,.83,3.91*k,.27,.32,2)
  c.lamp(p,-2.55,2.04,3.91*k,.29,0xff5b1a)
 }
 const fall=group(p)
 fall.add(look.body)
 const staff=look.grip
 if(!look.custom){
 for(let k of sides)lock(staff,0x171525,[[0,.83,0,.037],[.111*k,1.03,0,.04],[.084*k,1.27,0,.009]])
 ball(staff,glow(0xd7faff,2),0,1.063,0,.081,.081,.081)
 rod(staff,0x211c29,[0,-.54,0],[0,.91,0],.023)
 for(const k of sides)lock(staff,iron,[[0,.77,0,.032],[.054*k,.91,0,.021],[.07*k,1,0,.002]])
 ball(staff,glow(0xff9a55,1.7),0,.918,0,.036,.036,.036)
 }
 c.anim.push((v,t)=>{
  const a=ease(.572,.649,v),q=ease(.646,.716,v)
  fall.rotation.z=.97*q;fall.position.set(-3.18*q,-13*q*q,2.2*q)
  fall.visible=q<.93
  look.pose('Torso',.14*a,.58-.86*a)
  look.pose('Head',.24,.43-.68*a)
  look.pose('UpperArmL',-.47-1.26*a,0,.76*a)
  look.pose('UpperArmR',-.37,0,-.35)
  look.pose('ForearmR',-.37)
  staff.rotation.x=.74
  look.pose('Tresses',.082*sin(t*4))
 })
}

// March in files along the bend. Keep the near rank behind the travellers'
// shelf and follow the road height at each pair of boots.
export function ranks(c,k){
 const {g,anim,set,site}=c
 for(let i=0;i<29;i++){
  const u=.319+i*.0058,p=set(u,k*16.54)
  box(p,0x494245,0,-5.13,0,8.95,10.25,3.76)
 }
 for(let i=0;i<6;i++){
  const row=site(.422,k*14),body=group(row),feet=sides.map(()=>group(row,0,1.03,0))
  for(let j=0;j<3;j++){
   const x=k*(j*2.39+(k<0?1.19:0)),torso=group(body,x,0,0)
   form(torso,0x46222a,[[.72,.89,.56],[1.43,.64,.48],[2.3,.79,.54],[2.52,.41,.42]],10)
   ball(torso,0x614435,0,2.79,0,.45,.49,.43)
   cone(torso,iron,0,3.13,0,.59,.21,.58,8)
   for(const d of sides){
    ball(torso,iron,d*.69,2.23,0,.44,.39,.51)
    box(torso,iron,d*.37,2.83,.24,.18,.49,.32)
    ball(torso,0xf29239,d*.16,2.83,.407,.082,.042,.036,6)
    const leg=feet[d>0?1:0]
    rod(leg,0x463839,[x+d*.34,0,0],[x+d*.37,-.87,0],.218)
    ball(leg,0x271f20,x+d*.37,-.86,.1,.28,.19,.44)
   }
   rod(torso,oak,[.97,.16,.36],[1.02,5.11,.23],.069)
   cone(torso,steel,1.02,5.28,.23,.18,.002,.88,5)
   cone(torso,rust,-.32,1.71,.76,.847,.847,.18,12).rotation.x=PI/2
   ring(torso,iron,-.32,1.71,.85,.8,.077,12)
   ball(torso,steel,-.32,1.71,.86,.23,.23,.17)
  }
  for(const b of [body,...feet])merge(b)
  anim.push((v,t)=>{
   const u=.409+i*.012-.084*ease(.163,.56,v),f=at(g,u,k*14.21),step=8.4*t+i*.41
   row.visible=v>.12&&v<.54
   row.position.set(f.x,f.y,f.z);row.rotation.y=f.yaw
   body.position.y=.085*Math.abs(sin(step));body.rotation.z=.017*cos(step)
   feet[0].rotation.x=.55*sin(step);feet[1].rotation.x=-feet[0].rotation.x
  })
 }
}
