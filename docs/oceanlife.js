// Great Ocean Road wildlife. All models use the same coordinate system as
// the kart, nose towards -Z. Only rigid parts are batched, so the gulls
// can bend their outer wings independently of the shoulder stroke.
import {V,group,ball,faces,batch,clamp,PI,TAU} from './render.js';
import {stamp,seeded} from './ribbons.js';
import {frame} from './track.js';

const {sin,cos,abs,max,atan2}=Math;
const sea=-12,white=0xfffdf2,ink=0x13202f,foam=0xe4ffff;
const sides=[-1,1];

function body(g,sections,paint,gloss){
 const v=[],col=[],ix=[],n=16;
 for(const [z,h,w,d] of sections){
  for(let i=0;i<n;i++){
   const a=i*TAU/n,x=sin(a),y=cos(a),j=v.length,k=j+(i===n-1?1-n:1);
   v.push([w*x,h+y*d,z]);
   col.push(paint(y,z));
   if(j>=n)ix.push(j-n,j,k-n,k-n,j,k)
  }
 }
 faces(g,col,v,ix,gloss)
}

// A breaching humpback and a sleeker pod of bottlenose dolphins. The spine
// arches more towards the flukes, which trail the body on re-entry.
export function cetacean(whale){
 const g=group(null),back=whale?0x172d41:0x235477;
 const sections=whale?[
  [-9,-.3,.03,.04],[-8.5,-.26,1.22,.62],[-7,-.24,1.88,1.28],
  [-4,0,2.01,1.86],[-1,.22,1.98,2.01],[2,.28,1.62,1.59],
  [4,.16,1.1,1.08],[6,-.25,.61,.74],[8,-1,.32,.38],[9,-1.5,.19,.19]
 ]:[
  [-3.1,-.12,.02,.02],[-3,-.13,.17,.1],[-2.38,-.12,.23,.17],
  [-2.2,0,.32,.31],[-2,.08,.41,.46],[-1.45,.14,.56,.6],
  [-.53,.19,.64,.68],[.33,.2,.58,.61],[1.32,.08,.37,.44],
  [2.18,-.14,.19,.24],[2.82,-.47,.095,.11]
 ];
 body(g,sections,(y,z)=>y>.21?back:y>-.28?(whale?0x304b60:0x548eaa):
  y<-.69||z< -2.37?0xf5f4dc:0x96bec7,.38);
 if(whale){
  // Parallel throat grooves follow the changing girth under the jaw.
  for(let j=-5;j<=5;j++){
   const v=[],ix=[];
   for(const [z,h,w,d] of sections.slice(1,6)){
    const i=v.length;
    for(const a of [j*.169,j*.169+.041])v.push([(w+.016)*sin(a),h-(d+.016)*cos(a),z]);
    if(i)ix.push(i-2,i-1,i,i-1,i,i+1)
   }
   faces(g,0x8da8b2,v,ix,.04)
  }
 }
 const fins=group(g),tail=group(null);
 if(whale)fins.scale.set(3.05,2.55,3.13);
 for(const k of sides){
  // Swept pectoral fin, tapering to a rounded tip.
  const a=k*(whale?1.43:.91),b=k*(whale?1.92:1.29);
  faces(fins,whale?white:back,[[.47*k,-.08,-1.08],[a,-.38,-.43],[b,-.6,.23],[a,-.42,.1],[.39*k,-.29,-.38],[.84*k,-.25,-.42]],
   [0,1,5,1,2,5,2,3,5,3,4,5,4,0,5],.12);
  faces(tail,back,[[0,.06,-.18],[k*.74,0,-.06],[k*1.04,.08,.35],[k*.56,-.07,.24],[k*.21,-.13,.28],[0,-.09,.18]],
   [0,1,3,1,2,3,0,3,4,0,4,5],.22);
  ball(fins,ink,.46*k,.035,-1.86,.065,.058,.087,.42,7);
  if(whale){
   for(let j=0;j<5;j++)ball(fins,0xc8ccbd,k*(.34+j*.058),.11+j*.057,-2.52+j*.24,.038,.04,.055,.23,6)
  }
 }
 const dorsal=group(fins);
 if(whale){dorsal.position.set(0,.026,1);dorsal.scale.set(1,.69,.72)}
 faces(dorsal,back,[[0,.7,-.29],[0,1.13,.08],[0,1.35,.55],[0,1.02,.44],[0,.62,.72],[.095,.77,.26],[-.095,.77,.26]],
  [0,1,5,1,2,5,2,3,5,3,4,5,0,5,4,0,6,1,1,6,2,2,6,3,3,6,4,4,6,0],.16);
 batch(g);batch(tail);
 return (parent,scale)=>{
  const animal=stamp(parent,g,V(),0,scale);
  const flukes=stamp(animal,tail,whale?V(0,-1.37,8.77):V(0,-.47,2.82),0,whale?3.15:1);
  return {animal,flukes}
 }
}

function gull(){
 const g=group(null),bill=0xf44622,wing=group(null),tip=group(null);
 body(g,[[-.39,.066,.01,.01],[-.18,.035,.14,.14],[.06,0,.165,.16],[.32,0,.103,.093],[.51,.02,.02,.03]],
  (y,z)=>y>.5&&z>-.24?0xb0c3d4:white,.03);
 ball(g,white,0,.115,-.324,.119,.135,.145,.03,9);
 for(const k of sides){
  ball(g,ink,k*.103,.145,-.363,.023,.026,.022,.42,6);
  ball(g,bill,k*.059,-.084,.31,.025,.021,.09,.05,6);
 }
 body(g,[[-.64,.072,.001,.001],[-.595,.1,.038,.034],[-.431,.094,.053,.052]],()=>bill,.03);
 faces(g,white,[[0,.03,.23],[-.25,.074,.63],[0,.087,.71],[.25,.074,.63]],[0,1,2,0,2,3],.03);
 faces(wing,[white,0xd7e2e7,white,white,0xb4cad8,0xbbd0df],
  [[0,.06,-.17],[.37,.13,-.16],[.67,.08,-.24],[.67,.026,.115],[.29,.051,.25],[0,.048,.24]],
  [0,1,4,0,4,5,1,2,3,1,3,4],.04);
 faces(tip,[white,0xd4e0e6,ink,ink,white],[[0,0,-.24],[.33,-.066,-.157],[.67,-.15,.13],[.44,-.114,.107],[0,-.054,.115]],
  [0,1,4,1,3,4,1,2,3],.035);
 for(let i=0;i<4;i++){
  const x=.66-i*.082,z=.135+i*.034;
  faces(tip,ink,[[.2,-.075,-.128],[x,-.16,z],[x-.047,-.141,z+.01],[.095,-.073,.082]],[0,1,2,0,2,3],.02);
 }
 batch(g);batch(wing);batch(tip);
 return (root,scale)=>{
  const bird=stamp(root,g,V(),0,scale,185);
  const joints=sides.map(k=>{
   const inner=stamp(bird,wing,V(),0,1,185);
   inner.scale.x=k;
   return {k,inner,outer:stamp(inner,tip,V(.67,.08,0),0,1,185)}
  });
  return {bird,flap(phase,strength){
   for(const {k,inner,outer} of joints){
    inner.rotation.z=k*(.11+strength*sin(phase));
    outer.rotation.z=-.1+strength*.68*sin(phase-.87)
   }
  }}
 }
}

function air(root){
 const makeGull=gull(),r=seeded(274);
 // Circling out over the water, alternating short flaps with glides.
 const flights=[165,837,1208,1500,2290,2670,2896].map(s=>{
  const p=frame(s).pos,g=group(root,p.x-26,p.y+11,p.z);
  const birds=Array.from({length:4},()=>makeGull(g,1.22+r()*.52));
  return {s,g,birds}
 });
 const flock=group(root);
 const birds=Array.from({length:7},(_,i)=>({
  ...makeGull(flock,1.04+r()*.29),lane:(i-3)*2.55,
  offset:r()*8+abs(i-3)*2.8,height:r()*1.75,beat:13+r()*4
 }));
 // Over the two towns and at the turnaround. No low crossings near the
 // glass span, and no collision proxies or influence on steering.
 const passes=[591,2982,4184];
 let active,progress,last;
 return (t,s)=>{
  const shore=s>3072?5824-s:s;
  for(const {g,birds,s:at} of flights){
   g.visible=abs(shore-at)<280;
   if(!g.visible)continue;
   birds.forEach(({bird,flap},i)=>{
    const a=t*.54+at-i*.24,r=22+2.32*i;
    bird.position.set(r*cos(a),1.1*i+1.5*sin(2*a),r*sin(a));
    bird.rotation.set(.13*cos(2*a),PI-a,-.33,'YXZ');
    flap(i+t*14,.07+.42*max(0,cos(t*2.2+i)))
   })
  }
  const at=passes.find(x=>s>x-180&&s<x+57);
  flock.visible=at!==undefined;
  if(!flock.visible){active=null;return}
  // A driver who stops on the road should still see the birds take off.
  progress=active===at?max(s-at,progress+18*(t-last)):s-at;
  active=at;last=t;
  const d=progress,side=at>3072?1:-1;
  if(d>57){flock.visible=false;return}
  birds.forEach(({bird,flap,lane,offset,height,beat},i)=>{
   const lift=clamp((d+34-offset)/49),spread=lift*lift;
   const cross=clamp((-d-31)/145);
   const x=side*34*cross*cross+lane*(.78+.71*spread)-side*spread*3;
   const f=frame(at+d*.43+11-offset);
   bird.position.copy(f.at(x,2.25+height+8*spread+6*cross+.19*sin(t*6+i)));
   bird.rotation.set(.04+lift*.52,f.yaw+side*cross*.53-(lane*.08-side*.3)*lift,.21*sin(t*3+i)-lane*.051*lift,'YXZ');
   flap(t*beat+i,.22+.51*lift)
  })
 }
}

export function splash(){
 const crown=group(null),wake=group(null),r=seeded(325);
 // Broken crescents rather than solid rings. Individual jets rake away
 // from the impact, rising first and then falling into the expanding wake.
 for(let i=0;i<36;i++){
  const a=i*TAU/36,b=a+.08+r()*.14,h=.32+r()*.68;
  const p=(angle,rad,y)=>[rad*cos(angle),y,rad*sin(angle)];
  faces(wake,i%3?foam:0x78e7e7,[p(a,.78,.16),p(b,.86,.2),p(b,1,.16),p(a,1,.17)],[0,1,2,0,2,3]);
  faces(crown,i%4?foam:0x88dcec,[p(a,.24,0),p(a+.07,.47,h*.58),p(b,.44,0),p(a+.15,.72,h)],[0,1,2,1,3,2]);
  const [x,y,z]=p(a,.74+r()*.28,h+.03+r()*.24);
  faces(crown,foam,[[x-.029,y,z-.026],[x+.026,y,z+.023],[x,y+.067,z],[x+.02,y,z-.029]],[0,1,2,0,2,3,1,3,2])
 }
 batch(crown);batch(wake);
 return (root,x,z,size,blow=false)=>{
  const spray=stamp(root,crown,V(x,0,z));
  const ring=blow?null:stamp(root,wake,V(x,0,z));
  return (age,nozzle)=>{
   spray.visible=age>0&&age<1;
   if(spray.visible){
    const w=(.23+age)*size;
    if(nozzle)spray.position.copy(nozzle);
    spray.scale.set(w,4*age*(1-age)*size*(blow?4.1:1.03),w)
   }
   if(ring){
    ring.visible=age>0&&age<2.4;
    if(ring.visible)ring.scale.set(size*(.62+age),1-age*.4,size*(.89+age))
   }
  }
 }
}

function water(root){
 const whale=cetacean(true),dolphin=cetacean(false),jet=splash();
 // Locations are in the bays beyond the piers, facing the approach to
 // each bend. Offset the crests so the whole pod never jumps in unison.
 const encounters=[
  [108,-94,-152,2.64,true],[636,-72,-610,2.45,false],
  [1404,-119,-1125,.23,true],[1734,-94,-1408,3.03,false],
  [4010,-91,-1376,-1.83,true],[5541,-117,-273,3.03,false]
 ].map(([at,x,z,yaw,big])=>{
  const g=group(root,x,sea,z);
  g.rotation.y=yaw;
  const swimmers=(big?[[0,0,0,1.24]]:[[0,0,0,1.62],[-8,7,.36,1.36],[8,12,.77,1.19]]).map(([lane,lag,delay,scale])=>{
   const {animal,flukes}=(big?whale:dolphin)(g,scale);
   const reach=big?9:12,height=big?6.7:6.15;
   const start=jet(g,lane,lag+reach,big?5:1.89);
   const end=jet(g,lane,lag-reach,big?6.1:2.43);
   const blow=big&&jet(g,lane,lag+reach-4,2.76,true),nozzle=V();
   return age=>{
    const u=(age-delay)/(big?1.54:1.09);
    const y=height*(1-u*u);
    animal.visible=u> -1.68&&u<1.66;
    if(animal.visible){
     animal.position.set(lane,y,lag-reach*u);
     const pitch=atan2(-2*height*u,reach)+(big?.28*max(0,1-u*u):0);
     animal.rotation.set(pitch,0,big?.91+u*.65:.17*cos(u*PI),'YXZ');
     flukes.rotation.x=.32*sin(u*(big?4.1:6.4))
    }
    start((u+1.19)*1.38);
    end((u-.77)*1.33);
    if(blow){
     nozzle.set(0,1.72,-4.6).multiplyScalar(scale).applyQuaternion(animal.quaternion).add(animal.position);
     blow((u+1.32)*1.86,nozzle)
    }
   }
  });
  return {at,g,swimmers}
 });
 return (t,s)=>{
  for(const e of encounters){
   const d=s-e.at;
   e.g.visible=abs(d)<201;
   if(!e.g.visible){e.last=null;continue}
   // Start each breach on approach. Keep time advancing even if the
   // player brakes or stops to watch, and re-arm on the next lap.
   if(e.last==null||d< -99||abs(s-e.last)>25||t<e.time)e.age=d/44;
   else e.age+=max(.58*(t-e.time),(s-e.last)/44);
   e.last=s;e.time=t;
   for(const update of e.swimmers)update(e.age)
  }
 }
}

export function oceanLife(root){
 const birds=air(root),swimmers=water(root);
 return (t,q)=>{
  const s=q?.s??0;
  birds(t,s);
  swimmers(t,s)
 }
}
