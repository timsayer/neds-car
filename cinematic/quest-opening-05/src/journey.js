import {adult} from './rohan.js'
import * as T from 'three'
import {V,box,cone,ring,ball,rod,group,glow,halo,bake,solid,model,random} from './kit.js'
import {at,ease,PI,windowed,mix} from './route.js'
import {plantFeet} from './feet.js'
import {river,waterfall} from './water.js'
import {lock} from './sculpt.js'
const {sin,cos}=Math
const sides=[-1,1],brass=0xd69a44,pine=0x174435,oak=0x593327,granite=0x655c58

// Give the travellers a continuous shelf along the actual grade. The marsh
// causeway and the ledge have separate foundations from the racing surface.
export function shelf(c,a,b,x,colour,y=0,width=6){
 const n=Math.ceil((b-a)*c.g.len/2.1)
 for(let i=0;i<=n;i++){
  const v=mix(a,b,i/n),p=c.set(v,x,y),f=at(c.g,v),q=at(c.g,v+.002)
  box(p,colour,0,-4.2,0,width,8.4,3.04).rotation.x=Math.atan2(q.y-f.y,.002*c.g.len)
 }
}
export function trail(c,u,x){
 const {id,g,person,set,anim}=c,side=Math.sign(x),cliff=id===18,swamp=id===23
 const actors=[person('guide',u,x,'idle',cliff?4.47:3.36),person('bearer',u-.024,x,'idle',2.94),person('friend',u-.039,x,'idle',2.95)]
 const h=cliff?.3:.04
 shelf(c,u-.083,u+.206,side*(swamp?16.6:11.9),swamp?0x494d35:0x5d5654,h,7.82)
 if(cliff){
  const crag=set(u,-14,h)
  const key=new T.PointLight(0xffdbb3,23,10,1.41);c.site(u-.012,-6.71,5.43).add(key)
  cone(crag,granite,0,1.2,0,2.5,1.7,2.48,7)
  for(let j=0;j<10;j++)ball(crag,0x70645a,cos(j*2)*2.2,.3,sin(j*2)*2.2,.72,.6,.63,6)
 }
 anim.push((v,t)=>{
  const warn=windowed(v,u-.093,u-.04,.045),duck=swamp?windowed(v,.548,.593,.04):0
  for(const [i,fig] of actors.entries()){
   const walk=ease(u-.136+.019*i,u+.155+.022*i,v)
   // Ease the first pursuit in on grounded hands and feet. Keep the
   // complete party behind the guide and phase the crawl by metres covered.
   const travel=cliff?.079:.159
   const s=u-i*(cliff?.016:.021)+(cliff?ease(u-.026+.018*i,u+.226,v):walk)*travel
   const pos=at(g,s,side*((cliff?9.27:swamp?15.74:10.19)+.83*(i%2)),h)
   fig.p.position.set(pos.x,pos.y,pos.z)
   fig.p.rotation.y=pos.yaw
   fig.body.rotation.y=mix(i?PI*.84:-side*.64,PI*side,ease(u-.126,u-.033,v))+(i?0:side*.69*warn)
   const gait=cliff?windowed(v,u+.024+i*.019,u+.137+i*.019,.028):windowed(v,u-.074+i*.019,u+.111+i*.019,.054),beat=t*(i?8.4:7.8)+2*i
   if(fig.custom){
    if(i)fig.act=gait>.32?'run':duck>.1?'crouch':'idle'
    else {
     const distance=(s-u)*g.len,travelling=distance>.04&&distance<travel*g.len-.04
     fig.p.visible=v>u-.36&&v<u+.29
     fig.body.rotation.y=PI*side+(cliff?side*.62*(1-ease(u-.12,u,v)):0)
     if(travelling)fig.play(1,(distance/3.7)%1,true)
     else fig.play(warn>.25?3:0,t)
    }
    continue
   }
   fig.pose('Torso',i?.17*gait+.71*duck:.88-.36*warn+.39*duck,0,.055*sin(beat))
   fig.pose('Head',i?-.06+.33*duck:-.68+.23*warn,side*((i?-.65:cliff?.05:.79)*warn+.16*sin(t*4)))
   for(const k of sides){
    const sideName=k>0?'R':'L',leg=gait*k*sin(beat),bend=(i?.12:.879)+duck*.64
    fig.pose('Thigh'+sideName,-bend-.69*leg,0,i?0:k*.21)
    fig.pose('Shin'+sideName,bend*(i?1.22:1.67)+gait*.82*Math.max(0,k*cos(beat)))
    fig.pose('UpperArm'+sideName,.66*leg-(i?.12:.82)-(i===0&&k===1?.814*warn:0),0,k*(.19+.24*duck+(!i&&cliff?.41*warn:0)))
    fig.pose('Forearm'+sideName,i?-.76:-.15-.43*warn*(1+sin(13*t)))
   }
   if(cliff){
    const look=ease(.426,.514,v),away=ease(.556,.623,v)
    fig.body.rotation.y=i?PI-.49+.49*away:.54+.58*look+2.02*away
    if(!i){
     fig.pose('Torso',.86-.27*look+.24*away,0,-.034*sin(t*3))
     fig.pose('Head',-.818+.249*look-.211*away,-.79+.91*look-.61*away+.091*sin(t*3.34))
     fig.pose('UpperArmR',-.87-.548*look+.84*away,-.273,.335)
     fig.pose('UpperArmL',-.63+.18*look-.41*away,0,-.143)
     fig.pose('ForearmR',-.35+.163*away)
    }
   }
   plantFeet(fig,.046*gait*Math.abs(sin(beat)))
  }
 })
 return actors
}
export function goldenHall(c){
 const {set,arch,site,lamp,anim,person,g}=c
 const timber=solid(0x985734,{map:c.maps.wood}),thatch=solid(0xffbf47,{map:c.maps.wood})
 for(let i=0;i<=10;i++){
  const v=.366+.021*i,p=set(v)
  // Open the low false ceiling up to the gold ridge. A red runner
  // follows the curved timber floor, so the entrance reads as a court.
  box(p,oak,0,20.2,0,1.34,1.38,14)
  if(i%2===0){
   rod(p,brass,[0,11.72,0],[0,19.78,0],.24)
   for(const k of sides)rod(p,oak,[0,19.61,0],[k*17,12.97,0],.46)
  }
  for(const k of sides){
   const x=k*(k>0?20.3:18.4)
   box(p,timber,x,4.4,0,1.04,23,14)
   box(p,thatch,k*10.44,16.42,0,22.84,1.62,15.2).rotation.z=-k*.36
   box(p,oak,k*8.4,11.52,0,17.5,.64,.83)
   rod(p,brass,[k*16.4,8.07,0],[k*11.4,11.51,0],.25)
   if(i%2===0){
    const pillar=k*(k>0?18.43:15.24)
    cone(p,timber,pillar,4,0,.78,.56,16)
    for(const y of [.86,7.8,10.5])cone(p,brass,pillar,y,0,.85,.86,.36)
    lamp(p,pillar-k*.65,6.94,0,.41)
    box(p,pine,x*.93,5.62,0,.24,9.9,3.77)
    for(let j of [-1,1])box(p,brass,x*.919,5.62,j*1.59,.22,9.88,.095)
    ring(p,brass,x*.919,6.62,0,1.14,.12).rotation.y=PI/2
   }
  }
 }
 for(const u of [.35,.60])arch(u,oak,14,true,11,3)
 for(const k of sides){
  const door=set(.35,k*9.35)
  door.rotation.y-=k*.87
  box(door,oak,0,5.8,-2,3.72,11.6,.84)
  for(const y of [1,5,10])box(door,brass,0,y,-1.56,3.77,.24,.09)
 }
 shelf(c,.46,.565,12.37,0x88422e,.28,8.47)
 const throne=set(.54,13.65,.3)
 for(let j=0;j<3;j++)box(throne,brass,1.84+j*.21,.13+j*.25,0,2.34-.38*j,.26,3.84)
 for(let k of sides)cone(throne,brass,2.65,2.23,k*1.26,.27,.12,4.5)
 const lampStand=site(.527,11,7.8),light=new T.PointLight(0xffba68,140,26,1.66)
 lampStand.add(light);anim.push(v=>{light.intensity=114+195*windowed(v,.427,.477,.066)})
 for(let k of sides){
  for(let i=0;i<4;i++){const u=.68+.027*i;box(set(u,k*10.5),oak,0,-5,0,5,10,6);adult(c,person(i%2?'warden':'guard',u,k*10.5,'wave',3.31,0))}
 }
}
export function refuge(c){
 const {set,person,anim,passage,beacon,g,site}=c
 for(const k of sides){
  const ranger=person('scout',.203,12*k,'raise',3.37)
  anim.push(v=>{
   const stop=ease(.046,.146,v),p=at(g,.203,k*(15-5*stop))
   ranger.p.position.set(p.x,p.y,p.z);ranger.pose('UpperArmR',-1.24*stop,0,-.59)
  })
 }

 passage(.296,.354,granite,14);passage(.81,.857,granite,14)
 const rock=solid(0x726154,{map:c.maps.stone})
 for(let j=0;j<=20;j++){
  const v=.278+j*.029,p=set(v)
  box(p,rock,0,20,0,61,5,16)
  for(const k of sides){
   const x=k*(23+2*sin(j*6))
   cone(p,rock,x,3,0,5.2,6.85,37,8)
   cone(p,rock,x*.52,18,0,.02,2.43,5+5*cos(j*2),6)
   if(j%4===1)c.lamp(p,k*16,6,0,.49)
  }
 }
 shelf(c,.386,.616,-12.7,granite,.13,9.2)
 const council=site(.526,-12.5,.15)
 const leader=person('captain',.526,0,'idle',3.93,0,.72,group(council,-1.44,0,-2.47))
 const frodo=person('bearer',.526,0,'idle',2.84,0,2.94,group(council,1.7,0,2.28))
 const sam=person('friend',.526,0,'idle',2.91,0,2.41,group(council,-1.07,0,3.28))
 const table=group(council)
 box(table,oak,0,1.88,0,4.8,.36,2.23)
 box(table,0xe9c587,0,2.09,0,3.9,.061,1.8)
 for(let k of sides){
  box(table,oak,k*1.77,.94,0,.55,1.88,1.46)
  rod(table,0x885330,[k*1.51,2.14,-.72],[k*.63,2.14,.74],.043)
 }
 bake(table);beacon(set(.49,10.64));beacon(set(.571,-13))
 const lamp=new T.PointLight(0xffcd81,160,29,1.55);lamp.position.set(1,6,2);council.add(lamp)
 anim.push(v=>{
  const answer=ease(.418,.487,v),release=windowed(v,.48,.539,.037)
  leader.pose('Head',.27-.46*answer,-.32+.71*answer)
  leader.pose('UpperArmR',-.48-1.12*release,.13+.66*release,-.18-.92*release)
  leader.pose('ForearmR',-.88+.68*release)
  leader.pose('HandR',.18,-.48*release,.24)
  leader.pose('Torso',.25-.2*answer)
  frodo.pose('UpperArmR',-.2-.95*answer);sam.pose('Head',-.19,.72*answer)
 })
 river(c,.618,.84,14,0x3c979c,-.42,15)
 const pool=site(.745,11.7)
 cone(pool,granite,0,-2.02,0,3,2.13,4.01,9)
 const scout=person('guide',.745,0,'crouch',3.17,0,-.56,group(pool))
 const warn=person('bearer',.73,9.54,'idle',2.76)
 const guards=[0,1].map(i=>person('scout',.77+i*.016,10.1+3*i,'idle',3.75))
 anim.push(v=>{
  const r=ease(.64,.706,v)
  scout.pose('Head',-.43,-1.12*r);scout.pose('Torso',.94-.38*r)
  warn.pose('UpperArmR',-2.04*r,0,-.84*r)
  for(const a of guards)a.pose('UpperArmR',-1.55*r)
 })
 waterfall(c,.872,0,23,31,true)
}
