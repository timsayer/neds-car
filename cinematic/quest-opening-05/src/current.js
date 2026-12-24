import {ease} from './route.js'
// Positive local z points upstream towards the camera. The mounted party
// rides away from the driver. The cross-current breaks across it in order.
export const front=u=>-49+102*ease(.286,.604,u)
export const crossing=u=>43-236*(u-.34)
export const lipAt=z=>-.34*z+1.09*Math.sin(.56*z)+.62*Math.cos(.79*z)
export function swept(u,i){
 const x=(i-4)*3.71,trail=5.2*Math.sin(2.34*i)-1.7+(i%3-1)*1.48
 const impact=front(u)+lipAt(trail)-x+3.08
 const roll=ease(0,25+i%3*2.1,impact),lift=Math.sin(Math.PI*roll)
 // Give each rider a different axis. A short secondary lift breaks
 // through the aerated tail of the wave before the horse goes under.
 const bounce=2.1*Math.sin(Math.PI*ease(.66,1,roll))
 return {x:x+Math.max(0,impact)*.991+lift*6.71,
  z:crossing(u)+trail+lift*(i%2?9.85:6.38)+roll*(i%2?4.8:-4.3),
  h:.12+lift*(8.22+.49*(i%4))+bounce-roll*3.72,roll,
  visible:impact<37&&u>.105&&u<.614,
  pitch:roll*(i%2?-3.41:2.48)+.18*lift,
  bank:(i%3?1:-1)*roll*(4.77+.28*(i%4))}
}
