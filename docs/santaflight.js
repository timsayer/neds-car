// Sleigh, team and magic dust all fly the same line, including over the portals.
// Local +Z is the back of the sleigh, facing the chase camera.
import {group,ball,box,cyl,ring,rod,batch,clamp,faces,PI} from './render.js';
import {point,frame,length,separation} from './track.js';
import {stamp} from './ribbons.js';
import {tunnels} from './santa.js';
const red=0xff1024,wine=0x9d0520,gold=0xffbd27,light=0xffed76,fur=0xfff9f1,coal=0x231931;
const both=[-1,1];
function bead(g,c,x,y,z,r,d=r,h=r,l=.04){return ball(g,c,x,y,z,r,d,h,l,9)}
export function star(g,x,y,z,r,c=light){
 const v=[[x,y,z+.05]],idx=[];
 for(let j=0;j<10;j++){
  const a=j*PI/5,d=j%2?r*.458:r;
  v.push([x+d*Math.sin(a),y+d*Math.cos(a),z]);idx.push(0,j+1,j===9?1:j+2)
 }
 faces(g,c,v,idx)
}
export function present(g,x,y,z,w,c,b=gold){
 box(g,c,x,y+w*.5,z,w,w,w);
 box(g,b,x,y+w*.51,z,w*.2,w*1.04,w*1.05);
 box(g,b,x,y+w*.51,z,w*1.05,w*1.04,w*.2);
 for(let i of both)bead(g,b,x+i*.135*w,y+1.08*w,z,w*.19,w*.115,w*.09).rotation.z=i*.36
}
function sleigh(g){
 const b=group(g);
 box(b,wine,0,.49,0,2.74,.54,3.95,.21);
 box(b,red,0,1,1.64,2.82,1.19,.65,.24);
 box(b,red,0,.8,-1.74,2.72,.81,.43,.17);
 box(b,gold,0,1.61,1.72,2.8,.14,.68,.06,.35);
 box(b,gold,0,.48,1.96,2.79,.11,.09);
 for(let i of both){
  const x=i*1.34;
  box(b,red,x,.9,.76,.15,1.03,2).rotation.x=.18;
  box(b,red,x,.7,-.98,.15,.65,1.92);
  rod(b,gold,[x,1.63,1.82],[x,1.21,-.27],.097,.35);
  rod(b,gold,[x,1.21,-.27],[x,1.05,-1.92],.097,.35);
  for(const k of both)rod(b,gold,[x*.8,-.17,k*1.37],[x*.8,.48,k*1.06],.107,.32);
  rod(b,gold,[x*.8,-.16,2.18],[x*.8,-.16,-2.16],.105,.4);
  ring(b,gold,x*.8,.31,-2.16,.46,.1,.32,18).rotation.y=PI/2;
  bead(b,light,x*.8,.31,-2.16,.19,.19,.19,-1);
  bead(b,gold,x,1.78,1.78,.19);
  star(b,i*.84,1,2,.26);
  for(let k=0;k<6;k++)bead(b,k%2?light:fur,x*1.055,.66,1.51-k*.57,.087,.087,.087,-1);
 }
 star(b,0,1.02,2,.52);
 // Stockings and parcels behind Santa, leaving room for his turn to wave.
 present(b,.77,1.27,.91,.82,0x00d297);
 present(b,-.84,1.42,1.04,.87,0x3172ff,0xff577a);
 present(b,-.11,1.32,1.17,.67,0xd42368);
 batch(b);
 const torso=group(g,0,1.23,-.48),coat=group(torso);
 bead(coat,red,0,.7,0,.95,1.02,.82);
 cyl(coat,coal,0,.48,0,.94,.25,.94);
 box(coat,gold,0,.48,.94,.42,.24,.06);
 for(const j of both)bead(coat,coal,j*.48,.02,.77,.35,.33,.46);
 // A warm face, round spectacles, moustache, cheeks and a scalloped beard.
 bead(coat,0xffad85,0,2,0,.84,.83,.8);
 bead(coat,fur,0,1.58,.37,.91,.64,.64);
 for(let i of both){
  bead(coat,fur,.73*i,1.9,.06,.25,.47,.42);
  bead(coat,0xff8364,.47*i,1.89,.615,.26,.14,.14);
  bead(coat,coal,.308*i,2.11,.759,.089,.141,.088);
  bead(coat,fur,.308*i+.022,2.17,.84,.029);
  bead(coat,fur,.314*i,2.33,.695,.25,.084,.112);
  ring(coat,gold,.327*i,2.058,.827,.222,.026,.35,12);
  bead(coat,fur,.23*i,1.652,1,.35,.15,.159).rotation.z=-i*.31;
 }
 for(let j=-2;j<=2;j++)bead(coat,fur,.29*j,1.27+.082*j*j,.696,.315,.417,.37);
 bead(coat,wine,0,1.5,1.074,.192,.15,.044);
 bead(coat,0xff756d,0,1.429,1.11,.124,.064,.028);
 bead(coat,0xff8061,0,1.951,.89,.25,.186,.23);
 cyl(coat,red,0,2.914,0,.92,.99,.28,16).rotation.z=-.17;
 bead(coat,fur,0,2.47,0,1,.232,.89);
 rod(coat,red,[.08,3.23,0],[.874,3,.032],.254);
 bead(coat,fur,.906,2.92,0,.316);
 batch(coat);
 const arm=group(torso,.83,1.12,.06),right=group(torso,-.76,1,.06);
 for(let hand of [arm,right]){
  bead(hand,red,0,0,0,.336);
  cyl(hand,red,0,.493,0,.336,1.012,.265,10);
  cyl(hand,fur,0,1.018,0,.315,.262,.299,10);
  bead(hand,0x008754,0,1.394,0,.328,.436,.286);
  bead(hand,0x008754,-.28,1.312,.08,.174,.21,.148);
  batch(hand)
 }
 return (t,s,finish,reveal)=>{
  const wave=finish?1:Math.max(1-clamp((s-36)/45),clamp(1.4*Math.cos(.918*t)+.38));
  const turn=reveal?(1-reveal.out)*clamp(3.21-reveal.u*2.76,0,2.37):0;
  torso.rotation.set(-.11+.131*wave,PI-wave*3.055+turn,.08*Math.sin(t*3)*wave,'YXZ');
  arm.rotation.set(.12+(1-wave)*1.87,0,-.587-.544*Math.sin(8*t)*wave);
  right.rotation.set(1.89+.27*wave,0,.26)
 }
}
function deer(lead){
 const g=group(),tan=lead?0xdf9554:0xb86a35,cream=0xffdfb0,brown=0x622d20;
 bead(g,tan,0,0,0,.54,.63,1.236);
 bead(g,cream,0,.262,1.033,.19,.274,.26).rotation.x=.42;
 rod(g,tan,[0,-.016,-.77],[0,1.048,-1.174],.399);
 rod(g,red,[0,.47,-.934],[0,.717,-1.02],.445);
 bead(g,gold,0,.366,-1.358,.192);
 cyl(g,gold,0,.207,-1.358,.197,.197,.129,9);
 bead(g,coal,0,.112,-1.358,.055);
 bead(g,tan,0,1.29,-1.283,.586,.647,.684);
 bead(g,cream,0,1.11,-1.803,.418,.315,.52);
 bead(g,lead?0xff1511:coal,0,1.21,-2.228,.25,.225,.211,lead?-1:.2);
 for(let i of both){
  bead(g,fur,.427*i,1.456,-1.635,.143,.178,.121);
  bead(g,coal,.461*i,1.463,-1.694,.124,.156,.107);
  bead(g,fur,.507*i,1.526,-1.751,.043);
  bead(g,0x652515,.422*i,1.715,-1.582,.125,.039,.066).rotation.z=-i*.271;
  bead(g,tan,.623*i,1.655,-1.258,.321,.145,.141).rotation.z=i*.47;
  rod(g,brown,[i*.3,1.523,-1.12],[i*.483,2.296,-.984],.089,.03,7);
  rod(g,brown,[i*.48,2.24,-.984],[i*1,2.52,-.874],.072,.03,7);
  for(let j=0;j<3;j++)rod(g,brown,[i*(.465+.24*j),2.215+j*.13,-.98+j*.05],[i*(.33+.35*j),2.721+j*.103,-.85],.065,.03,6);
  bead(g,0xf6997a,.711*i,1.705,-1.349,.183,.085,.052).rotation.z=i*.47;
  rod(g,wine,[i*.548,0,.364],[i*.548,0,-.84],.081);
  rod(g,wine,[i*.548,0,.364],[i*.246,.648,.316],.081);
  rod(g,wine,[i*.548,0,.364],[i*.24,-.53,.321],.079);
  rod(g,red,[i*.547,0,-.83],[i*.35,.54,-.975],.081);
  bead(g,gold,.555*i,0,-.627,.129);
 }
 rod(g,wine,[-.252,.652,.325],[.252,.652,.325],.083);
 return batch(g)
}
function leg(back){
 const g=group(),x=back?.25:-.24;
 rod(g,0xa45b2a,[0,0,0],[0,-.565,x],.169,.03,7);
 rod(g,0xe19b5e,[0,-.544,x],[0,-1.028,0],.107,.03,7);
 bead(g,coal,0,-1.18,-.038,.143,.179,.204);
 return batch(g)
}
function fly(s,t){
 const f=frame(s),v=f.pos;
 // Look through the bend and fly a smooth chord. Lift clear of both roofs.
 const lift=Math.max(...tunnels.map(([a,b])=>clamp(Math.min(s-a+45,b-s+45)/54)));
 const dx=clamp((Math.min(s,length-s)-10)/55);
 const chord=point(s-31).lerp(point(s+31),.5);
 // Leave enough width on either side for both rows of antlers.
 const offset=chord.clone().sub(v).dot(f.right)*.66+(.21+dx*1.15)*Math.sin(t*1.4)+dx*2.5*Math.sin(.042*s);
 v.addScaledVector(f.right,4.36*Math.tanh(offset/4.36));
 v.y+=4.93+.37*Math.sin(2.3*t)+lift*11;
 return v
}
export function santaFlight(root){
 const rig=group(root),sled=group(rig),wave=sleigh(sled);
 const models=[deer(false),deer(true)],limbs=[leg(false),leg(true)],team=[];
 for(let k=0;k<3;k++)for(let i of both){
  const deer=stamp(rig,models[+(k===2&&i===1)],{x:i*(2.05+.35*k),y:.37,z:-5.1-k*4.05});
  const legs=[];
  for(let j of both)for(let h of both)
   legs.push(stamp(deer,limbs[+(j===1)],{x:h*.26,y:-.338,z:j*.694}));
  team.push({deer,legs,k,i})
 }
 const reins=group(rig);
 for(let i of both){
  rod(reins,gold,[i*.93,.818,-1.62],[i*2.042,.4,-5.28],.052);
  rod(reins,gold,[i*1.34,1.07,-1.84],[i*2.61,.47,-5.16],.055);
  rod(reins,gold,[i*2.61,.47,-5.16],[i*3.29,.47,-13.2],.055);
  rod(reins,gold,[i*2.042,.4,-5.28],[i*2.74,.4,-13.8],.051);
 }
 batch(reins);
 const mote=group();star(mote,0,0,0,.31,light);batch(mote);
 const trail=Array.from({length:34},()=>stamp(root,mote,{x:0,y:0,z:0}));
 return (t,rival,reveal,player,ceremony)=>{
  rig.visible=!!rival;
  if(!rival){trail.forEach(q=>q.visible=false);return}
  const s=rival.s;
  const gap=separation(player,s);
  // Swoop beside a challenger, then climb over the chase camera if passed.
  const u=clamp((14-gap)/7),v=clamp((7-gap)/11),w=clamp((gap+52)/18);
  const lift=reveal?0:(-1.18*u*u*(3-2*u)+14.55*v*v*(3-2*v))*w*w*(3-2*w);
  rig.position.copy(fly(s,t));rig.position.y+=ceremony?Math.max(lift,9*clamp(ceremony)) : lift;
  const dir=fly(s+9,t).sub(fly(s-8,t));
  const yaw=Math.atan2(-dir.x,-dir.z);
  rig.rotation.set(Math.atan2(dir.y,17)+.022*Math.sin(4.38*t),yaw,.074*Math.sin(2*t),'YXZ');
  wave(t,s,rival.finish,reveal);
  team.forEach(({deer,legs,k,i})=>{
   const a=7.65*t-k*1.432+i*1.063;
   deer.position.y=.47+.248*Math.sin(a);
   deer.rotation.x=.136*Math.cos(a);
   legs.forEach((q,j)=>q.rotation.x=(j>1?-1:1)*(.544+.568*Math.sin(a+j*.77)))
  });
  trail.forEach((q,j)=>{
   const u=(t*1.27+j*.618)%1;
   q.visible=!ceremony&&(gap>u*16||gap< -25);
   if(!q.visible)return;
   q.position.copy(fly(s-2-u*16,t-u*.67)).addScaledVector(frame(s).right,(j%2?1:-1)*(1+2*u*Math.sin(10*j)));
   q.position.y+=lift-u*(1.56+Math.sin(j*5))-Math.cos(4*j)*.43;
   q.rotation.set(0,yaw,8*u+j,'YXZ');q.scale.setScalar(.86-u*.815)
  });
 }
}
