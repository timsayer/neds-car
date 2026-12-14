import {clamp,PI} from './render.js';

export const beats=[[38,'bones',1],[94,'wolf',-1],[194,'zombie',1],[241,'vampire',-1],[305,'ogre',1],[367,'wolf',1],[466,'bones',-1],[492,'guardian',1],[525,'vampire',1],[585,'zombie',-1],[628,'wolf',-1],[725,'ogre',-1],[782,'vampire',1],[837,'bones',1],[894,'wolf',1]];
const kinds={
 bones:['Skeleton',2.58,.90],wolf:['Werewolf',2.84,1.04],zombie:['Zombie',2.66,.96],
 ogre:['Ogre',3.16,1.14],vampire:['Vampire',2.71,1],guardian:['Guardian',3.43,1.17]
};
// The wolf runs with the pack before crossing its path. The marker is at the
// actual interception point, further down the circuit than its first howl.
export const attacks=beats.map(([s,kind,side])=>{
 const [label,radius,force]=kinds[kind];
 return {s,kind,side,label,radius,force,gate:s+(kind==='wolf'?33:0),x:side*(kind==='wolf'?1.91:kind==='guardian'?2.51:2.05)}
});
export function lunge(d,runner,side){
 const u=clamp((d+25)/(runner?69:29));
 const reach=runner?Math.sin(u*PI)**2:clamp((d+23)/15)*clamp((6-d)/5);
 const lead=runner?2.1+8.7*Math.sin(PI*u)-8*clamp((u-.61)*3.21):-d;
 const x=side*(runner?6.71-4.8*clamp(u*2.4)*clamp((1-u)*6.3):7.29-5.24*reach);
 return {lead,u,x,reach}
}
export function threat(s,range){
 for(const attack of attacks){
  const d=attack.gate-s;
  if(d>=0&&d<=range)return attack;
 }
}
export function monsterStrike(q,level){
 const attack=threat(q.s,1.95);
 if(!attack||q.struck===attack.gate)return;
 // Each fixed physics step is much shorter than the contact zone. Leave the
 // player in control right up to the front bumper reaching the creature.
 q.struck=attack.gate;
 const {x,side,radius,force,label,kind}=attack;
 const pan=clamp((x-q.x)*.24,-.94,.94),offset=q.x-x,near=Math.abs(offset);
 if(near>radius)return {sound:['boost',pan,.24,1.18],dodged:true,near:near<radius+.82};
 const direct=clamp(1-near/radius);
 const strength=(.70+.30*direct)*force;
 const dir=Math.abs(offset)<.4?-side:Math.sign(offset);
 const loss=clamp([.31,.46,.56][level]*strength,.17,.61);
 const before=q.speed;
 q.speed*=1-loss;q.boost=0;q.drag=[.47,.68,.89][level]*strength;
 q.bounce=[.22,.275,.32][level]*strength;
 q.side=dir*(3.85+level*.57+strength*1.33);
 q.yaw=clamp(q.yaw*.34+dir*(.12+strength*.12),-.5,.5);
 q.hit=.36;q.jolt=dir*strength;q.shock=.35;
 return {sound:['snarl',pan,.94,kind==='wolf'?.72:.94],label,loss:Math.round((before-q.speed)*2.237),dir};
}
