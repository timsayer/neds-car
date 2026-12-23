// Two related costumes on the game's ranger skeleton. Keep the insignia
// attached to the torso and use actual palm joints for the weapons.
import {group,ball,ring,rod,cone,box,merge} from './kit.js'
import {ranger,blade} from './workshop.js'
import {lock,form} from './sculpt.js'
import {PI} from './route.js'
export function captain(c,u,x,act,scale,h,face,base){
 const younger=c.id>=25,armed=c.id===17
 const man=ranger(c,u,x,act,scale,h,face,base)
 const cloth=younger?0x274e40:0x9f3525,gold=0xe7bd6b,steel=0x526071
 const coat=group(man.joint('Torso')),hair=group(man.joint('Head'))
 const brown=younger?0x59362b:0xa66336
 form(coat,steel,[[.012,.085,.073],[.07,.097,.079],[.193,.122,.088],[.266,.158,.087],[.317,.099,.071]],16)
 form(coat,cloth,[[-.42,.244,.068,-.154],[-.24,.205,.063,-.124],[.12,.17,.047,-.095],[.29,.157,.065,-.052]],17,.08)
 rod(coat,0x513022,[-.107,.043,.064],[.108,.293,.083],.017)
 rod(coat,0xeee8d8,[0,.139,.093],[0,.246,.092],.006)
 for(const k of [-1,1]){
  ball(coat,cloth,k*.13,.284,0,.071,.047,.093)
  ball(coat,gold,k*.119,.28,.089,.021,.022,.011)
  for(let j=0;j<3;j++){
   const y=.156+.026*j
   rod(coat,0xf6ead1,[0,y,.094],[k*(.052-.009*j),y+.03,.09],.005,5)
  }
  for(let j=0;j<6;j++){
   const z=.048-j*.018
   lock(hair,j%3?brown:younger?0x835132:0xcb9051,[[k*.013,.16,z,.011],[k*.079,.117,z,.017],[k*.081,.028,z,.015],[k*(.086+.009*Math.sin(j)),younger?-.044:-.081,z-.033,.003]],6)
  }
 }
 if(younger){
  const quiver=group(coat,-.093,.23,-.16);quiver.rotation.z=.36
  cone(quiver,0x684734,0,0,0,.045,.054,.357)
  for(let j=0;j<6;j++){
   const x=.032*Math.sin(j*4),z=.036*Math.cos(j*4)
   rod(quiver,0xc88e52,[x,.132,z],[x,.377,z],.004)
   box(quiver,0xced4ad,x,.316,z,.018,.069,.008)
  }
 }else{
  lock(coat,0xffe4ad,[[.112,.06,.069,.014],[.164,-.013,.092,.032],[.163,-.102,.11,.049],[.083,-.152,.129,.071]],10)
  ring(coat,gold,.083,-.152,.129,.07,.008).rotation.y=-1
 }
 merge(coat);merge(hair)
 if(armed){
  const shield=man.shield=group(man.joint('HandL'),0,0,.071)
  cone(shield,0x422d28,0,0,0,.229,.234,.046,32).rotation.x=PI/2
  for(const r of [.098,.209,.237])ring(shield,gold,0,0,.025,r,.009,32)
  ball(shield,steel,0,0,.031,.093,.093,.061)
  for(let i=0;i<14;i++){
   const a=i*PI/7
   ball(shield,gold,.176*Math.sin(a),.176*Math.cos(a),.029,.01,.01,.012,5)
  }
  merge(shield)
  man.sword=blade(man.grip)
 }
 return man
}
