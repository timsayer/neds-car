import {V,PI,TAU,group,ball,box,cyl,ring,rod,quad,batch,clamp,shade} from './render.js';
import {along,frame} from './track.js';

const fur=0xeefbff,ice=0xa2d9fa,shadeBlue=0x629ad4,skin=0x4676b7,
 ink=0x17294f,mouth=0x321b49,coral=0xff5d68,scarf=0xe52b48,
 butter=0xffc440,bone=0xffedc1,both=[-1,1];
function tuft(g,x,y,z,r,h,tilt,c=fur){
 const q=cyl(g,c,x,y,z,.008,h,r,7,.02);
 q.rotation.z=tilt;return q
}
function face(g){
 ball(g,ice,0,.22,0,2.64,2.68,2.15,.02,17);
 ball(g,fur,0,.43,.28,2.58,2.61,2.12,.02,17);
 // Dark velvet mask and a grinning mouth, framed by a ruff.
 ball(g,skin,0,.24,1.5,2.12,1.98,1.12,.04,16);
 ball(g,0x69b7eb,0,-.31,1.99,1.85,1.45,.86,.035,16);
 ball(g,mouth,0,-.78,2.65,1.23,.66,.32,.01,16);
 ball(g,coral,0,-1.02,2.83,.78,.29,.19,.03,13);
 for(let i=-3;i<=3;i++){
  const c=i%2?ice:fur;
  tuft(g,i*.56,2.83-.12*i*i,.43,.58,i===0?2.27:1.56,-.25+i*.09,c).rotation.x=PI;
  tuft(g,i*.56,-1.65+.067*i*i,1.51,.59,1.54,.22*i,c).rotation.x=-.25
 }
 for(const k of both){
  const ear=group(g,k*2.48,.41,0);
  ear.rotation.z=k*.37;
  ball(ear,ice,0,0,0,.91,1.05,.49,.03,11);
  ball(ear,skin,0,.04,.26,.67,.8,.31,.04,11);
  ring(ear,butter,.36*k,-.75,.38,.35,.095,.38,12);
  // Swept horns taper from the brow, with gold bands at the base.
  const path=[[1.67,1.87,0,.74],[2.49,2.08,-.15,.61],[3,2.68,-.24,.44],
   [3.09,3.34,-.34,.26],[2.77,4.1,-.5,.01]];
  for(let i=1;i<path.length;i++){
   let [x,y,z,r]=path[i-1],[a,b,c,t]=path[i];
   const d=V(k*(a-x),b-y,c-z),p=cyl(g,[0,0xd7843e,butter,bone,0xfffbda][i],
    k*(x+a)/2,(b+y)/2,(c+z)/2,r,d.length()+.08,t,9,.1);
   p.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());
   if(i<4)ball(g,i===1?butter:bone,k*a,b,c,t,t,t,.08,9)
  }
  for(let j=0;j<4;j++){
   const x=2.25-.08*j;
   tuft(g,k*x,.54-j*.56,1.04,.72,2.12,k*(.69-.085*j),j%2?ice:fur)
  }
  ball(g,ink,k*.89,.55,2.3,.77,.89,.39,.03,14);
  ball(g,0xfffbdd,k*.89,.55,2.43,.66,.76,.37,.06,14);
  ball(g,ink,k*.79,.46,2.68,.37,.49,.26,.13,13);
  ball(g,0xffffff,k*.79-.11,.61,2.92,.13,.15,.056,-1,9);
  ball(g,0x273760,k*.97,1.32,2.44,.98,.23,.28,.045,12).rotation.z=k*.31;
  ball(g,coral,k*1.46,-.33,2.43,.34,.17,.12,.02,10);
  tuft(g,k*.88,-.64,2.87,.24,.73,-k*.15,bone);
  ball(g,ink,k*.26,-.16,3.08,.14,.095,.08,.04,9)
 }
 ball(g,0x253961,0,-.04,2.81,.59,.35,.31,.18,14);
 ball(g,0x9ebde7,0,.12,3.04,.21,.065,.05,.24,9);
 batch(g)
}
function body(g){
 ball(g,0x809ac5,13,-2,-1,5.37,3.48,4.6,.02,9);
 ball(g,fur,13,-.46,-1,5.64,1.19,4.67,.02,10);
 for(const k of both){
  ball(g,ice,13+k*1.78,2,-1,1.72,2.74,1.94,.02,11);
  ball(g,skin,13+k*2,1.05,.21,1.71,1.08,2.05,.03,10);
  for(let i=-1;i<=1;i++)
   ball(g,bone,13+k*2+i*.82,.89,1.88-.26*i*i,.37,.34,.6,.04,8)
 }
 ball(g,ice,13,5.54,-1,4.15,4.48,3.45,.03,14);
 ball(g,fur,12.65,5.67,-.36,3.9,4.08,3.25,.02,14);
 for(let i=-4;i<=4;i++){
  tuft(g,12.8+i*.86,4.96+.09*i*i,2.34-.108*i*i,.86,2.55,.13*i,i%2?ice:fur);
  tuft(g,12.8+i*.83,6.33+.05*i*i,2.54-.107*i*i,1,2.26,.12*i,fur);
 }
 // The far paw braces the body against its ledge.
 rod(g,ice,[16,7,-1],[18.35,3,.63],1.37);
 ball(g,fur,16,6.76,-.8,1.98,2.24,1.8,.04,10);
 ball(g,ice,18.37,3,.66,1.48,1.92,1.62,.04,10);
 ball(g,skin,18.51,1.3,1.17,1.63,1.31,1.75,.05,11);
 for(let i=-1;i<=1;i++)ball(g,skin,18.51+.86*i,1,2.48,.58,.77,.77,.06,8);
 const neck=group(g,12.24,8.58,-.2);neck.rotation.z=.13;
 for(let i=0;i<3;i++)ball(neck,i===1?butter:scarf,0,.44*i,0,3.5-i*.14,.69,3.31-i*.12,.04,13);
 const tail=group(neck,2.62,-1.67,2.24);
 tail.rotation.z=.38;
 box(tail,scarf,0,0,0,1.13,4.66,.5,.18,.04);
 for(const y of [-1.98,-1.49])box(tail,butter,0,y,0,1.14,.21,.54);
 for(let i=-2;i<=2;i++)tuft(tail,.21*i,-2.5,0,.12,.61,0,scarf);
 batch(g)
}
function paw(g){
 ball(g,skin,0,.16,0,2.49,1.72,2.04,.08,15);
 for(let j=0;j<4;j++){
  const x=(j-1.5)*1.17;
  ball(g,0x294d97,x,-.46,1.02-.14*x*x,.74,1.11,.95,.05,11);
  ball(g,0x599ed5,x,-.46,1.24-.14*x*x,.69,1.07,.98,.07,12);
  ball(g,0xace7f7,x,-.8,2.05-.14*x*x,.44,.42,.18,.11,9)
 }
 ball(g,skin,-1.01,.63,1.22,1.54,.81,.89,.08,12).rotation.z=-.29;
 ball(g,0xace7f7,-.2,.39,1.94,.51,.44,.17,.07,10);
 batch(g)
}
function armSegment(g,wrist){
 const r=wrist?1.5:1.24;
 cyl(g,ice,0,.51,0,1.26,1,r,12,.02);
 ball(g,fur,0,.08,0,1.42,.33,1.47,.03,11);
 ball(g,wrist?fur:ice,0,.8,0,r,.37,r,.03,11);
 for(let j=0;j<9;j++){
  const a=TAU*j/9;
  const q=group(g);q.rotation.y=a;
  tuft(q,1.26,.51,0,.51,.55,.43,j%2?ice:fur)
 }
 if(wrist){
  for(let j=0;j<3;j++)cyl(g,j===1?butter:scarf,0,.78+j*.088,0,1.64,.095,1.64,13,.07)
 }
 batch(g)
}
function warning(root,s,side){
 // Paint each strip on the local road surface, including changes in bank.
 const g=group(root);
 const at=(x,z,y)=>frame(s-z).at(x*side,y).toArray();
 function stripe(c,a,b,d,e,h=.054){
  quad(g,c,at(...a,h),at(...b,h),at(...d,h),at(...e,h))
 }
 stripe(0x722130,[.9,-2.3],[7,-2.3],[7,2.3],[.9,2.3]);
 for(let i=0;i<6;i++){
  const x=1+i;
  stripe(butter,[x,1.58],[x+.53,1.58],[x+.89,2.25],[x+.36,2.25],.077)
 }
 for(const k of both){
  stripe(0xff4943,[2.46,k*1.38],[3.29,k*1.38],[5.55,-k*1.38],[4.72,-k*1.38],.08)
 }
 for(let i=0;i<3;i++){
  const z=6+i*4;
  for(const k of both){
   stripe(0xffab19,[1.51,z],[3.33,z],[5.84,z+k*1.51],[4.02,z+k*1.51],.078)
  }
 }
 batch(g).range=150
}

const ease=t=>clamp(t)**2*(3-2*clamp(t));
export function makeYeti(root,s,side){
 const base=along(root,s);
 base.scale.x=side;
 warning(root,s,side);
 // Crouch in the drift so the face and raised fist stay in the chase view.
 body(group(base,0,-3.5,-1.32));
 const head=group(base,12,7.65,-1.4),hand=group(base),upper=group(base),fore=group(base);
 face(head);paw(hand);armSegment(upper,false);armSegment(fore,true);
 const shadow=group(base,3.67,.1,0);
 shade(shadow,0,0,0,2.86,2.3,.68);
 batch(shadow);
 const snow=group(base,3.74,.14,0);
 for(let j=0;j<19;j++){
  const a=TAU*j/19,x=Math.sin(a),z=Math.cos(a);
  const h=.56+.32*Math.sin(j*73);
  ball(snow,j%3?fur:ice,x*2.46,h*.42,z*2.1,.72,h,.76,.02,7);
  box(snow,j%2?ice:fur,x*3,h*2.45,z*2.6,.26,.26,.26).rotation.set(a,.27*j,-a)
 }
 batch(snow);
 const up=V(0,1,0),shoulder=V(10.24,4.18,-1.78),elbow=V(),wrist=V(),axis=V(),reach=V();
 function pose(g,a,b){
  axis.copy(b).sub(a);
  g.position.copy(a);
  g.scale.y=axis.length();
  g.quaternion.setFromUnitVectors(up,axis.normalize())
 }
 function update(distance){
  base.visible=Math.abs(distance)<168;
  if(!base.visible)return;
  // Anchoring the swing to progress keeps the fist on the collision zone
  // throughout an approach, even when braking or using a boost.
  const wind=ease((55-distance)/41),slam=ease((14-distance)/11);
  const recover=ease((-distance-3)/23),raised=wind*(1-slam),down=slam*(1-recover);
  const hit=clamp((3-distance)/13);
  head.rotation.y=-.23-wind*.32+recover*.6;
  head.rotation.x=.16+down*.41;
  head.rotation.z=.12*raised-.15*down;
  head.position.y=7.65+.5*raised-.48*down;
  hand.position.set(7.68-raised*3.4-down*4.02,3.74+raised*3.64-down*2.2,1.43*(1-down));
  hand.rotation.z=-.25*(1-down)-.2*raised;
  hand.rotation.x=.32*raised;
  wrist.copy(hand.position);wrist.x+=1.07;wrist.y+=1.07;
  // Solve the two bone chain in a plane through the shoulder and wrist.
  reach.subVectors(wrist,shoulder);
  const arc=Math.sqrt(Math.max(.01,3.68**2-reach.lengthSq()*.25));
  axis.set(reach.y,-reach.x,-2.25);
  axis.addScaledVector(reach,-axis.dot(reach)/reach.lengthSq());
  elbow.lerpVectors(shoulder,wrist,.5);
  elbow.addScaledVector(axis.normalize(),arc);
  pose(upper,shoulder,elbow);pose(fore,elbow,wrist);
  shadow.scale.setScalar(.53+.47*down);
  snow.visible=hit>0&&hit<1;
  snow.scale.set(1+.57*hit,Math.sin(PI*hit)*1.11,1+.57*hit)
 }
 update(Infinity);
 return update
}
