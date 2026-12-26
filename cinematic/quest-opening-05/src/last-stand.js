import {performer} from './cast-library.js'
// Match the landing to the shared origin of the two performance clips.
import * as T from 'three'
import {winged} from './flights.js'
import {group,rod,ball,cone,halo,ring,bake,V,glow} from './kit.js'
import {PI,TAU,ease,mix,windowed} from './route.js'
import {form,lock} from './sculpt.js'
import {plantFeet} from './feet.js'
const {sin,cos}=Math
export function lastStand(c,arena,hero){
 const pair=c.models.t20&&c.models.t14duel
 const duel=group(arena,0,0,-1.19)
 const regent=pair&&performer(c.models.t20,duel,3)
 const guard=pair&&performer(c.models.t14duel,duel,3)
 const beast=winged(c,.859,1,false,true)
 const {p,head,rider}=beast
 arena.add(p,rider)
 p.scale.setScalar(1.62)
 const armour=group(rider)
 if(c.models['regent-iron']){
  // Carry the hood down behind the cheeks and into the shoulder plates.
  form(armour,0x151521,[[.49,.398,.312,-.045],[.807,.359,.291,-.075],
    [1.012,.282,.235,-.061],[1.221,.218,.176,-.033],[1.303,.105,.114,-.025]],19,.072)
  for(const k of [-1,1])lock(armour,0x242434,[[.19*k,1.19,.082,.073],
   [.22*k,.96,.129,.083],[.297*k,.803,.122,.109],[.382*k,.57,-.139,.041]])
 }
 form(armour,0x242331,[[-.68,.61,.53],[-.51,.56,.5],[.34,.39,.32],[.78,.41,.35]],14,.077)
 for(const k of [-1,1]){
  ball(armour,0x555364,.358*k,.71,.02,.25,.137,.289)
  for(let i=0;i<4;i++){
   const x=k*(.09+.054*i)
   if(!c.models['regent-iron'])cone(armour,0x878a92,x,1.44,.332-i*.072,.056,.002,.43-.047*i,5).rotation.z=-k*.23
   rod(armour,0x555261,[k*.19,.53-.1*i,.262],[k*.39,.71-.09*i,.089],.029)
  }
 }
 bake(armour)
 // Overlapping lames, a ragged hem and a dark eye slit on the same rig.
 const gorget=group(rider),crest=group(head)
 for(const k of [-1,1]){
  for(let j=0;j<4;j++){
   const d=.17+j*.039
   lock(gorget,j%2?0x626170:0x484554,[[k*.074,.39+.096*j,.352,.028],[k*.268,.44+.096*j,.269,.054],[k*(d+.267),.52+.08*j,.104,.023]],7)
   lock(crest,0x655562,[[k*.18,.25,-1.19+j*.215,.029],[k*.42,.32,-.79+j*.225,.073],[k*.635,.38,-.43+j*.23,.018]])
  }
  if(!c.models['regent-iron'])lock(gorget,0x949092,[[k*.38,.88,.17,.053],[k*.24,1.11,.306,.048],[k*.04,1.19,.365,.016]])
  for(let j=0;j<5;j++)lock(gorget,j%2?0x171822:0x252532,[[.11*k,.59,-.17,.136],[k*(.24+.067*j),-.16,-.3+j*.06,.126],[k*(.28+.089*j),-.77+.14*cos(j),-.459+j*.132,.017]])
 }
 for(let j=0;j<6;j++)cone(crest,0x655258,0,.64+.092*j,-.67+.256*j,.127,.012,.38+j*.061,6).rotation.x=.71
 bake(gorget);bake(crest)
 const pivot=group(rider,-.32,.71,.092),weapon=group(pivot,0,-.23,.61)
 rod(pivot,0x4e4e59,[0,0,0],[-.07,-.32,.25],.117)
 rod(pivot,0x3b3a49,[-.07,-.32,.25],[0,-.23,.61],.091)
 rod(weapon,0x685347,[0,0,-.25],[0,0,.89],.052)
 for(let i=0;i<5;i++){
  const link=ring(weapon,0x929098,0,0,.91+.09*i,.065,.018,8)
  link.rotation.y=PI/2;link.rotation.z=i*PI/2
 }
 ball(weapon,0x41434c,0,0,1.52,.27,.27,.27,10)
 for(let i=0;i<10;i++){
  const a=i*TAU/10
  cone(weapon,0x92919c,.31*sin(a),.31*cos(a),1.52,.088,0,.31,5).rotation.z=-a
 }
 bake(weapon)
 const edge=new T.PointLight(0xffdfb8,94,23,1.68)
 edge.position.set(-5,9,2);arena.add(edge)
 const glare=halo(arena,0xffd589,0,3.7,0,8,.8)
 const sparks=group(arena)
 for(let i=0;i<14;i++){
  const a=i*2.4
  rod(sparks,glow(0xffcb76,2),[.2,.32*sin(a),.32*cos(a)],[.23+sin(i),2*sin(a),2*cos(a)],.046)
 }
 bake(sparks)
 const plume=group(arena,2,0,-6)
 for(let j=0;j<18;j++)halo(plume,0xc39962,5*sin(j*2.4),.55,4*cos(j*2.4),4.17,.24,2.36)
 bake(plume)
 const seat=V(),sword=hero.grip,up=V(0,1,0),target=V(),dir=V(),q=sword.quaternion.clone(),aimQ=q.clone()
 c.anim.push((v,t)=>{
  // Open the wings in the distance. Leave the close camera time for
  // the sidestep and the counterstrike without a walking-speed cap.
  const u=v<.794?.776+(v-.729)*.048/.065:.824+(v-.794)*.057/.081
  arena.visible=v>.712&&v<.948
  if(!arena.visible)return
  const land=ease(.776,.824,u),cut=ease(.83,.837,u),drop=ease(.835,.848,u)
  const dismount=ease(.832,.85,u),walk=ease(.848,.858,u)
  const swing=ease(.854,.863,u),duck=windowed(u,.857,.862,.0045)
  const thrust=ease(.865,.87,u),fold=ease(.87,.881,u)
  // The mount brakes with both wings, folds its wrists on contact, then
  // drops behind the fighters. Keep the impact clean and bloodless.
  p.position.set(1.25+12*(1-land)+4.13*drop,4.04+20*(1-land)-2.99*drop,-10.8-25*(1-land)-2.47*drop)
  p.rotation.set(-.21*(1-land)-.15*land-.12*drop,PI-.13*(1-land),.22*(1-land)+.56*drop,'YXZ')
  beast.pose(t*(1-drop)+drop*5,.44*land,.77*land+.23*drop)
  head.position.set(.12+1.12*drop,1.32-1.77*drop,-5.52-1.34*drop)
  head.rotation.z+=drop*1.23
  plume.visible=u>.819&&u<.856
  plume.scale.setScalar(.17+1.65*windowed(u,.824,.848,.006))
  if(pair){
   duel.visible=v>=.830
   hero.p.visible=rider.visible=!duel.visible
   if(duel.visible){
    // The two approved clips use the same 4.25 second timeline, including
    // blade-to-helm contact at 68 percent. Never retime them separately.
    const phase=Math.min(1,(v-.830)/.061)
    regent.play(6,phase,true);guard.play(0,phase,true)
    const impact=windowed(phase,.665,.694,.034)
    glare.material.opacity=impact;glare.position.set(-.43,4.79,-.31)
    sparks.position.copy(glare.position);sparks.visible=impact>.01;sparks.scale.setScalar(impact)
    return
   }
  }

  // Keep the rider on the saddle until the jump, including during descent.
  seat.set(0,1.17,.17).multiplyScalar(1.62).applyEuler(p.rotation).add(p.position)
  rider.scale.setScalar(3.16)
  rider.position.set(mix(seat.x,-.55,dismount),mix(seat.y,2.16,dismount)+2.33*sin(PI*dismount)+.24*sin(walk*PI*3)**2-1.34*fold,
    mix(seat.z,-6.72,dismount)+4.69*walk-1.74*fold)
  rider.rotation.set(.19*walk-.37*thrust-1.31*fold,-.22-.48*swing+.35*thrust,.13*sin(PI*walk)+.41*fold,'YXZ')
  pivot.rotation.set(-.21-.54*windowed(u,.849,.854,.005)+.22*swing,1.19-2.93*swing,.21-.72*fold,'YXZ')
  weapon.rotation.x=-.24+.23*swing+.96*thrust-.29*fold
  hero.p.scale.y=1-.14*duck
  hero.p.position.z=4.63-1.06*cut-.96*thrust
  hero.body.rotation.y=PI+.34-.26*cut+.23*thrust
  hero.pose('Torso',.1+1.17*duck+.31*thrust,-.51+.81*cut-.53*thrust)
  hero.pose('Head',-.03-.39*duck,.29)
  hero.pose('UpperArmL',-1.05-.53*duck+.56*thrust,0,.31)
  hero.pose('UpperArmR',-2.58+1.44*cut+.66*duck-.5*thrust,.11,-.21)
  hero.pose('ForearmR',-.37-.57*(1-thrust)*cut)
  for(const k of ['L','R']){
   hero.pose('Thigh'+k,-1.52*duck-(k==='R'?.46*thrust:0))
   hero.pose('Shin'+k,1.79*duck+(k==='R'?.44*thrust:0))
  }
  plantFeet(hero)
  // Aim the hero's actual hand-held blade in the same coordinates as the
  // mount and the rider. The guard stays fixed in the palm throughout.
  target.set(1.29-1.79*thrust,4.19+1.94*(1-cut)-1.62*cut+1.55*thrust,1.21-2.87*thrust)
  if(u>.833&&u<.84)target.set(.94,4.54-228*(u-.835),-.59)
  if(u>.863)target.set(-.56,3.92-2.1*fold,-1.97)
  arena.localToWorld(target);sword.parent.worldToLocal(target)
  dir.copy(target).sub(sword.position).normalize()
  sword.quaternion.copy(q).slerp(aimQ.setFromUnitVectors(up,dir),ease(.821,.83,u)*(1-ease(.873,.884,u)))
  const first=windowed(u,.835,.836,.002),second=windowed(u,.869,.871,.002)
  glare.material.opacity=first+second;glare.position.set(first?.94:-.55,first?4.54:3.91,first?-.58:-1.96)
  sparks.position.copy(glare.position);sparks.visible=first+second>.01;sparks.scale.setScalar(1.1*(first+second))
 })
}
