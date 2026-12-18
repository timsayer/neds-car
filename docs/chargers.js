// Rhino and Sandman. A shared articulated skeleton, with separate portraits,
// armour, gait and ground effects. Positive Z faces the approaching kart.
import {group,batch,faces,ball,rod,box,shade,clamp,TAU} from './render.js';
const {sin,cos,sqrt,acos,atan2}=Math;
const sides=[-1,1],skin=0xffbd8b,warm=0xe98a65,umber=0x451d1a,ink=0x1a1721;
const metal=0x70849e,light=0xb5cad6,plate=0x445271,suit=0x252b3c,rim=0x151d2e;
const green=0x287934,lime=0x57ad45,orange=0xff9634,gold=0xf7c045,boot=0x56352a;
const grit=0xe6ab50,dune=0xbd7130,wheat=0xffdb82;
const ease=x=>clamp(x)**2*(3-2*clamp(x));
const ell=(p,c,x,y,z,a,b,d,n=9,g=.03)=>ball(p,c,x,y,z,a,b,d,g,n);
function line(p,c,w,points,gloss=.01){
 for(let i=1;i<points.length;i++)rod(p,c,points[i-1],points[i],w,gloss,6)
}
// Elliptical horizontal sections [y, width, depth, z centre, colour, x centre].
function loft(p,c,rows,n=12,g=.03){
 const v=[],paint=[],ix=[];
 rows.forEach(([y,w,d=w,z=0,b=c,x=0],i)=>{
  for(let j=0;j<n;j++){
   const theta=TAU*j/n,a=i*n+j,h=i*n+(j+1)%n;
   v.push([x+w*sin(theta),y,z+d*cos(theta)]);paint.push(b);
   if(i)ix.push(a-n,h-n,a,a,h-n,h)
  }
 });
 const l=(rows.length-1)*n;
 for(let i=1;i<n-1;i++)ix.push(0,i+1,i,l,l+i,l+i+1);
 faces(p,paint,v,ix,g)
}
function face(p,rhino){
 loft(p,skin,[[-.78,.24,.23,.18,0xba6850],[-.72,.47,.45,.13,0xe08c65],
 [-.58,.625,.56,.1],[-.33,.728,.673,.051],[-.13,.801,.75,.028],
 [.03,.813,.79],[.34,.805,.778],[.55,.731,.687],[.75,.52,.47],[.82,.22,.2]],24);
 for(const k of sides){
  const eye=group(p,k*.326,.007,.721);eye.rotation.y=k*.40;
  ell(eye,0xfffbef,0,0,0,.201,.117,.058,12);
  ell(eye,ink,-k*.029,.001,.048,.101,.106,.033,10);
  ell(eye,rhino?0x794126:0x246051,-k*.029,.001,.062,.088,.098,.029,10);
  ell(eye,ink,-k*.029,.009,.078,.062,.079,.023,8);
  ell(eye,0xffffff,-k*.03-.028,.048,.098,.025,.025,.01,7,-1);
  line(eye,umber,.012,[[-k*.19,.008,.005],[-k*.082,.089,.047],[k*.041,.115,.019],[k*.154,.067,.017],[k*.197,.008,0]]);
  line(eye,rhino?ink:umber,.055,[[-k*.22,.116,.029],[-k*.08,.147,.032],[k*.125,.245,.012],[k*.244,.175,-.033]]);
  if(!rhino){
   ell(p,skin,k*.808,-.102,0,.145,.212,.116);
   ell(p,warm,k*.842,-.084,.082,.082,.127,.056)
  }
 }
 loft(p,skin,[[-.243,.069,.041,.779,warm],[-.198,.143,.107,.77,0xf4a274],
  [-.138,.124,.13,.776],[-.047,.064,.068,.765],[.071,.044,.027,.739]],12);
 for(const k of sides)ell(p,0xaa5b41,k*.079,-.201,.859,.026,.014,.012,6);
 // Curved smile. Keep the inner edge above the cheek from all angles.
 for(const [j,c] of [umber,0xfff9db,0xa64f3d].entries()){
  const v=[],ix=[];
  for(let i=0;i<=12;i++){
   const u=i/6-1,q=1-u*u,top=-.319-.048*q+.021*u;
   for(const f of [j,j+1]){
    const y=top+[0,-.026,-.078,-.103][f]*q;
    v.push([u*.342,y,.745-.107*u*u+.19*(y+.32)])
   }
   const a=i*2;if(i)ix.push(a-2,a-1,a,a,a-1,a+1)
  }
  faces(p,c,v,ix,.002)
 }
}
function helm(p){
 // The horn grows out of a raised vee above the exposed face.
 loft(p,suit,[[-.837,.397,.5,.068],[-.695,.662,.668,.01],[-.297,.853,.718,-.08],
  [.09,.913,.815,-.095],[.481,.865,.813,-.086],[.745,.699,.688,-.063],[.889,.372,.348],[.91,.1,.15]],18,.12);
 for(const k of sides){
  const edge=[[0,.275,.791],[k*.39,.375,.727],[k*.61,.426,.553],[k*.752,.289,.349],
   [k*.793,-.196,.36],[k*.62,-.475,.416],[k*.32,-.639,.572],[0,-.653,.646]];
  line(p,rim,.102,edge);line(p,metal,.033,edge.map(([x,y,z])=>[x,y-.019,z+.094]),.22);
  ell(p,plate,k*.811,-.05,-.02,.155,.232,.182,8,.19);
  ell(p,light,k*.88,.006,.11,.057,.048,.046,7,.22);
  // A lip over each eye follows the helmet back toward the crown.
  line(p,plate,.036,[[k*.227,.359,.736],[k*.589,.478,.501],[k*.746,.339,.359]],.16)
 }
 loft(p,plate,[[-.853,.229,.22,.495],[-.767,.424,.307,.439],[-.55,.309,.192,.597],[-.513,.251,.143,.573]],10,.12);
 loft(p,rim,[[.334,.26,.159,.74],[.513,.305,.244,.764],[.639,.272,.231,.772]],14,.14);
 loft(p,0xffe6bb,[[.428,.205,.157,.828,0x9f8462],[.501,.239,.217,.836,0xd2b388],
  [.743,.199,.198,.873],[1.053,.116,.102,.977],[1.32,.04,.045,1.117],[1.375,.006,.008,1.185]],16,.1)
}
function hair(p){
 loft(p,umber,[[-.238,.701,.512,-.27],[.15,.856,.707,-.13],[.481,.85,.786,-.066],[.77,.699,.652,-.064],[.893,.383,.377,-.01]],19);
 for(const k of sides){
  ell(p,umber,k*.759,.26,.157,.096,.328,.267).rotation.x=.23;
  ell(p,umber,k*.573,.575,.334,.217,.221,.389,10).rotation.z=k*.35
 }
 for(let i=0;i<5;i++){
  const m=i*.091;
  ell(p,i%2?0x572921:0x481f19,-.093-i*.016,.589+m,.613-m*.92,.543-m*.2,.159,.224,12,.054).rotation.z=.108
 }
 loft(p,umber,[[.415,.038,.054,.698,umber,.06],[.565,.301,.153,.657],[.664,.416,.146,.554]])
}
function torso(p,rhino){
 if(rhino){
  loft(p,suit,[[-.26,.49,.37],[.154,.737,.486],[.54,.676,.46],[1.23,1.227,.658],[1.52,1.055,.59],[1.757,.438,.344]],14);
  loft(p,plate,[[.452,.586,.373],[.524,.833,.59],[.708,.897,.615],[1.148,1.219,.728],[1.427,1.168,.716],[1.578,.947,.61],[1.698,.587,.535]],16,.18);
  loft(p,metal,[[.411,.716,.49],[.517,.827,.586],[.577,.844,.598]],14,.19);
  loft(p,rim,[[1.237,.628,.465,.301],[1.335,.753,.57,.196],[1.649,.879,.578],[1.702,.671,.507]],14);
  for(const k of sides)line(p,light,.027,[[0,.732,.619],[k*.591,.774,.549],[k*.905,.97,.368]],.16)
 }else{
  loft(p,boot,[[-.251,.542,.339],[.057,.646,.397],[.302,.611,.36]]);
  loft(p,green,[[.21,.589,.397],[.35,.643,.414],[.357,.647,.416,0,lime],[.579,.698,.45,0,lime],
   [.585,.703,.453],[.801,.785,.499],[.808,.791,.503,0,lime],[1.08,.902,.578,0,lime],[1.087,.904,.578],
   [1.31,.936,.581],[1.315,.937,.58,0,lime],[1.528,.836,.495,0,lime],[1.535,.833,.49],[1.643,.413,.34]],16);
  line(p,orange,.019,[[0,.258,.431],[0,1.082,.59],[0,1.323,.601],[0,1.536,.52]]);
  loft(p,0x864325,[[.056,.698,.46],[.24,.674,.446]],14);
  ell(p,gold,0,.155,.471,.174,.142,.041,10,.21);
  ell(p,skin,0,1.61,0,.397,.242,.35)
 }
}
function leg(p,k,rhino){
 const a=group(p),b=group(p),c=group(p);
 const base=rhino?suit:boot,w=rhino?.365:.302;
 ell(a,base,0,-.286,0,w,.573,w,10);
 ell(b,base,0,-.271,0,w*.927,.458,w,9);
 if(rhino){
  ell(b,plate,0,-.01,.242,.349,.313,.211,9,.17);
  ell(b,metal,0,.023,.329,.274,.223,.159,9,.185);
  loft(b,plate,[[-.729,.32,.31],[-.475,.39,.351],[-.298,.376,.371]],10,.15);
  ell(c,metal,0,.039,.218,.432,.264,.625,10,.21);
  loft(c,suit,[[-.24,.45,.621,.218],[-.117,.45,.654,.199]],12);
  for(let j=-1;j<=1;j++)ell(c,light,j*.235,-.087,.721-j*j*.088,.118,.126,.15,7,.13)
 }else{
  ell(b,0xbe6823,0,-.172,.196,.245,.384,.156);
  for(let j=0;j<3;j++)box(b,light,0,-.005-.16*j,.333,.367,.122,.066);
  ell(c,0x462621,0,.009,.182,.312,.254,.482);
  loft(c,umber,[[-.24,.311,.472,.181],[-.136,.32,.5,.177]])
 }
 batch(a);batch(b);batch(c);
 // Inverse kinematics holds each boot on the ground on the planted half
 // of the stride. The knee always bends toward the road ahead.
 return (cycle,lift,stride)=>{
  const fore=sin(cycle)*stride+(rhino?0:k*.23);
  const up=Math.max(0,cos(cycle))**1.35*lift;
  const x=k*(rhino?.54:.47),y=.25+up-p.position.y,z=fore;
  const half=acos(clamp(sqrt(y*y+z*z)/1.48,0,1)),hip=-atan2(z,-y)-half;
  a.position.set(x,0,0);a.rotation.x=hip;
  b.position.set(x,-.74*cos(hip),-.74*sin(hip));b.rotation.x=hip+2*half;
  c.position.set(x,y,z);c.rotation.set(up*.317,k*.116,0)
 }
}
function arm(p,k,rhino){
 const upper=group(p,k*(rhino?1.117:.853),1.291,0);
 const lower=group(p),hand=group(p);
 const limb=rhino?suit:skin,w=rhino?.381:.288;
 ell(upper,limb,0,-.369,0,w,.563,w,10);
 if(rhino){
  loft(upper,metal,[[-.218,.519,.538],[-.059,.537,.563],[.262,.433,.451],[.437,.22,.252],[.461,.061,.077]],12,.19);
  loft(upper,plate,[[-.287,.543,.564],[-.211,.565,.575]],12,.11);
  for(const j of sides)ell(upper,light,j*.279,-.061,.467,.049,.049,.046,7,.19);
  loft(lower,suit,[[-.834,.297,.292],[-.44,.439,.423],[-.174,.418,.415],[.058,.289,.302]]);
  loft(lower,plate,[[-.812,.322,.334],[-.622,.397,.397]],10,.108)
 }else{
  loft(upper,green,[[-.388,.353,.344],[-.019,.349,.358],[.182,.241,.245],[.269,.048,.05]]);
  loft(upper,lime,[[-.422,.361,.354],[-.334,.368,.364]]);
  ell(upper,light,0,.054,0,.302,.294,.361,10,.19);
  ell(lower,skin,0,-.31,0,.252,.522,.25);
  loft(lower,0x6c5138,[[-.779,.277,.256],[-.554,.29,.281],[-.44,.262,.239]],10);
  for(const j of sides)ell(lower,gold,j*.164,-.505,.202,.044,.047,.047,6)
 }
 const glove=rhino?suit:grit;
 ell(hand,glove,0,0,0,.337,.328,.281,10);
 for(let j=0;j<4;j++){
  ell(hand,rhino?plate:j%2?grit:0xe79a3b,(j-1.5)*.145,-.084,.192,.103,.184,.156,8,.047);
  if(!rhino)ell(hand,j%2?0xf5bc58:0xe6b247,(j-1.5)*.145,.039,.214,.097,.109,.144,8)
 }
 ell(hand,glove,-k*.244,.024,.198,.132,.256,.129).rotation.z=k*.723;
 if(!rhino)for(let j=0;j<7;j++)ell(hand,j%2?dune:grit,.269*cos(j),.254*sin(j),-.031,.128,.139,.115,6);
 batch(upper);batch(lower);batch(hand);
 upper.add(lower);lower.position.set(0,-.721,0);
 lower.add(hand);hand.position.set(0,-.797,0);
 return (a,strike,jump,landing)=>{
  if(rhino){
   upper.rotation.set(.08+.729*sin(a)-1.274*jump+.188*landing,0,k*.428,'ZXY');
   lower.rotation.set(-1.079+.219*cos(a)+.764*landing,0,-k*.24);
   hand.rotation.x=-.306
  }else{
   const wind=k===1?.29+.71*strike:0;
   upper.rotation.set(-.201-.73*wind+.24*sin(a),0,k*(.404+.098*wind),'ZXY');
   lower.rotation.set(-1.544-.454*wind+.208*cos(a),0,-k*.29);
   hand.rotation.x=1.221+1.191*wind;hand.scale.setScalar(1.083+wind*.989)
  }
 }
}
function cloud(p,rhino){
 const parts=[];
 for(let j=0;j<6;j++){
  const g=group(p);
  for(let i=0;i<7;i++){
   const s=i===0?.166:.048+.036*sin(i*2.03);
   ell(g,rhino?0xb0a89a:[grit,dune,gold,wheat][i%4],.28*sin(i*.77),.17*cos(i*2.23),-.105*i,s,s*.88,s,6)
  }
  if(!rhino){
   // Narrow tapering arcs of sunlit sand carry the grains up the vortex.
   for(let n=0;n<2;n++){
    const v=[],ix=[];
    for(let m=0;m<=8;m++){
     const r=m/8,c=.36*r*r-.05,dy=.214*r+n*.152,half=.046*sin(Math.PI*r);
     v.push([c,dy-half,-r*1.032],[c,dy+half,-r*1.032]);
     const a=2*m;if(m)ix.push(a-2,a,a+1,a-2,a+1,a-1)
    }
    faces(g,n?wheat:grit,v,ix,-1)
   }
   for(let m=0;m<5;m++)box(g,m%2?wheat:dune,.142*sin(m*1.7),.364*cos(m*2.2),-.173*m,.04,.04,.04)
  }else{
   for(let m=0;m<4;m++)box(g,m%2?metal:plate,.324*sin(m*5.2),.178+.286*cos(m*1.1),-.193*m,.12,.14,.13).rotation.z=m*.92
  }
  parts.push(batch(g))
 }
 return (t,a,impact)=>{
  for(const [i,g] of parts.entries()){
   const u=(t*1.52+i/6)%1;
   if(rhino){
    g.position.set((i%2?-1:1)*(.73+(.671+.45*impact)*u),.189+(.926+1.116*impact)*u,-.205-u*1.484);
    g.rotation.y=.55*cos(t*3+i);g.scale.setScalar(.14+sin(Math.PI*u)*(1.29+impact))
   }else{
    const angle=4.75*t+TAU*i/6,r=1.074+u*.545;
    g.position.set(r*sin(angle),.19+u**1.5*(1.317+a*3),r*cos(angle));
    g.rotation.y=angle+1.57;g.scale.setScalar((.271+sin(Math.PI*u))*(1.1+a*2))
   }
  }
 }
}
function villain(parent,rhino){
 const p=group(parent),legs=group(p),ribs=group(legs),chest=group(ribs);
 const head=group(ribs,0,rhino?2.027:2.27,rhino?.437:.11);
 p.name=rhino?'Rhino':'Sandman';
 face(head,rhino);(rhino?helm:hair)(head);batch(head);
 torso(chest,rhino);batch(chest);
 const arms=sides.map(k=>arm(ribs,k,rhino)),boots=sides.map(k=>leg(legs,k,rhino)),dust=cloud(p,rhino);
 const shadow=group(p);shade(shadow,0,.045,0,1.53,1.03,.43);batch(shadow);
 return (t,d,hit)=>{
  const entry=ease((d-32)/59),a=t*(rhino?10.1:4.65),strike=.5+.5*sin(t*3.65);
  // Enter with a leap and two-handed ground strike before the final rush.
  // Using approach distance rather than a timer keeps the landing legible.
  const leap=rhino?sin(Math.PI*clamp((d-34)/29)):0;
  const impact=rhino?sin(Math.PI*clamp((34-d)/11)):0;
  p.position.z=rhino?-entry*12:0;
  legs.position.set(.062*cos(a),rhino?1.412+.126*sin(a)**2-.212*impact:1.539+.081*sin(a),0);
  ribs.rotation.set(rhino?.264+.047*cos(2*a)+.231*impact:.059+.023*sin(a),.134*sin(a),.034*cos(a));
  head.rotation.set(rhino?-.198+.119*cos(a*2):-.071+.059*cos(a),-.216*sin(a),.052*cos(a));
  for(const i of [0,1]){
   const phase=a+Math.PI*i;
   boots[i](phase,rhino?.445:.019,rhino?.583:.031);
   arms[i](phase,strike,leap,impact)
  }
  dust(t,entry,impact);
  if(!rhino){
   const grow=1-entry*.946;
   legs.scale.setScalar(grow);legs.position.y*=grow
  }
  legs.position.y+=leap*2.14;
  legs.rotation.x=hit?-1.14:0
 }
}
export const rhino=parent=>villain(parent,true);
export const sandman=parent=>villain(parent,false);
