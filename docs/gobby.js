// Adapted from the supplied glider and pumpkin poses. The pilot, board,
// hand and thrown object have separate pivots in the rotating flight rig.
import {V,group,ball,rod,cyl,faces,batch,TAU,clamp} from './render.js';
const {sin,cos,sqrt,abs}=Math,both=[-1,1];
const grape=0x762da8,plum=0x441875,light=0x9848cf,ink=0x251731;
const green=0x63c237,leaf=0x289348,brow=0x173826,steel=0x9eb0c6;
const black=0x121328,yellow=0xf4ff55,strap=0x663836;
const ease=t=>clamp(t)**2*(3-2*clamp(t));
function surface(g,c,n,m,point,gloss=.07){
 const v=[],idx=[];
 for(let j=0;j<=m;j++)for(let i=0;i<n;i++){
  v.push(point(i*TAU/n,j));
  if(j<m){
   const a=j*n+i,b=j*n+(i+1)%n;
   idx.push(a,b,b+n,a,b+n,a+n)
  }
 }
 return faces(g,c,v,idx,gloss)
}
function lathe(g,c,rows,n=12,gloss=.07){
 return surface(g,c,n,rows.length-1,(a,j)=>{
  const [y,w,d=w,z=0,x=0]=rows[j];return [x+w*sin(a),y,z+d*cos(a)]
 },gloss)
}
function ell(g,c,x,y,z,w,h,d,spec=.08,n=9){
 return ball(g,c,x,y,z,w,h,d,spec,n)
}
function wire(g,c,r,...list){
 for(let j=1;j<list.length;j++)rod(g,c,list[j-1],list[j],r,-1,5)
}
function board(rig){
 const g=group(rig);
 // Swept wings with facets and twin intakes.
 for(const k of both){
  const rib=[[.21,.19,.19,.49],[.73,.13,.14,.42],[1.56,-.18,.112,.33],[2.15,-.31,.079,.22],[2.47,-.25,.02,.04]];
  for(let j=1;j<rib.length;j++){
   const section=([x,y,h,d])=>[[x*k,y,.07+d-x*.24],[x*k,y+h,-x*.24],[x*k,y-h,-x*.24],[x*k,y,-x*.24-d-.4]];
   const v=[...section(rib[j-1]),...section(rib[j])];
   faces(g,0x645087,v,[0,1,5,0,5,4,1,3,7,1,7,5]);
   faces(g,0x302644,v,[0,4,6,0,6,2,2,6,7,2,7,3]);
   wire(g,0x8a67bf,.018,v[0],v[4])
  }
  const pod=group(g,k*.882,-.09,-.12);
  pod.rotation.z=-k*.25;
  lathe(pod,black,[[-.23,.253,.368],[-.195,.354,.466],[.14,.41,.48],[.176,.32,.41]],8);
  ell(pod,0x72ee41,0,-.083,.448,.238,.052,.024,-1);
  ell(pod,0xb0ff58,0,-.211,0,.257,.056,.3,-1);
  wire(pod,plum,.034,[-.36,.08,.34],[.35,.08,.34])
 }
 lathe(g,plum,[[-.55,.11,.1,.63],[-.16,.59,.68,.135],[.21,.83,.66,-.005],[.3,.53,.52,0],[.31,0,0]],10,.25);
 const nose=[
  [0,.308,1.03],[0,-.647,1.16],[0,.33,.35],
  [.75,.249,.69],[.43,-.33,.62],[.123,-.63,1.04],[.57,.07,-.13]
 ];
 for(const k of both){
  const verts=nose.map(([x,y,z])=>[x*k,y,z]);
  faces(g,0x993fcd,verts,[0,1,5,0,5,4,0,4,3]);
  faces(g,0x63308e,verts,[3,4,6,5,6,4]);
  faces(g,0xbd62ed,verts,[3,6,2,3,2,0]);
  // Backlit, sharply angled headlamps in the owl-shaped nose.
  const lens=[[.197,-.284,1.042],[.235,.053,.986],[.559,.164,.868],[.517,-.078,.856],[.354,-.213,.961]];
  faces(g,yellow,lens.map(([x,y,z])=>[x*k,y,z]),[0,1,4,4,1,2,2,3,4])
 }
 batch(g);
 const jets=[];
 for(const k of both){
  const jet=group(rig,k*.882,-.312,-.132);
  jet.rotation.z=-k*.178;
  cyl(jet,0x68d24b,0,-.137,0,.046,.32,.205,8,-1);
  ell(jet,0xeaff8b,0,-.043,.04,.209,.115,.202,-1);
  batch(jet);jets.push(jet)
 }
 return t=>jets.forEach((j,i)=>j.scale.y=.89+.34*sin(t*19+i))
}
function face(g){
 const w=.835,h=.889,depth=.824;
 const skin=(x,y,r=0)=>[x,y,r+depth*sqrt(Math.max(.001,1-(x/w)**2-(y/h)**2))];
 ell(g,green,0,0,0,w,h,depth,.032,24);
 // Sculpt the hood around the widow's peak from temple to temple.
 const peak=a=>.22+.35*Math.min(1,abs(sin(a)*1.24))-.17*Math.max(0,-cos(a));
 const brim=(a,i)=>{
  const y=peak(a),f=i/10,r=(1-f)*Math.sqrt(1-y*y)+f*.133;
  const h=Math.sin((Math.asin(y)+f*(1.57-Math.asin(y))));
  return [sin(a)*(.9*sqrt(1-h*h)+r*.015),h*.953,.876*cos(a)*sqrt(1-h*h)-.098*f]
 };
 surface(g,grape,36,10,brim);
 surface(g,plum,36,1,(a,j)=>{const [x,y,z]=brim(a,0);return [x*(.97+.03*j),y-.038+.038*j,z*(.937+.063*j)]});
 for(const k of both){
  // Curved cap flaps, stitched in brown thread at the temples.
  lathe(g,plum,[[-.773,.026,.021,.104,k*.793],[-.46,.037,.038,.162,k*.834],[.236,.062,.195,.12,k*.851],[.612,.12,.18,.07,k*.668]],8);
  for(let j=0;j<3;j++){
   const a=.842+j*.114;
   const stitch=(b,u)=>brim(b*k,u).map((v,i)=>v+(i===2?.018:0));
   wire(g,strap,.015,stitch(a-.067,1.18),stitch(a+.048,2.85))
  }
  // Dagger ears, pointed outwards and cupped.
  const shape=[[.644,.05,.026],[.973,.031,.071],[1.286,.148,-.068],[1.07,-.097,.059],[.858,-.231,.047],[.718,-.209,.019],[.946,-.06,-.122]];
  const v=shape.map(([x,y,z])=>[k*x,y,z]);
  faces(g,green,v,[0,1,4,0,4,5,1,2,3,1,3,4,0,6,2,0,5,6,5,4,6,4,3,6,3,2,6],.02);
  faces(g,0x8fa341,[[.835,-.039,.082],[1.134,.064,.036],[.932,-.144,.084]].map(([x,y,z])=>[k*x,y,z]),[0,1,2]);
  // Eyes and eyebrows project onto the round face, preserving their shape
  // as he turns to wind up. A darker upper lid gives a sly expression.
  for(const [c,r,z] of [[leaf,1.15,.011],[0xfff8c3,1,.031]]){
   surface(g,c,20,3,(a,i)=>{
    const q=r*(1-i/3),x=.342+.268*cos(a)*q,y=.019+.139*sin(a)*q+.092*cos(a)*q;
    return skin(k*x,y,z+.043*(1-q*q))
   },-1)
  }
  const centre=skin(.29*k,.014,.068);
  ell(g,0x98551f,...centre,.122,.124,.051,-1,10);
  ell(g,black,centre[0],.014,centre[2]+.028,.098,.11,.042,-1,10);
  ell(g,0xfff8d1,centre[0]-.033,.061,centre[2]+.069,.026,.026,.015,-1,6);
  wire(g,brow,.055,...[[.097,.097],[.219,.162],[.37,.246],[.542,.305],[.633,.295]].map(([x,y])=>skin(k*x,y,.048)))
 }
 ell(g,0x78cd3c,0,-.121,.816,.105,.093,.098,.028,10);
 // Off-centre grin and upper teeth.
 const smile=(colour,u,v,offset)=>{
  const points=[],idx=[];
  for(let j=0;j<=12;j++){
   const x=j/6-1,a=x*.359+.023,y=-.371+.082*x*x+.051*x;
   for(const f of [u,v])points.push(skin(a,y+(1-x*x)*f,offset));
   const p=j*2;if(j)idx.push(p-2,p-1,p,p,p-1,p+1)
  }
  faces(g,colour,points,idx)
 };
 smile(ink,.053,-.081,.024);smile(0xfff7d8,.03,-.017,.045);
 batch(g)
}
function pilot(rig){
 const g=group(rig);
 for(const k of both){
  const shoe=group(g,k*.459,.31,k*.109);
  shoe.rotation.y=k*.25;
  lathe(shoe,plum,[[0,.218,.338,.064],[.078,.25,.35,.09],[.199,.193,.314,.08],[.309,.149,.182,0],[.455,.157,.188]],10);
  lathe(shoe,grape,[[.32,.178,.189],[.438,.218,.214],[.491,.151,.152]],9);
  const knee=[.467*k,.91,.178+k*.106];
  rod(g,green,[k*.47,.704,k*.109],knee,.119,.04,8);
  rod(g,green,knee,[k*.195,1.43,0],.151,.04,8);
  ell(g,steel,knee[0],knee[1],knee[2]+.11,.156,.17,.087,.27,9);
  rod(g,grape,[.33*k,1.161,.068+k*.064],[k*.16,1.488,0],.215,.07,8)
 }
 batch(g);
 const spine=group(rig,0,1.385,0),chest=group(spine);
 lathe(chest,grape,[[-.199,.36,.232],[.06,.314,.256],[.352,.367,.263],[.589,.449,.261],[.729,.448,.215],[.821,.181,.163]],12);
 lathe(chest,strap,[[.043,.349,.267],[.196,.333,.273]]);
 ell(chest,steel,0,.117,.263,.122,.09,.029);
 wire(chest,strap,.07,[.36,.793,.146],[.18,.591,.293],[-.152,.28,.258],[-.41,.011,.037]);
 wire(chest,steel,.026,[.086,.431,.338],[.183,.538,.373]);
 ell(chest,strap,-.421,.063,-.101,.17,.249,.156);
 cyl(chest,green,0,.847,0,.155,.224,.146,9);
 batch(chest);
 const head=group(spine,0,1.51,.036);face(head);
 const arms=both.map(k=>{
  const shoulder=group(spine,k*.377,.651,0),upper=group(shoulder);
  ell(upper,steel,.042*k,0,0,.216,.203,.192,.32,9);
  const elbow=[k*.46,-.324,0];
  rod(upper,green,[k*.075,-.08,0],elbow,.125,.024,9);
  ell(upper,leaf,...elbow,.128,.128,.128,.02,7);
  batch(upper);
  const fore=group(shoulder,...elbow),gauntlet=group(fore);
  rod(gauntlet,plum,[0,0,0],[k*.398,0,0],.12,.053,9);
  rod(gauntlet,grape,[k*.061,0,0],[k*.213,0,0],.148,.065,10);
  ell(gauntlet,0xd6d6ec,k*.162,.01,.139,.031,.031,.027,-1,6);
  batch(gauntlet);
  const hand=group(fore,k*.438,0,0);
  ell(hand,green,0,0,0,.179,.093,.193,.039,8);
  for(let j=-1;j<=1;j++){
   const finger=ell(hand,green,k*.173,.046,j*.109,.143,.054,.061,.025,7);
   finger.rotation.z=k*.41;finger.rotation.y=-k*j*.339
  }
  ell(hand,green,-.025,.083,.153,.067,.147,.062,.025,7).rotation.x=.48;
  batch(hand);
  return {shoulder,fore,hand}
 });
 return {head,spine,arms}
}
function jack(parent){
 const g=group(parent);g.name='Pumpkin';
 // Lobed shell with a glowing cut-out face.
 const vertex=(a,b,pad=0)=>{
  const w=(1+.066*cos(9*a))*cos(b)+pad;
  return [.494*w*sin(a),.421*sin(b),.482*w*cos(a)]
 };
 surface(g,0xff7814,36,10,(a,j)=>vertex(a,-1.58+j*.316),.128);
 cyl(g,0x385d19,0,.437,0,.098,.157,.067,8);
 for(const k of both)ell(g,0xfff75c,.185*k,.078,.443,.121,.108,.055,-1,8);
 const mouth=[[.61,.002],[.51,-.239],[.223,-.404],[0,-.286],[-.244,-.416],[-.495,-.245],[-.608,.016],[-.348,-.119],[0,-.164],[.405,-.12]];
 faces(g,0xfff671,mouth.map(([a,b])=>vertex(a,b,.1)),[0,1,9,1,2,9,2,3,9,9,3,8,3,4,8,8,4,7,7,4,5,7,5,6]);
 batch(g);return g
}
export function goblin(parent){
 const axle=group(parent);axle.name='Glider';
 const rig=group(axle,0,-2.054,0);rig.scale.setScalar(1.12);
 const throttle=board(rig),{head,spine,arms}=pilot(rig),fruit=jack(parent);
 const hand=arms[1].hand,release=V(),landing=V(0,.54,1.57);
 return (t,d,hit)=>{
  const aim=Math.atan2(-parent.position.x,Math.max(7,d+6));
  const a=t*3.05,far=ease((d-38)/50),wind=ease((71-d)/22),toss=ease((48-d)/22),fling=ease((30-d)/20),leave=ease((9-d)/8);
  // Bank in from the skyline, roll once, then let the rider counterlean.
  axle.position.set(far?far*(-5+1.87*sin(t*1.83)):0,3.4+.152*sin(a)+far*(3.71+1.43*cos(a))+(hit?5:2.72*leave),-far*5);
  axle.rotation.set(.069*cos(a),.148*sin(a*.75)+far*.4+aim*.36,TAU*far+.102*sin(a)+.174*sin(2.97*far),'YXZ');
  spine.rotation.set(.088+.127*toss,.305*wind-.682*toss,-.112*sin(a)-.058,'YXZ');
  head.rotation.set(.059+.069*sin(2.64*t),-.246*wind+.64*toss-.09*sin(a)+aim*.67,.105*cos(a*.62),'YXZ');
  const [left,right]=arms;
  left.shoulder.rotation.z=.073+.24*cos(a*.63)-.353*toss;
  left.fore.rotation.set(.14,-.115+.12*sin(a),-.24+.258*cos(a+.8));
  left.hand.rotation.x=1.56+.35*cos(a*1.26);
  right.shoulder.rotation.set(.1,.188-.77*toss,.393+.48*wind-.779*toss);
  right.fore.rotation.set(0,-.32-1.04*toss+.25*wind,.285+.218*wind-.44*toss);
  hand.rotation.z=-right.shoulder.rotation.z-right.fore.rotation.z;
  throttle(t);
  // Track the palm in the rotating glider frame, release in road space,
  // then take a parabolic flight into the clearly marked patch of tarmac.
  hand.localToWorld(release.set(0,.482,0));parent.worldToLocal(release);
  fruit.position.copy(release).lerp(landing,fling);
  fruit.position.y+=4*fling*(1-fling)+abs(sin(a*2))*.139*fling;
  fruit.position.z+=2.43*fling*(1-fling);
  fruit.rotation.set(-TAU*fling,far*.46+.263*cos(a),TAU*far+.15*sin(a));
  fruit.visible=!hit
 }
}
