import {clamp} from './route.js'
import {moment} from './duel.js'
// The crown, actor roots, edge lights and loose blocks use one surface.
export const deckY=x=>3.45-.00136*(x+11.6)**2
export const slopeAt=x=>Math.atan(-.00272*(x+11.6))
export const fracture=moment('Groundbreak','crack')+.016
export function plunge(u){
 const age=clamp((u-fracture)/.179)
 return 6*age+52*age*age
}
export function blockDrop(u,i){
 const delay=Math.max(0,Math.abs(i+2.5)-.5)*.003
 const fall=plunge(u-delay)
 return {height:deckY(i*4.64)-fall*(1+.027*Math.abs(i+2.5)),tilt:slopeAt(i*4.64)+fall*(i+2.5)*.019}
}
