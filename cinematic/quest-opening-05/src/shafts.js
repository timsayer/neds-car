// Both tunnel walls follow the race envelope, even on the two hairpins.
import {box,group,rod,cone,ball,solid} from './kit.js'
import {mix,PI} from './route.js'
import {limit} from './opening.js'
export function bore(c,a,b,deep=false){
 const {g,set,lamp,maps,rand}=c
 const rock=solid(deep?0x7c5f55:0x817e8a,{map:maps.stone,normalMap:maps.sn})
 const oak=deep?0x50353a:0x563c2d,iron=0x40353a,n=Math.ceil(g.len*(b-a)/3.8),dl=g.len*(b-a)/n
 for(let i=0;i<=n;i++){
  const u=mix(a,b,i/n),p=set(u),s=g.start+u*g.len
  // Follow the widest point under this piece, including its overlap
  // with its neighbours. Reserve the same clear height around every bend.
  const w=Math.max(limit(s-3.4),limit(s),limit(s+3.4))+1.93
  const roof=7.94+.27*Math.cos(i*1.11),rib=i%2===0||i===n
  for(const k of [-1,1]){
   const x=k*w
   box(p,rock,x+1.77*k,1.1,0,3.6,10,dl+2.9)
   rod(p,rock,[x+2.07*k,4.31,0],[k*(w-.79),roof+.34,0],1.61,7).scale.z*=2.1
   for(let j=0;j<3;j++){
    const size=rand(.31,.78)
    const shard=ball(p,j===2?rock:0x47404a,x+k*size*.55,j*2.21+.52,rand(-1.2,1.2),size,rand(.52,1.78),rand(.85,1.72),5)
    shard.rotation.x=rand(-.61,.61)
   }
   if(rib){
    const post=group(p,x,0,0)
    box(post,oak,0,2.62,0,.48,10.6,.53)
    rod(post,oak,[0,4.96,0],[-k*2.06,roof-.42,0],.32,6)
    for(const y of [.75,3.61,4.02,6.18])box(post,iron,0,y,0,.56,.2,.59)
    if(i%4===(k<0?0:2)){
     box(post,iron,-.24*k,2.18,.42,.6,.21,.7)
     lamp(post,-.26*k,2.66,.46,.255,deep?0xff7526:i%6?0xffb157:0x73baff)
     box(post,iron,-.26*k,3.15,.46,.48,.13,.48)
    }
   }
  }
  box(p,rock,0,roof+.97,0,w*2+3,2.38,dl+4)
  if(rib)box(p,oak,0,roof-.37,0,w*2+.3,.55,.61)
  if(i%3===0)for(let j=0;j<4;j++)cone(p,0x4b4044,rand(-w*.63,w*.63),roof-.22,rand(-2,2),.035,.37,rand(.71,1.47),5)
 }
}
// Long-cold galleries. A severed chain, broken trestles and loose sleepers.
export function wrecks(c){
 for(const [u,k] of [[.198,-1],[.392,1],[.857,-1]]){
  const p=c.set(u),rock=0x3c3741,iron=0x776052
  for(const d of [-1,1]){
   const q=group(p,10.7*d,0,0)
   box(q,rock,0,3.6,0,2.6,14,3)
   rod(q,iron,[0,3,0],[-d*6,9.3,0],.47)
   for(let i=0;i<6;i++){
    const z=i%2?1.4:-1.4
    box(q,0x614232,-d*i,9.42+.12*Math.sin(i*4),0,.43,.47,4.51).rotation.x=.27*Math.sin(i)
    box(q,iron,-d*i,9.85,z,2.3,.23,.19)
   }
  }
  const wreck=group(p,k*9.41,.75,2)
  wreck.rotation.set(.35,.53,k*1.13)
  for(const d of [-1,1]){
   box(wreck,0x553e31,0,.62,d*1.07,3.54,1.46,.23)
   box(wreck,0x52392a,d*1.65,.62,0,.2,1.46,2.29)
   for(const m of [-1,1])cone(wreck,iron,d*1.1,-.31,m*1.14,.56,.56,.25,9).rotation.x=PI/2
  }
  box(wreck,rock,0,-.06,0,3.54,.23,2.2)
  for(let i=0;i<16;i++){
   const r=c.rand(.17,.59)
   ball(p,rock,k*c.rand(7.6,11.5),r*.13,c.rand(-3,5),r*1.42,r,r*1.18,6)
  }
  for(let i=0;i<9;i++)box(p,iron,k*5.63,9.2-i*.43,1.62,i%2?.11:.29,.535,i%2?.31:.11)
 }
}
