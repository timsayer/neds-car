import {ease} from './route.js'
// The front, the horses and their wakes share a downstream distance.
// Position drives the whole event so a slower driver cannot miss it.
export const front=u=>-48+99*ease(.278,.61,u)
export function swept(u,i){
 const x=(i-4)*4.62,z=4.3*Math.sin(2.34*i)-1.4
 const impact=front(u)-x-(-.28)*z+3.65
 const roll=ease(0,28,impact),rise=Math.sin(Math.PI*roll)
 return {x:x+Math.max(0,impact)*.964+rise*4.35,
  z:z-34*(1-ease(.126,.382,u))-4*roll,
  h:.09+rise*6.35-roll*3.44,roll,visible:impact<40&&u<.614}
}
