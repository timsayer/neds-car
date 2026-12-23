import * as T from 'three'
import {geometry,group,model,rod,cone,ball,solid,box} from './kit.js'
import {lock} from './sculpt.js'
const {sin,cos,PI}=Math
// Loft the hull across the keel. The planking, capping rails and deck
// share the same beam and sheer curves right up to the raised ends.
export function shipwright(p){
 const gold=0xe8b767,ivory=0xf5ebd1,wood=0x794531,rope=0x705440
 const cross=[[0,-.73],[.52,-.48],[.794,.07],[.944,.712],[1,1.556],[.97,1.929],[0,1.937]]
 function point(t,i,k){
  const [w,y]=cross[i],lift=t**4*(1.81+.54*t),beam=.063+2.53*(1-t*t)**.74
  return [k*w*beam,y+lift,t*(9.69+.44*y)]
 }
 for(const k of [-1,1]){
  for(let j=0;j<cross.length-1;j++){
   const pos=[],ix=[]
   for(let i=0;i<=28;i++){
    const t=i/14-1
    pos.push(...point(t,j,k),...point(t,j+1,k))
    if(i)ix.push(2*i-2,2*i-1,2*i,2*i,2*i-1,2*i+1)
   }
   model(p,geometry(pos,ix),solid([0x2d2527,0x534134,0x915737,0xe8d2a5,0x205667,0x956341][j],{side:T.DoubleSide}))
  }
  for(let j of [2,3,4,5]){
   const line=[]
   for(let i=0;i<=28;i++)line.push([...point(i/14-1,j,k),j===5?.105:.054])
   lock(p,j===3?wood:gold,line,6)
  }
  const rail=[]
  for(let j=0;j<=18;j++){
   const [x,y,z]=point((j-9)/10,5,k)
   rod(p,ivory,[x,y,z],[x,y+.65,z],.044)
   rail.push([x,y+.65,z,.057])
   if(j%2)ball(p,gold,x,y+.68,z,.094,.082,.095)
  }
  lock(p,ivory,rail)
  for(let j=0;j<8;j++){
   const q=group(p,k*(1.64-j*.16),2.41+j*.127,5.2+j*.46)
   q.rotation.y=-.34*k;q.rotation.x=-.47
   ball(q,ivory,0,0,0,.17,.176,.868)
  }
 }
 lock(p,ivory,[[0,2.63,8.42,.69],[0,4.13,10.24,.58],[0,5.51,10.69,.383],[0,6.58,10.16,.28],[0,7.21,10.44,.343],[0,7.4,11,.44],[0,7.37,11.32,.309]],11)
 lock(p,gold,[[0,7.36,11.28,.289],[0,7.21,11.88,.16],[0,7.02,12.12,.036]])
 for(let k of [-1,1])ball(p,0x271d23,k*.347,7.45,11.12,.089,.093,.119)
 lock(p,ivory,[[0,2.89,-9.14,.663],[0,4.4,-10.41,.398],[0,5.48,-10.74,.263],[0,6.74,-10.26,.02]])
 for(let i of [-1,1]){
  const h=i===1?13:16.55,z=3.28*i
  cone(p,wood,0,h*.5,z,.171,.101,h)
  cone(p,gold,0,h+.14,z,.149,.01,.78)
  const sail=group(p,0,0,z);sail.rotation.y=-.61
  const loc=(x,y)=>[x*(4.17-.98*y),4.79+y*(h-6.11)+.68*x*x*(1-y),1.86*sin(PI*y)*(1-.33*x*x)]
  for(let k of [-1,1]){
   rod(p,rope,[0,h-1.19,z],[k*1.98,2,z-1.18],.027)
   rod(p,rope,[0,h-2,z],[0,3.41,9.49*k],.034)
  }
  for(let j=0;j<8;j++){
   let pos=[],ix=[]
   for(let n=0;n<=12;n++){
    pos.push(...loc(j*.25-1,n/12),...loc(j*.25-.75,n/12))
    if(n)ix.push(2*n-2,2*n-1,2*n,2*n,2*n-1,2*n+1)
   }
   model(sail,geometry(pos,ix),solid(j%2?ivory:0xeadab5,{side:T.DoubleSide}))
  }
  for(let y of [0,1])lock(sail,gold,Array.from({length:17},(_,j)=>[...loc(j/8-1,y),.078]))
  for(let k of [-1,1])lock(sail,gold,Array.from({length:13},(_,j)=>[...loc(k,j/12),.055]))
  for(let k of [-1,1])for(let j=0;j<5;j++)rod(sail,0x95703e,[0,h*.5+1.72+j*.376,1.94],[k*(1.36-j*.18),h*.5+2.78+j*.31,1.93],.048)
  box(p,0x2b777c,.05,h-.46,z-1.24,.069,.63,2.53)
 }
}
