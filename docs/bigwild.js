// The three long Australian drives. All positions are on the physical
// outbound strip, shared with the return leg. Animals never steer a kart.
import {V,group,quad,faces,batch,rod,shade,clamp,TAU,PI} from './render.js';
import {REFLECT,HALF,outward} from './expeditions.js';
import {frame} from './track.js';
import {coastCast,spot,sweep,bead} from './coastfauna.js';
import {cetacean,splash} from './oceanlife.js';
import {seeded,stamp} from './ribbons.js';
const {sin,cos,abs,min,max,atan2}=Math,sides=[-1,1];
const sea=-3.5,cream=0xffefc9,nose=0x231f21,wake=0xe8fff9;

function land(root,s,side,offset){
 const f=frame(s),p=f.at(side*(8+offset));
 const base=group(root,p.x,p.y-.087,p.z);
 base.rotation.y=f.yaw;
 return base
}
// Reuse batched parts across each family. Hinge at the shoulders, neck and
// hips without sharing a live pose between individuals or rendering frames.
function part(make){
 const g=group(null);
 make(g);batch(g);
 return (p,x=0,y=0,z=0,k=1)=>stamp(p,g,V(x,y,z),0,k,148)
}

// Clumps of banksia and low tussocks mark the edges of the wildlife areas.
// Keep the near verge low so a joey remains visible from cockpit height.
function wildflowers(root,region){
 const dry=region==='red',r=seeded(2249);
 const palette=dry?[0x977332,0xa08f49,0xd1ac54,0xb9af72]:[0x2d5c37,0x577e38,0x7b9b4a,0x99b967];
 const plants=[0,0xffb52b,dry?0xe9a6cf:0xf74529].map((bloom,j)=>{
  const g=group(null);
  shade(g,0,.065,0,1.02,.76,.34);
  for(let i=0;i<38;i++){
   const angle=i*2.39996,length=.33+r()*.62,h=.29+(.9-length)*.51+.32*r();
   const x=sin(angle),z=cos(angle),w=j?.107:.052;
   const a=[0,-.098,0],b=[x*length*.58+z*w,h*.77,z*length*.58-x*w];
   const c=[x*length,h,z*length],d=[x*length*.58-z*w,h*.77,z*length*.58+x*w];
   quad(g,palette[i%4],a,b,c,d)
  }
  for(let i=0;i<(j?5:4);i++){
   const x=.89*r()-.445,z=.77*r()-.385,y=.63+.53*r();
   rod(g,palette[1],[0,.1,0],[x,y,z],.028,.01,4);
   if(!j){
    rod(g,dry?0xffdb87:0xdfdf99,[x,y-.112,z],[1.31*x,y+.197,1.31*z],.029,.015,4);
    continue
   }
   spot(g,bloom,x,y,z,.105,.198,.105,z*.59,6).rotation.z=-x*.48;
   spot(g,j===1?0xffe16e:0xffba89,x*1.07,y+.124,z*1.07,.084,.092,.084,0,5)
  }
  return batch(g)
 });
 const zones=dry?[[3795,3910],[4052,4123],[4700,4819],[4936,5060]]:
  region==='west'?[[796,1026],[1899,1994],[2520,2612],[7067,7178]]:
  [[1020,1113],[2821,2878],[3891,3950]];
 for(const [a,b] of zones)for(const k of sides){
  for(let s=a+r()*5;s<b;s+=6+r()*9){
   const f=frame(s),step=region==='west'&&s<1050&&k===1?12.96:13.64+r()*.89;
   stamp(root,plants[1+(r()>.55?1:0)],f.at(k*step,-.146),r()*TAU,.66+.58*r(),122);
   stamp(root,plants[0],f.at(k*(9.48+r()),-.092),r()*TAU,.32+.27*r(),103)
  }
 }
}

function quokkas(add){
 const fur=0xab7754,shadow=0x6e4733,light=0xe1af76,belly=0xfad091;
 const head=part(g=>{
  spot(g,fur,0,0,0,.476,.393,.419,0,14);
  spot(g,belly,0,-.177,.184,.413,.238,.317,.28,10);
  for(const k of sides){
   const ear=group(g,k*.333,.286,-.121);
   ear.rotation.z=-k*.39;ear.rotation.y=-k*.27;
   spot(ear,shadow,0,0,0,.142,.21,.095);
   spot(ear,light,0,.006,.033,.13,.186,.095);
   spot(ear,0x945d4b,0,.013,.065,.096,.132,.082);
   spot(g,light,k*.287,-.115,.216,.185,.155,.165,.18);
   spot(g,shadow,k*.239,.046,.317,.116,.114,.095);
   bead(g,k*.251,.056,.377,.096,k);
   spot(g,belly,.244*k,.201,.299,.098,.038,.043).rotation.z=-.28*k;
   for(let n=0;n<3;n++){
    const v=n*.052;
    rod(g,0xf1dbb1,[.212*k,-.131+v,.439],[(.53-v)*k,-.178+v*2,.478],.007,0,4)
   }
  }
  // Upturned cheeks frame a crescent of dark lip.
  spot(g,0x442427,0,-.206,.427,.237,.126,.114,.06,12);
  spot(g,0xe88773,0,-.253,.496,.115,.057,.052,.24);
  for(const k of sides){
   spot(g,cream,k*.114,-.115,.386,.166,.113,.158,-.05,11).rotation.z=k*.23;
   spot(g,0xfff9e3,k*.038,-.197,.521,.032,.048,.021,.35,6);
   for(let j=0;j<3;j++)spot(g,0x805749,k*(.119+.03*(j%2)),-.128+j*.023,.547,.009,.009,.009,0,5)
  }
  spot(g,nose,0,-.039,.49,.134,.094,.112,.151,12).gloss=.23;
  for(const k of sides)spot(g,0x130e10,k*.061,-.056,.583,.022,.013,.019)
 });
 const body=part(g=>{
  shade(g,0,.046,-.173,.88,1.04,.47);
  sweep(g,shadow,[[0,.175,-.406,.181],[0,.128,-.543,.093],[.29,.085,-.923,.057],
   [.481,.058,-1.058,.036],[.769,.04,-1.094,.018]]);
  spot(g,fur,0,.653,-.093,.473,.64,.511,.289,12);
  spot(g,light,0,.655,.074,.438,.591,.423,.323,11);
  spot(g,belly,0,.742,.173,.394,.494,.338,.22,10);
  for(const k of sides){
   spot(g,fur,.304*k,.411,.011,.251,.374,.316,.73,9);
   spot(g,shadow,.301*k,.127,.321,.139,.104,.315);
   for(let j=-1;j<=1;j++)spot(g,nose,.301*k+j*.072,.09,.559,.039,.058,.092,.17,6)
  }
 });
 const paws=part(g=>{
  for(const k of sides){
   sweep(g,fur,[[.266*k,0,0,.108],[.362*k,-.145,.089,.124],[.31*k,-.258,.259,.08],
    [.135*k,-.259,.357,.097,.088,shadow],[.094*k,-.222,.374,.051,.054,shadow]]);
   for(let j=-1;j<=1;j++)spot(g,nose,.114*k,-.237+j*.033,.411,.049,.019,.038,-.48,5)
  }
  rod(g,0x4c7039,[-.086,-.31,.353],[.24,-.056,.394],.016,0,4);
  quad(g,0x78af47,[0,-.222,.379],[.191,-.236,.471],[.341,-.016,.414],[.125,-.066,.369])
 });
 for(const [s,k,height,turn,eating] of [
  [818,1,1.51,-.88,true],[824,1,.95,-.42,false],[845,-1,1.59,.94,true],
  [876,1,1.4,-2.18,false],[890,-1,1.54,.84,false],[892,-1,.89,1.67,true],
  [931,1,1.34,-.86,false],[947,-1,1.33,2.1,true],[987,1,1.54,-1.03,true],
  [1009,1,1.61,-2.44,false],[1017,-1,1.49,2.06,false]
 ]){
  const p=add(s,k),model=body(p,0,0,0,height);
  model.rotation.y=turn;
  const face=head(model,0,1.331,.107),hands=paws(model,0,1.024,.11);
  p.tick=(t,d,forward)=>{
   const e=t*2.2+s,chew=eating?(.5+.5*sin(e*1.7)):0;
   face.position.y=1.337+.025*cos(e)-.045*chew;
   face.rotation.x=.15*sin(e)+.32*chew;
   face.rotation.z=k*.13*cos(e*.7);
   face.rotation.y=clamp(-k*(forward?1.06:2.07)-turn,-.73,.73)+.137*sin(e*.66);
   hands.rotation.x=-(.04+.45*chew+.066*cos(e));
  }
 }
}

function dingoes(add){
 const ochre=0xc7843b,rust=0x985427,pale=0xffe3a7,white=0xfff8e7;
 const head=part(g=>{
  sweep(g,ochre,[[0,-.018,-.341,.034],[0,.018,-.183,.266,.269],
   [0,0,.047,.314,.305],[0,-.077,.276,.18,.173],[0,-.124,.525,.118,.106]],13);
  spot(g,white,0,-.223,.271,.151,.084,.262,.042);
  spot(g,nose,0,-.087,.531,.137,.095,.099,.23,10).gloss=.26;
  for(const k of sides){
   sweep(g,ochre,[[.148*k,.09,-.102,.16],[.182*k,.278,-.122,.142,.089],
    [.222*k,.524,-.12,.039,.042,rust],[.229*k,.569,-.113,.002,.002,rust]]);
   faces(g,0x9e5232,[[.081*k,.189,-.018],[.239*k,.467,-.058],[.292*k,.213,-.02]],[0,1,2]);
   spot(g,cream,.202*k,-.122,.108,.115,.133,.187,.36,9);
   spot(g,pale,.153*k,-.152,.286,.069,.081,.172,.28,8);
   spot(g,rust,.196*k,.028,.226,.087,.066,.044,-.13);
   bead(g,.197*k,.029,.249,.052,k);
   spot(g,pale,.2*k,.127,.211,.085,.024,.035).rotation.z=-.35*k;
   rod(g,0x3c2318,[.125*k,-.187,.51],[.211*k,-.175,.224],.019,0,5)
  }
 });
 const body=part(g=>{
  sweep(g,ochre,[[0,1,-.86,.044],[0,.983,-.714,.29,.346],[0,.971,-.399,.312,.311],
   [0,.931,-.087,.311,.338],[0,.928,.311,.343,.454],[0,.98,.607,.32,.406],
   [0,1.118,.759,.257,.32],[0,1.362,.885,.222,.241],[0,1.428,.93,.14]],12);
  spot(g,cream,0,1.033,.764,.218,.415,.168,.384,9);
  spot(g,pale,0,.591,.29,.262,.116,.359,.25);
  for(const k of sides)spot(g,rust,k*.261,1.061,.572,.075,.26,.158,.62)
 });
 const tail=part(g=>sweep(g,ochre,[[0,0,0,.085],[0,-.091,-.262,.14],[0,-.277,-.529,.17],
  [0,-.51,-.76,.146],[0,-.577,-.93,.12,.12,white],[0,-.563,-1.135,.008,.008,white]],11));
 const leg=[false,true].map(front=>part(g=>{
  const dir=front?-1:1;
  spot(g,ochre,0,-.151,.03*dir,.157,.354,front?.148:.205,-.233*dir,9);
  sweep(g,ochre,[[0,-.28,.066*dir,.116],[0,-.509,.085*dir,.09],[0,-.729,-.069*dir,.07,.073,pale],
   [0,-.902,-.044*dir,.057,.053,white],[0,-.951,.014,.074,.067,white]]);
  spot(g,white,0,-.958,.067,.105,.087,.154);
  for(let n=-1;n<=1;n++)spot(g,0xf8ebcd,.053*n,-.981,.164,.043,.045,.074,0,5)
 }));
 for(const [s,k,angle,size,run] of [[4069,-1,.88,1.43,false],[4092,1,-.21,1.19,true],
   [4113,-1,1.72,1.32,false],[4949,1,-1.07,1.46,false],[4975,1,-2.991,1.3,true],[5021,-1,.16,1.48,true],[5054,1,-2.09,1.44,false]]){
  const g=add(s,k),pose=group(g),c=body(pose),headPose=head(c,0,1.49,.935),brush=tail(c,0,1.124,-.651);
  pose.scale.setScalar(size);pose.rotation.y=angle;
  const shadow=group(pose);shade(shadow,0,.071,0,.66,1.34,.45);batch(shadow).range=90;
  const limbs=[];
  for(const i of [0,1])for(const j of sides)limbs.push([leg[i](c,.213*j,1.041,i?.48:-.57),j*(2*i-1)]);
  const origin=g.position.clone(),dest=land(null,s+(cos(angle)>0?-14:14),k,3.73);
  let start;
  g.tick=(t,d)=>{
   if(!run){
    brush.rotation.y=.28*sin(t*3+s);
    headPose.rotation.y=.56*sin(t*1.41+s);
    headPose.rotation.x=-.04+.19*cos(t*1.73+s)-.21*max(0,sin(t*1.2+s));
    return
   }
   if(d>89||t<start)start=undefined;
   if(d<64&&start===undefined)start=t;
   const u=start===undefined?0:clamp((t-start)/2.41),phase=TAU*5*u;
   const amplitude=min(1,u*10,(1-u)*10);
   g.position.lerpVectors(origin,dest.position,u);
   c.position.y=amplitude*(.069*sin(phase*2)-.087);
   brush.rotation.y=.23*sin(phase)*amplitude;brush.rotation.x=-.287*amplitude;
   headPose.rotation.x=.075*cos(2*phase)*amplitude;
   for(const [limb,dir] of limbs)limb.rotation.x=.67*dir*sin(phase)*amplitude
  }
 }
}

// Broken arcs keep enough of the turquoise water visible between wakes.
function wakeMesh(r){
 return part(g=>{
  for(let i=0;i<48;i++){
   const a=i*TAU/48,b=a+.05+r()*.084;
   const p=(u,d)=>[d*cos(u),.021,d*sin(u)];
   const d=1+r()*.16;
   quad(g,i%4?wake:0x85ded8,p(a,d),p(b,d),p(b,d-.022-r()*.081),p(a,d-.02))
  }
 })
}
function shark(big){
 const back=big?0x254866:0x52677a,mid=big?0x477081:0x839ca6;
 const body=part(g=>{
  // Long caudal peduncle and countershaded flank. The Ningaloo animal
  // gets a flat, wide mouth, raised lateral ridges and rows of white spots.
  const profile=[[-1.87,.09,.105],[-1.35,.196,.227],[-.99,.29,.357],[-.32,.414,.438],[.32,.465,.488],
   [.91,.471,.441],[1.37,big?.487:.381,big?.398:.344],[1.71,big?.466:.228,big?.321:.209],
   [1.96,big?.441:.119,big?.22:.101],[2.11,big?.362:.019,big?.114:.018],[2.15,.021,.006]];
  const v=[],idx=[],c=[],n=18;
  for(const [z,w,h] of profile){
   for(let i=0;i<n;i++){
    const a=TAU*i/n,y=sin(a),j=v.length,b=j+(i===n-1?1-n:1);
    v.push([w*cos(a),y*h,z]);c.push(y>.18?back:y>-.27?mid:0xe6f4ed);
    if(j>=n)idx.push(j-n,b-n,j,b-n,b,j)
   }
  }
  faces(g,c,v,idx,.169);
  for(const k of sides){
   // Paired swept pectorals.
   faces(g,mid,[[k*.37,-.06,.93],[k*.76,-.127,.52],[k*1.24,-.205,-.041],
    [k*1.28,-.231,-.201],[k*.71,-.181,.072],[k*.367,-.109,.056],[k*.62,-.063,.499]],
    [0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6],.117);
   const x=k*(big?.474:.321);
   bead(g,x,.082,1.526,big?.041:.047,k);
   for(let j=0;j<5;j++){
    const z=.746+j*.104;
    rod(g,0x192f3e,[.471*k,-.101,z],[k*(big?.449:.413),.209,z-.042],.012,.16,4)
   }
   if(big){
    rod(g,cream,[.4*k,-.065,2.032],[0,-.065,2.18],.048,.08,6);
    rod(g,nose,[.421*k,-.019,2.033],[0,-.024,2.19],.046,.08,6)
   }
  }
  if(big){
   for(let j=1;j<profile.length-1;j++)for(let u=0;u<3;u++){
    const a=profile[j-1],b=profile[j],f=u/3;
    const [z,w,h]=b.map((v,i)=>v*f+a[i]*(1-f));
    for(let i=0;i<11;i++){
     const angle=(i+.16+.35*sin(j+u))*PI/10;
     const dot=spot(g,j%3===1&&u===1?0x95bbbd:0xe9f6e6,
      w*1.003*cos(angle),h*1.003*sin(angle),z+.037*sin(i+u),.026,.014,.032,0,5);
     dot.rotation.z=angle-PI*.5
    }
   }
  }
  // Slightly swept dorsal and smaller rear fin.
  for(const [z,y,h] of [[-.21,.332,big?.59:.77],[-1.377,.175,.24]]){
   sweep(g,back,[[0,y,z,.106*h,.539*h],[0,y+.44*h,z-.131*h,.068*h,.28*h],
    [0,y+.92*h,z-.367*h,.035*h,.086*h],[0,y+h,z-.447*h,.02,.022,big?mid:0x173547]],7)
  }
 });
 const tail=part(g=>{
  sweep(g,back,[[0,-.476,-.432,.007],[0,-.271,-.24,.052,.106],[0,0,-.117,.101,.161],
   [0,.189,-.192,.068,.133],[0,.628,-.605,.044,.109],[0,.741,-.816,.01,.016]],9)
 });
 return (p,scale)=>{
  const model=body(p,0,0,0,scale);
  const fluke=tail(model,0,0,-1.769);
  return {model,fluke}
 }
}
function patrols(add,r){
 const small=shark(false),large=shark(true),foam=wakeMesh(r);
 for(const [s,x,scale,width] of [
  [4531,-11.95,1.59,1.83],[4569,-14.3,1.85,2.76],[4618,-11.49,1.4,1.54],[4660,-13.8,1.77,3.09],
  [4722,-12.37,1.68,2.15],[4775,-13.77,1.72,3.1],[4802,-15.68,1.53,3.28],[4844,-12.07,1.83,1.8],
  [5540,-43.66,4.58,5.61],[5721,-46.4,4.81,5.48],[5801,-43.13,4.47,5.6]
 ]){
  const big=s>5000,base=add(s,0,x,sea),p=group(base);
  const {model,fluke}=(big?large:small)(p,scale);
  const wash=foam(p),rear=foam(p);
  const phase=r()*TAU,speed=(big?.176:.294)*(1+r()*.36);
  base.tick=t=>{
   const u=t*speed+phase,wave=t*(big?2.04:4.38)+s,length=big?18:10;
   p.position.set(width*cos(u),0,length*sin(u));
   p.rotation.y=atan2(-width*sin(u),length*cos(u));
   model.position.y=scale*((big?.053:-.101)+.079*sin(u*6));
   model.rotation.set(.046*sin(wave*.55),.05*sin(wave-.55),.062*sin(wave*.83));
   fluke.rotation.y=.54*sin(wave);
   wash.scale.set(scale*(.576+.036*sin(wave)),1,scale*2.27);
   rear.position.z=-2.31*scale;
   rear.scale.set(scale*(.3+.089*cos(wave)),1,scale*(.74+.21*sin(wave)))
  }
 }
}

function crocodiles(add,r){
 const dark=0x394329,hide=0x687341,light=0xa5ad58,pale=0xe6c383;
 const foam=wakeMesh(r);
 const head=part(g=>{
  // Eye ridges and nostrils remain above the surface as the body submerges.
  sweep(g,hide,[[0,0,-.26,.25,.143],[0,.041,-.043,.362,.214],[0,0,.27,.298,.151],
   [0,-.037,.621,.205,.092],[0,-.018,.898,.168,.073],[0,-.02,1.04,.181,.084],
   [0,-.057,1.119,.134,.057],[0,-.081,1.157,.001]],13);
  for(const k of sides){
   spot(g,dark,.252*k,.177,.117,.113,.128,.191,.13);
   spot(g,0xdb9f38,.297*k,.201,.212,.082,.081,.094,.08,8);
   spot(g,nose,.333*k,.204,.265,.034,.057,.027,.16,7);
   spot(g,dark,.088*k,.033,1.027,.054,.046,.066);
   for(let j=0;j<9;j++){
    const z=.272+.095*j,x=.263-.012*j;
    sweep(g,cream,[[x*k,-.079,z,.036],[x*k,-.153-j%3*.022,z+.012,.004]],5)
   }
  }
 });
 const jaw=part(g=>{
  sweep(g,pale,[[0,-.024,0,.279,.079],[0,-.037,.332,.23,.079],[0,-.014,.643,.162,.079],
   [0,.013,.895,.15,.06],[0,.017,.974,.004,.004]],9);
  spot(g,0x9e4837,0,.021,.442,.181,.051,.407,-.023,9);
  for(const k of sides)for(let j=0;j<7;j++){
   const z=.241+j*.108,x=.214-.014*j;
   sweep(g,cream,[[k*x,0,z,.024],[k*x,.102,z,.004]],5)
  }
 });
 const body=part(g=>{
  sweep(g,hide,[[0,0,-1.113,.208,.187],[0,.016,-.77,.371,.263],[0,.027,-.23,.523,.326],
   [0,.057,.393,.512,.289],[0,.083,.883,.361,.243],[0,.083,1.187,.269,.183]],12);
  for(let i=-2;i<=2;i++)for(let j=-5;j<=5;j++){
   const z=j*.174,k=1-.39*z*z;
   const y=.34-.039*i*i-.088*z*z;
   spot(g,j%3===0?light:dark,.151*i*k,y,z,.067,.073,.104,.365,6)
  }
  for(const k of sides)for(const z of [-.641,.554]){
   sweep(g,hide,[[k*.311,-.046,z,.133],[k*.694,-.212,z-.107,.139],[k*.646,-.29,z+.271,.103],
    [k*.763,-.302,z+.365,.084]],8);
   for(let j=-1;j<=1;j++)rod(g,pale,[k*.727,-.309,z+.307],[k*.717+.088*j,-.316,z+.537],.029,0,5)
  }
 });
 const tail=part(g=>{
  sweep(g,hide,[[0,0,.16,.25,.193],[0,0,-.23,.223,.224],[.076,.031,-.59,.156,.18],
   [.317,.028,-1,.089,.146],[.623,.015,-1.351,.06,.094],[.823,.027,-1.618,.004,.005]]);
  for(let i=0;i<9;i++){
   const f=i/9,x=.91*f*f,z=-1.718*f;
   spot(g,i%2?dark:light,x,.232-f*f*.157,z,.066,.126,.107,.23,6)
  }
 });
 for(const [s,k,bask,angle] of [[1149,-1,true,.73],[1185,1,false,2.82],[1220,-1,false,.21],
   [1264,-1,true,2.19],[1312,1,true,-1.09],[1371,-1,false,2.94],[1411,1,true,-2.24]]){
  const base=add(s,0,k*(bask?13.15:14.39),-1.45);
  const size=bask?1.91:1.67;
  const model=body(base,0,bask?1.9:-.003,0,size),snout=head(model,0,.142,1.059);
  const mouth=jaw(snout,0,-.163,.128),tip=tail(model,0,0,-1.004);
  const wash=foam(base);
  wash.scale.set(2.01,1,4.46);wash.rotation.y=angle;
  if(bask){
   const rock=group(base);
   rock.rotation.y=angle;
   spot(rock,0x98663e,0,.123,.37,2.16,1.285,4.23,.016,10);
   spot(rock,0xb78456,-1.49,.221,1.186,.94,.74,1.147,-.14,7);
   spot(rock,0xa8734c,1.23,.287,-1.812,.89,.811,1.407,.17,7);
   batch(rock).range=176
  }
  base.tick=t=>{
   const u=1.7*t+s,v=.34*t+angle;
   if(!bask){
    model.position.x=wash.position.x=1.82*cos(v);
    model.position.y=-.072+.093*cos(u*1.17);
    model.position.z=wash.position.z=6.94*sin(v);
    model.rotation.y=wash.rotation.y=atan2(-1.82*sin(v),6.94*cos(v))
   }else model.rotation.y=angle;
   snout.rotation.x=bask?-.192-.133*cos(u):-.061;
   mouth.rotation.x=(bask?.47:.045)*(.77+.59*cos(u));
   tip.rotation.y=(bask?.068:.49)*sin(2.31*u)
  }
 }
}

// Pelicans climb across the Pacific Drive in formation. The long bill and
// black primaries keep a readable silhouette against the sky from either leg.
function pelicans(add,r){
 const white=0xfffbeb,black=0x20242e;
 const pelican=part(g=>{
  spot(g,white,0,0,0,.261,.261,.67,-.062,11);
  sweep(g,white,[[0,.018,-.42,.181],[0,.117,-.662,.134],[0,.241,-.677,.113],
   [0,.277,-.497,.114],[0,.43,-.527,.094],[0,.539,-.695,.124]],11);
  spot(g,white,0,.553,-.742,.143,.147,.214,.031,10);
  // The pouch hangs below a narrow salmon-coloured bill.
  sweep(g,0xfb9179,[[0,.523,-.815,.09,.063],[0,.471,-1.02,.12,.093],
   [0,.449,-1.356,.083,.089],[0,.403,-1.604,.025,.016]]);
  rod(g,0xffbe9e,[0,.609,-.822],[0,.461,-1.571],.048,.02,7);
  spot(g,0xdf5941,0,.414,-1.576,.052,.064,.052);
  for(const k of sides){
   spot(g,0xefe394,k*.116,.611,-.801,.043,.048,.083);
   spot(g,black,k*.143,.621,-.814,.03,.029,.032);
   spot(g,0x9ea2a1,k*.151,.023,.55,.069,.044,.243);
   quad(g,black,[0,.042,.472],[k*.194,.097,.392],[k*.169,.062,.798],[0,.078,.873])
  }
 });
 const arm=part(g=>{
  spot(g,white,.563,.049,-.149,.647,.102,.302,.083,8);
  spot(g,black,.607,.028,.151,.608,.057,.253,.051,8);
  for(let i=0;i<9;i++){
   const x=.222+i*.102;
   quad(g,black,[x,.059,.019],[x+.123,.063,.181],[x+.165,.04,.431],[x+.06,.054,.422])
  }
 });
 const tip=part(g=>{
  quad(g,black,[0,.03,-.437],[.643,.038,-.238],[.917,-.027,.208],[.01,.029,.362]);
  quad(g,white,[0,.052,-.441],[.572,.054,-.267],[.468,.055,-.018],[0,.051,.07]);
  for(let j=0;j<6;j++){
   const x=.809-.103*j,z=.229+j*.073;
   quad(g,black,[.081,.027,-.267],[.62,.034,-.179],[x+.193,.044,z],[x+.056,.04,z+.04])
  }
 });
 for(const at of [1570,3380,5480,6980,7680]){
  const base=add(at,0,0,frame(at).pos.y);
  const flock=[];
  for(let i=-2;i<=2;i++){
   const p=pelican(base,0,0,0,1.13+.25*r());
   const joints=sides.map(k=>{
    const a=arm(p);a.scale.x=k;
    return {k,a,b:tip(a,1.036,.045,0)}
   });
   flock.push({i,p,joints,phase:r()*TAU})
  }
  base.tick=(t,d,forward,dist)=>{
   // Trigger on approach. Behind the car they gain height and fan out.
   const target=forward?dist:-dist,dx=clamp(target/115,-1,1);
   const slot=21*dx+2*sin(t*.31+at);
   for(const {i,p,joints,phase} of flock){
    const a=6.91*t+phase,gain=.52+.41*sin(1.32*t+i);
    p.position.set(slot-i*5,4.69+abs(i)*.63+.34*sin(a)+12*max(0,-dx)+7*dx*dx,abs(i)*-4.69+3*cos(t*.8+i));
    p.rotation.set(-.08*dx,PI*.44-.08*i,.066*cos(t+i),'YXZ');
    for(const {a:arm,b:tip,k} of joints){
     arm.rotation.z=k*(.113+gain*.54*sin(a));
     tip.rotation.z=-.19+gain*.448*sin(a-.831)
    }
   }
  }
 }
}

function dolphins(add){
 const pod=cetacean(false),jet=splash();
 for(const [s,x] of [[6363,38],[6928,48]]){
  const base=add(s,0,x,sea);
  const school=[[-6,7,.29,1.38],[1,0,0,1.57],[9,-5,.56,1.29]].map(([u,v,delay,k])=>{
   const {animal,flukes}=pod(base,k);
   const start=jet(base,u,v+14,2.3),end=jet(base,u,v-14,2.69);
   return age=>{
    const d=age-delay,h=7.32;
    animal.visible=abs(d)<1.47;
    if(animal.visible){
     animal.position.set(u,h*(1-d*d),v-14*d);
     animal.rotation.x=atan2(-2*h*d,14);
     flukes.rotation.x=.31*sin(7.06*d)
    }
    start((d+1.02)*1.44);end((d-.86)*1.3)
   }
  });
  let last,time,age;
  base.tick=(t,d,forward,dist)=>{
   const gap=dist*(forward?1:-1);
   if(last==null||gap>145||t<time||abs(gap-last)>25)age=(69-gap)/54;
   else age+=max(.6*(t-time),(last-gap)/54);
   last=gap;time=t;
   for(const swim of school)swim(age)
  }
 }
}

export function bigWild(root,region){
 const r=seeded(78032),cast=coastCast(root,r,land,REFLECT),live=[];
 wildflowers(root,region);
 function add(s,k,x,y){
  let base;
  if(k)base=land(root,s,k,3.73);
  else{
   const f=frame(s),p=f.at(x);
   base=group(root,p.x,y,p.z);base.rotation.y=f.yaw
  }
  base.visible=false;
  live.push([s,base]);
  return base
 }
 function mob(s,k){
  cast.roo(s+4,k,-k*.834,1.37,0,'mum',3.64);
  cast.roo(s+17,-k,k*1.191,1.26,1,'graze',4.24);
  cast.roo(s+24,-k,k*1.67,1.42,2,'look',3.53);
  cast.roo(s+36,k,-k*3.078,1.215,0,'hop',3.77);
  cast.roo(s+49,k,-k*1.793,1.286,1,'mum',3.83);
  cast.roo(s+61,-k,k*2.22,1.315,0,'look',3.48);
  cast.roo(s+76,-k,k*.092,1.222,2,'hop',3.52)
 }
 if(region==='west'){
  quokkas(add);patrols(add,r);
  mob(1900,-1);mob(2530,1);mob(7080,-1)
 }else if(region==='red'){
  crocodiles(add,r);dingoes(add);
  mob(3811,-1);mob(4721,1)
 }else{
  mob(1031,1);
  for(const s of [2840,3907]){
   cast.tree(s,1,-.831,1.625,0,1.69,true);
   cast.tree(s+13,-1,1.33,1.557,1,1.556,false,true);
   cast.tree(s+25,1,-2.17,1.665,2,1.78,true)
  }
  pelicans(add,r);dolphins(add)
 }
 return (t,q)=>{
  const s=q?.s||0,at=outward(s);
  cast.update(t,q);
  for(const [station,obj] of live){
   const dist=station-at,d=abs(dist);
   obj.visible=d<163;
   if(obj.visible)obj.tick(t,d,s<=HALF,dist)
  }
 }
}
