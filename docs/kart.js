import {T,V,PI,TAU,group,box,ball,cyl,ring,rod,mesh,shade,batch,faces} from './render.js';
import {portrait} from './drivers.js';
import {rescue} from './rescue.js';
import {sport} from './heritage.js';
import {motorbike} from './fleet.js';
import {paint,trimDesign} from './courses.js';
import {peak} from './track.js';
import {lakeGap} from './nedpath.js';
const ruby=0xef1931,red=0xff3026,amber=0xffb213,cream=0xfff6da,snow=0xffffff,ink=0x10162b,tyre=0x20243a,rim=0xc8dced,steel=0x566481,sea=0x00b8bf,teal=0x00778e,blue=0x172e58,orange=0xff8016;
const both=[-1,1];
function badge(p,x,y,z,r,side=1,num=8){
 let q=group(p,x,y,z);q.rotation.y=side===1?0:PI;
 cyl(q,blue,0,0,0,r,.018,r,40).rotation.x=PI/2;
 ring(q,snow,0,0,.011,r*.94,r*.055);
 const pattern=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg','abfgcd'][num];
 for(let i=0;i<7;i++)if(pattern.includes('abcdefg'[i])){
  const [x,y]=[[0,.56],[.333,.28],[.333,-.28],[0,-.56],[-.333,-.28],[-.333,.28],[0,0]][i];
  box(q,snow,x*r,y*r,.025,(x?.149:.739)*r,(x?.593:.149)*r,.018,.005)
 }
 return q;
}
export function wheel(p,s,front,style,light,x=front?.83:.84,z=front?-.87:.83,radius=front?.355:.397,wide=front?.36:.46){
 const count=style?[6,5,10][style[4]]:6;
 const rim=style?[0xdbedff,0x41435b,0xffae12,0x0ff6d3][style[5]]:0xc8dced;
 const pivot=group(p,x*s,radius,z);
 const spin=group(pivot),q=group(spin);q.rotation.z=-s*PI/2;
 const profile=[[.3,-1],[.72,-1],[.89,-.95],[.97,-.8],[1,-.62],[1,-.36],[.978,-.32],[.978,-.28],[1,-.24],[1,.24],[.978,.28],[.978,.32],[1,.36],[1,.62],[.985,.76],[.94,.9],[.85,.985],[.70,1.02],[.57,1.01],[.52,.96],[.52,.82],[.3,.82]];
 mesh(q,new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(radius*a,wide*.5*b)),light?15:36),tyre,0,0,0,.058);
 cyl(q,ink,0,0,0,radius*.6,wide*.91,radius*.6,32);
 for(let [rad,t,y,c] of [[.79,style?.[6]===1?.044:.009,1.01,style?.[6]===1?snow:amber],[.59,.018,1.01,rim],[.5,.018,1,steel],[.18,.016,1.06,amber]]){
  ring(q,c,0,wide*.5*y,0,radius*rad,t,.22).rotation.x=PI/2;
 }
 if(style?.[6]===2)for(let i=0;i<18;i++){
  const p=group(q);p.rotation.y=TAU*i/18;
  box(p,ink,0,0,radius,.072,wide*.81,.042)
 }
 for(let i=0;i<count;i++){
  const a=group(q);a.rotation.y=i*TAU/count;
  box(a,rim,0,wide*.502,radius*.31,.043,.029,radius*.43,.009,.19).rotation.y=.23;
  
 }
 cyl(q,red,0,wide*.52,0,.06,.04,.06,12,.25);
 cyl(q,cream,0,wide*.59,0,.026,.02,.026,6);
 batch(spin);return {spin,pivot,radius,front};
}
function pilot(p){
 const head=group(p,0,1.51,.16),shell=group(head);
 // Open face racing helmet with a centre stripe and an inset rubber trim.
 ball(shell,teal,0,-.02,.018,.625,.582,.604,.22,36);
 ball(shell,sea,0,.024,.024,.621,.585,.612,.3,36);
 ball(shell,cream,0,.024,.024,.154,.59,.618,.18,36);
 ball(shell,ink,0,-.049,-.179,.595,.485,.52,.08,36);
 ball(shell,orange,0,-.035,-.244,.548,.45,.499,.015,36);
 ball(shell,0xff9c25,0,-.08,-.284,.505,.398,.476,.01,32);
 ball(shell,cream,0,-.239,-.451,.438,.216,.31,.024,32);
 for(let s of both){
  // Swept, rounded fox ears and their pale tips.
  let ear=group(head,.397*s,.376,-.042);ear.rotation.z=-s*.43;ear.rotation.x=-.09;
  const levels=[[0,.21,.151],[.085,.205,.145],[.255,.112,.085],[.39,.034,.034],[.406,0,0]];
  for(let j=0;j<levels.length-1;j++){
   let v=[],ix=[];
   for(let l of [j,j+1])for(let i=0;i<16;i++){
    let [y,w,d]=levels[l],a=TAU*i/16;v.push([w*Math.sin(a),y,d*Math.cos(a)]);
    if(l===j){let k=(i+1)%16;ix.push(i,k,i+16,i+16,k,k+16)}
   }
   faces(ear,j>=2?0x382339:orange,v,ix,.01);
  }
  ball(ear,0xffbc8f,0,.135,-.116,.115,.185,.034,.01).rotation.x=.36;
  ball(shell,cream,.308*s,-.206,-.508,.218,.158,.172,.014,22).rotation.z=s*.40;
  ball(shell,0xff9661,.36*s,-.165,-.672,.073,.027,.012,.03).rotation.y=-s*.22;
  let eye=group(shell,.219*s,.004,-.70);eye.rotation.y=-s*.315;
  ball(eye,0x351c31,0,0,0,.079,.125,.052,.09,24);
  ball(eye,0x6a3321,0,-.051,-.021,.06,.053,.027,.01);
  ball(eye,ink,0,.011,-.022,.065,.094,.042,.15,20);
  ball(eye,snow,.018,.055,-.06,.026,.033,.012,0);
  ball(eye,cream,-.021,-.042,-.062,.011,.011,.006,0);
  ball(shell,0x522531,.229*s,.175,-.639,.081,.023,.023).rotation.z=-s*.15;
  ball(shell,cream,.111*s,-.206,-.695,.158,.102,.111,.01,24);
  cyl(shell,blue,s*.605,-.055,.013,.17,.063,.17,32,.18).rotation.z=PI/2;
  cyl(shell,rim,s*.641,-.055,.013,.135,.022,.135,32,.21).rotation.z=PI/2;
  cyl(shell,amber,s*.658,-.055,.013,.09,.025,.09,24,.2).rotation.z=PI/2;
  cyl(shell,ink,s*.672,-.055,.013,.043,.026,.043,6).rotation.z=PI/2;
 }
 ball(shell,0x471e2b,0,-.285,-.743,.141,.083,.026,.01,24);
 ball(shell,0xff565f,0,-.322,-.759,.074,.031,.018);
 ball(shell,ink,0,-.149,-.802,.093,.061,.058,.32,24);
 ball(shell,0x565572,.019,-.128,-.851,.036,.012,.009);
 // Peak, piping, and the rear helmet decal
 ball(shell,teal,0,.282,-.362,.579,.091,.416,.17,36);
 ball(shell,sea,0,.31,-.346,.574,.087,.418,.28,36);
 ball(shell,cream,0,.324,-.338,.132,.084,.428,.12,28);
 badge(shell,0,.032,.641,.195);
 for(let s of both){
  let r=group(shell,s*.341,.018,.528);r.rotation.y=s*.59;
  for(let j=0;j<3;j++)box(r,cream,s*j*.046,0,-.02*j,.027,.111-j*.014,.024,.01).rotation.z=-.36;
 }
 batch(head);return head;
}
export function steering(p,suit=sea,num=8){
 let column=group(p,0,.977,-.51);column.rotation.x=-.36;
 let wheel=group(column);
 ring(wheel,ink,0,0,0,.324,.043,.07,44);
 for(let angle of [PI/2,-PI/2,PI]){
  let arm=group(wheel);arm.rotation.z=angle;
  box(arm,steel,0,.185,0,.08,.26,.041,.015,.28);
  box(arm,ink,0,.185,.024,.024,.117,.012,.006);
 }
 cyl(wheel,blue,0,0,0,.116,.085,.116,32).rotation.x=PI/2;
 ring(wheel,rim,0,0,.048,.096,.01,.25);
 badge(wheel,0,0,.05,.084,1,num);
 box(wheel,amber,0,.324,0,.055,.09,.091,.018);
 for(let s of both){
  cyl(wheel,s<0?red:sea,s*.17,0,.03,.032,.03,.032,14,.28).rotation.x=PI/2;
  const hand=group(wheel,.32*s,.014,0);
  ball(hand,blue,0,0,0,.104,.12,.118,.08);
  ball(hand,cream,0,.012,-.031,.102,.116,.104);
  ball(hand,cream,-s*.064,.01,.055,.059,.077,.063);
  for(let j=-1;j<=1;j++)ball(hand,snow,-s*.038,.008+j*.05,-.088,.06,.029,.049);
  cyl(hand,suit,0,-.036,.092,.082,.08,.092,18).rotation.x=1.2;
 }
 batch(wheel);return wheel;
}
// Keep both wrists on the wheel even at full lock. Endpoints are in
// seat coordinates, independent of suspension, driver height and roll.
function carArms(driver,wheel,suit){
 const up=V(0,1,0),offset=V(),column=wheel.parent;
 const arms=both.map(s=>{
  const q=group(driver,s*.438,.769,-.122);
  cyl(q,suit,0,.49,0,.091,.98,.085,12);
  cyl(q,snow,0,.741,0,.092,.097,.092,12);
  return batch(q)
 });
 return ()=>{
  for(let i=0;i<arms.length;i++){
   const arm=arms[i];
   offset.set(both[i]*.32,-.022,.092).applyQuaternion(wheel.quaternion)
    .applyQuaternion(column.quaternion).add(column.position).sub(arm.position);
   arm.scale.y=offset.length();
   arm.quaternion.setFromUnitVectors(up,offset.normalize())
  }
 }
}
function kartBody({body,style,light,red,ruby,cream,lampColour,chassis,parts,shadow}){
 box(body,ink,0,.248,0,1.32,.2,2.48,.097);
 box(body,red,0,.42,0,1.27,.368,2.51,.176,.32);
 box(body,ruby,0,.512,.365,1.41,.34,1.39,.145,.22);
 box(body,ink,0,.635,.102,1.12,.178,1.31,.088);
 box(body,blue,0,.822,.567,1.01,.686,.263,.127).rotation.x=.17;
 // Sloping bonnet with twin pinstripes.
 let bonnet=group(body,0,.619,-.935);bonnet.rotation.x=-.245;
 box(bonnet,red,0,0,0,.934,.411,1.043,.184,.38);
 box(bonnet,cream,0,.006,-.007,.271,.424,1.045,.124,.23);
 for(let s of both)box(bonnet,amber,s*.192,.205,-.01,.035,.012,.75,.005,.14);
 badge(bonnet,0,.225,-.115,.211,1,style?.[11]).rotation.x=-PI/2;
 box(body,ink,0,.196,-1.392,1.954,.182,.362,.088,.08);
 box(body,ruby,0,.309,-1.387,1.937,.191,.362,.082,.34);
 box(body,red,0,.386,-1.4,1.877,.092,.306,.046,.41);
 box(body,ink,0,.31,-1.553,.925,.181,.104,.049);
 for(let i=-3;i<=3;i++)box(body,0x424865,i*.106,.307,-1.609,.034,.116,.016,.008).rotation.z=-.29;
 for(let s of both){
  for(let front of [true,false]){
   let wh=wheel(chassis,s,front,style,light);parts.push(wh);
   let {x,z}=wh.pivot.position;
   rod(body,steel,[0,.336,z],[x,.336,z],.069);
   shade(shadow,x,.032,z,.37,.48,.74,.39);
  }
  let side=group(body,.747*s,.425,-.015);
  box(side,ink,0,-.155,0,.484,.164,.949,.081);
  box(side,red,0,0,0,.474,.394,.942,.156,.28);
  box(side,amber,0,-.105,0,.488,.041,.878,.02,.16);
  for(let i=0;i<3;i++)box(side,blue,s*.23,.037,.047+i*.086,.024,.14,.041,.011).rotation.x=-.33;
  let lamp=group(body,s*.697,.364,-1.535);
  box(lamp,blue,0,0,0,.38,.153,.103,.05);
  box(lamp,amber,0,0,-.044,.317,.116,.057,.028);
  box(lamp,lampColour,0,.012,-.069,.267,.071,.029,.014,-1);
  if(style?.[1]===1){
   for(const z of [-.87,.83]){
    box(body,red,s*.828,.802,z,.516,.119,.9,.055,.31);
    box(body,cream,s*.985,.85,z,.063,.07,.83,.024)
   }
   cyl(body,ink,s*.225,.666,-1.31,.134,.107,.134,16).rotation.x=PI/2;
   ball(body,lampColour,s*.225,.666,-1.377,.114,.114,.041,-1,12)
  }else if(style?.[1]===2){
   bonnet.scale.x=.737;
   box(body,red,s*.808,.626,-.099,.413,.17,1.04,.078,.28).rotation.y=-s*.39;
   box(body,cream,s*.907,.441,-1.357,.076,.26,.547,.026).rotation.x=.156;
   box(body,ink,s*.685,.21,-1.49,.65,.07,.463,.025)
  }
  // Twin exhaust cans, tail lights and wing pylons
  rod(body,steel,[s*.458,.47,.859],[s*.458,.47,1.37],.126,.31,24);
  ring(body,rim,s*.458,.47,1.377,.111,.023,.31);
  cyl(body,ink,s*.458,.47,1.384,.093,.01,.093,24).rotation.x=PI/2;
  ring(body,0x66263a,s*.458,.47,1.395,.066,.008);
  if(style?.[7]!==2){
  box(body,ink,s*.478,.809,1.045,.084,.474,.125,.033).rotation.x=.32;
  box(body,amber,s*.86,1.042,1.099,.071,.26,.495,.034,.25).rotation.x=-.14;
  if(style?.[7]===1){
   box(body,ink,s*.7,1.195,1.14,.076,.356,.143,.024);
   box(body,cream,s*.964,1.344,1.189,.08,.24,.45,.03)
  }}
  box(body,ink,s*.467,.691,1.212,.299,.148,.097,.047);
  box(body,style?.[8]?lampColour:0xff3447,s*.467,.691,1.252,.252,.092,.052,.026,-1);
  box(body,0xffaba2,s*.467,.705,1.283,.197,.024,.01);
 }
 if(style?.[7]===1)box(body,red,0,1.355,1.195,1.963,.105,.365,.046).rotation.x=-.17;
 if(style?.[7]!==2){
 box(body,red,0,1.061,1.101,1.731,.135,.423,.065,.34).rotation.x=-.12;
 box(body,cream,0,1.063,1.101,.277,.14,.431,.053,.11).rotation.x=-.12;
 }else box(body,cream,0,.837,1.115,1.319,.093,.33,.045);
 box(body,blue,0,.259,1.207,1.79,.193,.263,.09);
 box(body,ruby,0,.334,1.222,1.754,.11,.266,.053,.2);
 box(body,ruby,0,.597,1.177,.604,.491,.254,.118,.33);
 badge(body,0,.601,1.313,.211,1,style?.[11]);
}
export function makeKart(scene,design,light=false){
 const style=design?trimDesign(design):null;
 const red=style?paint[style[2]]:0xff3026;
 const ruby=((red&0xfefefe)>>1)+((red&0xfcfcfc)>>2);
 const cream=style?[0xfff6da,0x151730,0x00ffff,0xffed14,0xff4064][style[3]]:0xfff6da;
 const sea=style?[0x0b4585,0xe13031,0x0eb993,0xfb5a9f,0x7e3ac9][style[9]]:0x00b8bf;
 const lampColour=style?[0xfffee0,0x7aecff,0xff7bb5][style[8]]:0xfffee0;
 const root=group(scene),chassis=group(root),shadow=group(root),lean=group(chassis),body=group(lean),seat=group(lean),driver=group(seat),parts=[];
 const model=style?.[1]||0,bike=model===5;
 let rig;
 function axle(front,x,z,radius,width){
  for(const s of both){
   parts.push(wheel(chassis,s,front,style,light,x,z,radius,width));
   shade(shadow,s*x,.032,z,width*.9,radius*1.23,.74,.39)
  }
 }
 if(!bike){
  shade(shadow,0,.029,.015,1.4,1.81,.61,.62);
  shade(shadow,-.19,.028,.14,1.46,1.84,.32,.79);
 }
 if(model>=3){
  const build=bike?motorbike:model<=4?rescue:sport;
  rig=build({body,lean,driver,shadow,parts,style,light,red,ruby,cream,sea,lampColour,badge,axle});
  seat.position.set(0,rig?.seatY||0,rig?.seatZ||0)
 }else{
  kartBody({body,style,light,red,ruby,cream,lampColour,chassis,parts,shadow});
 }
 if(!bike){
  ball(driver,style?sea:blue,0,.796,.175,.382,.418,.318);
  ball(driver,ruby,0,1.01,.167,.441,.12,.403,.12);
  for(const s of both){
   rod(driver,sea,[s*.302,.934,.101],[s*.445,.746,-.116],.103);
   ball(driver,style?sea:teal,s*.434,.769,-.118,.116,.11,.125);
  }
 }
 batch(body);batch(driver);
 const avatar=style&&portrait(seat,style,light),head=avatar?.head||pilot(seat),wheelObj=bike?rig.gloves:steering(seat,sea,style?.[11]);
 const followWheel=bike?null:carArms(driver,wheelObj,sea);
 batch(shadow);
 const up=V(0,1,0),inv=new T.Quaternion();
 return {root,head,lean,driver,wheelObj,parts,
 ride(q,f){
  const compression=Math.sin(q.landing*PI/.48)*q.landing/.48;
  // The contact patch follows the road. The suspended chassis moves in
  // world vertical, so it stays above its shadow even on the back of the ramp.
  chassis.position.copy(up).applyQuaternion(inv.copy(root.quaternion).invert()).multiplyScalar(q.air);
  chassis.rotation.x=q.air?Math.atan2(q.vy,Math.max(7,q.speed))*.82-f.pitch:-compression*.062;
  chassis.rotation.z=q.air?q.steer*.045:compression*.034;
  chassis.scale.y=1-.056*compression;
  shadow.visible=!peak||q.s<peak.jumps[0]||q.s>=peak.jumps[0]+lakeGap;
  shadow.scale.set(1+q.air*.042,1,1+q.air*.042)
 },animate(dt,speed,steer,t,home,first){
  head.visible=driver.visible=!first;
  head.rotation.y=home?.39+.035*Math.sin(t*1.6):-steer*.24;
  head.rotation.z=home?-.063+.02*Math.sin(t*2):steer*.105;
  head.position.y=1.51+.009*Math.sin(t*(home?3:9));
  avatar?.update(speed,steer,t,first);
  lean.rotation.z=steer*.043;
  if(!bike){
   wheelObj.rotation.z=-steer*.95;
   if(!first)followWheel()
  }
  rig?.update?.(dt,speed,steer,t,home,first);
  for(let w of parts){
   w.spin.rotation.x-=dt*speed/w.radius;
   if(!bike)w.pivot.rotation.y=w.front?(home?.19:-steer*.34):0;
  }
 }};
}
