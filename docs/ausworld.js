import {V,group,box,ball,cyl,rod,quad,faces,batch,PI,TAU,clamp} from './render.js';
import {frame,along} from './track.js';
import {greatOcean,coastBoosts,coastOffset} from './australia.js';
import {ribbonBatch,stamp,seeded} from './ribbons.js';
import {sign} from './coastsign.js';
import {coastFauna} from './coastfauna.js';
import {ausScenery} from './ausscenery.js';
import {oceanLife} from './oceanlife.js';

const {sin,cos,abs,max}=Math;
const chalk=0xfbf6e3,gold=0xffbf21,red=0xe14733,navy=0x152e3d,steel=0x728a91;
const wood=0x64402b,blue=0x00608e,green=0x086057,sea=-12,both=[-1,1];
const [inlet,beyond]=greatOcean.glass;
const between=(s,l,r,fade=32)=>clamp((s-l)/fade)*clamp((r-s)/fade);
const outcrop=s=>max(between(s,110,255),between(s,360,560),between(s,680,1170),between(s,1320,1540),between(s,2220,2800,78));
const clearing=s=>abs(s-459)<49||abs(s-1472)<30||abs(s-2013)<54;
const woods=s=>between(s,1760,2360,80);
const pick=(r,colours)=>colours[Math.floor(r()*colours.length)];
const waypoints=[
 [96,'AIREYS INLET',green],[295,'EASTERN VIEW',green],[399,'KANGAROOS',gold],
 [534,'LORNE',green],[723,'MOUNT\nDEFIANCE',blue],[985,'WYE RIVER',green],
 [1159,'GLASS BRIDGE\nNO RAILS',gold],[1426,'KENNETT RIVER',green],[1549,'APOLLO BAY',green],
 [1810,'GREAT OTWAY\nNATIONAL PARK',green],[1940,'KOALAS',gold],[2328,'GIBSON STEPS',blue],
 [2510,'TWELVE\nAPOSTLES',blue],[2662,'CHECKPOINT\nKEEP LEFT',gold]
];
const roadside=s=>waypoints.reduce((width,[at])=>max(width,clamp((32-abs(at-s))/13)),0);

// The two halves share a single ribbon, including the line markings. Only the
// return loops branch out, with open throats where the two traffic lanes meet.
function deck(root){
 const panes=group(root);
 const post=group(null);
 box(post,steel,0,.41,0,.13,.85,.15);
 box(post,chalk,0,.84,0,.19,.21,.18);
 box(post,red,0,.85,.1,.14,.12,.025,0,-1);
 box(post,gold,0,.85,-.1,.14,.12,.025,0,-1);
 batch(post);
 for(const [start,end] of [[0,2752],[2752,3072],[5824,6144]]){
  let a=frame(start),mesh;
  for(let s=start;s<end;s+=2){
   if((s-start)%80===0)mesh=ribbonBatch(root,490);
   const b=frame(s+2),band=mesh.between(a,b);
   const loop=start!==0,fork=loop&&Math.min(s+1-start,end-s-1)<43;
   const glass=s>=inlet&&s<beyond;
   if(glass){
    const p=quad(panes,0xa6f9fd,a.at(-8).toArray(),a.at(8).toArray(),b.at(8).toArray(),b.at(-8).toArray());
    p.gloss=-2.5;p.alpha=[.26,.26,.26,.26];
    for(const u of [-8,-4,0,4,8])band(u-.064,u+.064,.005,.005,0xcaeff1);
    if(s%4===0)mesh.face(a.at(-8),a.at(8),a.at(8).lerp(b.at(8),.06),a.at(-8).lerp(b.at(-8),.06),chalk);
    for(const k of both)band(k*7.65,k*8,0,0,s%4?0x00e2ef:chalk);
   }else{
    band(-8,8,0,0,0x4c535d,-1.23);
    if(!loop&&s%16<6)band(-.11,.11,.026,.026,chalk);
    for(const k of both){
     if(fork&&k>0)continue;
     const danger=(s>inlet-44&&s<inlet)||(s>=beyond&&s<beyond+44);
     band(k*7.06,k*7.26,.045,.045,chalk);
     band(k*7.46,k*8,0,.06,danger?s%4?gold:navy:loop?s%6?red:chalk:0x959792);
     band(k*7.91,k*7.91,.28,.61,steel);
     band(k*7.86,k*7.86,.48,.63,0xc0ccce);
     band(k*7.86,k*8.07,.63,.63,chalk);
     if(loop)band(k*8,k*9.14,.04,-2,0x718755);
     if(s%8===0)stamp(root,post,a.at(k*7.97),a.yaw,1,165)
    }
   }
   a=b;
   if((s+2-start)%80===0||s+2===end)mesh.finish()
  }
 }
 // Keep the white traffic arrows staggered as well. Use only the longer
 // gaps between boosts, with room for both markings outside the glass.
 for(let i=0;i<coastBoosts.length;i++){
  const a=coastBoosts[i]+coastOffset,b=coastBoosts[i+1]??2752;
  if(b-a<96||a<beyond&&b>inlet)continue;
  for(const k of both){
   // Follow the banking so neither end of the arrow clips into the road.
   const f=group(root),s=(a+b)/2+k*24;
   const at=(x,v)=>frame(s-k*v).at(k*3.6+x,.06).toArray();
   function paint(a,b,w,r){
    quad(f,chalk,at(-w,a),at(w,a),at(r,b),at(-r,b)).gloss=-1
   }
   for(let v=-3;v<1;v++)paint(v,v+1,.22,.22);
   for(let j=0;j<4;j++)paint(1+.55*j,1.55+.55*j,(4-j)*.32,(3-j)*.32);
   batch(f).range=180
  }
 }
 batch(panes).range=360;
 for(const s of [inlet,beyond]){
  const g=along(root,s);
  box(g,navy,0,-1.15,0,16.5,2.05,1.8);
  for(const k of both){
   box(g,steel,k*6,-24,0,1.7,46,2);
   for(let j=0;j<5;j++)rod(g,navy,[k*6,-j*8-.9,0],[-k*6,-j*8-8.9,0],.23);
   box(g,navy,8.4*k,1.52,0,.7,3.1,.7);
   for(let j=0;j<4;j++)box(g,gold,8.4*k,.6+j*.78,0,.76,.4,.76)
  }
  batch(g).range=240
 }
}
const grass=[0x63874e,0x84a955,0x769846,0x96ad5d],stone=[0x815339,0xa6694a,0xb07852,0xc99566,0xdba26c,0xe7b975];
const canopy=[0x1c534c,0x286655,0x477e55,0x589663];
// Each gum shares a single baked mesh. Ragged clusters with trailing leaves
// leave patches of sky between the forks, breaking up the roadside silhouette.
function tuft(g,r,x,y,z,w,h,c){
 const verts=[[x,y+h,z],[x,y-.72*h,z]],indices=[];
 const n=11;
 for(let i=0;i<n;i++){
  const a=i*TAU/n,d=w*(.67+r()*.52),l=cos(a),m=sin(a);
  const f=2+i*2,q=2+(i+1)%n*2;
  verts.push([x+d*l*.8,y+h*(.37+.45*r()),z+.61*d*m],[x+d*l,y-h*(.04+r()*.46),z+.83*d*m]);
  indices.push(0,q,f,f,q,q+1,q+1,f+1,f,1,f+1,q+1)
 }
 faces(g,c,verts,indices,0);
 // Hanging sprays of leaves at the windward edge.
 for(let i=0;i<15;i++){
  const a=i*2.4,d=w*(.58+r()*.37),u=x+cos(a)*d,v=z+sin(a)*d*.82;
  const b=y+h*(.06+.45*r()),k=w*(.18+.14*r());
  quad(g,i%3?c:0x709350,[u-k*sin(a),b,v+k*cos(a)],[u+.18,b+.26*h,v-.24],
   [u+k*sin(a),b,v-k*cos(a)],[u+.3*cos(a),b-h*(.61+.62*r()),v+.26*sin(a)]).gloss=0
 }
}
export function bush(r,tall){
 const g=group(null);
 if(tall){
  const bark=pick(r,[0xb7a682,0xc2bb9e,0x938875]);
  const fork=[.54-r(),3.7+r()*1.25,.42-r()*.9];
  rod(g,0x716350,[0,-2,0],[.18,1.55,.23],.39,0,7);
  rod(g,bark,[.18,1.21,.23],fork,.335,0,7);
  for(let j=0;j<6;j++){
   const a=j*2.4,l=cos(a),m=sin(a);
   const x=l*(1+j*.61),y=11-j*.78+r()*1.6,z=m*(1+j*.6);
   const branch=[x*.76+.6*m,fork[1]+(y-fork[1])*.4,z*.53];
   rod(g,bark,fork,branch,.172,0,5);
   rod(g,bark,branch,[x,y,z],.12,0,5);
   tuft(g,r,x,y,z,2.06+r(),1.45+r()*.54,canopy[(j+2)%4]);
   tuft(g,r,x-m*1.2,y-.78,z+l*1.2,1.52+r(),1.05,canopy[j%4])
  }
 }else for(let i=0;i<3;i++){
  const a=i*2.21;
  tuft(g,r,cos(a),.42+i*.13,sin(a),1.45,1.17,pick(r,grass))
 }
 return batch(g)
}
function coast(root,r){
 const shrubs=Array.from({length:3},()=>bush(r,false)),gums=Array.from({length:4},()=>bush(r,true));
 const terrain=ribbonBatch(root,3500);
 // Longitudinal slices fan out in world X past the shoulders, so rock spurs
 // never cut through the carriageway when it doubles back around a headland.
 function profile(s){
  const f=frame(s),a=f.at(-8),b=f.at(8),head=outcrop(s),otway=woods(s);
  const point=(edge,d,y)=>V(edge.x+d,y,edge.z);
  const turf=max(head,otway),blend=between(s,0,2752,80);
  const height=(15+head*19+otway*45+sin(s*.04)*6+r()*9)*blend;
  // Clear sightlines through cuttings and the two town high streets.
  const cut=max(roadside(s),between(s,1884,1977,18));
  const hamlet=between(s,511,714,21)||between(s,1557,1735,21);
  const face=11-turf*5+r()*2+cut*16+hamlet*24,shore=12+28*(1-head)+sin(s*.073)*2;
  const level=a.y-.24,drop=level-sea;
  const left=[
   a,point(a,-3.5,level+.09),point(a,-5.8-r()*2,level-.4),
   point(a,-8-r()*2,level-drop*.32),
   point(a,-10-r()*1.7,level-drop*.66),
   point(a,-12,sea+1.3),
   point(a,-shore-5,sea+.18),point(a,-shore-8,sea+.08),
   point(a,-shore-10-r()*3,sea+.09),point(a,-shore-16-r()*4,sea+.05),
   point(a,-shore-48,sea+.025)
  ];
  const right=[b,point(b,3,b.y-.08),point(b,face,b.y-.28)];
  for(let i=0;i<8;i++){
   const d=.105*(i+1);
   right.push(point(b,face+d*(17-13*turf)+r()*2,b.y+d*height+sin(s*.023+i)*.65))
  }
  right.push(point(b,face+24,b.y+height),point(b,face+76,b.y+height*.7),point(b,face+145,b.y+height*1.8+18*r()*blend),point(b,face+315,b.y+height*.9));
  if(s<inlet||s>beyond){
   if(s%12===0)stamp(root,pick(r,gums),right[11],r()*TAU,1+r()*1.4,355);
   if(s%8===0&&s>27&&s<2720&&cut<.35&&!clearing(s)){
    const tall=otway||s<156||s>340&&s<480||s>1040&&s<1540;
    if(s<490||s>695&&s<1540||s>1780){
     const at=right[1].clone().lerp(right[2],.42);
     const tree=tall&&r()<.74;
     stamp(root,pick(r,tree?gums:shrubs),at,r()*TAU,tree?.7+r()*(1+otway*1.2):.45+r()*.37,260)
    }
    if(otway||r()<.39&&s<2200)stamp(root,pick(r,otway?gums:shrubs),left[1],r()*TAU,otway?1.3+r()*1.24:.55+r()*.53,265)
   }
  }
  return {s,left,right,head,otway}
 }
 function join(mesh,a,b,palette){
  for(let i=1;i<a.length;i++){
   const c=palette[i-1];
   const coat=(c===0xb5ffff||c===0xaff8ee)?-1.46:(c===0x48dccd||c===0x19adb3)?-1.42:
    (c===0xeec584||c===0xffe8bb)?-1:(c>>16)>(c>>8&255)?-1.32:-.95;
   mesh.face(a[i-1],a[i],b[i],b[i-1],c,coat)
  }
 }
 const start=profile(0);
 let prev=start,tile;
 for(let s=4;s<=2752;s+=4){
  if(s%128===4)tile=ribbonBatch(root,555);
  const q=profile(s),c=q.head>.2?stone:grass;
  if(s<=inlet-2||s>beyond){
   join(tile,prev.left,q.left,[0x94ad61,0x76944d,0xc3895c,0xa56a4c,0x815339,0xeec584,0xffe8bb,0xb5ffff,0x48dccd,0x19adb3]);
   join(tile,prev.right,q.right,[0x94ad61,0x80964f,...Array.from({length:8},(_,i)=>q.otway>.6?pick(r,canopy):c[(Math.floor(r()*2)+Math.floor(i*.65))%c.length]),
    pick(r,grass),0x4d8155,0x426f52,0x315e53])
  }
  if(s===inlet-2||s===beyond){
   const edge=s===beyond?q:prev;
   const wall=edge.left.slice(0,7).reverse().concat(edge.right);
   for(let i=1;i<wall.length;i++){
    const a=wall[i-1],b=wall[i];
    for(let j=0;j<6;j++){
     const edge=(p,n)=>p.clone().setY(sea+(p.y-sea)*n/6);
     tile.face(edge(a,j),edge(b,j),edge(b,j+1),edge(a,j+1),stone[(j+(i%2))%6],-1.32)
    }
   }
  }
  if(s%128===0||s===2752)tile.finish();
  prev=q
 }
 // Two limestone shelves beneath the turnaround loops.
 for(const [s,k] of [[0,1],[2752,-1]]){
  const p=frame(s).pos;
  const row=(d,x,h)=>V(p.x+x,h,p.z+k*d);
  const side=d=>-68-8*sin(d*.045)+1.3*sin(.38*d)+2.13*sin(.22*d);
  function ledge(d){
   const x=side(d),y=p.y-1.48;
   return [row(d,360,y-.24),row(d,x+6,y),row(d,x,y+.34*sin(.24*d)),
    row(d,x-.7,y-1.14),row(d,x+.1,y-1.9),row(d,x-2.6,sea+3+.4*sin(d*.4)),
    row(d,x-2,sea+.84),row(d,x-4,sea+.34),row(d,x-9,sea+.12),row(d,x-20,sea+.08)]
  }
  for(let i=0;i<180;i+=3){
   join(terrain,ledge(i),ledge(i+3),[0x86a955,0x7c9847,0xc89a5d,0x8b583c,0xcd945d,0x956b50,0x745443,0xaff8ee,0x48dccd])
  }
  for(let j=0;j<21;j++){
   const p1=row(22+r()*146,59+r()*76,p.y-1.6);
   stamp(root,pick(r,gums),p1,r()*TAU,1+r()*1.45,350)
  }
  stamp(root,gums[0],row(74,0,p.y-1.6),0,1.55,300);
  for(let i=0;i<14;i++)stamp(root,pick(r,shrubs),row(80+17*cos(i*.45),19*sin(i*.45),p.y-1.6),i,1.7,185);
  // Weathered seaward lip, avoiding a straight cut at the edge of the reserve.
  for(const d of [0,180]){
   const end=x=>{
    const t=(d?1:-1)*clamp((-x-22)/28),wave=3*sin(x*.27)+.91*sin(x*.86);
    return [row(d,x,p.y-1.48),row(d+t*(4+wave),x,p.y-2),row(d+t*(6+wave),x,sea+4),
     row(d+t*(5+wave),x,sea+.35),row(d+t*(9+wave),x,sea+.2)]
   };
   for(let i=-68;i<360;i+=4)join(terrain,end(i),end(i+4),[0x849e51,0xcd955c,0x92613f,0xaff8ee])
  }
  for(const shoulder of [(s?prev:start).right,(s?prev:start).left]){
   for(let j=1;j<shoulder.length;j++){
    const a=shoulder[j-1],b=shoulder[j];
    terrain.face(a,b,b.clone().setY(sea),a.clone().setY(sea),0x856246,-1.32)
   }
  }
 }
 terrain.finish()
}


// Layered sea stacks. The individual flutes continue across strata, with a
// battered waterline, recessed brown seams and cream caps of softer limestone.
function apostle(root,r,x,z,w,h){
 const tile=ribbonBatch(root,570),n=16;
 const rows=[],strata=[0,.04,.14,.19,.37,.4,.54,.596,.76,.84,.93,.98,1];
 const radii=[1.26,1.18,.87,.88,.84,.87,.85,.76,.78,.74,.68,.59,.48];
 const base=Array.from({length:n},(_,i)=>1-r()*.23+i%2*.16);
 const top=Array.from({length:n},(_,i)=>1-.13*cos(i*.4)+.05*r());
 const shades=[0x60453a,0x845138,0xb57249,0xdd935c,0xa46547,0xebaf67,0xcd8550,0xf2bb75,0xffd789,0xe6a364,0xfcdb98,0xcbaa6e];
 for(let j=0;j<strata.length;j++){
  const y=strata[j];
  rows.push(Array.from({length:n},(_,i)=>{
   const a=i*TAU/n,d=w*radii[j]*base[i]*(.968+.064*r());
   return V(x+d*cos(a)+.24*w*y*y,sea+y*h*top[i],z+1.33*d*sin(a))
  }))
 }
 for(let i=0;i<n;i++){
  const nx=(i+1)%n;
  const light=.78+.14*cos((i+.5)*TAU/n)+.13*(i%2);
  for(let j=0;j<strata.length-1;j++){
   const a=rows[j],b=rows[j+1],c=shades[j];
   const col=(Math.floor((c>>16)*light)<<16)|(Math.floor((c>>8&255)*light)<<8)|Math.floor((c&255)*light);
   tile.face(a[i],a[nx],b[nx],b[i],col,-1.32)
  }
  const p=V(x,sea+h,z),cap=rows.at(-1);
  tile.face(cap[i],cap[nx],p,p,0x998f42,-.95);
  const rim=k=>rows[0][k].clone().setY(sea+.26);
  const foam=(k,r)=>rim(k).sub(V(x,0,z)).multiplyScalar(r).add(V(x,0,z)).setY(sea+.26);
  tile.face(rim(i),rim(nx),foam(nx,1.25),foam(i,1.25),0xe3fff2,-1.46);
  tile.face(foam(i,1.25),foam(nx,1.25),foam(nx,1.73),foam(i,1.73),0x3ee1cc,-1.42)
 }
 tile.finish()
}
function water(root,r,animate){
 const g=ribbonBatch(root,3500);
 for(let z=-3270;z<1060;z+=50)for(let x=-985;x<616;x+=50){
  g.face(V(x,sea,z),V(x+50,sea,z),V(x+50,sea,z+50),V(x,sea,z+50),x<-245?0x0866a3:0x0a8eb7,-1.42)
 }
 g.finish();
 for(let z=-2400;z<150;z+=160){
  const waves=ribbonBatch(root,470);
  for(let k=0;k<120;k++){
   const X=-26-r()*325,Z=z+r()*160,d=1.6+r()*12,y=sea+.22+r()*.22;
   const x=X+1+sin(k*.1)*2;
   waves.face(V(X,y,Z),V(x,y+.13,Z+d*.45),V(x-.7,y+.16,Z+d*.56),V(X-.16,y,Z),k%4?0x5edce3:0xe8fffc);
   waves.face(V(x,y+.13,Z+d*.45),V(x+.44,y,Z+d),V(x-.7,y+.16,Z+d*.56),V(x-.7,y+.16,Z+d*.56),k%3?0x26abd6:0xeffffc)
  }
  waves.finish()
 }
 for(const [s,x,width,h] of [[122,-100,14,27],[208,-158,28,37],[382,-106,11,22],[765,-158,9,21],[849,-197,21,16],
 [1058,-152,12,19],[1278,-41,15,28],[1328,-92,15,24],[2360,-113,23,54],[2400,-176,21,37],
 [2452,-119,11,33],[2494,-95,18,53],[2540,-167,26,57],[2580,-105,14,34],[2678,-199,16,48],[2752,-184,16,47],
 [2832,-228,22,39],[2892,-182,21,56],[2912,-109,22,47]]){
  apostle(root,r,x,frame(s).pos.z-(s>=2892?100:0),width,h)
 }
 const dinghy=(colour,i)=>{
  const p=group(null);
  const points=[[-1.7,3.4],[1.7,3.4],[1.68,-2],[0,-5],[-1.68,-2]];
  points.forEach(([x,z],j)=>{
   const [u,v]=points[(j+1)%5];
   quad(p,navy,[x,1.18,z],[u,1.18,v],[u*.9,-.42,v*.97],[x*.9,-.42,z*.97]);
   quad(p,chalk,[x,1.18,z],[u,1.18,v],[u,1.43,v],[x,1.43,z]);
   quad(p,wood,[x,1.18,z],[u,1.18,v],[0,1.18,0],[0,1.18,0])
  });
  box(p,chalk,0,1.79,.81,2.31,1.12,2.88);
  box(p,navy,0,2,.82,2.35,.35,2.65);
  cyl(p,chalk,0,6,-.72,.1,12,.062,5);
  for(let k=0;k<6;k++){
   const t=k/6,u=(k+1)/6;
   quad(p,k===1||k===4?colour:chalk,[0,2.81+t*8.35,-.65],[.7*(1-t),2.81+t*8.35,3.9-4.55*t],
    [.7*(1-u),2.81+u*8.35,3.9-4.55*u],[0,2.81+u*8.35,-.65]);
  }
  quad(p,colour,[0,2,-4.58],[0,2.4,-1],[0,10.75,-1],[0,10.75,-1]);
  return batch(p)
 };
 const sail=[red,gold,0x28bce0].map(dinghy);
 for(const [s,x] of [[265,-115],[308,-88],[577,-102],[656,-144],[936,-173],[1260,-5],[1614,-101],[1678,-69],[1684,-113],[2478,-185]]){
  const b=stamp(root,pick(r,sail),V(x,sea,frame(s).pos.z),r()*PI,1.1+r()*.6,400);
  animate.push(t=>{b.rotation.z=.067*sin(2.4*t+s);b.position.y=sea+.27*cos(2.4*t+s)})
 }

}
function lighthouse(root){
 const f=frame(202),p=f.at(-24);p.y=f.pos.y;
 const g=group(root,...p.toArray());
 // Split Point's red lantern, white conical tower and keeper's cottage.
 cyl(g,0x9b643b,0,-13.6,0,16,26,12,10);
 cyl(g,0xd5a15d,0,-1.68,0,13,2.2,12.5,12);
 cyl(g,0x93a54c,0,-.43,0,12.5,.6,12.3,12);
 cyl(g,chalk,0,14,0,4.25,28,2.38,22);
 for(const h of [1,24,25.3,26.14,27.52])cyl(g,chalk,0,h,0,h===1?4.68:2.5+(h-24)*.31,.53,undefined,20);
 for(const h of [6,11,16,21]){
  const d=4.25-h*.067;
  box(g,navy,d,h,0,.3,1.6,.91);
  box(g,navy,0,h,d,.91,1.6,.3)
 }
 cyl(g,navy,0,28,0,3.8,.35,3.8,20);
 cyl(g,red,0,28.77,0,2.48,1.36,2.34,18);
 cyl(g,0xffed8c,0,31.15,0,2.19,3.41,2.19,16,-1);
 for(let i=0;i<16;i++){
  const a=i*TAU/16,b=(i+1)*TAU/16;
  rod(g,navy,[3.62*cos(a),28,3.62*sin(a)],[3.62*cos(a),29.6,3.62*sin(a)],.05,0,5);
  rod(g,navy,[3.62*cos(a),29.6,3.62*sin(a)],[3.62*cos(b),29.6,3.62*sin(b)],.07,0,5);
  if(i%2===0)box(g,red,2.23*cos(a),31,2.23*sin(a),.18,3.62,.18)
 }
 cyl(g,red,0,33,0,2.7,.38,2.7,20);
 cyl(g,red,0,33.89,0,2.53,1.45,.58,20);
 cyl(g,navy,0,35.64,0,.15,2.36,.05,7);
 box(g,chalk,4.04,1.61,-5.7,6.8,3.54,4.24);
 for(const k of both)box(g,red,4.04,4,-5.7+k*1.28,7.3,.29,3.03).rotation.x=k*.45;
 batch(g).range=500
}
function township(root,r){
 for(const [s,name] of [[558,'LORNE'],[1592,'APOLLO BAY']]){
  for(let j=0;j<6;j++){
   const f=frame(s+j*19),p=f.at(18.4),g=group(root,...p.toArray());
   g.rotation.y=f.yaw;
   const paint=pick(r,[0x64a499,0xda893d,0x963939,0x317896,0x395871]);
   const floors=j%3?2:1,H=floors*4.42;
   box(g,chalk,0,H/2-2,0,10,H+4,12.3);
   for(let roof of both)box(g,paint,roof*2.72,H+1.25,0,6.3,.39,13.4).rotation.z=-roof*.44;
   for(const k of [-1,0,1]){
    for(let h=0;h<floors;h++){
     box(g,paint,-5,h*4.42+1.84,k*3.7,.32,3,2.83);
     box(g,navy,-5.18,h*4.42+1.86,k*3.7,.12,2.31,2.41);
     box(g,chalk,-5.24,h*4.42+1.86,k*3.7,.15,2.47,.16)
    }
   }
   for(let k=-7;k<7;k++)box(g,k%2?paint:chalk,-6,3.75,k*.87+.43,3,.17,.85).rotation.z=.31;
   // Weatherboards, folded awning hems, iron balconies and board racks.
   for(let k=-7;k<7;k++)box(g,k%2?paint:chalk,-7.4,3.19,k*.87+.43,.13,.32,.84);
   for(let k of both){
    box(g,chalk,-7.34,1.56,k*5.84,.14,3.29,.14);
    box(g,paint,-7.34,.38,k*5.84,.22,.84,.22);
    for(let n=1;n<=floors;n++){
     box(g,paint,.18,4.42*n-2.1,k*6.19,3.76,2.36,.17);
     box(g,navy,.18,4.42*n-2.1,k*6.28,3.39,2.1,.05);
     for(const x of [-.65,.86])box(g,chalk,x,4.42*n-2.1,k*6.33,.1,2.17,.09);
     box(g,chalk,.18,4.42*n-3.21,k*6.33,3.93,.14,.35)
    }
   }
   if(floors===2){
    box(g,chalk,-5.67,4.58,0,1.57,.21,12.48);
    box(g,paint,-6.38,5.69,0,.13,.14,12.25);
    for(let i=-12;i<=12;i++)box(g,chalk,-6.38,5.09,i*.5,.071,1.13,.067)
   }
   if(j===1)for(let i=0;i<4;i++){
    const board=ball(g,[0x40beda,0xe24432,0xf2be3c,0x30b896][i],-6.04,1.42,2.9+.75*i,.14,1.53,.36,.16,8);
    board.rotation.z=-.19;
    box(g,chalk,-6.04,1.37,2.9+.75*i,.32,.16,.71)
   }
   box(g,0xbca999,-5.9,-.39,0,4,.66,13);
   batch(g).range=235;
   const t=sign(g,[name,'SURF SHOP','CAFE','BAKERY','FISH AND CHIPS','ICE CREAM'][j],8.82,1.53,paint,chalk);
   t.rotation.y=-PI/2;t.position.set(-6.7,4.31,0)
  }
  const jet=frame(s+28),pier=group(root,jet.pos.x-5,jet.pos.y-1,jet.pos.z);
  box(pier,wood,-50,0,0,81,.58,4);
  for(let j=10;j<92;j+=5)for(const k of both){
   cyl(pier,0x715a42,-j,-7.2,2*k,.32,17,.28,7);
   box(pier,chalk,-j,1.38,2*k,.74,.31,.73);
   box(pier,0xcbaf81,-j,1.11,2*k,5.1,.16,.16)
  }
  box(pier,chalk,-82,1.8,0,7,3.6,4.15);
  for(let k of both)box(pier,red,-82,4,k*1.25,7.25,.3,2.96).rotation.x=.39*k;
  batch(pier).range=340
 }
}


function arch(root,s,heading,back,place,c){
 const g=along(root,s),log=0x443327;
 for(const k of both){
  for(const d of both){
   cyl(g,wood,9.74*k,4.76,d*.79,.44,10,.38,10);
   rod(g,wood,[9.85*k,3.8,d*.76],[6.66*k,7.54,d*.76],.31);
   rod(g,log,[10.09*k,.2,d*4.03],[9.75*k,5.98,d*.8],.3)
  }
  box(g,0xbaa37e,k*9.78,-.56,0,1.66,3.56,3.56);
  for(let i=0;i<3;i++)box(g,0x967958,k*9.78,-1.7+i,0,1.76,.06,3.63);
  for(let j=0;j<4;j++)rod(g,log,[-11,7.21+j*.74,k*.64],[11,7.21+j*.74,k*.64],.416);
  for(let i=0;i<8;i++){
   const a=(i-.5)*PI/7;
   box(g,i%3?gold:chalk,k*(8.86+sin(a)*.86),8.24+cos(a)*.86,k*1.1,.22,.22,.07).rotation.z=a
  }
 }
 batch(g).range=340;
 for(const k of both){
  if(s===28){
   const header=sign(g,k>0?'WELCOME TO':'WELCOME BACK',11.6,1.85,green,chalk);
   header.position.set(0,10.43,k*1.11);header.rotation.y=k>0?0:PI
  }
  const board=sign(g,k>0?heading:back,16.5,2.54,c,chalk);
  board.position.set(0,8.28,k*1.11);board.rotation.y=k>0?0:PI;
  const bottom=sign(g,place,8.68,1.68,wood,gold);
  bottom.position.set(0,6.35,k*1.13);bottom.rotation.y=board.rotation.y
 }
}
function signs(root){
 arch(root,28,'GREAT OCEAN ROAD','GREAT OCEAN ROAD','AUSTRALIA',green);
 arch(root,2912,'CHECKPOINT','12 APOSTLES','TURN BACK',blue);
 for(const k of [14,2912])for(let x=-8;x<8;x++){
  const g=along(root,k,x+.5,.046);
  for(let j=0;j<2;j++)box(g,(j+x)%2?chalk:navy,0,0,j-.5,1,.026,1,0,-1);
  batch(g).range=185
 }
 function roadSign(s,label,c,side=1){
  const warn=c===gold,w=Math.min(11,2+Math.max(...label.split('\n').map(x=>x.length))*.79);
  const h=label.includes('\n')?3.74:2.43;
  const f=frame(s),p=f.at(side*((s===1940?8.31:8.92)+w*.48));
  if(side>0&&s<2752)p.y=f.at(8).y;
  const g=group(root,...p.toArray());g.rotation.y=f.yaw;
  for(let k of both)box(g,steel,k*w*.35,1,0,.14,6.8,.14);
  box(g,0x748388,0,3.98,0,w+.09,h+.09,.16);
  if(warn)box(g,gold,0,6.66,0,2.05,2.05,.18,0,-1).rotation.z=PI/4;
  batch(g).range=260;
  for(let k of both){
   const caption=s===5766&&k<0?'SURF COAST\nVICTORIA':s===2662&&k<0?'RETURN\nKEEP LEFT':
    (s===1406&&k>0||s===1159&&k<0)?'TWO WAY\nKEEP LEFT':label;
   const t=sign(g,caption,w,h,c,warn?navy:chalk);
   t.position.set(0,3.98,k*.11);t.rotation.y=k>0?0:PI;
   if(warn){
    const t=sign(g,'!',1.22,1.4,navy,gold);
    t.position.set(0,6.66,.122*k);t.rotation.y=k>0?0:PI
   }
  }
 }
 for(const [s,t,c] of waypoints)roadSign(s,t,c);
 roadSign(1406,'GLASS BRIDGE\nNO RAILS',gold,-1);
 roadSign(5824+75,'FINISH\nKEEP LEFT',green,-1);
 roadSign(5766,'GREAT OCEAN ROAD\nAUSTRALIA',green,1);
 for(const s of [2752,5824]){
  for(let d=59;d<288;d+=32){
   const p=along(root,s+d,-9.25,1.48);
   box(p,navy,0,.32,0,3.2,2.29,.19);
   box(p,steel,0,-1.47,0,.2,2.3,.17);
   for(const k of both)for(const j of both)box(p,gold,k*.74,.33+j*.44,.13,1.41,.43,.07,0,-1).rotation.z=-j*.71;
   p.rotateY(.56);
   batch(p).range=186
  }
 }
}
// Coastal tussocks, flowers and the tree ferns of the Otways. Use short
// batches close to the road rather than adding hundreds of scene objects.
function scrub(root,r){
 const pods=[];
 for(let j=0;j<4;j++){
  const g=group(null);
  for(let i=0;i<16;i++){
   const a=i*2.41,x=cos(a)*1.36,z=sin(a)*1.36,h=1+r()*.6;
   const b=[.17*x,-.22,.17*z],m=[x*.6,h*.65,z*.6],tip=[x,h-.2,z];
   quad(g,pick(r,[0xc7be67,0xb4ad55,0x697e3b,0x889530,0xd1a453]),b,[x*.55+.18,h*.47,z*.55-.11],tip,m);
   if(i%5===0&&j!==1)ball(g,j===0?gold:chalk,x,h-.2,z,.16,.19,.16,0,5)
  }
  pods.push(batch(g))
 }
 const fern=group(null);
 cyl(fern,0x705137,0,.87,0,.31,2.4,.23,6);
 for(let i=0;i<10;i++){
  const u=i*2.4,h=2.24+r()*.64,w=2+r();
  const frond=(d,y,k)=>[cos(u)*w*d-sin(u)*k,y,sin(u)*w*d+cos(u)*k];
  for(let j=0;j<7;j++){
   const t=j/7,a=t+.143;
   const edge=n=>h-.54*sin(n*PI+PI)-1.26*n*n;
   for(const k of both){
    const col=k===1?0x4a923c:0x7cb536;
    quad(fern,col,frond(t,edge(t),0),frond(a+.11,edge(a)-.19,k*(.43-.25*t)),
     frond(a+.02,edge(a)-.06,k*.21),frond(a,edge(a),0))
   }
  }
 }
 batch(fern);
 for(let s=7;s<2750;s+=5.6+r()*5){
  if(clearing(s)||s>inlet-9&&s<beyond+8)continue;
  const f=frame(s),forest=woods(s)>.5,k=r()<.55?-1:1;
  const a=f.at(k*(forest?11.84:9.59));
  a.x+=k*(.31+.41*r());a.y-=.25;
  if(k>0&&(abs(s-590)<88||abs(s-1645)<81||roadside(s)>.42))continue;
  stamp(root,forest?fern:pick(r,pods),a,r()*TAU,forest?.72+r()*.31:.44+r()*.53,forest?140:92)
 }
 // A lower canopy at the forest crossing makes a true change of light.
 const crown=group(null);
 for(let i=0;i<12;i++){
  const x=(i%3-1)*2.9,z=Math.floor(i/3)*3-4;
  tuft(crown,r,x,r()*1.6,z,4.15,2.1,pick(r,canopy))
 }
 batch(crown);
 for(let s=1810;s<2300;s+=10+r()*7){
  if(r()<.13||roadside(s)>.34||clearing(s))continue;
  for(const k of both){
   const f=frame(s),p=f.at(k*11,0),height=13.5+r()*4;
   const tree=group(root,...p.toArray());
   tree.rotation.y=f.yaw;
   rod(tree,wood,[0,-3,0],[0,height*.7,0],.42,0,6);
   rod(tree,wood,[0,height*.61,0],[-k*5,height,0],.33,0,6);
   batch(tree).range=195;
   stamp(root,crown,f.at(k*(4+r()*3),height),r()*TAU,1.06+r()*.35,235)
  }
 }
}
function rockpool(root,r){
 // A small waterfall at the head of the creek and white water beneath the
 // glass. The bridge stays clear above the splash zone.
 const f=frame((inlet+beyond)*.5),g=group(root,f.pos.x+58,sea,f.pos.z);
 for(let j=-4;j<=4;j++){
  const h=58+r()*13;
  cyl(g,pick(r,stone),7+r()*3,h*.48,j*10,14,h,8,8);
  cyl(g,0x59964f,8,h*.981,j*10,8,1.84,7,8)
 }
 for(let i=0;i<20;i++){
  const d=r()*12-6,h=37+r()*8;
  box(g,i%3?0x9eeff4:chalk,-6+r(),h*.5,d,.46,h,1.12,0,-1);
  ball(g,i%3?chalk:0x7adbe8,-7-r()*5,r(),d,2,r()*2.8+.4,2,0,7)
 }
 batch(g).range=330;
 const jet=group(root);
 for(let i=0;i<54;i++){
  const k=TAU*i/54,h=.45+r()*4,w=1.74+r()*2;
  ball(jet,i%2?0x80edff:chalk,cos(k)*w,h,sin(k)*w,.4,.4+r()*.84,.36,0,6)
 }
 batch(jet);
 return q=>{
  jet.visible=!!q&&q.fall>0&&q.fall<1.72;
  if(!jet.visible)return;
  const phase=clamp((1.72-q.fall)/1.72);
  jet.position.copy(frame(q.s).at(q.x)).y=sea;
  const spread=.46+1.56*phase;
  jet.scale.set(spread,max(0,sin(phase*PI*1.42)),spread)
 }
}
export function greatOceanWorld(root){
 root.coastalTerrain=true;
 const r=seeded(912),animate=[];
 water(root,r,animate);
 coast(root,r);
 deck(root);
 lighthouse(root);
 township(root,r);
 signs(root);
 scrub(root,r);
 animate.push(coastFauna(root),oceanLife(root),ausScenery(root));
 const spray=rockpool(root,r);
 return {glass:greatOcean.glass,update(t,q){for(const tick of animate)tick(t,q);spray(q)}}
}
