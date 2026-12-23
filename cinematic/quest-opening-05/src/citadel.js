import * as T from 'three'
import {group,box,ball,rod,cone,ring,bake,halo,glow,solid} from './kit.js'
import {at,PI,TAU,ease,windowed} from './route.js'
import {marble,ebony,pale,gold} from './built.js'
import {shelf} from './journey.js'
import {plantFeet} from './feet.js'
const {sin,cos}=Math
// The distant skyline shares the city's axis. The outer wall and mountain
// stay behind the occupied switchbacks, all the way to the high court.
export function skyline(c){
 const p=c.site(1,-125,-16)
 p.position.x-=Math.sin(p.rotation.y)*133
 p.position.z-=Math.cos(p.rotation.y)*133
 const stone=solid(0xeadfc8,{map:c.maps.stone})
 for(let i=0;i<7;i++){
  const r=94-i*11.3
  cone(p,stone,0,8+i*9.1,0,r,r-1,22,36)
  for(let n=0;n<22-i*2;n++){
   const a=(n/(21-i*2)-.5)*3.11
   const block=group(p,r*sin(a),18+i*9.1,r*cos(a));block.rotation.y=a
   const y=4+3*sin(4*n+i)
   box(block,marble,0,0,0,5,9+y,4)
   cone(block,0x556676,0,7+y*.5,0,3.9,.12,5,5)
   for(let k of [-1,1])box(block,ebony,k,1.4,2.11,.51,2.92,.24)
  }
 }
 c.tower(p,0,0,106,5.97,marble,0x657887)
 cone(p,0x605b50,0,31,-76,98,9,237,11)
 bake(p)
}
function street(c,u,k,n,j){
 const p=c.set(u,k*13.17),h=7.1+((5*n+j*3+k+9)%7),w=6.36,stone=[0xdfcfb5,0xbebcb0,0xf1dabc,0xdcdbc9][(j+n)%4]
 p.rotation.y-=PI*.5*k
 box(p,stone,0,h*.5-9,0,w,h+18,7.28)
 box(p,0x9c9585,0,.54,3.63,w,1.07,.31)
 box(p,0x787b79,0,h-.19,0,w+.38,.37,7.69)
 if(j%2){
  for(let side of [-1,1])box(p,0x49545e,side*1.66,h+.95,0,4.11,.39,7.83).rotation.z=-side*.55
  box(p,stone,1.66,h+1.25,-1.6,.96,3.12,.92)
 }else{
  for(let a=-2;a<=2;a++)box(p,stone,1.32*a,h+.414,3.37,.87,1.07,.63)
 }
 for(let l=0;l<2;l++)for(let d of [-1,1]){
  const a=group(p,d*1.44,1.38+l*3.32,3.69)
  box(a,0x3b4146,0,.68,0,1.24,2.14,.081)
  ball(a,0x3b4146,0,1.65,0,.63,.691,.074)
  box(a,pale,0,-.31,.12,1.64,.211,.44)
  if(l)box(a,(j+n)%3?0x82a0a4:0xefbd6c,0,.86,.072,.768,1.67,.05)
  for(let k of [-1,1])cone(a,marble,k*.671,.734,.12,.133,.109,2.13,7)
  box(a,stone,0,.79,.121,.097,1.92,.091)
 }
 if((j+n)%3===0){
  const roof=group(p,0,3.39,4.24);roof.rotation.x=.29
  for(let j=-3;j<=3;j++)box(roof,j%2?pale:0x2a5770,j*.73,0,0,.737,.14,1.83)
 }
}
function chamber(c){
 const {person,set,site,anim,flames}=c
 const u=.905,stone=0x747577
 for(let j=-5;j<=5;j++){
  const p=set(u+j*7/c.g.len)
  box(p,0x454451,0,15.6,0,37,2.3,7.21)
  for(let k of [-1,1]){
   box(p,stone,k*17.32,3,0,1.9,28,7.2)
   cone(p,0xb2aaa0,k*15.83,7,0,.94,.71,15,9)
   rod(p,stone,[k*15.74,10,0],[k*9,15,0],1.05)
   if(j%2)c.lamp(p,k*14.7,7,0,.41,0xffac58)
  }
 }
 c.arch(.857,0xa5a092,13,false);c.arch(.955,0xa5a092,13,false)
 const stonework=set(u,12.54)
 box(stonework,0x6e6964,0,.46,0,5,.91,7.26)
 for(let n=0;n<3;n++)for(let i=-2;i<=2;i++){
  const log=group(stonework,0,1+n*.36,0)
  log.rotation.y=n%2?PI/2:0
  rod(log,n%2?0x6b402c:0x4a3124,[-2.41,0,i*.89],[2.41,0,i*.89],.29)
 }
 const steward=person('grima',u,12,'idle',3.92,2.04,-1.11)
 steward.grip.clear();steward.joint('HandL').children.filter(o=>o.isGroup).forEach(o=>o.clear())
 const cape=group(steward.joint('Torso'),0,.03,-.12)
 cone(cape,0x201d25,0,-.236,-.035,.355,.197,.89,12).scale.z=.157
 ball(cape,0x463934,0,.18,0,.398,.12,.182)
 const fire=site(u,12.7,1.4),jets=[]
 for(let j=-1;j<=1;j++)jets.push(flames(fire,0,0,j*1.86,1))
 const glowLight=new T.PointLight(0xff8325,0,17,1.5);fire.add(glowLight);glowLight.position.y=4
 const rescuer=person('wizard',.894,-10,'defend',3.36,0,1.278)
 const wounded=person('captain',.901,-11,'kneel',3.17,.03,1.3)
 const helper=person('music',.89,-9,'idle',2.63,0,PI)
 anim.push((v,t)=>{
  const flare=ease(.835,.883,v),escape=ease(.84,.942,v)
  steward.pose('Head',.18-.25*flare)
  const sink=ease(.88,.9,v)
  steward.p.visible=v<.904&&v>.739
  steward.body.position.y=-2.13*sink
  steward.pose('UpperArmR',-1.06*flare+.9*sink)
  steward.pose('UpperArmL',-.93*flare+.83*sink)
  steward.pose('Torso',.17+.35*flare+.84*sink,0,-.39*sink)
  fire.visible=v>.83
  jets.forEach((j,i)=>j.scale.setScalar(.08+flare*(2.26+.213*cos(t*6+i))))
  glowLight.intensity=flare*344
  rescuer.sample('StaffRaise',ease(.814,.916,v),true)
  for(let [i,h] of [wounded,helper].entries()){
   const a=at(c.g,.907+.009*i+.055*escape,8.39+1.96*i)
   if(!i){h.pose('ThighL',-1.27*(1-escape));h.pose('ShinL',1.64*(1-escape));h.body.position.y-=.9*(1-escape)}
   h.p.position.set(a.x,a.y,a.z);h.body.rotation.y=PI
   h.act=escape>.06?'run':i?'idle':'kneel'
  }
 })
}
export function city(c){
 const {set,arch,site,g,person,anim}=c
 const {span,lead,run}=g
 // Each street sits on a solid plinth. Follow the local grade all the
 // way round each turn to leave no open air under the road.
 for(let s=1;s<g.len-2;s+=2.61){
  const p=set(s/g.len)
  box(p,0xb5a997,0,-35.29,0,19.66,68,5.26)
  for(let k of [-1,1]){
   box(p,0xe1d2b9,k*8.427,.11,0,1.59,.49,4.21)
   if(s>lead&&(s-lead)%span>run&&s<lead+span*6){
    box(p,0xd4c7b2,k*9.16,1.215,0,1.12,2.38,4.51)
    box(p,marble,k*9.16,2.821,0,1.18,1.16,1.64)
   }
  }
 }
 for(let n=0;n<7;n++){
  const s=lead+n*span,u=s/g.len
  const gate=arch(u,marble,11.41,false,8.62,3.3)
  // The next wall is already in sight from the first half of the bend.
  // Carry the facade across the rise, with a lit arcade beneath the roofs.
  if(n<6){
   const outer=-g.side*(n%2?-1:1)
   for(let j=0;j<9;j++){
    const station=(s+run+3.1+j*6.01)/g.len
    const gallery=set(station,outer*12.15)
    gallery.rotation.y-=outer*PI/2
    const h=6.29+1.32*sin(n+j*.81)
    box(gallery,0xd6c7b1,0,h*.5-24,0,9.48,h+48,4.06)
    box(gallery,0xab9e8b,0,h-.32,2.23,9.64,.38,.59)
    box(gallery,marble,0,h+.17,2.36,9.89,.55,.97)
    for(let d of [-1,1]){
     const x=2.27*d
     box(gallery,0x4a504f,x,2.41,2.069,1.94,2.85,.1)
     ball(gallery,0x4a504f,x,3.82,2.069,.97,1.14,.058,12)
     box(gallery,j%3?0x97aba6:0xf7cf82,x,3.21,2.148,1.61,1.79,.083)
     box(gallery,pale,x,3.24,2.18,.15,2.18,.121)
     cone(gallery,marble,x+1.96,1.91,2.36,.39,.31,6.51,10)
    }
    if((j+n)%3===0){
     box(gallery,0x1a3658,0,h*.54,2.68,1.36,3.96,.09)
     rod(gallery,gold,[-.83,h*.54+2,2.71],[.83,h*.54+2,2.71],.094)
     cone(gallery,gold,0,h*.54,2.78,.19,.02,1.84,4)
    }
   }
  }
  for(let side of [-1,1]){
   const gatehouse=group(gate,side*9.51,0,2.04)
   cone(gatehouse,pale,0,5.4,0,.81,.69,12,12)
   box(gatehouse,0x183354,0,9.28,1,1.45,4.29,.13)
   rod(gatehouse,gold,[0,7.67,1.1],[0,10.47,1.1],.063)
   for(let j of [-1,1])rod(gatehouse,gold,[0,8.78,1.12],[j*.57,9.62,1.12],.065)
  }
  c.writing(group(gate,0,0,2),['I','II','III','IV','V','VI','VII'][n],12.23,7.65)
  for(let k of [-1,1]){
   c.lamp(gate,k*8.41,5.9,2,.39)
   for(let j=0;j<4;j++)box(gate,marble,k*(1.29+3.11*j),13.96,0,1.92,2.26,3.16)
   if(n!==6)for(let j=0;j<5;j++)street(c,(s+4.84+j*6.646)/g.len,k,n,j)
   if(n<6){
    const dir=g.side*(n%2?-1:1)
    const bend=set((s+run+PI*g.r*.5)/g.len,k*13.54)
    if(k===dir)c.tower(bend,0,0,13+n,3.51,marble,0x45515b)
    else{
     box(bend,0xc5b79f,0,-23,0,7.35,62,22.5)
     c.tower(bend,0,0,17+n,4.44,marble,0x56687c)
    }
   }
  }
  if(n<6)c.standard((s+13)/g.len,n%2?-8.385:8.385,0x183354)
 }
 for(let k of [-1,1]){
  for(let i=0;i<6;i++)street(c,(8+i*6.65)/g.len,k,i,1)
  c.tower(set(.066,k*14.29),0,0,23,4.9,marble,0x42475c)
 }
 // The outer wall, the White Rider, then the Houses of the Dead.
 const wizard=person('wizard',.565,8.68,'defend',3.32,.39,-1.49)
 c.bird(.578,1)
 anim.push((v,t)=>wizard.sample('StaffRaise',ease(.48,.58,v),true))
 const sun=halo(wizard.p,0xc5ecff,0,6,0,14,.46)
 anim.push(v=>sun.material.opacity=.92*windowed(v,.543,.558,.022))
 for(let i of [0,1,2,3,5]){
  const u=(lead+i*span+21)/g.len
  const guard=person('guard',u,8.45,'raise',3.28,.35,-1.38)
  anim.push(()=>plantFeet(guard))
 }
 chamber(c)
 const tree=set(.977,12.26)
 cone(tree,pale,0,-3.16,0,5.12,4.96,6.41,12)
 rod(tree,pale,[0,0,0],[0,6,0],.51)
 for(let i=0;i<12;i++){
  const x=cos(i*2.4)*3.65,z=sin(i*2.4)*3.61,y=7+sin(i)*1.78
  rod(tree,marble,[0,3.31+i*.154,0],[x,y,z],.179)
  for(let k of [-1,1])rod(tree,pale,[x,y,z],[x+k,y+2,z+.42],.087)
 }
 c.motes(.973,11,2,6,7,7,69,0xffebc3,.16,'snow')
}
