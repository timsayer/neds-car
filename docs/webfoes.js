// All eight encounters and their web shields use the same moving centre
// in the scene, single-player simulation and authoritative multiplayer race.
import {goblin} from './gobby.js';
import {rhino,sandman} from './chargers.js';
import {ock} from './ock.js';
import {blackCat,lizard} from './pounce.js';
import {electro,zola} from './sparks.js';
import {guestHeroes} from './heroextras.js';
import {group,ball,ring,box,rod,batch,shade,TAU,PI} from './render.js';
import {along,frame,pose,separation,length} from './track.js';
import {webHazards,webX,assistX,assistY,assistLead,assistBit} from './jessepath.js';
import {crest} from './spidey.js';
const {sin,cos}=Math;
const white=0xfffdf4,ink=0x14112e,hot=0xff3753,gold=0xffcc29,sky=0x24fbff;
const sides=[-1,1];
function pickup(parent){
 const p=group(parent),emblem=group(p);
 // Face forwards even when the orbiting arcs are edge-on.
 ball(emblem,ink,0,0,0,1.17,1.17,.25,.36);
 ring(emblem,white,0,0,.01,1.11,.08,-1);
 ring(emblem,sky,0,0,.02,1.25,.11,-1);
 crest(emblem,sky,3.46).position.z=.37;
 batch(emblem);
 const halo=group(p);
 for(let j=0;j<8;j++){
  const a=j*TAU/8;
  box(halo,j%2?sky:white,1.47*sin(a),1.47*cos(a),0,.51,.105,.11,0,-1).rotation.z=-a;
 }
 batch(halo);
 const spot=group(parent);
 shade(spot,0,.055,0,2,1.5);
 for(const k of sides){
  const x=k*1.26;
  for(let i=0;i<2;i++){
   box(spot,sky,x,.067,1.05+1.2*i,.19,.046,1.1,0,-1).rotation.y=k*.44
  }
 }
 batch(spot);
 return t=>{
  p.position.y=assistY(t);p.rotation.y=.4*sin(t*2.4);halo.rotation.z=t*2.5;
  halo.scale.setScalar(1+.07*cos(6*t))
 }
}
function warning(parent,r){
 const p=group(parent);
 shade(p,0,.06,0,r,1.9);
 ring(p,0xff4f16,0,.091,0,r-.092,.093,-1).rotation.x=PI/2;
 for(const k of sides){
  box(p,hot,k*(r-.18),.08,1.69,.25,.03,3.2,0,-1);
  for(let j=0;j<4;j++)box(p,gold,k*(r-.18),.11,.46+j*.83,.25,.04,.36,0,-1);
  box(p,0xff8026,0,.105,2.4,.24,.06,1.97,0,-1).rotation.y=k*.83
 }
 batch(p)
}

const actors={'Black Cat':blackCat,'Green Goblin':goblin,Rhino:rhino,Electro:electro,Lizard:lizard,'Doc Ock':ock,Sandman:sandman,Zola:zola};
function foe(root,h,i){
 const s=h.u*length,site=along(root,s),token=along(root,s-assistLead,assistX(h)),get=pickup(token);
 const shadow=group(site),body=group(site);
 site.name=h.name;site.moving=true;token.name='Team shield';token.moving=true;
 warning(shadow,h.radius);
 const act=actors[h.name](body);
 return (t,q)=>{
  const d=separation(q.s,s);
  site.visible=d<129&&d> -1.8;
  token.visible=d>assistLead-1&&d<assistLead+118&&!(q.webMask&assistBit(i));
  if(token.visible)get(t);
  if(!site.visible)return;
  const hit=!!(q.webMask&(1<<i)),x=webX(h,i,q.railTime);
  shadow.position.x=x;shadow.visible=!hit;
  body.position.x=x;
  // Enlarge the entrance on distant rooftops. Feet and road markers have
  // returned to their common scale before the driving decision.
  body.scale.setScalar(1+.34*Math.min(1,Math.max(0,(d-9)/29)));
  body.position.y=hit?6.4:0;
  act(t,d,hit)
 }
}
export function webOpponents(root){
 const guests=guestHeroes(root);
 const run=webHazards.map((h,i)=>foe(root,h,i)),light=group(root);
 light.moving=true;light.name='Web shield';
 const outer=group(light);
 for(let j=0;j<12;j++){
  const a=j*TAU/12,b=a+TAU/18;
  rod(outer,j%2?white:sky,[1.77*cos(a),0,1.77*sin(a)],[1.77*cos(b),.166,1.77*sin(b)],.047,-1,6)
 }
 batch(outer);
 const emit=group(light);
 for(const k of sides){
  const band=group(emit);
  for(let j=0;j<8;j++){
   const a=j*TAU/8;
   ball(band,sky,1.65*cos(a),0,1.65*sin(a),.078,.078,.078,-1,6)
  }
  band.rotation.x=k*.39
 }
 batch(emit);
 return (t,q,high,boosts)=>{
  if(!q)return;
  guests(t,q,high,boosts);
  for(const step of run)step(t,q);
  light.visible=q.shield>0;
  if(light.visible){
   pose(light,frame(q.s),q.x,.82+q.air);
   outer.rotation.y=4*t;emit.rotation.y=-t*3;
   outer.position.y=.19*sin(6*t)-.18;
   emit.scale.setScalar(.97+.085*cos(t*5))
  }
 }
}
