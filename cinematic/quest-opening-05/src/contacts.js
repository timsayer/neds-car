// Resolve contact along the least-penetrating axis of the two kart bodies.
// Use road coordinates to keep both vehicles on the correct branch.
import {exposedVerge} from './hazards.js'
import {frame,raft,clamp} from './route.js'
import {limit,dining,clearanceX,tableSide,hall,mergeAt} from './opening.js'
export function overlap(a,b){
 const dz=Math.abs(a.s-b.s)
 if(a.deck!=null||b.deck!=null)return
 if(dz>5.4||a.grace>0||b.grace>0||a.done!==null||b.done!==null)return
 const A=frame(a.s,a.x,a.air),B=frame(b.s,b.x,b.air)
 if(Math.abs(A.y-B.y)>2.4)return
 const water=raft(A.seg.id,A.u)||raft(B.seg.id,B.u)
 const width=water?3.55:2.26
 const length=Math.max(2.72,(water?4.66:3.12)/Math.max(.62,1-(A.k*a.x+B.k*b.x)*.5))
 const side=width-Math.abs(a.x-b.x),nose=length-dz
 if(side>0&&nose>0)return {side,nose}
}
function room(c,d){
 const edge=dining(c.s)&&d*tableSide(c)<0?-clearanceX:limit(c.s)
 return Math.max(0,edge-d*c.x)
}
export function resolve(a,b,forceLongitudinal=false){
 const hit=overlap(a,b)
 if(!hit)return false
 const sign=Math.sign(b.x-a.x)||Math.sign(b.prevX-a.prevX)||Math.sign(b.id-a.id)
 const left=room(a,-sign),right=room(b,sign)
 const merging=Math.abs(Math.max(a.s,b.s)-mergeAt)<6.8
 const fresh=a.bump<=0&&b.bump<=0
 const side=hit.side+.002
 if(!forceLongitudinal&&hit.side<hit.nose&&left+right>=side&&hall(a.s)<.95&&hall(b.s)<.95){
  const move=clamp(side*.5,side-right,left)
  a.x-=sign*move;b.x+=sign*(side-move)
  const closing=Math.max(0,(a.side-b.side)*sign)
  // Resolve the closing component of relative velocity along the normal.
  // Longitudinally offset, glancing blows transfer less lateral momentum.
  const angle=clamp(hit.nose/(hit.nose+Math.abs(a.s-b.s)),.16,1)
  const invA=1/a.mass,invB=1/b.mass
  const impulse=fresh?Math.min((merging?.37:1.22)*closing*angle/(invA+invB),6.2/Math.max(invA,invB)):0
  if(fresh){
   a.recoil=-sign*impulse*invA*.74;b.recoil=sign*impulse*invB*.74
  }
  a.side-=sign*impulse*invA;b.side+=sign*impulse*invB
  // Give a well-timed side hit a short skid. A glancing touch or
  // overlapping stationary pair never earns the additional impulse.
  const pressure=Math.max(0,(a.steer-b.steer)*sign)
  if((closing>1.18||pressure>.32)&&(fresh||a.jolt<=0&&b.jolt<=0)&&exposedVerge(a,frame(a.s).seg.id)){
   const fromA=(a.side+b.side+3*(a.steer+b.steer))*sign>0
   const pusher=fromA?a:b,victim=fromA?b:a,direction=fromA?sign:-sign
   const force=Math.min(1,(closing+pressure*3.55)/4.6)*Math.sqrt(angle)*Math.min(1,Math.max(0,pusher.speed)/10)
   victim.jolt=pusher.jolt=.245
   victim.lastBump={by:pusher.id,at:victim.s,direction}
   victim.recoil+=direction*force*17.62
   pusher.recoil-=direction*force*5.3
   pusher.steer*=1-.72*force
   pusher.heading*=1-.62*force
  }
  if(fresh){a.speed*=1-.007*impulse*invA;b.speed*=1-.007*impulse*invB}
 }else{
  const front=a.s>b.s||a.s===b.s&&a.prevS>=b.prevS?a:b,behind=front===a?b:a
  const closing=Math.max(0,behind.speed-front.speed)
  // An offset front wing can catch the rear quarter even if the nose
  // touches first. A square rear-end contact stays longitudinal.
  const offset=front.x-behind.x,angle=Math.abs(offset)
  const d=Math.sign(offset),driveIn=Math.max(0,d*behind.steer)
  const clear=front.lastBump==null||Math.abs(front.lastBump.at-front.s)>7.6
  if((fresh||clear)&&(closing>1.3||driveIn>.25&&closing>.06)&&angle>.51&&exposedVerge(front,frame(front.s).seg.id)){
   const force=Math.min(1,(closing+3.4*driveIn)/3.74)*Math.min(1,angle/1.24)
   front.recoil+=d*force*20.2
   behind.recoil-=d*force*4.4
   front.jolt=.245
   front.lastBump={by:behind.id,at:front.s,direction:d}
  }
  // Boil the extra speed off the following kart. Never push a stopped
  // driver through a gate, across the finish, or into the inn table.
  if(front.speed<0&&behind.speed<=0){
   front.s+=hit.nose+.002
   front.speed=Math.max(behind.speed,0)
  }else{
   behind.s-=hit.nose+.002
   behind.speed=Math.min(behind.speed,Math.max(0,front.speed-.37*closing-(fresh?1.48:0)))
   if(front.speed>2)front.speed=Math.min(54,front.speed+.21*closing)
  }
 }
 if(fresh){a.touches++;b.touches++;a.jolt=b.jolt=merging?.058:.245}
 a.bump=b.bump=.28
 return true
}
