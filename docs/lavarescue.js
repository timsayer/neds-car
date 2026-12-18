import {group,box,ball,cyl,batch,shade,PI,TAU,clamp} from './render.js';
import {frame,along,pose} from './track.js';
import {escapes,runnerAt} from './volcano.js';
const {sin,cos}=Math;
const sides=[-1,1],steel=0x3b3d57,iron=0x172239,snow=0xfffde3,cyan=0x38ffef,aqua=0x05869c,yellow=0xffce2a;
// A pair of runners at each evacuation gate. Each has a separate head,
// pack, shoulders, hips, elbows, knees and ankles. The leg solve follows a
// ground-relative stride while the upper body leans into the run.
function costume(k){
 const skin=[0xf7b588,0xa55f42,0xd48256,0x844535][k],coat=[0x14c9cb,0xfd782e,0x3674ec,0xbc3979][k];
 const fabric=[0x272540,0x3e2643,0x1f334c,0x2f2b48][k];
 const hat=k%2?yellow:cyan,hair=[0x562e25,0x251c27,0x70382b,0x32222b][k];
 const head=group(),chest=group(),arm=group(),forearm=group(),thigh=group(),leg=group(),boot=group();
 ball(head,skin,0,0,0,.265,.29,.249,0,10);
 ball(head,hair,0,.057,-.097,.283,.26,.217,0,8);
 for(const side of sides){
  ball(head,skin,.255*side,-.014,.024,.058,.074,.05,0,6);
  ball(head,snow,.094*side,.011,.216,.067,.079,.039,0,7);
  ball(head,iron,.094*side,.018,.248,.035,.055,.019,0,7);
  box(head,hair,.106*side,.099,.217,.12,.026,.03).rotation.z=side*.24
 }
 ball(head,0x541c26,0,-.122,.219,.053,.063,.018,0,7);
 ball(head,skin,0,-.055,.246,.043,.031,.04,0,7);
 if(k%2){
  ball(head,hair,0,.099,-.33,.11,.125,.208,.01,7);
  ball(head,hair,0,.013,-.457,.103,.181,.13,.01,7)
 }
 ball(head,hat,0,.182,-.011,.291,.167,.282,.04,8);
 cyl(head,hat,0,.157,.065,.308,.047,.302,10);
 box(head,iron,0,.226,.251,.138,.091,.053);
 box(head,snow,0,.231,.284,.107,.062,.034,0,-1);
 cyl(chest,coat,0,.31,0,.262,.616,.305,8).scale.z*=.76;
 cyl(chest,snow,0,.18,.002,.279,.063,.285,8).scale.z*=.78;
 box(chest,iron,0,.31,.216,.034,.568,.035);
 box(chest,fabric,0,.351,-.261,.427,.516,.244);
 box(chest,hat,0,.35,-.37,.391,.355,.069);
 cyl(chest,fabric,0,.637,0,.23,.105,.22,8);
 for(const side of sides){
  box(chest,iron,.161*side,.406,.175,.084,.416,.078);
  box(chest,yellow,.161*side,.404,.221,.06,.106,.018,0,-1)
 }
 ball(arm,coat,0,-.018,0,.127,.145,.133,.02,7);
 cyl(arm,coat,0,-.163,0,.102,.312,.127,7);
 cyl(arm,snow,0,-.201,0,.111,.055,.117,7);
 ball(forearm,coat,0,0,0,.11,.094,.106,.02,7);
 cyl(forearm,coat,0,-.137,0,.082,.281,.104,7);
 ball(forearm,skin,0,-.346,0,.099,.123,.106,.01,7);
 cyl(thigh,fabric,0,-.209,0,.114,.451,.156,8);
 ball(leg,fabric,0,.0,0,.117,.117,.117,.0,7);
 cyl(leg,fabric,0,-.197,0,.077,.41,.116,7);
 cyl(leg,hat,0,-.288,0,.092,.054,.096,7);
 ball(boot,iron,0,.008,.071,.114,.111,.212,.02,7);
 box(boot,snow,0,-.067,.067,.211,.057,.359);
 return [head,chest,arm,forearm,thigh,leg,boot].map(g=>batch(g).data)
}
function hiker(root,parts,i,k){
 const g=group(root),hips=group(g);
 g.moving=true;g.scale.setScalar(k?1.08:1.17);
 const joint=(parent,p,x,y)=>{
  const a=group(parent,x,y,0);a.data=parts[p];a.moving=true;a.range=135;return a
 };
 const chest=joint(hips,1,0,0),head=joint(chest,0,0,.917);
 const legs=sides.map(side=>{
  const arm=joint(chest,2,side*.346,.524),elbow=joint(arm,3,0,-.309);
  const thigh=joint(hips,4,side*.146,0),knee=joint(thigh,5,0,-.438),boot=joint(knee,6,0,-.429);
  return {arm,elbow,thigh,knee,boot,side}
 });
 const shadow=group(g);shade(shadow,0,.049,0,.52,.71,.63);batch(shadow);shadow.moving=true;
 const [a,b]=escapes[i];
 return (q,t)=>{
  if(!(g.visible=q.s>a-154&&q.s<b+154))return;
  const {s,x,side,verge}=runnerAt(i,k,t),d=s-q.s;
  const phi=(t*(k?1.57:1.46)+i*.143+k*.22)*TAU;
  // Step past a yielding kart. This is visual clearance only. Detection
  // stays on the same timed line for every player sharing the race.
  const step=clamp((6-Math.abs(d))/4)*clamp((2.75-Math.abs(x-q.x))/1.77);
  const dz=s-a<b-s?1:-1;
  pose(g,frame(s),x+step*side*2.18,.06);
  g.rotateY(side*dz*.78*sin(PI*verge)+side*.37*step);
  const y=.86-.038*cos(phi*2);
  hips.position.y=y;
  chest.rotation.set(.19+.045*sin(phi*2),.19*sin(phi),.056*cos(phi));
  head.rotation.set(-.13+.06*cos(phi*2),-.22*sin(phi),-.053*cos(phi));
  for(const {arm,elbow,thigh,knee,boot,side} of legs){
   const u=phi+(side<0?PI:0);
   arm.rotation.set(.49-.78*sin(u),0,side*(.201+.105*cos(u)));
   elbow.rotation.x=-1.32+.23*sin(u);
   const z=-.482*sin(u),rise=Math.max(0,-cos(u));
   const h=y-.11-rise*.407;
   const flex=Math.acos(clamp(Math.hypot(z,h)/.867));
   thigh.rotation.x=-Math.atan2(z,h)-flex;
   knee.rotation.x=2*flex;
   boot.rotation.x=-thigh.rotation.x-knee.rotation.x+.77*rise
  }
 }
}
function rescueGate(root,s,k,exit){
 const g=along(root,s,11.74*k),board=group(g,-1.53*k,0,0);
 board.rotateY(-k*.54);
 box(board,iron,0,1.8,0,.28,4,.31);
 box(board,iron,0,3.87,0,2.86,2.86,.29);
 box(board,aqua,0,3.87,.14,2.54,2.54,.14);
 box(board,snow,0,3.87,.23,1.78,.56,.12,0,-1);
 box(board,snow,0,3.87,.23,.56,1.78,.12,0,-1);
 box(board,cyan,0,5.31,0,2.96,.19,.35,0,-1);
 box(g,steel,1.8*k,-.23,0,6.8,.48,9.6);
 for(const j of sides)for(const d of sides){
  box(g,iron,2.1*k+j*2,1.94,d*3.38,.22,3.8,.22);
  box(g,cyan,2.1*k+j*2,2.23,d*3.38,.26,.17,.26,0,-1)
 }
 for(const j of sides){
  box(g,j>0?0x238896:0x12b9b0,2.1*k+j*1.29,4.2,0,2.86,.37,7.94).rotation.z=-j*.38;
  box(g,snow,2.1*k+j*2.61,3.66,0,.22,.3,7.97)
 }
 box(g,iron,4.24*k,1.87,0,.28,3.83,7);
 if(exit)for(let i=0;i<3;i++){
  box(g,0xce6729,3.21*k,.55,2.5-i*1.42,1.15,1.1,1.33);
  box(g,snow,3.21*k,.71,2.5-i*1.42,1.2,.1,1.36)
 }
 batch(g).range=225
}
export function rescue(root){
 const parts=[0,1,2,3].map(costume);
 const people=[];
 escapes.forEach(([a,b,side],i)=>{
  rescueGate(root,a,side,true);rescueGate(root,b,side,false);
  for(let k=0;k<2;k++)people.push(hiker(root,parts[(i*2+k)%4],i,k))
 });
 return q=>{for(const run of people)run(q,q.railTime)}
}
