import * as T from '../three.js'
import {group,box,ball,cone,rod,anchor,merge,ease} from './kit.js'

const beam=0x633d32, oak=0x9d5e38, cream=0xffe6bc, iron=0x403441, sage=0x267166
const pair=[-1,1], {sin,cos,PI}=Math

// A painted wooden fascia, legible as the bend brings the gable around.
function fascia(root,x,y,z,yaw){
  const g=group(root,x,y,z); g.rotation.y=yaw
  box(g,beam,0,0,0,11.4,2,.32)
  const canvas=document.createElement('canvas')
  canvas.width=1024; canvas.height=160
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#16433b'; ctx.fillRect(0,0,1024,160)
  ctx.strokeStyle='#fad381'; ctx.lineWidth=6; ctx.strokeRect(8,8,1008,144)
  ctx.fillStyle='#fff4c4'; ctx.font='bold 112px Georgia, serif'; ctx.textAlign='center'
  ctx.fillText('BELLWICK MILL',512,119,920)
  const map=new T.CanvasTexture(canvas); map.colorSpace=T.SRGBColorSpace; map.anisotropy=4
  const plane=new T.Mesh(new T.PlaneGeometry(11.1,1.74),new T.MeshBasicMaterial({map}))
  plane.position.z=.17; g.add(plane)
}

function mill(root,land){
  const h=group(land,38,0,-11)
  box(h,cream,0,3.45,0,17,7,13)
  box(h,0x968373,0,.49,0,17.35,1,13.32)
  for(const k of pair){
    // Shingle courses and a filled gable running along the lane.
    for(let i=0;i<10;i++){
      const d=(i+.5)*.78
      box(h,[0xb7482e,0xbf5234,0xc85d37][i%3],0,12.12-.74*d,k*d,19.8,.34,1.18).rotation.x=k*.63
      if(i<8)box(h,0xead0a1,0,9.28-.37*d,k*d,17.06,5.5-.74*d,.81)
    }
    const end=group(h,k*8.57,0,0); end.rotation.y=k*PI/2
    for(const l of pair){
      rod(end,beam,[0,11.9,.12],[l*7.6,6.31,.12],.25)
      box(end,beam,l*6.3,3.4,.05,.37,6.8,.34)
      rod(end,beam,[l*4,7,.12],[0,10,.12],.17)
      const x=l*4.1
      box(end,beam,x,2.97,.15,2.51,2.85,.25)
      box(end,0xffbc57,x,2.97,.32,2.13,2.52,.15)
      box(end,beam,x,2.97,.45,2.19,.15,.15)
      box(end,beam,x,2.97,.45,.15,2.53,.15)
      box(end,oak,x,1.58,.55,2.77,.41,.95)
      for(let i=0;i<7;i++)ball(end,i%2?0x63823b:0xe95653,x+i*.34-1,1.97+sin(i)*.1,.65,.31,.31,.27,6)
    }
    box(end,beam,0,6.92,0,13.5,.44,.4)
    box(end,beam,0,9.34,0,.46,4.8,.36)
    box(end,beam,0,2,.17,3.2,4.6,.25)
    for(let i=0;i<6;i++)box(end,sage,i*.44-1.1,2,.33,.41,4,.21)
    ball(end,0xfac742,.88,2,.55,.18,.18,.18)
    for(let i=0;i<6;i++)box(h,beam,i*3.3-8.25,3.5,k*6.55,.32,7,.3)
    for(let i=0;i<3;i++)box(h,beam,0,i*2.76+1,k*6.6,17.31,.31,.24)
  }
  box(h,0xb77551,4,11.2,2,2.13,6,2)
  for(let i=0;i<3;i++)box(h,0x7b4933,4,13.28+i*.49,2,2.5,.28,2.4)
  fascia(root,29.04,5.67,-11,-PI/2)
  const wheel=group(root,37,3.95,-2.5)
  rod(wheel,iron,[0,0,-2.6],[0,0,1.54],.5)
  for(let i=0;i<16;i++){
    const slat=group(wheel); slat.rotation.z=i*PI/8
    box(slat,i%2?oak:0xba8251,0,3.86,0,1,.22,2.45)
    for(const k of pair){
      box(slat,beam,0,3.59,k,1.55,.48,.22)
      if(i%2===0)box(slat,oak,0,1.85,k,.38,3.7,.28)
      ball(slat,iron,0,3.6,k*1.18,.109,.109,.1,5)
    }
  }
  merge(wheel)
  return wheel
}

// Articulated shoulders and hips, with the prop kept in the local space of a real hand.
function performer(root,baker){
  const body=group(root), clothes=group(body), arms=[], legs=[]
  const skin=baker?0xaf623b:0xf6ad7e, fabric=baker?0x315497:0x2b8a76, hair=baker?0x452d31:0xbb4023
  cone(clothes,fabric,0,2.02,0,.85,.64,1.83,12)
  ball(clothes,fabric,0,2.7,0,.84,.46,.62)
  cone(clothes,beam,0,1.85,0,.84,.81,.25,12)
  if(baker)box(clothes,cream,0,2,.689,1.03,1.62,.13)
  cone(clothes,baker?0xe04a34:0xffba38,0,3.02,0,.75,.57,.35,12)
  ball(clothes,hair,0,4,-.19,.99,1.09,.91,13)
  ball(clothes,skin,0,3.86,.21,.9,.92,.82,14)
  ball(clothes,skin,0,3.78,1.02,.21,.19,.19)
  for(const k of pair){
    ball(clothes,hair,k*.57,4.56,.44,.51,.37,.39)
    ball(clothes,skin,k*.88,3.82,.08,.2,.29,.18)
    ball(clothes,iron,k*.34,3.96,.992,.098,.145,.067)
    ball(clothes,cream,k*.32,4.01,1.05,.035,.035,.035,5)
    rod(clothes,hair,[k*.17,4.21,.969],[k*.48,4.24,.88],.062)
    rod(clothes,iron,[0,3.49,.965],[k*.24,3.55,.926],.033)
    if(baker)ball(clothes,hair,k*.27,3.64,1.01,.37,.14,.16).rotation.z=.25*k
    else for(let i=0;i<3;i++)ball(clothes,hair,k*.83,3.85-i*.41,-.15,.35,.39,.44)
    const arm=group(body,k*.72,2.67,0)
    ball(arm,baker?cream:fabric,0,-.33,0,.34,.64,.36)
    rod(arm,skin,[0,-.68,0],[0,-1.12,.41],.218)
    ball(arm,skin,0,-1.2,.45,.28,.29,.3)
    arms.push(merge(arm))
    const leg=group(body,k*.41,1.44,0)
    rod(leg,iron,[0,0,0],[0,-1.16,0],.26)
    ball(leg,beam,0,-1.19,.14,.35,.24,.52)
    legs.push(merge(leg))
  }
  if(baker){
    cone(clothes,cream,0,4.86,0,.92,.96,.66,13)
    for(let i=-1;i<2;i++)ball(clothes,0xfff3d4,i*.57,5.31,0,.64,.62,.86)
  }else{
    ball(clothes,hair,0,5,-.18,.58,.63,.55)
    ball(clothes,0xffbd39,.75,4.71,.51,.33,.32,.17)
  }
  merge(clothes)
  return {body,arms,legs}
}

export function garden(scene){
  const root=anchor(scene,180), land=group(root)
  const wheel=mill(root,land)
  let seed=43
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const flowers=[0xffaf27,0xe85169,0xffebc0,0xb993f8]
  // Millpond flows through the wheel. Fieldstone banks and stepping stones.
  for(let i=0;i<20;i++){
    const x=11+2.55*i, z=sin(i*.48)
    ball(land,0x397977,x,.05,z-1,3,.16,3.3)
    ball(land,0x55adad,x,.09,z-1,2.6,.145,2.83)
    for(const k of pair)ball(land,i%3?0x8a8d71:0x6a8e45,x,.16,z-1+k*3,1.48,.32+rand()*.51,1.11,6)
    if(i<6||i>13)box(land,0xd3f3de,x,.256,z-1+rand(),.87,.038,.11)
  }
  for(let i=0;i<7;i++)ball(land,0xc0b098,20+sin(i)*.82,.33,-4.6+i*1.39,1.1,.29,.68,7)
  // Lush planting begins beyond the knock-on effect of the catch.
  for(let i=0;i<28;i++){
    const a=1.81+i*.116, x=36-22*cos(a),z=-22*sin(a)
    ball(land,i%2?0x538245:0x4f7435,x,.71,z,2,.83,1.82,7)
    for(let j=0;j<6;j++)ball(land,flowers[(i+j)%4],x+rand()*2-1,1.42+rand()*.4,z+rand()*2-1,.35,.25,.34,5)
    if(i%3===0){
      box(land,oak,x,1,z,.37,2,.37)
      for(const y of [.89,1.53])rod(land,oak,[x,y,z],[36-22*cos(a+.348),y,-22*sin(a+.348)],.146)
    }
    if(i%4===0&&i>7){
      rod(land,beam,[x,0,z],[x,5,z],.44)
      for(let j=0;j<5;j++)ball(land,[0x477435,0x6c9c38,0x98b742][j%3],x+sin(j*2),4.4+j*.83,z+cos(j*2),2.93,2.18,2.8,7)
    }
  }
  // Perspective of the covered garden gate changes as the car leaves the mill.
  for(let i=0;i<4;i++){
    const a=2.08+i*.133
    const arch=group(land,36-36*cos(a),0,-36*sin(a)); arch.rotation.y=-a
    for(const k of pair){
      box(arch,oak,k*9,4,0,.53,8.2,.56)
      rod(arch,beam,[k*9,4.9,0],[k*6,8,0],.18)
      box(arch,beam,k*9,8,0,.58,.45,5.17)
      box(arch,0xfbc868,k*8.47,4.3,0,.64,.89,.65)
      cone(arch,beam,k*8.47,4.95,0,.68,.1,.48,4)
    }
    box(arch,oak,0,8,0,19.7,.36,.5)
    for(let j=-9;j<=9;j++){
      ball(arch,j%3?0x6a9538:0x94ba46,j,8.4,0,1.16,.66,1.14,6)
      if(j%2)ball(arch,flowers[(i+j+12)%4],j,7.85,.51,.38,.7,.38,6)
    }
  }
  for(const [x,z,w,d] of [[38,-11,12,9],[20,-18,2.66,1.4],[35,-26.5,2.23,1.29]])ball(land,0x547132,x,.025,z,w,.052,d)
  merge(land)
  const baker=performer(root,true), runner=performer(root,false)
  const loaf=group(root)
  ball(loaf,0xd88025,0,0,0,1.44,.61,.69,12)
  for(let i=-1;i<=1;i++)ball(loaf,0xffd780,.53*i,.29,0,.16,.38,.62).rotation.z=-.43
  merge(loaf)
  const basket=group(runner.arms[1],0,-1.38,.42)
  cone(basket,oak,0,.09,0,.81,1.28,.88,12)
  for(let i=0;i<3;i++)cone(basket,0xe6a94f,0,.09+i*.23,0,1.1+i*.11,1.1+i*.11,.09,12)
  merge(basket)
  const hand=new T.Vector3(),catchPoint=new T.Vector3()
  return ({s,time})=>{
    root.visible=s<595
    if(!root.visible)return
    wheel.rotation.z=-time*.91
    // Timeline is relative to this viewer's progress. No shared triggers, physics or timers.
    const step=ease(88,152,s), lift=ease(152,170,s), flight=ease(162,207,s), caught=ease(205,219,s)
    const hello=ease(186,225,s), beat=step*PI*5
    baker.body.position.set(23-step*3,.22*Math.abs(sin(beat)),-14-step*4)
    baker.body.rotation.y=-.99+1.44*ease(125,168,s)-1.66*hello
    runner.body.position.set(37-2*lift,.33*Math.abs(sin(lift*PI*3)),-26.5)
    runner.body.rotation.y=-1.25-.32*hello
    for(const [i,k] of pair.entries()){
      baker.legs[i].rotation.x=k*sin(beat)*.48
      runner.legs[i].rotation.x=k*sin(lift*PI*3)*.43
    }
    baker.arms[1].rotation.x=-.98-1.22*lift+1.14*hello
    baker.arms[0].rotation.z=-.45-(1.62+.33*sin(s*.33))*hello
    runner.arms[0].rotation.z=-.37-(1.81+.4*sin(s*.39))*caught
    const tilt=-.58-.31*lift+.34*sin(caught*PI)-.16*hello
    runner.arms[1].rotation.x=tilt; basket.rotation.x=-tilt
    baker.arms[1].localToWorld(hand.set(0,-1.66,.81))
    basket.localToWorld(catchPoint.set(0,.88,0))
    root.worldToLocal(hand); root.worldToLocal(catchPoint)
    loaf.position.lerpVectors(hand,catchPoint,flight)
    loaf.position.y+=18*flight*(1-flight)
    loaf.rotation.z=2*PI*flight
  }
}
