// A four-arm rig for Doc Ock, based on the supplied red-visor design.
// The two lower arms are stilts. The upper pair uncoil into a grab.
import {V,group,ball,cyl,rod,box,batch,faces,TAU,clamp} from './render.js';
import {stamp} from './ribbons.js';

const {sin,cos,max}=Math;
const pair=[-1,1],ivory=0xfff2e9,skin=0xffbd8a,hair=0x431c1b,light=0x753522;
const gold=0xffc313,yellow=0xffdf2e,green=0x0e9e65,deep=0x066352;
const dark=0x22263f,silver=0xb8cadd,satin=0x6e82a3,led=0xffff45;
const up=V(0,1,0),forward=V(0,0,1);
const ease=t=>clamp(t)**2*(3-2*clamp(t));

// Custom profiles for the cheeks, suit and swept fringe. Each row describes
// a ring with variable centre, radius and depth, ordered from bottom up.
function profile(p,paint,rows,n=14,gloss=.065){
 const vertices=[],idx=[];
 for(let j=0;j<rows.length;j++){
  const [y,w,d=w,x=0,z=0]=rows[j];
  for(let i=0;i<n;i++){
   const a=TAU*i/n;
   vertices.push([x+w*sin(a),y,z+d*cos(a)]);
   if(j){
    const k=(j-1)*n+i,l=(j-1)*n+(i+1)%n;
    idx.push(k,l,l+n,k,l+n,k+n)
   }
  }
 }
 return faces(p,paint,vertices,idx,gloss)
}
function line(p,colour,path,w=.017,g=-1,n=5){
 for(let i=1;i<path.length;i++)rod(p,colour,path[i-1],path[i],w,g,n)
}
function head(p){
 profile(p,skin,[[-.75,.04,.08,0,.11],[-.68,.34,.41,0,.09],[-.53,.57,.58,0,.065],
  [-.31,.754,.704,0,.03],[.04,.829,.779],[.41,.793,.714],[.68,.59,.55],[.8,.04]],24);
 // Smirk, upturned nose and a painted lower lip.
 line(p,0x9b3937,[[-.237,-.438,.662],[-.105,-.46,.68],[.053,-.455,.685],[.178,-.426,.683],[.28,-.36,.65]],.025);
 line(p,ivory,[[-.112,-.438,.699],[.04,-.432,.70],[.17,-.416,.688]],.013);
 ball(p,skin,0,-.28,.736,.088,.061,.104,.05,8);
 for(const k of pair){
  ball(p,skin,k*.787,-.17,.093,.128,.17,.11,.08,9);
  ball(p,gold,k*.856,-.3,.142,.054,.062,.053,.23,8)
 }
 // A single wraparound red visor with a raised silver rim. Tinted eyes
 // and the highlight streaks are on the same curved surface as the lens.
 const at=(x,y,extra)=>[x,y,.891-.47*x*x-.11*y*y+extra];
 const yOf=(x,top)=>top?.352+.072*(1-x*x)-.053*x*x:-.277+.085*Math.exp(-x*x*27)+.103*x*x;
 function pane(width,h,offset,shade,gloss){
  const verts=[],col=[],idx=[];
  for(let j=0;j<=4;j++)for(let i=0;i<=22;i++){
   const x=(i/11-1)*(width-.047*((j-2)/2)**4);
   const y=(yOf(x,false)*(1-j/4)+yOf(x,true)*j/4-.055)*h+.055;
   verts.push(at(x,y,offset));col.push(Array.isArray(shade)?shade[j]:shade);
   const a=j*23+i;
   if(j<4&&i<22)idx.push(a,a+1,a+24,a,a+24,a+23)
  }
  faces(p,col,verts,idx,gloss)
 }
 pane(.926,1.22,.003,dark,.07);pane(.918,1.18,.017,silver,.1);
 pane(.879,1.044,.034,0x910825,-1);pane(.853,.97,.047,[0xff6760,0xef2341,0xe11430,0xde1025,0x850d24],-1);
 for(const k of pair){
  box(p,satin,.82*k,.064,.358,.14,.44,.556);
  box(p,led,.9*k,.06,.38,.058,.126,.187,0,-1);
  const spot=(c,x,y,a,w,h,z)=>{const g=ball(p,c,...at(k*x,y,z),w,h,.031,-1,11);g.rotation.set(0,k*x*.92,k*a,'YXZ')};
  spot(0x5d0a1f,.385,.018,.27,.235,.147,.06);
  spot(0xff9f93,.38,.01,.29,.21,.12,.074);
  spot(0x6a1322,.335,.022,0,.099,.124,.088);
  spot(0x210f23,.332,.019,0,.077,.10,.103);
  spot(ivory,.305,.077,0,.028,.028,.119);
  const stripe=(list,c,w)=>line(p,c,list.map(([x,y])=>at(k*x,y,.082)),w);
  stripe([[.108,.105],[.31,.234],[.497,.292],[.62,.253]],0x451125,.035);
  stripe([[.68,.198],[.755,.026]],0xffb8aa,.021);
  stripe([[.751,.2],[.793,.101]],0xffb8aa,.009)
 }
 // High part and hair swept up into the ponytail.
 ball(p,hair,0,.224,-.224,.89,.82,.79,.065,18);
 for(const k of pair){
  const shape=k===1?1:.62;
  profile(p,k===1?hair:0x58251d,[[-.03,.07,.1,k*.814,.23],[.36,.136*shape,.27,k*.76,.23],
   [.65,.29*shape,.376,k*.58,.206],[.89,.38*shape,.414,k*.39,.113],[1.014,.06,.08,k*.147,.07]],13)
 }
 for(let i=0;i<3;i++){
  const x=i*.117;
  profile(p,[0x4c2119,0x63281b,0x4b201a][i],[[.54,.026,.051,-.092+x*.34,.712],
   [.77,.11,.149,-.139+x,.577],[.991,.09,.139,-.226+x,.444],[1.148-i*.081,.015,.034,-.375+x,.206]],10)
 }
 line(p,light,[[.14,.916,.439],[.349,.85,.49],[.6,.663,.517],[.78,.364,.46]],.018,.07)
}
function costume(g){
 profile(g,green,[[-.49,.05],[-.4,.307,.27],[-.235,.331,.298],[.086,.277,.232],[.444,.415,.31],[.6,.34,.257],[.688,.16]]);
 cyl(g,skin,0,.72,0,.185,.27,.185,10);
 cyl(g,deep,0,.63,0,.238,.129,.217,12);
 profile(g,yellow,[[.193,.305,.27],[.37,.424,.336],[.523,.448,.345],[.622,.382,.29],[.675,.199]],14);
 for(const k of pair)for(let i=0;i<3;i++)ball(g,i%2?gold:yellow,k*.391,.588-.067*i,0,.156,.112,.251,.113,8);
 cyl(g,dark,0,-.16,0,.348,.165,.321,13);
 for(const [paint,r,z] of [[silver,.139,.294],[gold,.102,.333],[led,.076,.365]])
  ball(g,paint,0,-.16,z,r,r,.041,.07,9);
 box(g,satin,0,.227,-.32,.54,.91,.52,.042,.21)
}
function limbs(body,k){
 const arm=group(body,k*.414,.486,0),leg=group(body,k*.177,-.28,0);
 const palm=group(null,0,-.425,0),boot=group(null,0,-.5,0);
 cyl(arm,green,0,-.222,0,.118,.451,.155,10);
 ball(arm,deep,0,-.423,0,.121,.13,.12,.08,8);
 batch(arm);arm.add(palm);
 cyl(palm,gold,0,-.183,0,.125,.4,.174,10);
 cyl(palm,yellow,0,-.044,0,.192,.117,.194,10);
 ball(palm,yellow,0,-.48,0,.147,.194,.119,.12,9);
 for(let i=-2;i<2;i++){
  const x=(i+.5)*.062;
  rod(palm,yellow,[x,-.546,.014],[x*1.43,-.743+.041*Math.abs(i+.5),-.032],.041,.06,6)
 }
 rod(palm,gold,[-k*.089,-.493,0],[-k*.21,-.582,.031],.057,.04,7);
 batch(palm);
 cyl(leg,green,0,-.269,0,.133,.49,.181,10);
 ball(leg,deep,0,-.5,0,.153,.164,.16,.061,8);
 batch(leg);leg.add(boot);
 cyl(boot,gold,0,-.273,0,.158,.591,.202,10);
 cyl(boot,yellow,0,-.071,0,.224,.113,.223,11);
 ball(boot,gold,0,-.565,.106,.173,.155,.316,.078,10);
 ball(boot,0xc8770d,0,-.646,.11,.176,.087,.323,.054,10);
 batch(boot);
 return (t,cast)=>{
  const swing=sin(t*4+k),front=k===1;
  arm.rotation.set(-.87-.32*swing-.39*cast,.11*k,k*(front?.84:.47)+k*.22*swing);
  palm.rotation.set(-.89+cast*.52,.17*k,k*(front?.3:-.28));
  leg.rotation.set((front?-.49:-.97)+.22*swing,.11*k,k*(.24+.12*swing));
  boot.rotation.set((front?.78:1.39)+.21*cos(4*t+k),.15*k,-k*.18)
 }
}
// Each link contains two silver sleeves on the dark flexible spine.
function links(){
 const g=group();
 cyl(g,dark,0,.5,0,.1,1.04,.1,8);
 for(const y of [.25,.75]){
  cyl(g,silver,0,y,0,.13,.438,.13,8,.26);
  cyl(g,satin,0,y-.172,0,.139,.087,.139,8,.19)
 }
 return batch(g)
}
function claw(g){
 const hub=group(g);
 cyl(hub,dark,0,0,0,.232,.318,.211,10,.12).rotation.x=Math.PI/2;
 cyl(hub,silver,0,0,.08,.251,.179,.228,10,.27).rotation.x=Math.PI/2;
 ball(hub,led,0,0,.18,.158,.158,.077,-1,9);
 batch(hub);
 const blades=[0,1,2].map(i=>{
  const joint=group(g);joint.rotation.z=i*TAU/3;
  const tip=group(joint,0,.184,.025);
  ball(tip,dark,0,.116,.123,.111,.105,.124,.09,7);
  cyl(tip,led,0,.116,.123,.054,.251,.054,7,-1).rotation.z=TAU*.25;
  rod(tip,satin,[0,0,0],[0,.245,.243],.099,.14,5);
  rod(tip,silver,[0,.245,.243],[0,.189,.456],.086,.16,5);
  rod(tip,ivory,[0,.189,.456],[0,.063,.601],.056,.09,5);
  return batch(tip)
 });
 return gap=>{for(const tip of blades)tip.rotation.x=gap}
}
function tentacle(root,k,upper,shape){
 const chain=Array.from({length:7},()=>stamp(root,shape,V(),0,1,157));
 const palm=group(root),snap=claw(palm);
 palm.scale.setScalar(upper?1.1:1);
 const a=V(),b=V(),c=V(),d=V(),point=V(),axis=V();
 return (t,drop,attack)=>{
  const wave=sin(t*4.41+k),j=cos(t*3.61+k),step=max(0,k*sin(t*4.81));
  a.set(k*.182,upper?.523:-.09,-.34);
  if(upper){
   b.set(k*(2.78+.27*j),1.45+1.44*wave,-1.49);
   c.set(k*(2.41-.46*j),3.68+.29*j-.39*attack,-.14);
   d.set(k*(1.48+.21*wave),2.12+.394*j-1.17*attack,1.04+.18*wave+1.32*attack)
  }else{
   b.set(k*(2.65+.31*j),1.14+.39*wave,-.93);
   c.set(k*(2.18+.328*wave),-.732+.37*j,-.17);
   // While planted, counter the body's bob. Slide the free foot forward
   // through the air and spread the three digits for the next landing.
   d.set(k*(1.41+.21*j),-.68+drop*(-.849-.137*sin(t*4.81))+.69*step,.608+.47*k*cos(t*4.81))
  }
  point.copy(a);
  for(let i=0;i<chain.length;i++){
   const u=(i+1)/chain.length,v=1-u;
   const next=chain[i];
   next.position.copy(point);
   point.copy(a).multiplyScalar(v**3).addScaledVector(b,3*v*v*u).addScaledVector(c,3*v*u*u).addScaledVector(d,u**3);
   axis.subVectors(point,next.position);
   next.scale.y=axis.length();
   next.quaternion.setFromUnitVectors(up,axis.normalize())
  }
  palm.position.copy(d);
  if(!upper)axis.set(.08*k,-.954+.47*step,.32+.571*step).normalize();
  palm.quaternion.setFromUnitVectors(forward,axis);
  palm.rotateZ(k*.44*sin(6*t));
  snap((upper?-.443+.73*attack:-.17+.25*step)+.091*wave)
 }
}
export function ock(parent){
 const root=group(parent),body=group(root),torso=group(body),face=group(body,0,1.434,0);
 root.name='Ock rig';
 costume(torso);batch(torso);
 head(face);batch(face);
 const tail=group(face,.64,.626,-.58);
 cyl(tail,gold,0,0,0,.188,.223,.189,9);
 profile(tail,hair,[[-1.64,.021,.033,.315,-.37],[-1.23,.145,.157,.312,-.28],[-.58,.199,.186,.382,-.229],
  [.21,.271,.252,.31,-.156],[.509,.276,.276,.165,-.073],[.56,.154,.184,.039,0],[.29,.081,.176,0,0]]);
 batch(tail);
 const shape=links(),steps=pair.map(k=>limbs(body,k));
 const arms=pair.map(k=>[tentacle(root,k,false,shape),tentacle(root,k,true,shape)]);
 return (t,d,hit)=>{
  const drift=ease((d-33)/57),reach=ease((44-d)/20),beat=sin(4.81*t);
  root.position.set(drift*2*sin(t*2),2.245+.137*beat+drift*(5+sin(3*t)),0);
  body.rotation.set(.073+.15*reach-(hit?.69:0),-.17+.169*sin(t*2),-.109+.128*cos(t*3));
  tail.rotation.set(.24*sin(t*4),.14*cos(t*4),.236*sin(t*4.81));
  face.rotation.set(-.109+.114*cos(t*3),.14-.075*sin(t*2),.173*cos(t*2.4));
  for(const [i,k] of pair.entries()){
   const strike=reach*(.5+.5*cos(t*5+k*1.57))**2;
   steps[i](t,strike);
   arms[i][0](t,1-drift,0);
   arms[i][1](t,1-drift,strike)
  }
 }
}
