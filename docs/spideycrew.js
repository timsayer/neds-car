// Poses, web swing choreography and the starting-grid camera for Web City.
import {V,group,batch,cyl,rod,box,ring,PI,TAU,clamp} from './render.js';
import {along,frame,separation,length} from './track.js';
import {webHazards,assistLead,assistX,assistY,assistBit} from './jessepath.js';
import {hero,trace} from './spidey.js';

const {sin,cos,atan,max}=Math;
const yAxis=V(0,1,0),silk=0xfbfdff,ice=0x9beeef,navy=0x1c2667;
const inks=[0xe71333,0x1a1846,0xe92882],light=[0x37eaff,0xff3457,0x3ff7dd];
function ease(x){x=clamp(x);return x*x*(3-2*x)}
// A tensioned strand between a fixed roof winch and a hand, or between a
// web-shooter and a moving target. Endpoint follows both shoulder and wrist.
function thread(parent,radius,splice=false){
 const web=group(parent);web.moving=true;
 cyl(web,silk,0,.5,0,radius,1,undefined,6,-1);
 if(splice)for(const side of [-1,1]){
  rod(web,ice,[0,.807,0],[side*.49,.932,0],radius*.6,-1,5);
  rod(web,silk,[side*.49,.932,0],[side*1.3,1,0],radius*.6,-1,5)
 }
 batch(web);
 return (a,b)=>{
  web.visible=!!a;if(!a)return;
  const d=b.clone().sub(a);
  web.position.copy(a);web.scale.y=d.length();
  web.quaternion.setFromUnitVectors(yAxis,d.normalize())
 }
}
function socket(actor,key){
 const hand=actor[key],body=actor.g;
 return V(0,key==='grip'?.162:.043,key==='grip'?0:.115)
  .applyQuaternion(hand.quaternion).add(hand.position)
  .multiplyScalar(body.scale.x).applyQuaternion(body.quaternion)
}
const day=[[27,99,223],[57,179,254],[173,230,255],[238,240,255]];
const dusk=[[58,62,185],[147,107,234],[247,174,221],[255,222,149]];

function opening(root){
 const scene=along(root,5.7,0,10.32);
 scene.name='Go Webs Go!';scene.moving=true;
 const groupShot=[0,1,2].map(id=>{
  const k=id===1?-1:1,actor=hero(scene,id,k);
  return {actor,id,k,rope:thread(scene,.028),shot:thread(scene,.022)}
 });
 const bot=trace(scene);
 let countdown;
 function intro(camera,time,practice){
  // The full shot gets a little over two seconds. Practice has a much
  // shorter lead-in, so keep that take brisk without speeding up poses.
  const pull=ease((time-(practice?.43:1.31))/(practice?.66:1.03));
  if(pull>=1)return;
  countdown={time,pull};
  const rotation=camera.quaternion.clone(),eye=camera.position.clone(),f=frame(5.7);
  camera.position.copy(f.at(.44*sin(time*2-.7),14.49+.18*sin(time*2))).addScaledVector(f.dir,-8.8+.62*sin(time*1.87));
  camera.lookAt(f.at(0,16.41));
  camera.position.lerp(eye,pull);
  camera.quaternion.slerp(rotation,pull);
  const field=atan(max(7.45,13.65/camera.aspect)/17.5)*360/PI;
  camera.fov=field+(camera.fov-field)*pull;
  return true
 }
 function update(){
  scene.visible=!!countdown;if(!countdown)return false;
  const {time:t,pull}=countdown;
  countdown=null;
  for(const {actor,id,k,rope,shot} of groupShot){
   const {g}=actor,shift=sin(t*3.9+id*1.5),out=ease((pull-id*.036)/.89);
   const x=(id?3.51*k:0)+.337*shift+out*k*(id?6.1:1.3);
   g.position.set(x,(id?6.06:4.84)+.274*cos(t*4.1+id*2)+out*out*13.5,(id?-.21:.59)+.199*shift-out*2.2);
   g.rotation.set(.165-.088*shift-TAU*out*(id===1?1:0),-atan(x/8.34)+.092*sin(t*4.81+id)+TAU*out*(id===0?1:0),
    k*(.14+.176*shift+(id===2?TAU*out:.32*out)),'YXZ');
   actor.pose(t,.56+.44*sin(t*5.4+id),shift);
   const wrist=socket(actor,'grip').add(g.position);
   rope(wrist,V(id?k*12.5:2.8,19,-1));
   const cast=socket(actor,'cast').add(g.position),p=clamp((t-(id===1?.01:id===2?.34:.67))/.34);
   if(p>0&&p<1&&out<.06){
    const end=cast.clone().addScaledVector(V(-k*(id?1.67:4.65),id?1.52:-.76,5.8),ease(p*1.76));
    shot(cast.lerp(end,ease((p-.52)/.48)),end)
   }else shot()
  }
  bot.g.position.set(-2.22+.32*sin(t*4.5)-pull*6,4.35+.215*cos(t*6)+pull*10,1.06+.39*sin(t*3));
  bot.g.rotation.set(.212+.17*sin(t*4),.37*cos(t*6),.241*cos(t*5.4)+TAU*pull);
  bot.g.scale.setScalar(.737);bot.pose(t);return pull<.47
 }
 return {intro,update}
}

function winch(parent,k,id){
 const p=group(parent);
 box(p,navy,k*10.55,9.55,0,1.11,27.6,1.43);
 box(p,inks[id],k*10.55,10,.69,.91,23,.23,0,-1);
 box(p,light[id],k*10.55,10,.811,.28,21,.14,0,-1);
 box(p,navy,k*9.22,23.47,0,4.4,1.13,1.21);
 for(const j of [-1,1])rod(p,navy,[10.55*k,16,j*.46],[7.51*k,23,j*.46],.224);
 ring(p,light[id],8*k,23,.67,1.06,.234,-1,12);
 batch(p).range=172
}

// The arm is bound to the end of a pendulum. A timed release of the
// free hand sends webbing down to the matching shield on the road.
function swing(root,mark,id,k,variant,help,pair=false){
 const stage=along(root,mark);
 winch(stage,k,id);
 const p=group(stage);
 p.moving=true;p.name=help?'Shield assist':'Swing';
 const actor=hero(p,id,k),{g}=actor,cable=thread(p,.071,true),cast=thread(p,help?.068:.049);
 const anchor=V(8*k,23,0);
 // Some solo swings send a second strand across to the next rooftop.
 // Their release is staggered so the next hero can arrive on a clear line.
 const latch=!pair&&!help&&variant===2?V(-k*12.1,8.7,7.4):null;
 if(latch){
  const post=group(stage,latch.x,latch.y,latch.z);
  cyl(post,navy,0,-6,0,.236,12,.21,8);
  rod(post,navy,[0,-4.2,0],[-k*2.1,-7.41,0],.19);
  ring(post,navy,0,0,.11,.74,.284,-1,15);
  ring(post,light[id],0,0,.285,.72,.159,-1,15);
  batch(post).range=169
 }
 const phase=mark*.093;
 const bot=!pair&&variant===0?trace(p):null;
 g.scale.setScalar(help||pair?1.25:1.34);
 return (s,t,high,starting,mask)=>{
  const d=separation(s,mark);
  p.visible=!starting&&d<109&&d>(high?3.7:-2.2);
  if(!p.visible)return;
  const cycle=2.17*t+phase+(pair&&k<0?.71:0),m=sin(cycle);
  // A half swing, accelerating through the low point, then the return.
  const angle=k*(pair?.152+.118*m:help?.226+.185*m:.405+.339*m);
  // Wind the web in as the kart passes underneath. The point of
  // attachment, the swinging hand and the tilting body remain distinct.
  const radius=(pair||help?16.16:15.96)-3.34*ease((5.7-d)/10);
  const dz=(pair?3.12:1.88)*cos(cycle),plane=Math.sqrt(radius*radius-dz*dz);
  const hand=anchor.clone().add(V(-plane*sin(angle),-plane*cos(angle),dz));
  const flip=help?0:ease((47-d+(pair?6*k:0))/29);
  const reach=help?ease((86-d)/37):.5+.49*sin(cycle*1.7);
  actor.pose(t+phase,reach,m,.912+.088*cos(cycle));
  g.rotation.set(-.14*cos(cycle)+(variant===1?TAU*flip:0),
   k*(-.31+.274*cos(cycle)+(variant===2?TAU*flip:0)),
   k*(.352-.177*m+(variant===0?TAU*flip:0)),'YXZ');
  g.position.copy(hand).sub(socket(actor,'grip'));
  cable(hand,anchor);
  if(help&&!(mask&help.bit)&&d<66&&d>3){
   const from=socket(actor,'cast').add(g.position),to=V(help.x,assistY(t),0);
   const end=from.clone().lerp(to,ease((66-d)/17));
   cast(from.lerp(end,ease((14-d)/11)),end)
  }else if(pair&&d<33&&d>3){
   const from=socket(actor,'cast').add(g.position),to=V(0,7.7+.3*sin(t*3),-1.43);
   const end=from.clone().lerp(to,ease((33-d)/10));
   cast(from.lerp(end,ease((15-d)/12)),end)
  }else if(latch&&d<24&&d>2){
   const from=socket(actor,'cast').add(g.position);
   const end=from.clone().lerp(latch,ease((24-d)/10));
   cast(from.lerp(end,ease((11-d)/9)),end)
  }else cast();
  if(bot){
   bot.g.position.set(-k*(5.63+1.79*cos(cycle)),4.47+.78*cos(cycle*1.4)+3.18*ease((14-d)/10),1.6);
   bot.g.rotation.set(.2,k*.32,.32*sin(cycle*2)+flip*TAU);bot.pose(t)
  }
 }
}
export function crew(root){
 const open=opening(root),backdrop={sky:day.map(row=>row.slice())};
 const actions=[];
 for(const [i,u] of [.017,.092,.199,.257,.354,.398,.501,.595,.699,.752,.882,.968,.991].entries()){
  const k=(i===0||i%2)?-1:1,pair=i===2||i===7||i===12;
  actions.push(swing(root,u*length,i%3,k,(i+2)%3,false,pair));
  if(pair)actions.push(swing(root,u*length,(i+1)%3,-k,i%3,false,true))
 }
 for(const [i,h] of webHazards.entries()){
  const x=assistX(h),bit=assistBit(i);
  actions.push(swing(root,h.u*length-assistLead,(i+1)%3,Math.sign(x),i%3,{x,bit}))
 }
 function update(s,t,high,q){
  const starting=open.update();
  for(const action of actions)action(s,t,high,starting,q?.webMask||0);
  const light=ease((s/length-.43)/.17)*ease((.925-s/length)/.18);
  for(let i=0;i<4;i++)for(let c=0;c<3;c++)backdrop.sky[i][c]=day[i][c]+light*(dusk[i][c]-day[i][c])
 }
 return {intro:open.intro,backdrop,update}
}
