import {clamp,ease,mix} from './route.js'

// The race clock drives the shot, including pause and slow devices.
export const splashAt=.5, returnAt=2.5, releaseAt=3
export const bank=10.5
export function sinking(e,reduced){
 const k=e.sign,t=e.time,u=clamp((t-splashAt)/(returnAt-splashAt))
 const entry=ease(0,splashAt,t),tip=ease(.05,.46,t)
 return {
  x:mix(e.x,k*bank,entry),
  y:-2.85*Math.pow(Math.min(1,t/splashAt),1.62)-8.7*u,
  roll:-k*tip*(reduced?.12:.41-.29*ease(.44,1.52,t)),
  spin:reduced?0:k*(.28*entry+.39*u),
  pitch:reduced?0:tip*(-.14-.21*Math.sin(u*Math.PI))
 }
}
export function marshSpray(t){
 return .72*ease(.31,splashAt,t)*(1-ease(splashAt,.76,t))
}
export function blink(e){
 return e.respawned&&Math.sin((e.time-returnAt)*Math.PI*8)<-.55
}
