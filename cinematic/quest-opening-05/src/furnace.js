import * as T from 'three'
import {group,box,ring,rod,halo,glow,bake} from './kit.js'
import {deckY,blockDrop,plunge,fracture,split,staffPose,slopeAt} from './span.js'
import {windowed,ease,PI,TAU,clamp} from './route.js'
import {combatant} from './balrog.js'
import {duel,moment} from './duel.js'
const {sin,cos}=Math

// One encounter on one bridge. The galleries reveal it at three heights.
// The whip and sword are skinned to the workshop's joints, never kart colliders.
export function furnace(ctx,span,falling){
 const {person,rand,anim,models}=ctx
 const giant=group(span),scale=3.46
 giant.scale.setScalar(scale)
 const play=combatant(models.balrog,giant,rand)
 const grey=person('wizard',.54,0,'raise',5.79,0,PI/2,group(span))
 const x=moment('Thunderfall','crack')
 const snare=moment('Snare','crack')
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
 // Light travels from the moving tip down to the span, then out along
 // the actual joints in the deck. Keep the burst below both faces.
 const impact=halo(span,0x88edff,-32.5,deckY(-32.5)+.4,2.16,11,.84)
 const focus=group(span),blast=group(span,-29,deckY(-29)+.14,0)
 blast.rotation.z=.05
 for(let j=0;j<4;j++)ring(blast,ice,0,.07*j,0,1.6+j*.94,.046,40).rotation.x=PI/2
 bake(blast)
 const ray=box(focus,ice,0,0,0,.102,.102,1)
 const white=halo(focus,0xa6f5ff,0,0,0,10,.97)
 const flash=new T.PointLight(0x99dcff,0,39,1.64)
 span.add(flash)
 const strike=new T.Vector3(-29,deckY(-29)+.28,0),tip=new T.Vector3()
 const seams=[]
 for(let i=0;i<11;i++){
  const crack=group(span,-32.34+i*2.69,deckY(-32.34+i*2.69)+.078,0)
  const y=.15+.08*(i%2)
  for(let k of [-1,1]){
   rod(crack,ember,[0,0,0],[1.02,0,k*2.3],y)
   rod(crack,ember,[1.02,0,k*2.3],[-.08,0,k*3.42],y)
   rod(crack,ember,[-.08,0,k*3.42],[-.86,-2.07,k*3.49],y)
  }
  bake(crack);seams.push(crack)
 }
 const contact=new T.Vector3()
 const rim=new T.PointLight(0xff7532,1150,92,1.63)
 span.add(rim)
 anim.push((u,t,dt,cam)=>{
  const beat=duel(u)
  const drop=plunge(u),fall=clamp(drop/38)
  const catchFoot=ease(snare-.004,snare+.009,u),pull=ease(snare+.002,.714,u)
  const hang=ease(.709,.723,u),release=clamp((u-.731)/.036)
  const stride=ease(.378,.422,u),push=ease(.424,.435,u)
  const advance=ease(.539,fracture,u)
  // Carry the last foot plant of Walk through to the next pose exactly once.
  const endStep=u>=.201?4.65*scale:0
  const foe=26-endStep-10*stride-6*push-1.73*advance
  const retreat=ease(.24,.393,u),retreat2=ease(.386,.436,u)
  const mage=-5-16*retreat-13*retreat2
  // Feet whip out first. He catches the coping, hangs by one hand,
  // then lets go. Articulate the body independently of the root.
  const edgeX=mage+2.4*catchFoot+3.36*pull
  grey.p.position.set(edgeX+2.3*release,deckY(mage)-1.72*pull-4.21*hang-32*release*release,.87*pull)
  grey.p.rotation.set(.23*pull+.44*release,.39*pull+2.9*hang-.89*release,
    slopeAt(mage)*(1-catchFoot)+.87*catchFoot-.8*hang-.58*release,'ZXY')
  grey.p.visible=u>=.065&&u<.768
  giant.visible=!!beat&&u>=.065&&u<.77
  giant.position.set(foe-3*fall,deckY(foe)-drop-.43*advance,0)
  giant.rotation.set(.24*fall,-PI/2+.5-.53*windowed(u,.52,.703,.052),.98*fall,'YXZ')
  if(grey.p.visible){
   if(u<.435)grey.sample('Guard',ease(.299,.435,u)*.999,true,t)
   else grey.sample('Bridge',staffPose(u),true,t)
  }
  if(giant.visible){
   // Contact points live on the bridge. The last links follow the shield
   // or the moving ankle while the arm keeps its swing.
   const hook=beat.name==='Snare',crack=beat.marks.crack
   const grip=crack?ease(crack-.15,crack,beat.fraction)*(hook?1:1-ease(crack+.014,crack+.122,beat.fraction)):0
   if(grip){
    if(hook){grey.joint('FootR').getWorldPosition(contact);span.worldToLocal(contact)}
    else contact.set(mage+1.69,deckY(mage)+5.73,0)
   }
   play(beat.name,beat.fraction,t,cam,contact,grip)
  }
  if(grey.p.visible&&catchFoot){
   const brace=catchFoot*(1-release)
   grey.pose('ThighR',-1.09*brace,.19*pull,.29*hang)
   grey.pose('ShinR',.85*pull)
   grey.pose('ThighL',.45*brace,-.28*pull)
   grey.pose('UpperArmR',-2.61*brace,.2*pull,-.44*catchFoot)
   grey.pose('ForearmR',-.22*hang-.6*release)
   grey.pose('UpperArmL',-1.18*brace,0,.9*catchFoot)
   grey.pose('Torso',.31*brace,1.08*pull-.58*hang)
   grey.pose('Head',-.55*hang,.53*brace)
   grey.pose('Cape',-.73*catchFoot)
  }
  const charge=windowed(u,split-.038,split+.001,.015)
  const pulse=ease(split,split+.001,u)*(1-ease(split+.009,split+.025,u))
  impact.visible=pulse>.001;impact.material.opacity=.94*pulse
  focus.visible=charge>.001;blast.visible=pulse>.001
  // The staff butt is bound to HandL. Keep the impact on the deck under
  // the grip, rather than sending a bolt ahead of a still-raised staff.
  strike.set(mage+1.54,deckY(mage+1.54)+.08,1.86)
  blast.position.copy(strike)
  ray.visible=u>=split
  flash.position.set(mage+1.2,grey.p.position.y+7-5*pulse,3)
  flash.intensity=660+920*charge+3400*pulse
  if(focus.visible){
   grey.joint('StaffTip').getWorldPosition(tip);span.worldToLocal(tip)
   white.position.copy(tip);white.material.opacity=charge
   ray.position.lerpVectors(tip,strike,.5);ray.lookAt(span.localToWorld(strike.clone()))
   ray.scale.z=tip.distanceTo(strike)
  }
  blast.scale.setScalar(.1+1.64*ease(split,split+.024,u))
  for(const [i,seam] of seams.entries()){
   seam.visible=u>split+i*.0029&&u<fracture+.006
   seam.scale.z=ease(split+i*.0029,split+.006+i*.0029,u)
  }
  const hit=.48*windowed(u,.138,.247,.035)+windowed(u,x-.006,x+.006,.02)
  shield.visible=hit>.005;shield.position.set(mage+1.69,deckY(mage)+5.07,0)
  shield.scale.setScalar(.27+.83*hit);shield.rotation.z=t*1.21;flare.material.opacity=hit*.93
  rim.position.set(foe,10,-6);rim.intensity=(900+127*sin(t*8)+1480*hit)*(1-fall)
  for(const [plank,i] of falling){
   const {height,tilt}=blockDrop(u,i)
   plank.rotation.z=tilt;plank.position.y=height
   plank.rotation.x=.016*(deckY(i*4.64)-height)*Math.sin(i*22.1)
  }
  fragments.forEach(([m,x,z,h],i)=>{
   const q=ease(fracture+i*.00094,.741,u)
   m.visible=q>0&&q<1
   m.position.set(-19+x*(1+q),deckY(-19+x)+q*h-47*q*q,z*q*3)
   m.rotation.set(i*q*3,i+q,q*4)
  })
 })
}
