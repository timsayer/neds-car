import {beats,lunge,threat} from './haunts.js';
import {V,PI,TAU,group,box,ball,cyl,rod,batch,quad,faces,shade,clamp,ring} from './render.js';
import {wheel,steering} from './kart.js';
import {frame,wrap,length,along} from './track.js';
const bone=0xffefcd,pit=0x0b0617,flame=0xff6413,red=0xff1535,cloak=0x271744,violet=0x9949fc,steel=0x8f9eba,iron=0x332a50,fur=0x423657,both=[-1,1];
function fang(p,x,y,z,r,h,c=bone){
 return cyl(p,c,x,y,z,.002,h,r,7,.04)
}
function skull(p,x,y,z,size,eye=flame){
 let q=group(p,x,y,z);q.scale.setScalar(size);
 ball(q,bone,0,.105,0,.46,.436,.388,.12,20);
 box(q,bone,0,-.178,.141,.626,.357,.401,.128,.09);
 for(let s of both){
  ball(q,bone,s*.287,-.084,.223,.136,.101,.127);
  ball(q,pit,s*.185,.032,.329,.164,.147,.069).rotation.z=.31*s;
  ball(q,eye,s*.177,.02,.4,.079,.057,.021,-1,12).rotation.z=s*.29;
  ball(q,0xffdf71,s*.174,.026,.421,.027,.037,.01,-1,10);
  ball(q,bone,s*.187,.164,.356,.197,.053,.066,.02).rotation.z=.36*s;
  ball(q,pit,s*.039,-.116,.369,.034,.072,.03,.01,10).rotation.z=.28*s;
 }
 for(let i=-2;i<=2;i++)box(q,bone,i*.104,-.353,.273,.087,.155-Math.abs(i)*.015,.134,.019,.03);
 return q;
}
function wing(g,s,span,metal=false){
 let q=group(g);q.scale.set(s*span,span,span);
 const v=[[0,0,0],[.22,.51,.03],[.54,.71,.06],[1,.78,.09],[.81,.44,.064],[.78,.07,.14],[.63,.13,.09],[.493,-.15,.077],[.31,.017,.049],[.169,-.238,.02],[.45,.313,-.081]];
 faces(q,metal?0x55318b:0x750b37,v,[0,1,10,1,2,10,2,3,10,3,4,10,4,5,10,5,6,10,6,7,10,7,8,10,8,9,10,9,0,10],.205);
 for(let [a,b] of [[0,1],[1,2],[2,3],[3,4],[4,5],[2,5],[2,7],[1,9]])rod(q,metal&&a<3?flame:iron,v[a],v[b],.021,metal&&a<3?-1:.12,6);
 return q;
}
export function reaperKart(scene){
 let root=group(scene),body=group(root),driver=group(root),head=group(root,0,1.548,.135),parts=[],w=steering(root);
 const purple=0x6e21c8,black=0x1b1737;
 shade(body,0,.035,.03,1.47,1.98,.88,.7);
 box(body,pit,0,.24,0,1.49,.235,2.64,.1);
 box(body,flame,0,.286,0,1.58,.081,2.68,.037,-1);
 box(body,black,0,.467,0,1.49,.377,2.605,.156,.26);
 box(body,purple,0,.54,.613,1.48,.463,1.307,.154,.36);
 box(body,pit,0,.74,.516,1.08,.76,.316,.131,.26);
 box(body,black,0,.68,.124,1.117,.175,1.14,.063);
 let bonnet=group(body,0,.628,-.96);bonnet.rotation.x=-.27;
 box(bonnet,purple,0,0,0,1.04,.45,1.28,.203,.55);
 box(bonnet,black,0,.036,-.015,.498,.437,1.302,.184,.42);
 box(body,iron,0,.307,-1.455,2.044,.245,.381,.106,.36);
 box(body,flame,0,.21,-1.466,2.097,.068,.401,.031,-1);
 box(body,pit,0,.35,-1.633,1.15,.238,.12,.046);
 for(let i=-5;i<=5;i++)fang(body,i*.091,.345,-1.703,.041,.158-.054*Math.cos(i*1.9),steel);
 for(let s of both){
  for(let front of [true,false]){
   let wh=wheel(root,s,front);parts.push(wh);
   let data=wh.spin.data.v;
   for(let i=0;i<data.length;i+=11)if(data[i+6]>210&&data[i+8]<115){data[i+7]=69;data[i+8]=5;data[i+9]=-1}
   const {x,z}=wh.pivot.position;shade(body,x,.033,z,.395,.451,.74);
   rod(body,steel,[0,.323,z],[x,.323,z],.088);
  }
  // Swept lamp housings, exposed pipes and blade-shaped wing ends
  let lamp=group(body,s*.747,.47,-1.543);lamp.rotation.z=.27*s;
  box(lamp,purple,0,0,0,.682,.262,.29,.123,.41);
  box(lamp,pit,0,0,-.12,.611,.189,.123,.06,.3);
  box(lamp,flame,0,0,-.178,.527,.128,.064,.031,-1);
  box(lamp,0xffe292,0,.018,-.213,.429,.048,.014,.006,-1);
  box(bonnet,flame,s*.286,.222,-.032,.034,.022,.912,.01,-1);
  for(let i=0;i<3;i++)box(bonnet,steel,s*.403,.177,-.237+i*.178,.165,.059,.06,.026,.5).rotation.z=-s*.46;
  box(body,purple,s*.836,.451,0,.372,.42,.86,.15,.4);
  for(let j=0;j<3;j++){
   let x=(.77+j*.111)*s;
   rod(body,steel,[x,.531,-.18],[x,.697,.32],.052,.48,12);
   rod(body,clamp(j)?iron:steel,[x,.697,.32],[x,.731,.48],.057,.39,12);
  }
  for(let j=0;j<2;j++){
   let x=(.46+j*.192)*s;
   rod(body,steel,[x,.406,.963],[x,.548,1.48],.096,.46,16);
   ring(body,iron,x,.548,1.48,.087,.017,.26,18);
   ball(body,flame,x,.548,1.487,.067,.067,.012,-1);
  }
  box(body,red,s*.475,.773,1.239,.438,.087,.08,.04,-1).rotation.z=.25*s;
  box(body,black,s*.541,.891,1.114,.094,.62,.128,.042).rotation.x=.23;
  let blade=wing(body,s,1.06,true);blade.position.set(0,1.04,1.185);
  rod(driver,purple,[s*.276,.961,.074],[s*.464,.777,-.13],.123);
  rod(driver,black,[s*.464,.777,-.13],[s*.32,.96,-.417],.116);
  cyl(driver,flame,s*.35,.867,-.314,.113,.045,.113,12,-1).rotation.x=-1.06;
 }
 box(body,black,0,.531,1.233,.793,.585,.253,.089,.28);
 skull(body,0,.578,1.384,.526,red);
 let emblem=skull(bonnet,0,.258,-.048,.399);emblem.rotation.x=-1.571;emblem.rotation.z=PI;emblem.scale.z=.13;
 ball(driver,black,0,.839,.114,.383,.491,.314,.12);
 ball(driver,0xad113d,0,1.056,.105,.446,.138,.46,.12);
 ball(head,cloak,0,0,.024,.638,.651,.632,.2,32);
 ball(head,purple,0,.108,.009,.627,.601,.613,.21,32);
 ball(head,pit,0,-.021,-.175,.592,.57,.593,.15,32);
 let mask=skull(head,0,-.018,-.491,1.116);mask.rotation.y=PI;
 for(let s of both){
  let horn=group(head,s*.421,.393,.026);horn.rotation.z=-s*.57;
  cyl(horn,iron,0,.12,0,.156,.28,.104,12,.3);
  cyl(horn,flame,0,.207,0,.121,.042,.113,12,-1);
  cyl(horn,steel,-.041*s,.415,0,.112,.36,.001,12,.47).rotation.z=s*.26;
  ball(head,flame,s*.197,.027,.609,.154,.046,.025,-1).rotation.z=s*.36;
  for(let i=0;i<3;i++)box(head,steel,s*.212,-.12-i*.067,.591,.16-i*.023,.023,.038,.01,.33).rotation.z=.32*s;
 }
 batch(head);batch(body);batch(driver);
 return {root,head,animate(dt,v,input,t,home,first){
  head.visible=driver.visible=!first;head.rotation.y=home?.42:-input*.31;head.rotation.z=.083*input+.025*Math.sin(t*2.5);
  head.position.y=1.56+.018*Math.sin(t*3.1);
  w.rotation.z=-input*.96;
  for(let k of parts){k.spin.rotation.x-=dt*v/k.radius;if(k.front)k.pivot.rotation.y=home?.17:-input*.32}
 }};
}
function humanoid(kind){
 let base=group(),torso=group(base),arms=[],legs=[],wings=[];
 const skeleton=kind==='bones',vamp=kind==='vampire',monster=kind==='ogre';
 let skin=vamp?0xb2bad2:monster?0x9176a9:0x82af63,coat=vamp?0x270c27:monster?0x492742:0x355e79;
 let h=group(torso,0,2.109,0);h.rotation.z=skeleton?.2:-.126;
 if(skeleton){
  skull(h,0,0,0,.919,0xb2ff1a);
  cyl(torso,bone,0,1.318,0,.062,1.15,.066,7);
  ball(torso,bone,0,.903,0,.291,.173,.179,.03,9);
  for(let i=0;i<5;i++){
   let r=ring(torso,bone,0,1.669-i*.129,0,.361-.024*i,.037,0,10);
   r.rotation.x=PI/2;r.scale.y=.67
  }
 }else{
  box(torso,coat,0,1.334,0,.718,.9,.469,.141,.07);
  ball(h,skin,0,0,0,.383,.462,.361,.06,16);
  ball(h,pit,0,.271,-.062,.407,.257,.345);
  ball(h,pit,0,-.19,.289,.224,.144,.079);
  for(let i=-2;i<=2;i++)fang(h,i*.076,-.153,.364,.041,Math.abs(i)===2?.193:.082);
  for(let s of both){
   ball(h,pit,.169*s,.057,.296,.142,.109,.072).rotation.z=s*.23;
   ball(h,vamp?red:0xc6ff28,.169*s,.05,.369,.065,.045,.011,-1);
   ball(h,skin,.162*s,.146,.343,.165,.048,.049).rotation.z=s*.42;
   ball(h,skin,.356*s,-.018,.019,.102,.144,.078).rotation.z=-s*.536;
   if(monster)cyl(h,bone,.324*s,.377,0,.154,.482,0,9).rotation.z=-s*.52;
   if(vamp){
    let a=wing(base,s,1.76);a.position.set(s*.178,1.534,-.178);batch(a);wings.push(a);
    quad(torso,0xc10a38,[0,1.45,.266],[s*.76,2.15,-.19],[s*.54,1.17,-.4],[s*.673,.225,-.65]);
   }
  }
  if(vamp){
   faces(torso,bone,[[-.244,1.788,.243],[.244,1.788,.243],[0,1.164,.261]],[0,1,2]);
   ball(torso,red,0,1.585,.274,.077,.116,.06,-1);
  }else for(let i=0;i<4;i++)box(torso,0x1c162e,-.18+i*.12,1.311,.239,.045,.386-i*.041,.021).rotation.z=.42;
 }
 for(let s of both){
  let a=group(base,.348*s,1.65,.008),l=group(base,.159*s,.865,0);arms.push(a);legs.push(l);
  let r=skeleton?.048:.129,c=skeleton?bone:skin;
  rod(a,skeleton?bone:coat,[0,0,0],[s*.211,-.468,.043],r*1.14);
  ball(a,c,s*.211,-.476,.041,r*1.45,r*1.45,r*1.45,.04,9);
  rod(a,c,[s*.211,-.468,.043],[s*.116,-.853,.249],r);
  ball(a,c,s*.116,-.884,.26,.116,.128,.065,.03,10);
  for(let i=-1;i<=2;i++){
   let u=s*.116+i*.057;
   rod(a,c,[u,-.918,.299],[u+i*.022,-1.095,.346],.026,0,6);
   rod(a,bone,[u+i*.022,-1.095,.346],[u+i*.029,-1.139,.422],.016,0,5);
  }
  rod(l,skeleton?bone:iron,[0,0,0],[s*.08,-.413,.115],r);
  rod(l,c,[s*.08,-.413,.115],[s*.12,-.805,-.039],r*.85);
  box(l,skeleton?bone:pit,s*.12,-.833,.062,.21,.137,.314,.045);
  batch(l);batch(a);
 }
 batch(torso);
 return {base,pose(t,reach){
  for(let i=0;i<2;i++){
   let f=Math.sin(t*10+i*PI);
   legs[i].rotation.x=f*.55;arms[i].rotation.x=-1.01-f*.39-reach*.71;
   arms[i].rotation.z=(i?1:-1)*(.41+.32*f);
   if(wings[i])wings[i].rotation.y=(i?1:-1)*Math.sin(t*10)*.72;
  }
  torso.rotation.x=.084+reach*.136;
 }};
}
function wolf(){
 let base=group(),g=group(base),feet=[];
 ball(g,fur,0,1.01,.05,.465,.523,1.067,.09,15);
 ball(g,iron,0,1.219,.587,.583,.667,.589,.09,15);
 ball(g,fur,0,1.592,.945,.49,.536,.529);
 ball(g,0x6c597c,0,1.423,1.273,.361,.24,.457);
 ball(g,pit,0,1.49,1.66,.198,.121,.124);
 ball(g,pit,0,1.232,1.404,.328,.18,.302);
 for(let i=-3;i<=3;i++)fang(g,i*.09,1.27,1.65-.023*i*i,.047,Math.abs(i)===2?.241:.093);
 for(let s of both){
  cyl(g,fur,.321*s,2.011,.908,.213,.55,.009,7).rotation.z=-s*.31;
  ball(g,pit,s*.23,1.686,1.356,.17,.116,.095).rotation.z=s*.35;
  ball(g,red,s*.229,1.684,1.437,.119,.054,.03,-1).rotation.z=s*.35;
  ball(g,0xffda52,s*.229,1.684,1.464,.019,.047,.017,-1);
  for(let i=0;i<6;i++)fang(g,s*(.395+i*.025),1.529-i*.105,.936-i*.094,.136,.459,fur).rotation.z=s*.69;
  for(let z of [-.635,.579]){
   let a=group(base,s*.316,1.04,z);feet.push(a);
   ball(a,fur,0,-.193,0,.208,.412,.242,.05,11);
   rod(a,iron,[0,-.373,0],[s*.08,-.892,.09],.115);
   ball(a,pit,s*.081,-.934,.168,.19,.111,.247);
   for(let i=-1;i<2;i++)fang(a,s*.081+i*.091,-.967,.391,.052,.198).rotation.x=-1.31;
   batch(a)
  }
 }
 rod(g,fur,[0,1,-.81],[0,1.42,-1.49],.136);batch(g);
 return {base,pose(t,reach){
  feet.forEach((a,i)=>a.rotation.x=Math.sin(t*17+i*2.51)*.9);
  g.position.y=Math.abs(Math.sin(t*17))*.164+reach*.14;
 }};
}
export function encounters(scene){
 const foes={};
 for(let kind of ['wolf','bones','zombie','vampire','ogre']){
  let actor=foes[kind]=kind==='wolf'?wolf():humanoid(kind);
  scene.add(actor.base);actor.base.visible=false;
 }
 // The gate guardian dives from its perch, then clears the driver's head.
 const guardian=group(scene),face=group(guardian),jaw=group(guardian,0,-.93,.38);
 skull(face,0,0,0,2.49,red);
 for(let side of both){
  let hood=wing(face,side,2.21);hood.position.set(.91*side,-.1,-.41);
  cyl(face,iron,side*.82,1.12,-.12,.32,1.4,0,10,.31).rotation.z=-side*.45;
  for(let j=0;j<3;j++)fang(face,side*(.53+j*.119),-.695,.738-j*.15,.097,.87-j*.16);
 }
 box(jaw,bone,0,-.165,.008,1.417,.23,.573,.113);
 for(let j=-3;j<=3;j++)cyl(jaw,bone,j*.19,.051,.201,.091,.294,.018,7);
 batch(jaw);batch(face);
 // Illuminated tyre stripes and arrows sit on the threatened part of the
 // tarmac. The middle arrow points to the open lane.
 const warning=group(scene);
 for(let end of [-1,1]){
  box(warning,0xff3553,0,0,end*1.56,5.55,.021,.11,0,-1);
  box(warning,0xff8c32,end*2.73,0,0,.085,.021,3.1,0,-1);
 }
 for(let i=-4;i<=4;i++){
  for(let z of [-1,1]){
   let dash=box(warning,0xef3141,i*.56,.01,z*1.20,.27,.021,.55,0,-1);
   dash.rotation.y=.44;
  }
 }
 for(let i of [-1.25,0,1.25])for(let j of [-1,1]){
  let v=box(warning,0xffdb65,i,.02,j*.39,.99,.03,.22,0,-1);
  v.rotation.y=-j*.92;
 }
 batch(warning);
 let cried=false;
 let triggered=-1;
 const shadows={};
 for(let name in foes){
  let sh=group(scene);shade(sh,0,.052,0,name==='wolf'?1.24:.97,name==='wolf'?2.08:.72,.75,.28);batch(sh);shadows[name]=sh
 }
 return function update(t,q,home,first,play,fx){
  for(let m of Object.values(foes))m.base.visible=false;
  for(let sh of Object.values(shadows))sh.visible=false;
  const next=home||q.finish!=null?null:threat(q.s,Math.max(30,q.speed*1.57));
  warning.visible=!!next&&q.struck!==next.gate;
  if(warning.visible){
   const where=frame(next.gate);
   warning.position.copy(where.at(next.x,.086));
   warning.rotation.y=where.yaw+(next.side<0?PI:0);
   warning.scale.x=next.radius/2.75;
  }
  if(q.finish!=null){guardian.visible=false;return}
  let u=(q.s-454)/46;
  guardian.visible=!home&&u>0&&u<1;
  if(!guardian.visible)cried=false;
  else{
   let dive=clamp((u-.18)/.50),rise=clamp((u-.83)/.17);
   let a=frame(492);
   guardian.position.copy(a.at(2.51,5.66-dive*3.68+rise*4.97));
   guardian.rotation.set(.19+.21*rise,a.yaw,.145*Math.sin(t*6));
   jaw.rotation.x=.31+Math.sin(t*21)*.41;jaw.position.y=-1.12-.5*dive;
   if(play&&u>.41&&!cried){cried=true;fx('howl',-.05,.7,.68)}
  }
  if(home||q.s<2){triggered=-1;return}
  for(let [s,kind,side] of beats){
   if(kind==='guardian')continue;
   let runner=kind==='wolf',fly=kind==='vampire',d=q.s-s;
   if(d< -34||d>(runner?51:6))continue;
   let {base,pose}=foes[kind],{u,reach,lead,x}=lunge(d,runner,side);
   if(d> -23&&triggered!==s&&play){triggered=s;fx(runner?'howl':fly?'snarl':'groan',side*.79,.69,kind==='ogre'?.62:runner?.79:1.08)}
   // A wolf races ahead, wheels round, then leaps back towards the driver.
   let turn=clamp((u-.41)*6),jump=runner?Math.sin(PI*clamp((u-.53)*3.1)):Math.sin(PI*clamp((d+11)/12));
   let a=frame(q.s+lead);
   let h=fly?4.85-4.33*reach+Math.sin(t*6)*.279:runner?jump*1.137:-1.35+1.474*clamp((d+28)/9)+jump*.534;
   base.position.copy(a.at(x,h));
   base.rotation.y=a.yaw+(runner?side*(PI*(1-turn)-.25): -side*(.487+reach*.08));
   base.rotation.z=side*reach*.123;
   base.scale.setScalar(runner?1.17:kind==='ogre'?1.52:1.27);base.visible=true;
   let shadow=shadows[kind];shadow.visible=true;shadow.position.copy(a.at(x,0));shadow.rotation.y=a.yaw;
   pose(t,reach);
  }
 };
}
export {skull,wing};
