import {clone} from 'three/addons/utils/SkeletonUtils.js'
import * as T from 'three';
import {makeRowan} from '@legacy/rowan-bramblefoot.mjs'
import {merge} from '../kit.js'
import {actor} from "../actors.js";
import {blend,terrain} from './route.js';
const V=(...p)=>new T.Vector3(...p),pi=Math.PI,mix=T.MathUtils.lerp;
export function duet(scene,second){
 function player(source,scale){
  // The woodland sculpt has a segmented rigid rig. Keep its pivots and
  // merge only the static surfaces attached to each one.
  const host=source?null:makeRowan(T,null,{batch(shell){
   if(shell.getObjectByName('Sculpt.face'))shell.parent.name='Head'
   merge(shell)
  }})
  const river=source?.userData.workshop?.startsWith('t25-')
  const p=host?host.root:river?clone(source):actor(source);scene.add(p);p.scale.setScalar(scale);
  const rig={};
  p.traverse(n=>{if(n.name)rig[n.name]={n,r:n.rotation.clone()};if(n.isMesh)n.frustumCulled=false});
  if(river){
   for(const [name,j] of Object.entries(rig))rig[name.replace(/[._]/g,'')]=j
   rig.Torso=rig.Chest||rig.Spine
  }
  if(host){
   rig.Torso={n:rig.Head.n.parent,r:new T.Euler()}
   for(const k of ['L','R']){
    for(const [joint,bone] of Object.entries({UpperArm:'UpperArm',Forearm:'Forearm',Hand:'Wrist',Thigh:'Thigh',Shin:'Knee'}))
     rig[joint+k]=rig[bone+'.'+k]
   }
  }
  const patch=new T.Mesh(new T.CircleGeometry(.64,28),new T.MeshBasicMaterial({color:0x281608,transparent:true,opacity:.42,depthWrite:false}));
  patch.rotation.x=-pi/2;scene.add(patch);
  return {p,rig,host,pose(x,z,yaw,jump){
   const h=terrain(x,z);
   p.position.set(x,h+.008+jump,z);p.rotation.y=yaw;patch.position.set(x,h+.034,z);patch.rotation.y=Math.atan((terrain(x+.12,z)-terrain(x-.12,z))/.24);patch.rotation.x=-pi/2+Math.atan((terrain(x,z+.12)-terrain(x,z-.12))/.24);
   patch.scale.setScalar(1-.38*jump)
  },r(name,x,y=0,z=0){
   const j=rig[name];if(j)j.n.rotation.set(j.r.x+x,j.r.y+y,j.r.z+z,j.r.order)
  },point(name){return rig[name].n.getWorldPosition(V())}}
 }
 const a=player(null,1.04),b=player(second,second?.userData.workshop?.startsWith("t25-")?1.67:1.83);
 // The bouquet is one physical prop. The cutover happens at hand contact.
 const gift=new T.Group();scene.add(gift);
 const leaf=new T.MeshStandardMaterial({color:0x467444}),ivory=new T.MeshStandardMaterial({color:0xfffee8,emissive:0x594428}),
  pollen=new T.MeshBasicMaterial({color:0xffb61c}),petalGeo=new T.SphereGeometry(1,8,5);
 for(let k=0;k<5;k++){
  const x=k===0?0:.24*Math.sin(k*1.571),z=k===0?0:.24*Math.cos(k*1.571),h=k?.49:.68;
  const stem=new T.Mesh(new T.CylinderGeometry(.017,.018,h+.26,5),leaf);stem.position.set(x*.28,h*.35,z*.28);
  stem.quaternion.setFromUnitVectors(V(0,1,0),V(x,h,z).normalize());gift.add(stem);
  for(let j=0;j<8;j++){
   const theta=j*pi*.25,m=new T.Mesh(petalGeo,ivory);
   m.position.set(x+.1*Math.sin(theta),h,z+.1*Math.cos(theta));m.scale.set(.061,.046,.134);m.rotation.order='YXZ';m.rotation.y=theta;m.rotation.x=-.49;gift.add(m)
  }
  const core=new T.Mesh(petalGeo,pollen);core.position.set(x,h+.055,z);core.scale.set(.075,.074,.075);gift.add(core)
 }
 const petals=new T.InstancedMesh(new T.SphereGeometry(1,5,3),new T.MeshStandardMaterial({side:T.DoubleSide}),132),o=new T.Object3D();
 for(let i=0;i<petals.count;i++)petals.setColorAt(i,new T.Color([0xffedb9,0xff7e70,0xffffff,0xffbc50][i%4]));
 scene.add(petals);petals.frustumCulled=false;
 const warm=new T.PointLight(0xffecce,39,13,1.6);warm.position.set(5.4,4.8,7.72);scene.add(warm);
 let phase='approach',distance=0;
 function update(u,t,viewer){
  const step=blend(.232,.446,u),reach=blend(.433,.493,u),receive=blend(.502,.537,u),out=blend(.539,.573,u),twirl=blend(.55,.641,u);
  const greet=blend(.264,.332,u)*(1-blend(.411,.48,u)),bye=blend(.56,.649,u);
  const move=blend(.548,.717,u);
  // The two performers move downstage together so the transfer remains
  // visible while the driver is still facing the garden, even from the far lane.
  const ax=mix(4.56,3.83,step)-8.18*move,az=mix(-3.8,5.93,step)+1.22*move;
  const bx=mix(-.24,2.54,blend(.344,.476,u))-8.95*move,bz=mix(3.07,4.63,blend(.344,.476,u))+.61*move;
  const r=step*8*pi,skip=Math.sin(r),feet=move*8*pi,pace=blend(.344,.476,u)*5*pi;
  const facing=mix(-2.68,-4.65,blend(.225,.476,u))+mix(0,1.76,reach)-.98*out-1.82*move;
  const faceB=mix(1.89,.86,reach)+.17*out-1.36*move-2*pi*twirl;
  // Use the artist's movement for the coat, boots, hips and scarf, with
  // the bouquet hand and gaze choreographed in the garden's coordinates.
  a.host.animate(t,u>.558?'dance':'skip')
  a.p.children[0].position.y=0
  a.pose(ax,az,facing,.16*Math.abs(skip)+.13*Math.abs(Math.sin(feet)));
  b.pose(bx,bz,faceB,.113*Math.abs(Math.sin(pace))+.081*Math.abs(Math.sin(feet))+.105*Math.sin(pi*twirl));
  for(const [p,sw] of [[a,skip+Math.sin(feet)],[b,Math.sin(pace)+Math.sin(feet)]]){
   p.r('ThighR',.56*sw);p.r('ShinR',.74*Math.max(0,sw));p.r('ThighL',-.56*sw);p.r('ShinL',.74*Math.max(0,-sw))
  }
  a.r('Torso',.06+.16*(reach-out),.09*skip,.09*skip+.04*Math.sin(4*t));
  a.r('Head',.08*Math.sin(t*5)-.08,.12*Math.sin(3*t),-.12*skip);
  a.r('UpperArmL',-.52-.39*greet,0,-.36-(greet+bye)*(1.78+.34*Math.cos(7*t)));
  a.r('ForearmL',-.58,0,-.4*greet-.36*Math.sin(9*t)*(greet+bye));a.r('HandL',-.08,0,.54*Math.sin(10*t));
  a.r('UpperArmR',-.51-.72*reach+.89*out,0,.38-.3*reach+.48*out);
  a.r('ForearmR',-.91+.42*reach+.16*out);
  const catching=reach*(1-out),spin=Math.sin(twirl*pi);
  b.r('Torso',.17*catching,0,-.08*Math.sin(4*t));b.r('Head',.17*catching-.11*out,.13*Math.sin(3*t),-.14*spin);
  b.r('UpperArmL',-.38-.92*reach+.88*out,0,-.21+.19*catching-.49*spin);
  b.r('ForearmL',-.27-.21*reach-.75*out);
  b.r('UpperArmR',-.44,0,.39+.93*spin+(1.62+.25*Math.cos(t*8))*bye);b.r('ForearmR',-.67,0,.41*Math.sin(t*8)*bye);
  b.r('Skirt',.015,-.57*spin,.065*Math.sin(pace));
  a.p.updateMatrixWorld(true);b.p.updateMatrixWorld(true);
  // Meet the approaching driver’s gaze during the two waves. Return
  // to the authored pose before reaching for the other hand.
  const glance=blend(.255,.335,u)*(1-blend(.406,.465,u))+
    blend(.549,.593,u)*(1-blend(.749,.802,u));
  if(glance>0){
   const head=a.rig.Head.n;
   const local=head.parent.worldToLocal(viewer.clone()).sub(head.position);
   const yaw=T.MathUtils.clamp(Math.atan2(local.x,local.z),-1.12,1.12);
   const pitch=T.MathUtils.clamp(Math.atan2(.17-local.y,Math.hypot(local.x,local.z)),-.22,.16);
   const look=new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,-.055*skip,'YXZ'));
   head.quaternion.slerp(look,.84*glance);
   head.updateMatrixWorld(true)
  }
  // Two-link IK closes both grips on one stem. Aim the elbows down
  // and a little apart to keep the flower heads clear of their faces.
  if(catching>0){
   const centre=a.point('UpperArmR').lerp(b.point('UpperArmL'),.5).add(V(.14,-.21,.095));
   function reachFor(who,hand,offset){
    const up=who.rig['UpperArm'+hand].n,fore=who.rig['Forearm'+hand].n;
    const root=who.point('UpperArm'+hand),target=centre.clone().add(V(0,offset,0));
    const axis=target.clone().sub(root)
    const handJoint=who.rig['Hand'+hand].n
    const l1=root.distanceTo(who.point('Forearm'+hand)),l2=who.point('Forearm'+hand).distanceTo(who.point('Hand'+hand))
    const len=T.MathUtils.clamp(axis.length(),.1,l1+l2-.0005);axis.normalize();
    const along=(l1*l1-l2*l2+len*len)/(2*len),pole=V(.1,-1,.17);
    pole.addScaledVector(axis,-pole.dot(axis)).normalize();
    const bend=root.clone().addScaledVector(axis,along).addScaledVector(pole,Math.sqrt(Math.max(0,l1*l1-along*along)));
    function solve(node,end,direction){
     const q=node.parent.getWorldQuaternion(new T.Quaternion()).invert();
     const desired=new T.Quaternion().setFromUnitVectors(end.position.clone().normalize(),direction.normalize().applyQuaternion(q));
     node.quaternion.slerp(desired,catching);node.updateMatrixWorld(true)
    }
    solve(up,fore,bend.clone().sub(root));solve(fore,handJoint,target.sub(bend))
   }
   reachFor(a,'R',-.045);reachFor(b,'L',.045)
  }
  const palm1=a.point('HandR'),palm2=b.point('HandL');
  gift.position.copy(scene.worldToLocal(palm1.clone().lerp(palm2,receive)));gift.rotation.set(-.21,-twirl*2*pi,.28-.64*receive);
  distance=palm1.distanceTo(palm2);
  phase=u<.24?'approach':u<.45?'greeting':u<.54?'handoff':u<.64?'spin':u<.811?'farewell':'brook';
  const age=blend(.54,.717,u);
  petals.visible=age>0&&age<1;
  if(petals.visible)for(let i=0;i<petals.count;i++){
   let a0=i*2.4,radius=Math.sqrt(age)*(1+i%19*.29);
   o.position.set(2.37+Math.sin(a0)*radius-3.2*age,3.48+age*(4.1+i%12*.54)-10*age*age,5.3+Math.cos(a0)*radius+5*age);
   o.rotation.set(age*14+i,i+age*5,age*16+i*.71);o.scale.set(.047,.018,.098).multiplyScalar(1-age*.47);o.updateMatrix();petals.setMatrixAt(i,o.matrix)
  }
  petals.instanceMatrix.needsUpdate=true
 }
 return {update,check(cam,testObstructions=false){
  function view(p){
   const gaze=p.point('Head').sub(cam.position),ray=new T.Raycaster(cam.position,gaze.clone().normalize(),.02,gaze.length()-.35);
   const hidden=testObstructions&&scene.children.some(o=>o.userData.scenic&&ray.intersectObject(o,false).length);
   const bottom=p.p.position.clone().project(cam),head=p.point('Head').add(V(0,.5,0)).project(cam);
   const forward=V(0,0,1).applyQuaternion(p.rig.Head.n.getWorldQuaternion(new T.Quaternion()));
   const gazeAngle=T.MathUtils.radToDeg(forward.angleTo(gaze.negate()));
   return {hidden,gazeAngle,x:head.x,y:head.y,z:head.z,h:(head.y-bottom.y)/2}
  }
  return {a:view(a),b:view(b),phase,distance,gift:gift.position.toArray()}
 }}
}
