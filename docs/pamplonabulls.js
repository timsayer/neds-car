import {group,box,cyl,ball,rod,shade,batch,clamp,PI,TAU,V} from './render.js';
import {frame,pose,separation} from './track.js';
import {bullCount,bullAt} from './pamplona.js';
const sides=[-1,1],ink=0x20182a,bone=0xffedc7,black=0x130f1c,red=0xe41432,gold=0xffbf22;
const {sin,cos}=Math;
function taper(p,c,a,b,r,t){
 const d=V(...b).sub(V(...a)),o=V(...a).addScaledVector(d,.5);
 const limb=cyl(p,c,o.x,o.y,o.z,r,d.length(),t,9);
 limb.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())
}
function hide(coat,mane,muzzle){
 const body=group(),head=group(),upper=group(),foot=group(),tail=group(),spot=group(),signal=group();
 ball(body,coat,0,.06,0,.68,.68,1.13,.04,12);
 ball(body,coat,0,.17,-.67,.67,.64,.67,.04,10);
 ball(body,mane,0,.27,.67,.77,.78,.81,.05,11);
 ball(body,coat,0,.12,.85,.65,.74,.76,.03,11);
 ball(body,red,0,.35,1.05,.759,.77,.54,.01,11);
 // Folded tails of a San Fermín neckerchief and a brass bell.
 for(const k of sides){
  taper(body,red,[k*.64,.17,1.0],[k*.84,-.14,.54],.17,.015);
  ball(body,red,k*.704,.23,1.04,.15,.15,.16,.01,7)
 }
 cyl(body,gold,0,-.35,1.21,.185,.27,.1,9,.48);
 ball(body,ink,0,-.49,1.21,.074,.084,.074,.1,7);
 ball(head,coat,0,0,.14,.68,.62,.57,.04,12);
 ball(head,coat,0,-.29,.25,.53,.54,.51,.02,10);
 for(const k of sides){
  ball(head,mane,.64*k,.06,0,.28,.146,.15,.04,8).rotation.z=k*.27;
  ball(head,0xad6161,.701*k,.053,.086,.179,.084,.071,.04,7).rotation.z=k*.27;
  taper(head,bone,[k*.41,.31,.04],[k*.84,.4,.08],.196,.14);
  taper(head,bone,[k*.83,.4,.08],[k*1.02,.57,.17],.141,.084);
  taper(head,bone,[k*1.02,.57,.17],[k*1.08,.9,.36],.087,.002);
  ball(head,bone,k*.852,.41,.079,.135,.137,.132,0,7);
  ball(head,bone,k*1.02,.579,.172,.079,.08,.078,0,7);
  ball(head,0xfff9e9,k*.297,.016,.625,.164,.183,.079,.01,9);
  ball(head,black,k*.259,.012,.684,.107,.131,.063,.03,9);
  ball(head,0xffffff,k*.236,.068,.739,.034,.041,.016,-1,6);
  ball(head,mane,k*.296,.18,.669,.246,.062,.081,.02,8).rotation.z=k*.31;
  ball(head,mane,k*.16,.52,.35,.22,.24,.22,.04,8);
 }
 ball(head,mane,0,.59,.34,.204,.238,.199,.01,8);
 ball(head,mane,0,-.596,.585,.398,.207,.34,.03,10);
 ball(head,muzzle,0,-.394,.644,.514,.314,.377,.01,10);
 for(const k of sides){
  ball(head,ink,k*.188,-.374,.973,.102,.067,.05,.02,7).rotation.z=k*.42;
  box(foot,black,k*.08,-.53,.045,.15,.178,.312)
 }
 ball(upper,coat,0,-.087,0,.239,.32,.246,.01,7);
 cyl(upper,coat,0,-.288,0,.135,.61,.212,8);
 ball(foot,coat,0,.005,0,.168,.161,.172,.01,7);
 cyl(foot,mane,0,-.253,0,.109,.514,.157,8);
 rod(tail,mane,[0,0,0],[0,-.68,-.27],.053);
 ball(tail,mane,0,-.765,-.309,.128,.204,.124,.02,8);
 shade(spot,0,.071,0,1.08,1.99,.71,.44);
 // An amber warning as the animal wheels round, visible over other karts.
 box(signal,ink,0,0,0,1.28,1.28,.12).rotation.z=PI/4;
 box(signal,gold,0,0,.04,1.138,1.138,.141,0,-1).rotation.z=PI/4;
 box(signal,ink,0,.145,.122,.184,.559,.04);box(signal,ink,0,-.308,.122,.2,.186,.04);
 return [body,head,upper,foot,tail,spot,signal].map(p=>batch(p).data)
}
function runner(root,parts,i){
 const g=group(root);g.moving=true;
 function part(p,n,x=0,y=0,z=0){
  const a=group(p,x,y,z);a.data=parts[n];a.moving=true;
  return a
 }
 const pivot=group(g),body=part(pivot,0),head=part(body,1,0,.57,1.45),tail=part(body,4,0,.39,-1.256);
 const warning=part(g,6);
 part(pivot,5);
 const legs=[];
 let passingSide=0;
 for(const k of sides)for(const j of sides){
  const thigh=part(body,2,k*.424,.011,j*.717);
  legs.push({k,j,thigh,foot:part(thigh,3,0,-.595)})
 }
 return (t,q)=>{
  const b=bullAt(i,q.railTime||0,q),d=separation(q.s,b.s);
  if(!(g.visible=d<149&&d> -69))return;
  // Once overtaken, peel away from the camera boom without changing
  // the lane or hitbox of an animal still on the approach.
  const edge=b.x-q.x;
  const clear=clamp((1.24-d)/2.5)*clamp((d+12)/5)*Math.max(0,2.33-Math.abs(edge));
  if(!clear)passingSide=0;
  else if(!passingSide)passingSide=Math.sign(edge)||(i%2?1:-1);
  pose(g,frame(b.s),clamp(b.x+passingSide*clear,-6.91,6.91),0);
  const gallop=clamp(Math.abs(b.speed)/8),beat=(q.railTime||0)*TAU*(i%2?2.39:2.49)+i;
  const nod=.039*sin(t*4.3+i),h=1.123+nod+.079*gallop*sin(beat);
  pivot.rotation.y=PI+b.turn*PI+.062*sin(beat*.5)*gallop;
  body.position.y=h;body.rotation.x=.051*gallop*cos(beat);
  head.rotation.set((b.charge?.59:b.wind*.32)-.029+.082*gallop*cos(beat),.076*sin(t*2.4+i)+b.wind*.24*sin(13*t),nod);
  tail.rotation.set(gallop*(.53+.21*sin(beat)),0,.58*sin(t*8+i));
  warning.visible=b.charge||b.wind>.05;
  warning.position.y=3.58+.146*sin(t*7);
  warning.scale.setScalar(1+clamp(d/75)*1.42);
  for(const {k,j,thigh,foot} of legs){
   const phi=beat+k*.85+(j>0?0:PI*.85);
   const z=gallop*.509*sin(phi)+b.wind*.19*sin(phi*2);
   const y=h-.15-gallop*.38*Math.max(0,cos(phi))-b.wind*.16*Math.max(0,cos(phi*2));
   const fold=j*Math.acos(clamp(Math.hypot(z,y)/1.144));
   thigh.rotation.x=-Math.atan2(z,y)-fold;
   foot.rotation.x=2*fold
  }
 }
}
export function bullRunners(root){
 const coats=[hide(0x382c35,0x241e2b,0xbf8174),hide(0x9a4933,0x562835,0xe59d7b),hide(0x754834,0x43292c,0xc88067)];
 const mob=Array.from({length:bullCount},(_,i)=>runner(root,coats[i%4===3?2:i%3?0:1],i));
 return (t,q)=>{for(const step of mob)step(t,q)}
}
