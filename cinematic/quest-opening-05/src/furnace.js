import * as T from 'three'
import {group,box,ring,rod,halo,glow,bake} from './kit.js'
import {windowed,ease,PI,TAU} from './route.js'
import {combatant} from './balrog.js'
import {duel,moment} from './duel.js'
const {sin,cos}=Math

// One encounter on one bridge. The galleries reveal it at four distances.
// The whip and sword are skinned to the workshop's joints, never kart colliders.
export function furnace(ctx,span,falling){
 const {person,rand,anim,models}=ctx
 const giant=group(span),scale=3.46
 giant.scale.setScalar(scale)
 const play=combatant(models.balrog,giant,rand)
 const grey=person('wizard',.54,0,'raise',4.58,0,PI/2,group(span))
 const x=moment('Thunderfall','crack'),cut=moment('Cleave','cut')
 const split=moment('Groundbreak','crack'),snare=moment('Snare','crack')
 const shield=group(span),ice=glow(0x95edff,3.4)
 for(const r of [5.48,5.93,6.31])ring(shield,ice,0,0,0,r,.084,48)
 for(let j=0;j<12;j++){
  const a=j*PI/6
  rod(shield,ice,[6.27*cos(a),6.27*sin(a),0],[7.1*cos(a+.16),7.1*sin(a+.16),0],.095)
 }
 bake(shield);shield.rotation.y=PI/2
 const flare=halo(shield,0xc9ffff,0,0,0,21,.7)
 const fragments=[],ember=glow(0xff6518,3.4)
 for(let j=0;j<34;j++){
  const r=rand(.17,1.2)
  fragments.push([box(span,j%4?0x503834:ember,0,0,0,r*1.31,r,r*.81),rand(-12,12),rand(-8,8),rand(7,14)])
 }
 const contact=new T.Vector3()
 const rim=new T.PointLight(0xff7532,1150,92,1.63)
 span.add(rim)
 anim.push((u,t,dt,cam)=>{
  const beat=duel(u)
  const fall=ease(snare-.041,.758,u),drag=ease(snare,.756,u)
  const stride=ease(.385,.452,u),push=ease(.481,.548,u),advance=ease(.554,.624,u)
  // Carry the last foot plant of Walk through to the next pose exactly once.
  const endStep=u>=.201?4.65*scale:0
  const foe=26-endStep-8*stride-5*push-9*advance
  const retreat=ease(.24,.393,u),retreat2=ease(.45,.575,u)
  const mage=-5-16*retreat-13*retreat2
  grey.p.position.set(mage+6*drag,-53*drag*drag,0)
  grey.p.rotation.z=-1.4*drag
  grey.p.visible=u>=.065&&u<.765
  giant.visible=!!beat&&u>=.065&&u<.77
  giant.position.set(foe-4*fall,-57*fall*fall,0)
  giant.rotation.set(.13*fall,-PI/2+.5-.53*windowed(u,.66,.703,.035),.69*fall,'YXZ')
  if(giant.visible){
   // Contact points live on the bridge. The last links follow the shield,
   // the breaking stone or the moving ankle while the arm keeps its swing.
   const hook=beat.name==='Snare',crack=beat.marks.crack
   const grip=crack?ease(crack-.15,crack,beat.fraction)*(hook?1:1-ease(crack+.014,crack+.122,beat.fraction)):0
   if(grip){
    if(hook)contact.set(0,.94,0).applyEuler(grey.p.rotation).add(grey.p.position)
    else if(beat.name==='Groundbreak')contact.set(-19,.25,0)
    else contact.set(mage+4,5.07,0)
   }
   play(beat.name,beat.fraction,t,cam,contact,grip)
  }
  if(grey.p.visible){
   if(u<.312)grey.sample('Guard',t)
   else if(u<.427)grey.sample('Bridge',.48*ease(.312,x,u)+.51*ease(x,.427,u),true,t)
   else if(u<.491)grey.sample('Guard',.71*ease(.427,.491,u),true,t)
   else grey.sample('Bridge',.48*ease(.491,split,u)+.51*ease(split,.699,u),true,t)
  }
  const hit=.48*windowed(u,.138,.247,.035)+windowed(u,x-.006,x+.006,.02)+windowed(u,cut-.004,cut+.004,.015)+windowed(u,split-.003,split+.004,.03)
  shield.visible=hit>.005;shield.position.set(mage+4,5.07,0)
  shield.scale.setScalar(.27+.83*hit);shield.rotation.z=t*1.21;flare.material.opacity=hit*.93
  rim.position.set(foe,10,-6);rim.intensity=(900+127*sin(t*8)+1480*hit)*(1-fall)
  for(const [plank,i] of falling){
   const delay=Math.abs(i+4)*.009,h=ease(snare-.048+delay,.748+delay,u)
   plank.rotation.z=h*(i+4)*.74;plank.position.y=-63*h*h
  }
  fragments.forEach(([m,x,z,h],i)=>{
   const q=ease(split+i*.00094,.741,u)
   m.visible=q>0&&q<1
   m.position.set(-19+x*(1+q),q*h-47*q*q,z*q*3)
   m.rotation.set(i*q*3,i+q,q*4)
  })
 })
}
