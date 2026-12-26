// The rider and defender share one authored floor and timeline. Pose the
// *first* duel frame for the approach, never exchange either skeleton.
import {Euler,Quaternion,Vector3} from 'three'
import {ease,windowed,PI} from './route.js'
import {performer} from './cast-library.js'

export function duelists(models,arena){
 const rider=performer(models.t20,arena,3),guard=performer(models.t14duel,arena,3)
 const seat=new Vector3(),centre=new Vector3(0,0,-1.19),hip=new Vector3(0,.87*3,0)
 const angles=new Euler(),delta=new Quaternion(),changes=[]
 // Store local offsets relative to the actual paired take, including its
 // asymmetrical grip. Reset before resampling a paused or reversed frame.
 rider.play(6,0,true);guard.play(0,0,true)
 function joint(actor,name){
  const b=actor.bone(name),start=b.quaternion.clone()
  changes.push([b,start])
  return (x,y=0,z=0)=>b.quaternion.copy(start).premultiply(delta.setFromEuler(angles.set(x,y,z,'YXZ')))
 }
 const thighs=['L','R'].map(side=>[joint(rider,'thigh'+side),joint(rider,'shin'+side)])
 const lean=joint(rider,'spine'),cloak=joint(rider,'cloak'),hem=joint(rider,'skirt')
 const head=joint(guard,'Head'),shoulder=joint(guard,'RUpperArm'),elbow=joint(guard,'RForearm')
 const brace=joint(guard,'Spine'),shield=joint(guard,'LUpperArm')
 guard.body.position.copy(centre)
 let mounted=true
 return (v,t,beast)=>{
  const phase=Math.max(0,Math.min(1,(v-.830)/.061))
  if(v<.830){
   rider.play(6,0,true);guard.play(0,0,true)
   mounted=true
   // Carry the hips with the saddle through bank and braking. Take off
   // before the mount rolls, then extend the boots for the landing.
   const jump=ease(.804,.830,v),ride=1-ease(.804,.824,v)
   const air=Math.sin(PI*jump),settle=windowed(v,.826,.827,.003)
   seat.set(0,1.18,.17).multiply(beast.scale).applyQuaternion(beast.quaternion).add(beast.position)
   const body=rider.body
   body.rotation.set(-beast.rotation.x*ride+.12*air,(beast.rotation.y-PI)*ride,-beast.rotation.z*ride,'YXZ')
   body.position.copy(hip).applyQuaternion(body.quaternion).negate().add(seat).lerp(centre,jump)
   body.position.y+=1.66*air
   lean(.19*ride+.15*air+.19*settle+.026*ride*Math.sin(5.46*t))
   cloak(.49*ride+.24*air);hem(.26*ride)
   thighs.forEach(([upper,lower],i)=>{
    upper(-.98*ride-(i?.41:.15)*air,0,(i?-1:1)*.46*ride)
    lower(1.07*ride+(i?.55:.22)*air)
   })
   // Éowyn shields her face and cuts down, then recovers to the
   // matching first frame of the counterattack.
   const watch=1-ease(.797,.829,v),wind=windowed(v,.802,.807,.012)
   const cut=windowed(v,.813,.817,.006)
   head(-.47*watch);brace(-.08*watch+.28*cut,.27*wind-.18*cut)
   shoulder(-1.94*wind-.86*cut,0,-.29*wind);elbow(.79*wind+.83*cut)
   shield(-.45*watch)
  }else{
   if(mounted)for(const [b,start] of changes)b.quaternion.copy(start)
   mounted=false
   rider.body.position.copy(centre);rider.body.quaternion.identity()
   // Blade and helm meet at 68% of the same 4.25 s performance.
   rider.play(6,phase,true);guard.play(0,phase,true)
  }
  return phase
 }
}
