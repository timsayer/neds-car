// A compact café racer. The steering stem, fork, handlebars, front lamp
// and mudguard share a pivot. Only the tyres and discs turn about the axle.
import {T,PI,TAU,group,box,ball,mesh,shade,batch,rod,ring,cyl,clamp,V} from './render.js';
const both=[-1,1],ink=0x101528,carbon=0x232840,metal=0x69778b,alu=0xc8def3,gold=0xffae18,white=0xfcf9f1;
const axis=V(0,1,0);
function spindle(p,c,x,y,z,r,w,n=20){
 const a=cyl(p,c,x,y,z,r,w,r,n,.23);
 a.rotation.z=PI/2;return a
}
function tyre(parts,pivot,front,radius,width,style,light){
 const spin=group(pivot),rim=[0xdbedff,0x41435b,0xffae12,0x0ff6d3][style[5]];
 const shape=[[.5,-.88],[.72,-1],[.84,-.95],[.933,-.74],[.98,-.44],[.995,-.2],[.986,-.156],[1,-.106],[1,.106],[.986,.156],[.995,.2],[.98,.44],[.933,.74],[.84,.95],[.72,1],[.5,.88],[.5,-.88]];
 const outer=mesh(spin,new T.LatheGeometry(shape.map(([r,x])=>new T.Vector2(r*radius,x*width/2)),light?20:36),carbon,0,0,0,.058);
 outer.rotation.z=PI/2;
 const spokes=[6,5,10][style[4]];
 for(let j=0;j<spokes;j++){
  const a=group(spin);a.rotation.x=j*TAU/spokes;
  box(a,rim,0,radius*.31,.018,width*.65,.244,.041,.009,.19).rotation.x=.2;
 }
 if(style[6]===2)for(let j=0;j<20;j++){
  const a=group(spin);a.rotation.x=j*TAU/20;
  box(a,ink,0,radius-.01,0,width*.78,.029,.058,.009).rotation.y=j%2?.27:-.27
 }
 spindle(spin,ink,0,0,0,.113,width+.025);
 for(const s of both){
  const edge=width*.49*s;
  ring(spin,rim,edge*.91,0,0,radius*.54,.021,.29,24).rotation.y=PI/2;
  ring(spin,style[6]===1?white:gold,edge,0,0,radius*.72,style[6]===1?.04:.009,.14,24).rotation.y=PI/2;
  // Floating brake discs and rotor bolts on both faces.
  spindle(spin,metal,edge,0,0,.173,.024);
  spindle(spin,carbon,edge+s*.015,0,0,.114,.017);
  for(let j=0;j<(light?6:12);j++){
   const a=j*TAU/(light?6:12);
   spindle(spin,ink,edge+.014*s,Math.cos(a)*.142,Math.sin(a)*.142,.015,.008,7)
  }
 }
 batch(spin);
 parts.push({pivot,spin,front,radius})
}
function tyreCover(p,colour,from,to,radius,width){
 const q=group(p);
 for(let j=0;j<9;j++){
  const a=group(q);a.rotation.x=from+(to-from)*(j+.5)/9;
  box(a,colour,0,radius,0,width,.054,radius*Math.abs(to-from)/8,.022,.32)
 }
 return q
}
export function motorbike({body,lean,driver,shadow,parts,style,light,red,ruby,cream,sea,lampColour,badge}){
 const front=group(lean,0,.429,-1.02),rear=group(lean,0,.457,.98),fork=group(front),bars=group(front),gloves=group(front);
 shade(shadow,0,.029,0,.665,1.81,.59,.53);
 shade(shadow,-.22,.028,.18,.74,1.74,.32,.75);
 for(const [pivot,isFront,width] of [[front,true,.31],[rear,false,.398]]){
  tyre(parts,pivot,isFront,pivot.position.y,width,style,light);
  shade(shadow,0,.033,pivot.position.z,width*.84,.55,.78,.42)
 }
 tyreCover(fork,red,-1.13,.81,.503,.394);
 tyreCover(fork,cream,-1.13,.81,.53,.105);
 tyreCover(body,carbon,-.64,1.14,.528,.437).position.copy(rear.position);
 // Trellis and cylinder block sit inside a two-tone lower fairing.
 box(body,ink,0,.519,-.011,.57,.397,.82,.102,.16);
 box(body,ruby,0,.327,-.122,.63,.195,.81,.076,.3).rotation.x=-.125;
 box(body,red,0,.38,-.12,.66,.105,.86,.051,.34).rotation.x=-.121;
 box(body,carbon,0,.569,-.468,.548,.46,.106,.047).rotation.x=.13;
 for(let i=0;i<6;i++)box(body,metal,0,.404+i*.058,-.548+i*.009,.462,.022,.024);
 for(const s of both){
  // Rear swingarm and coil-over.
  rod(body,ink,[s*.205,.583,.256],[s*.241,.457,.98],.083);
  rod(body,metal,[s*.236,.554,.284],[s*.27,.456,.994],.036,.25);
  rod(body,alu,[s*.255,.515,.802],[s*.255,.941,.616],.045,.24);
  for(let j=0;j<6;j++)ring(body,gold,s*.255,.599+j*.047,.774-j*.021,.061,.015,.18,12).rotation.x=1.15;
  spindle(body,metal,.251*s,.457,.98,.081,.126,12);
  spindle(body,gold,.32*s,.457,.98,.043,.021,6);
  for(const [a,b] of [[[.17,-.34],[.22,.31]],[[.22,.31],[.74,-.42]],[[.17,-.34],[.85,-.42]],[[.22,.31],[.85,.69]]]){
   rod(body,red,[s*.257,...a],[s*.257,...b],.046,.2)
  }
  spindle(body,metal,.299*s,.52,.054,.173,.082);
  spindle(body,ink,.343*s,.52,.054,.123,.016);
  spindle(body,alu,.355*s,.52,.054,.061,.014,8);
  box(body,red,s*.298,.728,-.263,.143,.404,.454,.068,.34).rotation.x=.419;
  for(let i=0;i<3;i++)box(body,ink,s*.369,.632+i*.072,-.228-i*.031,.032,.039,.223,.014).rotation.x=.32;
  // Swept exhaust pipes terminate below the tail lamps.
  rod(body,metal,[s*.288,.362,-.378],[s*.382,.252,.155],.055,.27);
  rod(body,alu,[s*.382,.252,.155],[s*.396,.598,1.164],.082,.29);
  rod(body,carbon,[s*.395,.418,.654],[s*.402,.643,1.29],.114,.32,16);
  for(let i=0;i<2;i++)ring(body,alu,s*.402,.463+.178*i,.768+.518*i,.109,.013,.3,16).rotation.x=-.339;
  box(body,ink,s*.383,.377,.199,.277,.066,.123,.028);
  // Telescopic front fork, callipers and steering linkage.
  rod(fork,alu,[s*.228,0,0],[s*.228,.749,.278],.044,.37);
  rod(fork,gold,[s*.228,.361,.136],[s*.228,.791,.294],.065,.3);
  spindle(fork,metal,s*.214,0,0,.083,.116,14);
  spindle(fork,ink,s*.278,0,0,.048,.015,6);
  box(fork,ruby,s*.181,.093,.121,.062,.153,.071,.025).rotation.x=.442;
  ball(fork,gold,s*.319,.623,.054,.057,.057,.076,-1,10);
 }
 // Fuel tank and saddle.
 ball(body,red,0,.898,-.269,.383,.222,.401,.37,light?12:24);
 ball(body,cream,0,.905,-.269,.113,.223,.404,.24,16);
 cyl(body,metal,0,1.119,-.298,.097,.014,.097,16,.24);
 box(body,ink,0,.851,.391,.488,.179,.799,.085,.12).rotation.x=-.078;
 box(body,carbon,0,.938,.478,.439,.04,.583,.018,.08).rotation.x=-.078;
 box(body,ruby,0,.934,.822,.502,.207,.553,.091,.22).rotation.x=-.125;
 box(body,red,0,1.016,.898,.562,.195,.545,.093,.33).rotation.x=-.119;
 box(body,cream,0,1.022,.904,.128,.198,.546,.053,.18).rotation.x=-.119;
 box(body,ink,0,1.014,1.167,.465,.123,.066,.031);
 box(body,0xff1931,0,1.024,1.204,.404,.068,.022,.011,-1);
 rod(body,ink,[0,.918,1.093],[0,.831,1.47],.039);
 badge(body,0,.834,1.481,.147,1,style[11]);
 if(style[7]!==2)for(let i=0;i<=style[7];i++){
  for(const s of both)rod(body,ink,[s*.183,1.062,1.061],[s*.238,1.164+.102*i,1.122],.027);
  box(body,i?cream:red,0,1.18+.102*i,1.126,.767,.052,.235,.024,.41).rotation.x=-.16
 }
 // Circular headlight and cowl. The instrument cluster faces the cockpit.
 const lamp=group(fork,0,.61,.015);lamp.rotation.x=PI/2;
 cyl(lamp,red,0,0,0,.252,.291,.263,24,.3);
 cyl(lamp,alu,0,-.149,0,.233,.039,.233,24,.36);
 cyl(lamp,ink,0,-.172,0,.202,.022,.202,24);
 ball(lamp,lampColour,0,-.172,0,.179,.079,.179,-1,20);
 box(fork,ink,0,.611,-.238,.369,.018,.114);
 box(fork,red,0,.808,.085,.465,.123,.226,.061,.34).rotation.x=.37;
 box(fork,cream,0,.811,.085,.136,.126,.227,.04,.23).rotation.x=.37;
 box(bars,metal,0,.761,.298,.622,.08,.096,.032,.24);
 const gauges=group(bars,0,.806,.264);gauges.rotation.x=-.639;
 for(const s of both){
  cyl(gauges,ink,s*.121,0,0,.116,.109,.116,16).rotation.x=PI/2;
  ring(gauges,alu,s*.121,0,.055,.103,.011,.23,20);
  ball(gauges,0x0e3962,.121*s,0,.054,.09,.09,.01,.24,14);
  for(let i=-3;i<=3;i++)ball(gauges,i<3?0x86feff:0xff5049,.121*s+.071*Math.sin(i*.66),.071*Math.cos(i*.66),.062,.008,.008,.007,-1,6)
 }
 const hands=[],arms=[],needles=[];
 for(const s of both){
  const needle=group(front,s*.121,.85,.321);
  box(needle,0xff5a32,0,.027,0,.012,.081,.01,0,-1);
  batch(needle);needles.push(needle);
  rod(bars,alu,[s*.247,.757,.302],[s*.414,.787,.414],.037,.34);
  spindle(bars,ink,s*.505,.785,.411,.051,.28);
  spindle(bars,gold,s*.643,.785,.411,.05,.034);
  rod(bars,metal,[s*.395,.742,.37],[s*.631,.739,.29],.018);
  rod(bars,metal,[s*.371,.788,.377],[s*.602,.975,.251],.022,.27);
  ball(bars,red,s*.641,.987,.235,.143,.083,.055,.34,12);
  ball(bars,ink,s*.642,.987,.257,.137,.078,.04,.073,12);
  ball(bars,0x75c8ea,s*.642,.987,.272,.12,.064,.032,.35,14);
  ball(gloves,white,s*.505,.786,.418,.118,.09,.102,.08,12);
  for(let j=-1;j<=1;j++)ball(gloves,sea,s*.505+.057*j,.792,.344,.029,.057,.044,.04,8);
  ball(gloves,sea,s*.505,.776,.491,.097,.087,.067,.1,10);
  hands.push(V(s*.505,.776,.491));
  // Bent knees straddle the tank, boots planted on the pegs.
  rod(driver,ink,[s*.182,.792,.129],[s*.389,.535,-.25],.14);
  rod(driver,sea,[s*.389,.535,-.25],[s*.389,.248,.075],.126);
  ball(driver,sea,s*.389,.535,-.25,.139,.14,.147);
  ball(driver,white,s*.394,.536,-.327,.116,.107,.09);
  box(driver,carbon,s*.391,.247,.069,.223,.214,.342,.08);
  box(driver,white,s*.391,.218,.017,.248,.106,.36,.046);
  ball(driver,sea,s*.305,.943,.09,.156,.146,.164);
  rod(driver,sea,[s*.305,.943,.09],[s*.472,.865,-.193],.107);
  ball(driver,ink,s*.472,.865,-.193,.106,.106,.106);
  // These articulated sleeves follow the grips as they turn.
  const joint=group(lean);
  cyl(joint,sea,0,.47,0,.084,.94,.103,12);
  cyl(joint,white,0,.84,0,.092,.115,.09,12);
  arms.push({base:V(s*.472,.865,-.193),joint:batch(joint)})
 }
 ball(driver,sea,0,.879,.166,.346,.295,.267,.09);
 ball(driver,ink,0,.888,.284,.275,.282,.219);
 for(let i=0;i<3;i++)box(driver,i===1?cream:metal,0,.833+i*.066,.499,.321,.035,.023,.009);
 batch(fork);batch(bars);batch(gloves);
 const hand=V(),delta=V(),seatY=.204,seatZ=-.063;
 return {seatY,seatZ,gloves,update(dt,speed,steer,t,home,first){
  // Roll from the contact patch, with milder lean for the helmet camera.
  lean.rotation.z=home?.061:-steer*(first?.154:.376)*clamp(Math.abs(speed)/15);
  front.rotation.y=home?.156:-steer*.231;
  for(let i=0;i<2;i++){
   const {base,joint}=arms[i];
   joint.visible=!first;
   joint.position.set(base.x,base.y+seatY,base.z+seatZ);
   hand.copy(hands[i]).applyQuaternion(front.quaternion).add(front.position);
   delta.subVectors(hand,joint.position);
   joint.scale.y=delta.length();
   joint.quaternion.setFromUnitVectors(axis,delta.normalize());
   needles[i].rotation.set(-.639,0,2.03-4.17*clamp(Math.abs(speed)/(i?43:38))-.053*Math.sin(t*(i?6:10)))
  }
 }}
}
