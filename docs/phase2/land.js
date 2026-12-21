// Peripheral detail is distributed by distance, with the inner theatre of each bend kept clear.
import * as T from '../three.js'
import {frame,finish,starts} from './route.js'
import {group,box,ball,cone,rod,anchor,merge,ease} from './kit.js'
import {cavalry} from './riders.js'

const palette=[
 [0x4b752f,0x87a838,0xd1bb46],[0x515e2b,0x998347,0xeebb67],[0x163e35,0x235e41,0x578439],
 [0x337049,0x99b841,0xffbe55],[0x545547,0x859060,0xb4b37a],[0x2f4942,0x4b6455,0xa18451],
 [0x374552,0x5f694e,0x9b915c],[0x254c3a,0x4e773e,0x89a55a],[0x2c5259,0x547863,0x8c994e],
 [0x366c60,0xc4792b,0xf1b63b]]
export function land(scene){
 let seed=9056
 const rnd=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
 const course=Array.from({length:905},(_,i)=>frame(i*5-35))
 const free=(p,r)=>!course.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<r*r)
 const cells=[]
 // Small exposed seams, fans of scree and birches break the canyon walls.
 const gorge=group(scene)
 for(const k of [-1,1]){
  for(let i=0;i<43;i++){
   const s=3310+i*10
   if(s>3544&&s<3652)continue
   const p=anchor(gorge,s,k*(13+6*rnd()),-frame(s).y)
   const H=6+rnd()*14
   ball(p,0x6c7768,0,.32,0,3.23,2,4,7)
   cone(p,0xb3a389,0,H*.38,0,.52,.32,H*.76,6)
   for(let j=0;j<3;j++){
    cone(p,[0x264a41,0x326354,0x527d54][j],0,H*(.48+j*.21),0,H*(.26-.047*j),0,H*.55,7)
    ball(p,j%2?0x828779:0x53595b,k*(5+j*4),2,j*3,5+j,4+j*4,6,6)
   }
  }
 }
 merge(gorge)
 for(let a=0;a<finish+50;a+=90){
  const g=group(scene),id=starts.findLastIndex(x=>x<=a+45),tones=palette[id]
  for(let i=0;i<42;i++){
   const s=a+rnd()*90,k=rnd()<.5?-1:1
   const x=k*((id===2||id===7||id===8?19:38)+rnd()**1.5*123),p=frame(s,x)
   if(!free(p,17)||s>775&&s<899||s>3520&&s<3685)continue
   if((s>110&&s<425||s>1360&&s<2175||s>2260&&s<2940||s>3910)&&Math.abs(x)<69)continue
   const hero=frame(1100,-52)
   if(Math.hypot(p.x-hero.x,p.z-hero.z)<65)continue
   const q=group(g,p.x,-.22,p.z)
   const h=6+rnd()*11
   if(Math.abs(x)>80&&i%3===1&&free(p,49)){
    const H=(id>6?44:16)+rnd()*(id>6?66:21)
    if(id===0||id===1||id===3||id===4)ball(q,tones[1],0,-2,0,39,H*.58,36,9)
    else {
     cone(q,0x627878,0,H*.44,0,39,5,H,7)
     cone(q,0x758582,13,H*.26,6,25,4,H*.81,6)
     if(H>69)cone(q,0xd6e5e5,0,H*.85,0,12,1,H*.25,7)
    }
   }else if(id===4||id===6){
    ball(q,tones[1],0,-.2,0,6,h*.23,6,7)
    if(i%5===0)box(q,0x716e66,0,2,0,1.5,h*.61,2).rotation.z=.24
   }else{
    cone(q,0x543d34,0,h*.28,0,.72,.29,h*.56,6)
    if((id>5&&i%2)||i%5===1){
     for(let j=0;j<3;j++)cone(q,tones[j],0,h*(.51+j*.21),0,h*(.33-.052*j),0,h*.63,7)
    }else for(let j=0;j<3;j++){
     const u=Math.sin(4*j)*h*.17,v=Math.cos(4*j)*h*.18
     ball(q,tones[j],u,h*(.56+j*.136),v,h*.319,h*.28,h*.33,7)
    }
    ball(q,tones[0],0,.06,0,3.6,.26,3,7)
   }
  }
  for(let i=0;i<83;i++){
   const s=a+rnd()*90,k=i%2?1:-1,p=frame(s,k*(8.2+10*rnd()**2))
   if(p.y>.5||!free(p,8.1)||s>3540&&s<3660||s>780&&s<880||s>2075&&s<2138||s>2250&&s<2560||s>350&&s<415)continue
   const t=group(g,p.x,-.18,p.z)
   for(let j=-1;j<=1;j++)cone(t,tones[i%2],j*.15,.3,0,.13,0,.4+rnd()*.78,4).rotation.z=-.42*j
   if(i%5===0)ball(t,[0xfaac3d,0xfff8d4,0xd75a80][i%3],0,.72,0,.17,.12,.16,5)
  }
  cells.push([a+45,merge(g)])
 }
 // Use actual distance to the scenery cell so returning roads keep the same skyline.
 const centres=cells.map(([s])=>frame(s))
 return (_,cam)=>{
  for(let i=0;i<cells.length;i++){
   const p=centres[i]
   cells[i][1].visible=Math.hypot(p.x-cam.position.x,p.z-cam.position.z)<453
  }
 }
}

export function landing(scene){
 const root=group(scene),bank=group(root),dark=0x54372f,oak=0xac7441
 const watch=anchor(root,848),herd=cavalry(watch,3,true)
 // A spit of bank keeps the pursuit ahead of the driver until the ferry pulls away.
 for(let s=789;s<845;s+=4){
  const bankEnd=anchor(bank,s,26)
  box(bankEnd,0x786344,0,-.76,0,30,2,4.6)
  box(bankEnd,0x92994e,0,.31,0,29,.23,4.6)
  ball(bankEnd,0x8c8367,-14.8,.01,0,1.5,.8,2.6,7)
 }
 // A continuous landscape beyond the landing and the ford.
 for(const k of [-1,1]){
  for(let s=792;s<=874;s+=9){
   const q=anchor(bank,s,78*k)
   ball(q,0x597137,0,0,0,5,1,9,6)
   for(let j=0;j<3;j++)cone(q,0x3d5731,j*2,6,0,5,0,12+4*Math.cos(s+j),7)
  }
  for(let s=788;s<=878;s+=6){
   const q=anchor(bank,s,k*7.89)
   cone(q,dark,0,.43,0,.36,.3,2.4)
   cone(q,oak,0,1.6,0,.38,.39,.24)
   if(s<878)rod(q,0xd3ac6a,[0,1.29,0],[0,1.29,-6],.085)
   if((s-788)%30===0){
    box(q,dark,0,2.3,0,.2,2,.2)
    box(q,0xffdf72,0,3.19,0,.8,1.16,.8)
    cone(q,0x4e3834,0,4,0,.79,.11,.65,4)
   }
  }
  for(let i=0;i<64;i++){
   const reed=anchor(bank,i%2?791:875,k*(10+i*.7),-.3)
   for(let j=0;j<4;j++){
    const h=1.3+Math.sin(i*7+j)*.7
    cone(reed,0x80813b,j*.3,h*.5,j*.4,.11,.05,h,4)
    cone(reed,0x673e22,j*.3,h,j*.4,.13,.11,.48,6)
   }
  }
  for(let s=624;s<768;s+=5){
   if(k===1&&s>696)continue
   const p=anchor(bank,s,k*10,-.09)
   box(p,0x647237,0,-1.8,0,4,6,5.4)
   for(let j=0;j<3;j++)ball(p,j%2?0x71872c:0x8f9e43,.25*j,1.21,j*1.7-1.7,2,.9,1.5,6)
  }
  const shed=anchor(bank,918,k*24)
  box(shed,0xffd194,0,3,0,12,7,10)
  for(const j of [-1,1]){
   box(shed,0x8b4534,j*3.3,8,0,8,.78,12).rotation.z=-j*.47
   box(shed,0x66352d,j*4,3.1,5.03,2.43,2.92,.24)
   box(shed,0xffbd62,j*4,3.1,5.2,2,2.45,.19)
  }
  box(shed,dark,0,1.93,5.1,2.4,4,.32)
  box(shed,0x8a6b59,-3,9,1,1.5,6,1.5)
 }
 merge(bank)
 return ({s,time})=>{
  root.visible=s>425&&s<1120
  if(!root.visible)return
  herd(place=>{
   for(let i=0;i<3;i++){
    const u=ease(610+i*7,808+i*5,s),halt=ease(778,822,s)
    place(i,31-17*u+i*3.6,.43,129-121*u+i*2,.16-1.15*halt,2.18,9*u+i*.13,.87*Math.sin(Math.PI*halt))
   }
  })
 }
}
