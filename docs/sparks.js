// Electro and Zola, sculpted from the supplied character sheets. Local
// origin is the impact ring. All live arcs run from a hand to that ring.
import {V,group,ball,cyl,box,rod,faces,batch,clamp,PI,TAU} from './render.js';
const {sin,cos,abs,sqrt,max}=Math,sides=[-1,1];
const dark=0x211532,white=0xfffefa,skin=0xda906e,leaf=0x066740,green=0x0faa5d;
const lemon=0xffe11b,honey=0xffad15,spark=0xffffbf,teal=0x14de91;
const purple=0x561687,violet=0x852fbd,grape=0x431478,gold=0xffb125,bronze=0xba5c19;
function ease(x){x=clamp(x);return x*x*(3-2*x)}
function dot(p,c,x,y,z,w,h=w,d=w,n=8,g=.07){return ball(p,c,x,y,z,w,h,d,g,n)}
function stroke(p,c,list,r=.025,g=-1){
 for(let i=1;i<list.length;i++)rod(p,c,list[i-1],list[i],r,g,5)
}
function strip(p,c,a,b,gloss=-1){
 const idx=[];
 for(let i=0;i<a.length-1;i++){
  const j=a.length+i;
  idx.push(i,i+1,j+1,i,j+1,j)
 }
 faces(p,c,a.concat(b),idx,gloss)
}
// Domed yellow mask in two curved halves, with raised lightning points.
// The eye follows the same surface as the mask, so it stays readable
// when she turns. Eyeliner runs along the upper edge only.
function electroHead(p){
 const face=group(p);
 dot(face,leaf,0,.15,-.18,.962,.945,.845,16);
 dot(face,skin,0,-.012,.02,.895,.86,.855,22);
 const project=(x,y,w=0)=>[x,y,.026+.86*sqrt(max(.093,1-(x/.905)**2-((y+.012)/.88)**2))+w];
 for(const k of sides){
  dot(face,skin,.866*k,-.116,.05,.147,.187,.103);
  dot(face,lemon,.862*k,-.287,.085,.07);
  const outer=[[0,.069],[0,.549],[.296,.962],[.49,.687],[.783,.571],[1.203,.83],
   [.991,.222],[1.035,.142],[.719,-.166],[.417,-.243],[.128,-.149],[0,-.064],[0,.069]];
  const inner=[[.112,.038],[.169,.131],[.27,.216],[.383,.26],[.483,.271],[.619,.234],
   [.739,.153],[.7,.055],[.596,-.04],[.438,-.102],[.254,-.077],[.162,-.024],[.112,.038]];
  const eye=inner.map(([x,y])=>project(k*x,y,.077));
  const mid=inner.map(([x,y],i)=>project(k*(.44*x+.56*outer[i][0]),.44*y+.56*outer[i][1],.065));
  const edge=outer.map(([x,y])=>project(k*x,y,.059));
  strip(face,white,eye,eye.map(()=>project(k*.416,.082,.122)),-1);
  strip(face,0xffe321,eye,mid,-1);
  strip(face,0xffd119,mid,edge,-1);
  strip(face,0xe79918,edge,edge.map(([x,y,z])=>[x,y,z-.105]));
  stroke(face,0xffff69,edge.slice(1,7),.024);
  stroke(face,dark,eye.slice(0,7),.024);
  const eyePos=project(.387*k,.071,.114),iris=group(face,...eyePos);
  iris.rotation.y=.47*k;
  dot(iris,0x38173f,0,0,.012,.162,.174,.031,10,-1);
  dot(iris,0x27ad71,0,0,.025,.137,.154,.026,10,-1);
  dot(iris,dark,0,.017,.048,.119,.133,.023,10,-1);
  dot(iris,white,-.052,.087,.076,.045,.045,.017,7,-1);
  dot(iris,white,.053,-.03,.074,.022,.022,.01,6,-1);
  stroke(face,leaf,[[.109,.205],[.31,.337],[.49,.362],[.624,.33]].map(([x,y])=>project(k*x,y,.126)),.033);
  for(let j=0;j<2;j++){
   const a=.575+.081*j;
   stroke(face,dark,[project(k*a,.245-.032*j,.09),project(k*(a+.141),.273-.027*j,.104)],.019)
  }
 }
 dot(face,0xe6a27a,0,-.157,.869,.113,.089,.087,9);
 const lips=[[-.321,-.295],[-.225,-.356],[0,-.361],[.143,-.344],[.332,-.253]];
 const mouth=(m,w)=>m.map(([x,y])=>project(x,y,w));
 strip(face,0x6f1a36,mouth(lips,.049),mouth([lips[0],[-.194,-.43],[-.027,-.488],[.209,-.422],lips[4]],.054));
 strip(face,white,mouth(lips,.055),mouth([lips[0],[-.198,-.397],[0,-.421],[.163,-.381],lips[4]],.072));
 // Swept crest and side tufts.
 for(let i=-2;i<=2;i++){
  const t=abs(i),lock=group(face,i*.302,.666-.061*t,-.08);
  lock.rotation.set(.08-.13*t,0,-.28*i);
  dot(lock,t===1?green:leaf,0,.176,0,.255,.405,.39,9);
  cyl(lock,t===1?teal:green,0,.444,0,.212,.553-.055*t,.01,8,.1).scale.z*=1.45;
  stroke(lock,teal,[[.065,.111,.35],[.038,.411,.19],[0,.603,.033]],.026)
 }
 // The forelock curls upwards out of the centre of her mask.
 const fringe=[[0,.372,.908],[.173,.769,.727],[.142,1.049,.53],[0,1.317,.292],
  [-.142,1.049,.53],[-.173,.769,.727],[0,.372,.908]];
 strip(face,green,fringe,fringe.map(()=>[0,.771,.841]));
 stroke(face,teal,[[0,.469,.908],[0,.783,.85],[0,1.23,.412]],.017);
 batch(face)
}
// One compact mesh per arc. The two alternating paths make the kink
// travel while the endpoints remain pinned to the glove and the road.
function discharge(p,k){
 const arc=group(p),path=[[0,0,0],[.15,.19,0],[-.06,.232,0],[.128,.46,0],
  [-.18,.425,0],[.058,.665,0],[-.067,.781,0],[0,1,0]];
 for(const [colour,dz,r] of [[honey,0,.043],[spark,.043,.022]]){
  // Point down locally. Crossing the negative Y axis should never
  // make the bolt turn edge-on to the camera or invert its highlight.
  const at=path.map(([x,y,z])=>[x*k,-y,z+dz]);
  stroke(arc,colour,at,r);
  stroke(arc,colour,[at[4],[-.37*k,-.486,dz],[-.267*k,-.51,dz],[-.38*k,-.586,dz]],r*.62)
 }
 batch(arc);
 const y=V(0,-1,0),delta=V();
 return (a,b,t)=>{
  delta.copy(b).sub(a);
  arc.position.copy(a);
  arc.scale.set(1.16+.29*sin(26*t+k),delta.length(),1);
  arc.quaternion.setFromUnitVectors(y,delta.normalize());
  arc.rotateY(.406*sin(t*17)+.251*k)
 }
}
function sleeve(body,k){
 // All joints use an outward X axis. The wrist carries the arc socket.
 const arm=group(body,.393*k,.772,0),upper=group(arm);
 dot(upper,green,0,0,0,.196,.203,.21,9);
 rod(upper,green,[0,0,0],[k*.645,0,0],.154,.06,9);
 rod(upper,leaf,[k*.57,0,0],[k*.682,0,0],.157);
 batch(upper);
 const forearm=group(arm,k*.651,0,0),glove=group(forearm);
 dot(glove,lemon,0,0,0,.171);
 rod(glove,lemon,[0,0,0],[k*.572,0,0],.143,.09,9);
 rod(glove,honey,[k*.043,0,0],[k*.158,0,0],.186);
 dot(glove,lemon,k*.631,0,0,.209,.19,.146);
 for(let i=-2;i<=2;i++){
  const x=k*(i===2?.718:.941-.039*abs(i)),y=i*.134,z=i===2?.145:.079;
  rod(glove,lemon,[k*.655,i*.069,0],[x,y,z],.063,.09,7);
  dot(glove,lemon,x,y,z,.063,.063,.063,6)
 }
 dot(glove,spark,k*.704,0,.17,.106,.11,.07,7,-1);
 batch(glove);
 return {arm,forearm}
}
function boot(body,k){
 const leg=group(body,.197*k,-.002,0),thigh=group(leg);
 dot(thigh,green,0,-.292,0,.206,.417,.219,10);
 cyl(thigh,green,0,-.501,0,.148,.319,.188,9);
 batch(thigh);
 const shin=group(leg,0,-.648),foot=group(shin);
 dot(foot,green,0,0,0,.155);
 cyl(foot,lemon,0,-.305,0,.125,.574,.18,10);
 cyl(foot,honey,0,-.064,0,.17,.125,.196,9);
 dot(foot,lemon,0,-.626,.072,.19,.172,.29,9);
 dot(foot,honey,0,-.73,.106,.196,.062,.279,9);
 batch(foot);
 return {leg,shin}
}
export function electro(parent){
 const body=group(parent),suit=group(body),head=group(body,0,1.749,.038);
 electroHead(head);head.scale.setScalar(1.07);
 dot(suit,green,0,.02,0,.399,.319,.272,12);
 cyl(suit,green,0,.445,0,.304,.698,.432,16).scale.z*=.65;
 dot(suit,green,0,.767,0,.503,.271,.296,12);
 cyl(suit,leaf,0,.075,0,.393,.1,.373,12).scale.z*=.73;
 cyl(suit,lemon,0,.972,0,.29,.177,.195);
 for(const k of sides){
  stroke(suit,lemon,[[k*.393,.916,.175],[k*.115,.739,.314],[k*.211,.678,.289],[0,.426,.275]],.066);
  stroke(suit,lemon,[[k*.299,.077,.184],[k*.288,-.032,.22]],.047);
 }
 dot(suit,lemon,0,.07,.298,.156,.153,.04);
 batch(suit);
 const limbs=sides.map(k=>({k,...sleeve(body,k),...boot(body,k),zap:discharge(parent,k)}));
 const kick=group(parent);
 for(const k of sides){
  const chain=[[0,.44,0],[k*.831,.51,.06],[k*.649,.304,.14],[k*1.197,.172,0]];
  stroke(kick,lemon,chain,.086);
  stroke(kick,white,chain.map(([x,y,z])=>[x,y,z+.079]),.032)
 }
 batch(kick);
 const start=V(),end=V();
 body.scale.x=.951;
 return (t,d,hit)=>{
  const lift=ease((d-33)/54),swoop=sin(lift*PI),brace=ease((33-d)/18),phase=t*3.7;
  body.position.set(3.15*swoop,1.924+lift*5.2+.128*sin(phase)+(hit?2.23:0),-.81*lift);
  body.rotation.set(.08+.034*cos(phase),-.14*cos(phase*.77)+TAU*lift,.109*sin(phase)+swoop*.38,'YXZ');
  head.rotation.set(-.068+.07*sin(phase),.168*sin(phase*.69),-.118*cos(phase));
  kick.rotation.y=.287*sin(phase);kick.scale.y=1+.223*sin(phase);
  body.updateMatrix();
  for(const {k,arm,forearm,leg,shin,zap} of limbs){
   arm.rotation.set(0,-k*(brace*.38+.164),k*(.149+.332*sin(phase+k)-brace*.24),'ZYX');
   forearm.rotation.set(0,-k*(.312+.253*cos(phase)),k*(.22+.244*sin(phase+k*.8)));
   leg.rotation.set(-.165+.33*sin(phase+k),0,k*.17);
   shin.rotation.x=.29+.204*cos(phase+k);
   // Compose just this chain to express the glove in ring coordinates.
   arm.updateMatrix();forearm.updateMatrix();
   start.set(k*.704,0,.17).applyMatrix4(forearm.matrix).applyMatrix4(arm.matrix).applyMatrix4(body.matrix);
   end.set(k*(1.45+.25*sin(phase*2+k)),.141,.97+.44*cos(phase+k));
   zap(start,end,t)
  }
 }
}


// Rounded, bevelled layers of the monitor. Their depth puts the face
// inside the frame and reveals the housing as the chassis pirouettes.
function display(p,x,y,depth,r,stops){
 const v=[],idx=[],c=[];
 const n=20;
 for(const [z,shrink,colour] of stops){
  const start=v.length;
  for(let corner=0;corner<4;corner++){
   const a=(corner+.5)*PI/2,u=Math.sign(cos(a))*(x-r),b=Math.sign(sin(a))*(y-r);
   for(let i=0;i<5;i++){
    const t=(corner+i/4)*PI/2,m=v.length;
    v.push([(u+r*cos(t))*shrink,(b+r*sin(t))*shrink,z+depth]);
    c.push(colour);
    if(!start)continue;
    const f=start+(m-start+1)%n;
    idx.push(m-n,f-n,f,m-n,f,m)
   }
  }
 }
 for(let i=1;i<n-1;i++){
  const a=v.length-n;
  idx.push(a,a+i,a+i+1,0,i+1,i)
 }
 faces(p,c,v,idx,-1)
}
function zolaFace(p){
 const circuit=group(p,0,.04,.872),mouth=group(circuit,0,-.253),eyes=[];
 // Screen graphics stretch from a small chuckle to a wide, laughing grin.
 const top=[],bottom=[],teeth=[],tongue=[];
 for(let i=0;i<=20;i++){
  const t=i/10-1,w=sqrt(1-t*t),x=.562*t;
  top.push([x,.112*w,.014]);
  bottom.push([x,-.476*w,.012]);
  teeth.push([x,.016*w,.024]);
  tongue.push([x,(-.458+max(0,.138-.29*t*t))*w,.028])
 }
 strip(mouth,0x3e125f,top,bottom);
 strip(mouth,white,top,teeth);
 strip(mouth,0xe485a4,bottom,tongue);
 stroke(mouth,purple,top,.037);
 stroke(mouth,purple,bottom,.037);
 batch(mouth);
 for(const k of sides){
  const eye=group(circuit,k*.451,.204);
  stroke(eye,purple,[[-.221*k,.014,.011],[0,.033,.011],[.31*k,.011,.011]],.041);
  for(const s of sides)stroke(eye,purple,[[-.203*k,.011,.011],[.149*k,.18*s,.011]],.033);
  batch(eye);
  const brow=group(circuit,.409*k,.575,0);
  stroke(brow,purple,[[-.223*k,-.054,0],[-.133*k,-.112,0],[.272*k,.047,0]],.067);
  batch(brow);
  eyes.push({eye,brow,k})
 }
 return (t,spin)=>{
  const laugh=abs(sin(t*5.22));
  mouth.scale.y=.44+laugh*.72;mouth.scale.x=1.13-laugh*.16;
  circuit.position.x=.073*cos(t*2.91);circuit.position.y=.058*abs(sin(4*t));
  for(const {eye,brow,k} of eyes){
   eye.scale.y=.61+.68*abs(cos(4*t+k*.231));
   brow.position.y=.539+.176*spin+.105*sin(5*t+.4*k);
   brow.rotation.z=k*.165*sin(t*2.4)
  }
 }
}
function gauntlet(body,k){
 const shoulder=group(body,k*1.239,.654),arm=group(shoulder);
 dot(arm,purple,k*.113,0,0,.327,.378,.414,11);
 rod(arm,grape,[k*.145,0,0],[k*.834,0,0],.208);
 for(let j=0;j<5;j++){
  const a=.247+j*.112;
  rod(arm,j%2?0xda6d19:bronze,[k*a,0,0],[k*(a+.093),0,0],.296-.013*j,.12,12)
 }
 batch(arm);
 const elbow=group(shoulder,k*.763,0,0),fist=group(elbow);
 dot(fist,bronze,0,0,0,.254);
 for(let j=0;j<3;j++){
  const a=.114+j*.139;
  rod(fist,j===1?0xeb8e12:gold,[k*a,0,0],[k*(a+.122),0,0],.206+.01*j,.12,10)
 }
 rod(fist,grape,[k*.533,0,0],[k*.696,0,0],.34);
 rod(fist,violet,[k*.618,0,0],[k*.747,0,0],.317);
 dot(fist,purple,k*.864,0,0,.296,.352,.326,11);
 for(let i=-1;i<=1;i++)dot(fist,violet,k*1.063,i*.222,.074,.187,.13,.27,9);
 dot(fist,violet,k*.849,.132,.269,.225,.161,.159,8);
 batch(fist);
 return {shoulder,elbow,k}
}
function zolaBoot(p,k){
 const leg=group(p,k*.508,-1.301),foot=group(leg);
 cyl(foot,grape,0,-.392,0,.224,.805,.232,10);
 for(let j=0;j<4;j++)cyl(foot,j===3?honey:bronze,0,-.249-.126*j,0,.275,.102,.266,10);
 cyl(foot,purple,0,-.829,0,.453,.269,.344,12);
 dot(foot,violet,0,-1.07,.125,.443,.287,.579,10);
 dot(foot,grape,0,-1.233,.119,.47,.154,.601,9);
 dot(foot,gold,0,-1.004,.582,.222,.112,.111);
 batch(foot);
 return {leg,k}
}
export function zola(parent){
 const body=group(parent),shell=group(body);
 display(shell,1.339,1.18,0,.254,[[-.76,.872,purple],[-.61,1,grape],[.38,1,0xf19a17],[.61,.942,lemon]]);
 display(shell,1.23,1.079,.665,.207,[[-.083,1,0xd6860c],[.056,.993,0xffff63],[.071,.946,purple],[.126,.912,0x7b2d94]]);
 display(shell,1.116,.96,.813,.192,[[-.066,1,0xdd7931],[.012,.996,0xffc72e],[.035,.939,0xffe976]]);
 for(const k of sides){
  for(let j=0;j<3;j++)box(shell,bronze,k*1.345,-.54+.175*j,.037,.029,.055,.56);
  for(const y of [-1,1])dot(shell,bronze,k*1.16,.976*y,.726,.041)
 }
 cyl(shell,purple,0,-1.155,0,.882,.575,1.013,16).scale.z*=.748;
 cyl(shell,0xff9e13,0,-1.128,0,1.01,.162,1.01,16).scale.z*=.753;
 box(shell,purple,0,-1.184,.751,.411,.272,.116);
 box(shell,lemon,0,-1.143,.822,.282,.151,.042);
 cyl(shell,purple,0,1.233,0,.68,.27,.63,14);
 cyl(shell,gold,0,1.324,0,.647,.152,.631,14);
 batch(shell);
 const antenna=group(body,0,1.407);
 rod(antenna,bronze,[0,0,0],[0,.349,0],.129);
 dot(antenna,grape,0,.354,0,.387,.172,.249,12);
 dot(antenna,violet,0,.413,.033,.327,.212,.179,12);
 dot(antenna,lemon,0,.402,.174,.15,.127,.077);
 dot(antenna,white,0,.406,.246,.072,.071,.018,8,-1);
 batch(antenna);
 body.scale.x=.95;
 const arms=sides.map(k=>gauntlet(body,k)),feet=sides.map(k=>zolaBoot(body,k)),laugh=zolaFace(body);
 return (t,d,hit)=>{
  const lift=ease((d-33)/55),spin=sin(PI*lift),wind=ease((d-16)/23);
  const skip=abs(sin(t*4.274)),twist=sin(t*2.849);
  body.position.set(spin*2.15,2.796+skip*.365+spin*4.3+(hit?2:0),-1.11*spin);
  body.rotation.set(.04*cos(5*t),-TAU*lift+.235*twist,.129*sin(4*t)+spin*.334,'YXZ');
  antenna.rotation.y=.749*sin(t*3.221);
  antenna.rotation.z=.167*twist;
  laugh(t,spin);
  for(const {shoulder,elbow,k} of arms){
   const side=k*twist;
   shoulder.rotation.set(0,-k*(.476+.26*wind),k*(-.933+side*.52+.492*spin),'ZYX');
   elbow.rotation.set(0,-k*(1.091+.612*side),k*(.328-.566*wind+.797*side),'ZYX')
  }
  for(const {leg,k} of feet){
   leg.rotation.x=k*.565*sin(t*4.274);
   leg.rotation.z=k*(.19+.115*skip)
  }
 }
}
