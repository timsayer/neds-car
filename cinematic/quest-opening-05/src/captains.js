// Two related costumes on the game's ranger skeleton. Keep the insignia
// attached to the torso and use actual palm joints for the weapons.
import {group,ball,ring,rod,cone,box,merge} from './kit.js'
import {ranger,blade} from './workshop.js'
import {lock,form} from './sculpt.js'
import {PI} from './route.js'
export function captain(c,u,x,act,scale,h,face,base){
 const younger=c.id>=25,armed=c.id===17
 const man=ranger(c,u,x,act,scale,h,face,base)
 const cloth=younger?0x274e40:0x70252a,gold=younger?0xe7bd6b:0xbb9863,steel=younger?0x526071:0x39414b
 const coat=group(man.joint('Torso')),hair=group(man.joint('Head'))
 const brown=younger?0x59362b:0x623e2a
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
  if(armed){
   // Split the fringe over the brow. Taper each lock behind the ears.
   for(let j=0;j<12;j++){
    const z=.06-j*.009
    lock(hair,[brown,0x533224,0x714936][j%3],[[k*.009,.149,z-.021,.009],[k*.041,.14,z,.012],[k*.072,.099,z-.002,.011],[k*.079,.045,z-.011,.01],[k*(.086+.007*Math.sin(j)),-.043,z-.034,.009],[k*.079,-.072+.012*Math.sin(j),z-.02,.001]],8)
   }
   for(let j=0;j<8;j++){
    const x=.008*j+.002,z=.076-j*j*.00056
    lock(hair,j%2?0x472f25:0x503629,[[k*x,.035+.002*j,z,.007],[k*x,.011+.001*j,z+.003,.009],[k*x*.86,-.016+j*.003,z-.004,.002]],7)
    lock(hair,brown,[[k*.002,.045,.084,.004],[k*.022,.041,.083,.006],[k*.037,.026,.076,.002]],7)
   }
   for(let j=0;j<8;j++)rod(coat,0x6b655d,[k*.105,.058+j*.025,.063],[k*.127,.069+j*.025,.046],.004,5)
   for(let j=0;j<6;j++)ball(coat,j%2?0x4d392c:0x5a4437,k*(.086+j*.017),.303-j*.006,.048-j*.015,.035,.023,.041)
  }else for(let j=0;j<6;j++){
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
  lock(coat,0xc4ae85,[[.134,.034,.022,.012],[.161,-.055,.041,.024],[.161,-.128,.069,.032],[.129,-.173,.102,.048]],10)
  ring(coat,gold,.129,-.173,.102,.047,.005).rotation.y=-1
 }
 merge(coat);merge(hair)
 if(armed){
  const shield=man.shield=group(man.joint('HandL'),0,0,.071)
  shield.scale.setScalar(.79)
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
