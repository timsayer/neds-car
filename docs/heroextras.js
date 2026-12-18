// The heroes celebrate two existing pads on opposite harbour bridges.
// An approaching kart sets the phase of each stunt, even at low speed.
import {V,group,batch,ball,box,rod,cyl,ring,faces,shade,PI,TAU,clamp} from './render.js';
import {length,separation,along} from './track.js';
const {sin,cos}=Math, sides=[-1,1],ink=0x121229,white=0xfaffff,teal=0x25eaff,
 green=0x26bf56,lime=0x46d464,pants=0x492790,red=0xe31e25,wine=0x80132a,gold=0xffc332;
const smooth=n=>clamp(n)**2*(3-2*clamp(n));
const orb=(p,c,x,y,z,w,h=w,d=w,n=9,g=.049)=>ball(p,c,x,y,z,w,h,d,g,n);
function loft(p,c,rows,n=14,gloss=.07){
 const v=[],ix=[];
 for(const [i,[y,w,d=w,z=0]] of rows.entries()){
  for(let j=0;j<n;j++){
   const a=TAU*j/n;
   v.push([sin(a)*w,y,cos(a)*d+z]);
   if(i){const a=(i-1)*n+j,b=(i-1)*n+(j+1)%n;ix.push(a,b,b+n,a,b+n,a+n)}
  }
 }
 faces(p,c,v,ix,gloss)
}
function beam(p,r,c){
 const g=group(p);cyl(g,c,0,.5,0,r,1,r,7,-1);batch(g);
 return (a,b)=>{
  g.visible=!!a;if(!a)return;
  const delta=b.clone().sub(a);
  g.position.copy(a);g.scale.y=delta.length();
  g.quaternion.setFromUnitVectors(V(0,1,0),delta.normalize())
 }
}
function padBurst(stage){
 const g=group(stage,1.8,.21,0);
 for(let i=0;i<12;i++){
  const a=i*TAU/12;
  box(g,i%2?white:teal,sin(a),0,cos(a),.32,.105,.074,0,-1).rotation.y=a
 }
 batch(g);
 return (t,phase,on)=>{
  g.visible=on&&phase>0&&phase<1;
  const r=.34+phase*3.28;
  g.scale.set(r,1,r);g.rotation.y=t*2;g.position.y=.17+.27*sin(PI*phase)
 }
}
function hulk(parent){
 const g=group(parent);g.name='Hulk';
 const torso=group(g);
 loft(torso,green,[[-.2,.44],[.24,.64,.54],[.77,1,.59],[1.4,1.38,.63],[1.71,.82,.46],[1.98,.37,.4]]);
 for(const k of sides){
  orb(torso,green,k*.57,1.19,.371,.694,.51,.423,12);
  for(let i=0;i<2;i++)orb(torso,green,k*.236,.31+i*.292,.41,.31,.204,.20);
 }
 orb(torso,pants,0,.05,0,.82,.44,.612,13);
 batch(torso);
 const head=group(g,0,2.28,.42);
 loft(head,green,[[-.8,.08,.1,.145],[-.73,.49,.442,.13],[-.61,.70,.596,.119],[-.23,.835,.679,.05],
  [.21,.883,.748],[.52,.821,.647],[.74,.679,.621],[.88,.021,.1]],20);
 orb(head,lime,0,-.135,.759,.17,.113,.138);
 orb(head,ink,0,.55,-.098,.942,.568,.836,16);
 for(let j=0;j<6;j++){
  const tuft=group(head,-.647+j*.268,.67+.072*sin(j),.599-.251*(j<1||j>4));
  tuft.rotation.set(.74,-.28,-.774+.193*sin(j*2.41));
  cyl(tuft,ink,0,0,0,.013,.78,.253,8);
  orb(tuft,ink,0,.226,0,.25,.218,.23)
 }
 for(const k of sides){
  orb(head,green,k*.83,-.103,-.026,.15,.221,.132);
  const eye=group(head,k*.331,.092,.689);eye.rotation.y=k*.397;
  orb(eye,white,0,0,0,.219,.159,.072,11);
  orb(eye,0x055037,-k*.026,0,.064,.114,.14,.052);
  orb(eye,ink,-k*.026,0,.102,.077,.103,.031);
  orb(eye,white,-k*.026-.032,.055,.131,.031);
  orb(eye,ink,0,.161,.081,.305,.062,.054).rotation.z=k*.305;
  rod(head,ink,[k*.032,-.351,.747],[k*.214,-.346,.727],.027);
  rod(head,ink,[k*.214,-.346,.727],[k*.338,-.282,.681],.023);
  rod(head,ink,[k*.338,-.282,.681],[k*.395,-.22,.64],.02)
 }
 batch(head);
 const limbs=sides.map(k=>{
  const leg=group(g,k*.461,0,0);
  orb(leg,pants,0,-.25,0,.439,.554,.476,11);
  cyl(leg,pants,0,-.506,0,.383,.249,.405,12);
  for(let i=0;i<8;i++){
   const a=TAU*i/8;
   cyl(leg,pants,.337*sin(a),-.605,.337*cos(a),.019,.111+.086*sin(3*a),.192,5)
  }
  orb(leg,green,0,-.641,0,.368,.414,.391);
  batch(leg);
  const shin=group(leg,0,-.684,0);
  orb(shin,green,0,-.293,0,.35,.494,.34);
  orb(shin,green,0,-.702,.135,.394,.281,.562);
  for(let i=0;i<4;i++)orb(shin,lime,k*(i*.177-.268),-.755,.585-i*.041,.113,.122,.177,6);
  batch(shin);
  const arm=group(g,k*1.167,1.348,0);
  orb(arm,green,0,0,0,.526,.543,.543,11);
  orb(arm,green,0,-.432,0,.442,.613,.452,11);batch(arm);
  const fore=group(g);
  orb(fore,green,0,-.516,0,.485,.754,.489,11);batch(fore);
  const fist=group(g);
  orb(fist,green,0,0,0,.245,.38,.388,11);
  for(let j=0;j<4;j++){
   const z=(j-1.5)*.173;
   orb(fist,lime,0,.366,z,.115,j===0?.23:.325,.122,7)
  }
  orb(fist,lime,0,.063,.38,.153,.31,.168).rotation.x=.387;
  batch(fist);return {k,leg,shin,arm,fore,fist}
 });
 const up=V(0,-1,0);
 return (t,x,y,lift,slam,bend)=>{
  g.scale.setScalar(1.16);g.position.set(x,y+1.93-.39*bend,0);
  g.rotation.set(-.173*bend,-.081*x,.151*sin(lift*TAU),'YXZ');
  torso.rotation.x=.044*sin(4*t);
  head.rotation.set(.224+.088*sin(t*4)+.17*bend,-.068*x,.079*sin(3*t));
  for(const {k,leg,shin,arm,fore,fist} of limbs){
   leg.rotation.set(-bend*.704-lift*(.46+k*.49),k*.12,k*(.293+lift*.208));
   shin.rotation.x=bend*1.378+lift*.868;
   const elbow=V(k*(1.855-.31*slam),.833+.11*cos(t*5+k),.36+.472*slam);
   fist.position.set(k*(2.01-1.778*slam),.651+.068*sin(t*4)+.365*slam,1.362+.592*slam);
   fist.rotation.set(.24,-k*.28*(1-slam),k*.361*(1-slam));
   const span=elbow.clone().sub(arm.position),reach=fist.position.clone().sub(elbow);
   arm.scale.y=span.length()/.82;arm.quaternion.setFromUnitVectors(up,span.normalize());
   fore.position.copy(elbow);fore.scale.y=reach.length()/1.21;fore.quaternion.setFromUnitVectors(up,reach.normalize())
  }
 }
}
// Gold face plate built in horizontal rings to keep the flared cheeks and
// helmet brow turning smoothly with the head.
function helmet(p){
 const g=group(p,0,1.653,0);
 loft(g,red,[[-.86,.141,.19,.08],[-.741,.516,.439,.05],[-.416,.81,.685],[.121,.936,.797],
  [.554,.868,.767],[.804,.682,.644],[.967,.346,.397],[1.015,0]],18,.34);
 const rows=[[-.735,.286,.536],[-.602,.493,.655],[-.461,.511,.74],[-.32,.682,.817],
  [-.065,.731,.852],[.3,.768,.86],[.694,.668,.705],[.793,.55,.59]];
 const v=[],ix=[];
 for(const [i,[y,x,z]] of rows.entries())for(let j=0;j<=12;j++){
  const u=j/6-1,k=v.length;
  v.push([x*u,y,z-x*.512*u*u]);
  if(i&&j)ix.push(k-14,k-13,k,k-14,k,k-1)
 }
 faces(g,gold,v,ix,.276);
 for(const k of sides){
  const ear=group(g,k*.915,0,0);
  cyl(ear,wine,0,0,0,.299,.158,.299,10,.34).rotation.z=PI/2;
  cyl(ear,red,k*.061,0,0,.232,.128,.242,10,.32).rotation.z=PI/2;
  const eye=group(g,k*.359,.058,.801);eye.rotation.set(0,k*.441,k*.115,'YXZ');
  for(const [j,c] of [wine,teal,white].entries())
   box(eye,c,0,0,j*.032,.492-j*.069,.203-j*.062,.079,0,-1);
  rod(g,wine,[k*.22,-.441,.733],[k*.364,-.536,.639],.023,0,5);
  rod(g,wine,[k*.48,-.32,.666],[k*.664,-.186,.535],.023,0,5)
 }
 rod(g,wine,[-.23,-.441,.733],[.23,-.441,.733],.028,0,5);
 const ridge=group(g,0,.626,.755);ridge.rotation.x=-.409;
 cyl(ridge,red,0,0,0,.191,.728,.332,9,.24).scale.z=.46;
 const chin=group(g,0,-.689,.461);
 cyl(chin,red,0,-.066,0,.276,.136,.396,9,.139).scale.z=.5;
 return batch(g)
}
function rocket(p,x,y,z){
 const g=group(p,x,y,z);
 cyl(g,teal,0,-.531,0,.016,1.128,.204,8,-1);
 cyl(g,white,0,-.324,.076,.018,.818,.186,8,-1);
 for(const k of sides)cyl(g,white,k*.137,-.615,0,.012,.827,.037,5,-1);
 return batch(g)
}
function ironMan(p){
 const g=group(p),body=group(g);g.name='Iron Man';
 const head=helmet(g);
 cyl(body,wine,0,1,0,.31,.39,.291,11,.13);
 loft(body,red,[[-.26,.29,.253],[-.1,.446,.329],[.265,.417,.342],[.584,.61,.374],[.891,.638,.417],[1.02,.341,.235]],12,.35);
 for(const k of sides){
  orb(body,red,k*.255,.764,.153,.353,.308,.248,11,.26);
  orb(body,gold,k*.431,.301,0,.098,.27,.183,9,.27);
  for(const y of [0,.182,.364]){
   rod(body,wine,[0,y,.346],[k*.394,y+.146,.178],.029,.03,6)
  }
 }
 ring(body,wine,0,.73,.452,.222,.051,.14,12);
 ring(body,teal,0,.73,.462,.181,.035,-1,12);
 orb(body,white,0,.73,.469,.172,.172,.05,11,-1);
 batch(body);
 const limbs=sides.map(k=>{
  const arm=group(g,k*.57,.776,0);
  orb(arm,red,0,0,0,.311,.263,.257,10,.287);
  cyl(arm,gold,0,-.347,0,.149,.518,.202,9,.293);
  orb(arm,wine,0,-.61,0,.164);
  batch(arm);
  const fore=group(arm,0,-.619,0);
  cyl(fore,red,0,-.282,0,.173,.506,.265,10,.242);
  cyl(fore,gold,0,-.481,0,.201,.087,.202,9,.228);
  orb(fore,red,0,-.624,0,.167,.217,.184,10,.292);
  for(let i=0;i<4;i++)orb(fore,red,0,-.808,(i-1.5)*.078,.072,.105,.045,6,.22);
  orb(fore,red,-k*.142,-.628,0,.075,.14,.101);
  orb(fore,teal,0,-.837,.042,.137,.1,.124,9,-1);
  batch(fore);
  const handJet=rocket(fore,0,-.815,0);
  const leg=group(g,k*.254,0,0);
  cyl(leg,gold,0,-.345,0,.18,.564,.242,9,.24);
  orb(leg,red,0,-.127,0,.243,.228,.231,10,.24);batch(leg);
  const boot=group(leg,0,-.594,0);
  orb(boot,red,0,.022,0,.233,.242,.254,9,.205);
  cyl(boot,red,0,-.336,0,.178,.572,.264,9,.225);
  box(boot,gold,0,-.238,.224,.183,.358,.049,0,.13);
  orb(boot,red,0,-.626,.044,.19,.159,.29,9,.209);
  cyl(boot,wine,0,-.724,0,.189,.046,.211,9);
  batch(boot);
  const jet=rocket(boot,0,-.734,0);
  return {k,arm,fore,leg,boot,jet,handJet}
 });
 const flash=beam(p,.082,teal),spark=group(p);
 orb(spark,white,0,0,0,.147,.147,.147,8,-1);
 batch(spark);
 return (t,d,on)=>{
  const dive=smooth((d-42)/39),rise=smooth((11-d)/16),pulse=sin(5.6*t);
  const k=1.045+.183*sin(t*23);
  g.position.set(5.36-.37*pulse+rise*1.42,4.267+.259*sin(t*4.8)+6.84*dive+rise*rise*8,-.75+2*sin(t*3.1));
  g.position.y+=smooth((7-d)/7)*3.1;
  g.rotation.set(.235+rise*.32,-.27+.24*sin(t*3.7),-.189+.19*sin(t*4.1)+dive*TAU,'YXZ');
  g.scale.setScalar(1.403);
  head.rotation.set(.232-.183*rise+.079*pulse,-.158*cos(t*5),.104*cos(t*4));
  for(const {arm,k:side,fore,leg,boot,jet,handJet} of limbs){
   const cast=side<0?smooth((52-d)/18)*smooth((d-5)/9):0;
   arm.rotation.set(.094+.51*pulse+.22*side,.052*side,side*(.421+.183*sin(side+t*3.1)+cast*.412));
   fore.rotation.set(-.31-.264*pulse,0,.116*side);
   leg.rotation.set(side*.367+.15*sin(t*5.3+side),side*.187,side*.176);
   boot.rotation.x=.363+.187*sin(t*5.3+side);
   jet.scale.y=(1.39+rise*.8)*k;
   handJet.scale.y=.54*k;
   handJet.visible=!on||cast<.5;
   if(side<0){
    spark.visible=on&&cast>=.5;
    if(spark.visible){
     const start=V(0,-.861,0);
     for(const part of [fore,arm,g]){part.updateMatrix();start.applyMatrix4(part.matrix)}
     const end=V(1.8+.22*sin(t*8),.23,.21);
     flash(start,end);spark.position.copy(start).lerp(end,(t*4)%1)
    }else flash()
   }
  }
 }
}
function smash(parent){
 const stage=along(parent,length*.22),body=hulk(stage),burst=padBurst(stage);
 stage.moving=true;
 const pulse=group(stage),shadePool=group(stage);
 shade(shadePool,0,.09,0,1.52,.72,.27);
 batch(shadePool);
 for(let j=0;j<12;j++){
  const a=j*TAU/12;
  box(pulse,j%2?white:teal,cos(a),sin(a),0,.318,.071,.061,0,-1).rotation.z=a
 }
 batch(pulse);
 return (t,q,high,on)=>{
  const d=separation(q.s,length*.22);
  stage.visible=d<74&&d>(high?3:-2);
  if(!stage.visible)return;
  const jump=clamp((23-d)/32),lift=4*jump*(1-jump);
  const clap=smooth((37-d)/17)*smooth((d-2)/16);
  const charge=smooth((41-d)/17)*(1-smooth((23-d)/7));
  const x=5.82-11.76*smooth((jump-.115)/.87),y=lift*3.12+8.93*smooth((d-51)/23)+smooth((10-d)/10)*5.94;
  body(t,x,y,lift,clap,charge);
  shadePool.visible=y<2;shadePool.position.x=x;shadePool.scale.setScalar(clamp(1-y/2));
  const phase=smooth((20-d)/12);
  pulse.visible=on&&phase>0&&phase<1;
  pulse.position.set(x,y+3.09,2.37);pulse.scale.setScalar(.79+phase*2.97);
  burst(t,smooth((18-d)/17),on)
 }
}
function flight(parent){
 const stage=along(parent,length*.615),body=ironMan(stage),burst=padBurst(stage);
 stage.moving=true;
 return (t,q,high,on)=>{
  const d=separation(q.s,length*.615);
  stage.visible=d<87&&d>(high?4:0);
  if(!stage.visible)return;
  body(t,d,on);
  burst(t,clamp((36-d)/18),on)
 }
}
export function guestHeroes(root){
 const show=[smash(root),flight(root)];
 return (t,q,high,boosts=true)=>{
  if(q)for(const act of show)act(t,q,high,boosts)
 }
}
