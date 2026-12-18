// Logan. Sculpted in millimetres, then batched at game scale. The different
// groups share one set of geometry even when he appears twice on a lap.
import {PI,TAU,group,ball,rod,faces,shade,batch} from './render.js';
const {sin,cos,pow,abs,max}=Math;
const white=0xfff9eb,ash=0xd9d9d7,ink=0x151523,brindle=0x30292b,ebony=0x211f28,black=0x090917;
const gilt=0xffb936,leather=0x4b3030,pink=0xff7191;
const both=[-1,1],cache=new Map();
function sculpt(parent,name,x,y,z,build,scale=.001){
 const part=group(parent,x,y,z);
 if(!cache.has(name)){
  const origin=group(),body=group(origin);
  body.scale.setScalar(scale);
  build(body);batch(origin);cache.set(name,origin.data)
 }
 part.data=cache.get(name);part.range=84;
 return part
}
function oval(p,c,x,y,z,w,h,d,n=10,g=.021){
 return ball(p,c,x,y,z,w,h,d,g,n)
}
// Each horizontal contour gives the width, depth and position of the
// centre. A small exponent gives the muzzle and chest their broad shape.
function contours(p,c,lines,n=16,k=1){
 const v=[],idx=[],col=[];
 const edge=a=>Math.sign(a)*pow(abs(a),k);
 lines.forEach(([y,w,d,z=0,x=0,seam],j)=>{
  for(let i=0;i<n;i++){
   const b=j*n+i,f=j*n+(i+1)%n;
   let a=TAU*i/n;
   if(seam!==undefined){
    // A narrow row of vertices follows the edge of his white bib.
    const side=i<=n/2?1:-1,u=Math.min(i,n-i);
    const at=seam+side*.05;
    a=side*(u<=8?(at-.04)*u/8:at+.04+(PI-at-.04)*(u-9)/(n/2-9))
   }
   v.push([x+w*edge(sin(a)),y,z+d*edge(cos(a))]);
   col.push(typeof c==='function'?c(y,i):c);
   if(j)idx.push(b-n,f-n,b,b,f-n,f)
  }
 });
 return faces(p,col,v,idx,.017)
}
function body(p){
 shade(p,0,3,0,212,257,.45,.36);
 // Dark saddle, wide white chest, powerful shoulders and seated haunches.
 contours(p,(y,i)=>y>295||i<=8||i>=24?white:brindle,[
   [8,0,0,-100,0,1.12],[20,83,94,-108,0,1.17],[61,107,141,-94,0,1.23],
   [114,128,166,-71,0,1.29],[178,136,179,-49,0,1.37],[216,141,168,-23,0,1.47],
   [268,124,139,4,0,1.72],[298,117,116,26,0,2.07],
   [351,96,98,55],[391,87,88,69],[404,0,0,71]
 ],32,.91);
 for(const s of both){
  const side=group(p);side.rotation.y=s*.046;
  const thigh=oval(side,brindle,105*s,97,-131,59,96,92,12);
  thigh.rotation.x=.21;
  const pos=thigh.geo.attributes.position;
  thigh.color=Array.from({length:pos.count},(_,i)=>
   sin(12*pos.getZ(i)+4*pos.getY(i))>.76?0x45312f:brindle);
  oval(side,ash,122*s,37,-78,39,32,79).rotation.y=-s*.17;
  oval(side,white,111*s,28,-11,39,24,55);
  contours(side,white,[
   [8,0,0,155,89*s],[37,32,31,148,90*s],[102,30,34,119,85*s],
   [156,35,48,89,85*s],[210,47,62,62,89*s],[252,51,65,46,82*s],[290,30,43,30,75*s]
  ],12);
  oval(side,white,92*s,28,160,44,27,52);
  for(let i=-1;i<=1;i++){
   const x=92*s+i*24,z=199-abs(i)*6;
   oval(side,white,x,19,z,16,18,23,8);
   oval(side,0x615250,x,10,z+18,5,5,8,7);
   oval(side,ash,109*s+i*20,16,21-6*abs(i),14,14,20,6)
  }
 }
 // Slender dark leather collar with a brass medallion.
 const neck=group(p,0,333,56);neck.rotation.x=.14;
 contours(neck,0x2a2021,[[-16,100,99],[-12,110,110],[10,109,108],[14,100,101]],24);
 for(const s of both){
  oval(neck,gilt,s*54,0,95,4,4,4,7,.25);
  rod(neck,gilt,[s*9,0,109],[0,-23,115],3,.26,6)
 }
 oval(neck,gilt,0,-36,115,20,21,6,12,.28);
 oval(neck,0xffdf74,0,-36,121,16,17,2,12,.26);
 rod(neck,leather,[-4,-27,124],[-4,-45,124],2,-1,6);
 rod(neck,leather,[-5,-43,124],[7,-43,124],2,-1,6)
}
function ear(p){
 // Tall rounded bat ear, with the front surface rolled inwards.
 const v=[],idx=[],col=[];
 const outline=[[0,-20],[-29,0],[-36,39],[-34,73],[-29,99],[-23,111],[-14,118],[0,121],
    [11,119],[22,112],[31,99],[36,78],[37,48],[35,14],[26,-6]];
 const n=outline.length;
 for(const [k,z,c] of [[0,-23,ebony],[.85,-15,ebony],[1,2,ink],[.92,11,0x42363c],[.74,10,ebony],
                           [.64,4,0x623b47],[.52,0,0x985965],[0,-3,0x4f313e]]){
  for(let i=0;i<n;i++){
   const [x,y]=outline[i],a=v.length,b=a-i+(i+1)%n;
   v.push([x*k,39+(y-39)*k,z-abs(x)*.09]);col.push(c);
   if(a>=n)idx.push(a-n,a,b-n,a,b,b-n)
  }
 }
 faces(p,col,v,idx,.014);
 oval(p,ebony,-19,4,12,14,24,7,9).rotation.z=.21
}
function face(p){
 // Short skull and pied mask. White reaches the nape in a broken blaze.
 const dome=[[-87,14,25,-2],[-76,70,70,2],[-58,98,87,3],[-30,113,95,3],
  [0,119,96,0],[29,117,97,0],[54,109,94,-4],[76,96,79,-9],
  [91,71,59,-12],[99,44,36,-13],[102,1,1,-11]];
 contours(p,(y,i)=>i>=8&&i<=16&&y<6?white:ebony,dome,24,.85);
 const blaze=[5,53,60,47,26,19,21,27,35,34,1],v=[],idx=[];
 dome.forEach(([y,w,d,z],i)=>{
  for(let j=-3;j<=3;j++){
   const x=j*blaze[i]/3+(i>4&&i<10?(i-5)*1.75:0),a=v.length;
   v.push([x,y+max(0,(y-54)/22),z+d*pow(max(0,1-pow(abs(x/w),2/.85)),.85*.5)+2.55]);
   if(i&&j>-3)idx.push(a-8,a-7,a,a-8,a,a-1)
  }
 });
 faces(p,white,v,idx,.01);
 oval(p,ash,0,-71,73,71,29,46,11);
 oval(p,black,0,-59,103,65,32,34,12);
 for(const s of both){
  // Jowls, cheeks and brow folds.
  oval(p,white,s*67,-40,60,40,36,33,11);
  oval(p,0x25222b,s*70,-17,78,28,9,10,9).rotation.z=.19*s;
  oval(p,ink,s*57,12,86,32,29,17,10);
  oval(p,0x46353a,s*55,41,81,35,11,17,10).rotation.z=-.055*s;
  oval(p,ebony,s*55,45,78,32,10,22,10).rotation.z=-.055*s;
  oval(p,0xe2ddda,s*33,-33,106,45,37,34,10).rotation.z=-s*.45;
  const jowl=oval(p,white,s*32,-31,111,43,33,34,14);
  jowl.rotation.z=-s*.45;
  const pos=jowl.geo.attributes.position;
  jowl.color=Array.from({length:pos.count},(_,i)=>pos.getY(i)<-.70?0xcac1bb:white);
  for(const [x,y] of [[36,-28],[52,-32],[40,-41],[58,-45],[66,-34]]){
   const a=(x-32)*cos(.45)-(y+31)*sin(.45),b=(x-32)*sin(.45)+(y+31)*cos(.45);
   const z=111+34*Math.sqrt(1-(a/43)**2-(b/33)**2);
   oval(p,s<0?0x534746:0x948380,s*x,y,z,2.3,2.3,2.4,5,0)
  }
 }
 // Broad, upturned nose with nostrils and a central groove.
 oval(p,white,0,10,99,33,27,27,10);
 oval(p,0x231e24,0,1,135,38,23,19,14,.11);
 for(const s of both)oval(p,black,s*18,1,150,10,7,5,9).rotation.z=s*.41;
 rod(p,0x32252b,[0,-12,149],[0,-43,137],2.8,.01,6)
}
function eyes(p){
 for(const s of both){
  oval(p,0xebe4dd,s*58,11,94,22,21,15,12);
  oval(p,0x532e21,s*55,11,98,20,21,14,12,.09);
  oval(p,black,s*54,13,102,17,17,12,12,.12);
  oval(p,0xffffff,s*54-6,20,113,5.8,6,2.7,8,-1);
  oval(p,0xd1cbba,s*54+7,5,112,2,2,1,6,-1)
 }
}
function tongue(p){
 contours(p,y=>y<-2?pink:0xc82c53,[
  [-46,1,1,12],[-43,15,5,12],[-32,24,7,12],[-15,26,9,8],[-2,25,9,4],[15,16,8,-5],[17,0,0,-6]
 ],12,.9);
 rod(p,0xcd3450,[0,-4,14],[0,-25,19],1.4,0,6)
}
export function bulldog(parent){
 const base=group(parent),head=group(base,0,.428,.074);
 base.moving=true;
 sculpt(base,'body',0,0,0,body);
 sculpt(head,'face',0,0,0,face);
 const gaze=group(head,0,.011,0),pant=group(head,0,-.056,.132);
 sculpt(gaze,'eyes',0,-.011,0,eyes);
 sculpt(pant,'tongue',0,0,0,tongue);
 const ears=both.map(s=>{
  const q=sculpt(head,'ear',.071*s,.061,-.014,ear);
  q.rotation.z=-s*.205;
  return q
 });
 return t=>{
  const bounce=sin(t*7.2)*.009;
  head.position.y=.428+bounce;
  head.rotation.set(-.08+.074*sin(5.7*t),.43*sin(2.66*t),.23*sin(3.21*t));
  for(let i=0;i<ears.length;i++)ears[i].rotation.x=.08+.46*pow(max(0,sin(t*4.7+2*i)),18);
  pant.rotation.x=-.20+.29*sin(t*10.4);
  gaze.scale.y=1-.94*pow(max(0,cos(t*2.3+1.6)),190)
 }
}

// Paint the artwork in one plane. Stacking a mesh per coloured detail
// produces flickering at road distances, especially on mobile depth buffers.
// Divide into strips at the ends and crossings of strokes, tracing only
// the topmost paint and merging each solid band between successive strips.
function flatten(p,art){
 const edges=[],cuts=new Set(),bands=[];
 for(const [index,{points}] of art.entries()){
  const path=points.map(([x,y])=>[Math.round(x*1e5)/1e5,y]);
  path.forEach(([x,y],i)=>{
   const [x2,y2]=path[(i+1)%path.length];
   if(abs(x2-x)<1e-8)return;
   const a=Math.min(x,x2),b=max(x,x2),m=(y2-y)/(x2-x),h=y-m*x;
   cuts.add(a);cuts.add(b);
   edges.push({a,b,m,h,index})
  })
 }
 edges.sort((e,f)=>e.a-f.a);
 edges.forEach((e,i)=>{
  for(let j=i+1;j<edges.length&&edges[j].a<e.b;j++){
   const f=edges[j],x=(e.h-f.h)/(f.m-e.m);
   if(e.index!==f.index&&x>f.a&&x<e.b&&x<f.b)cuts.add(x)
  }
 });
 const xs=Array.from(cuts).sort((a,b)=>a-b),open=new Set();
 let start=0,active=[];
 for(let i=1;i<xs.length;i++){
  const a=xs[i-1],b=xs[i],x=(a+b)*.5;
  while(start<edges.length&&edges[start].a<x)active.push(edges[start++]);
  active=active.filter(e=>x<e.b);
  active.sort((e,f)=>e.h-f.h+(e.m-f.m)*x);
  open.clear();
  let lo,colour;
  for(const hi of active){
   if(!open.delete(hi.index))open.add(hi.index);
   let front=-1;
   for(const index of open)if(index>front)front=index;
   const next=front>=0?art[front].colour:undefined;
   if(next===colour)continue;
   if(lo){
    const prev=lo.last;
    if(prev&&prev.b===a&&prev.hi===hi&&prev.colour===colour)prev.b=b;
    else bands.push(lo.last={a,b,lo,hi,colour})
   }
   lo=hi;colour=next
  }
 }
 const vertices=[],colours=[],indices=[];
 function put(x,y,c){
  colours.push(c);return vertices.push([x,y,0])-1
 }
 for(const {a,b,hi,lo,colour} of bands){
  const u=lo.m*a+lo.h,v=lo.m*b+lo.h,r=hi.m*b+hi.h,s=hi.m*a+hi.h;
  if(b-a<1e-7||max(s-u,r-v)<1e-7)continue;
  const i=put(a,u,colour),j=put(b,v,colour),k=r-v>1e-7?put(b,r,colour):j;
  if(k!==j)indices.push(i,j,k);
  if(s-u>1e-7)indices.push(i,k,put(a,s,colour))
 }
 faces(p,colours,vertices,indices,-1)
}

// Original screen-print designs built from flat vector shapes.
// Each board is a single indexed mesh. The warm one faces the opposite
// way, with a wink and the lettering on the driver's left.
const cream=0xfff3ce,sun=0xffd046,coral=0xff315c,navy=0x171833;
function printArt(p,warm){
 const c=warm?0x8d164b:0x053d5f,rim=warm?0xff6588:0x2ee4d3;
 const art=[];
 function polygon(layer,colour,points){
  art.push({layer,colour,points})
 }
 function ellipse(layer,col,x,y,w,h,a=0,n=22){
  const pts=[];
  for(let i=0;i<n;i++){
   const u=TAU*i/n,dx=w*cos(u),dy=h*sin(u);
   pts.push([x+dx*cos(a)-dy*sin(a),y+dx*sin(a)+dy*cos(a)])
  }
  polygon(layer,col,pts)
 }
 function heart(x,y,s,a,colour,layer=3){
  for(let k=0;k<2;k++){
   const pts=[],size=s*(1-.135*k);
   const n=s>.28?28:20;
   for(let i=0;i<n;i++){
    const u=TAU*i/n,dx=pow(sin(u),3),dy=(13*cos(u)-5*cos(2*u)-2*cos(3*u)-cos(4*u)+2)/16;
    pts.push([x+size*(dx*cos(a)-dy*sin(a)),y+size*(dx*sin(a)+dy*cos(a))])
   }
   polygon(layer+k,k?colour:cream,pts)
  }
 }
 function star(x,y,r,col=cream){
  polygon(4,col,[[x,y+r],[x+.22*r,y+.21*r],[x+.8*r,y],[x+.21*r,y-.2*r],[x,y-r],[x-.21*r,y-.2*r],[x-.8*r,y],[x-.22*r,y+.21*r]])
 }
 const plate=(level,colour,x,y)=>polygon(level,colour,[[-x,-y],[x,-y],[x,y],[-x,y]]);
 plate(-1,cream,4.5,2.5);
 plate(0,rim,4.39,2.39);
 plate(1,c,4.28,2.28);
 const outside=warm?-1:1;
 // Hand lettering, with a little lift at the right for the racing slant.
 function word(dy,layer,col){
  const a=outside*1.65;
  function glyph(x,pts,colour=col,d=0){
   polygon(layer+d,colour,pts.map(([u,v])=>[a+x+.093*v+u,dy-.69+v*1.38+.04*(x+u)]))
  }
  glyph(-2.39,[[0,0],[0,1],[.3,1],[.3,.23],[.72,.23],[.72,0]]);
  glyph(-1.59,[[0,.2],[0,.79],[.18,1],[.68,1],[.88,.79],[.88,.2],[.71,0],[.17,0]]);
  glyph(-1.59,[[.29,.26],[.29,.74],[.34,.78],[.53,.78],[.58,.74],[.58,.26],[.53,.22],[.34,.22]],c,1);
  glyph(-.59,[[0,.2],[0,.79],[.19,1],[.86,1],[.86,.77],[.37,.77],[.31,.73],[.31,.26],[.36,.22],[.6,.22],[.6,.38],[.46,.38],[.46,.57],[.87,.57],[.87,0],[.16,0]]);
  glyph(.37,[[0,0],[.23,1],[.69,1],[.93,0],[.62,0],[.58,.18],[.35,.18],[.31,0]]);
  glyph(.37,[[.375,.39],[.46,.77],[.55,.39]],c,1);
  glyph(1.4,[[0,0],[0,1],[.31,1],[.64,.44],[.64,1],[.93,1],[.93,0],[.63,0],[.28,.55],[.28,0]])
 }
 word(-.11,2,navy);word(.015,4,cream);
 const love=warm?sun:coral;
 for(const [x,y,r,a] of [[.43,1.52,.48,.32],[1.73,1.53,.31,-.12],[3.39,1.55,.43,-.26],
  [.74,-1.49,.33,.17],[2.13,-1.45,.49,-.14],[3.73,-1.26,.22,-.31]]){
  heart(outside*x,y,r,a*outside,love)
 }
 for(const [x,y,r] of [[1.17,1.2,.11],[2.52,1.51,.23],[3.9,.93,.12],[.01,-1.36,.21],[1.31,-1.26,.12],[3.09,-1.5,.26],[-3.92,-1.7,.21],[-1.12,1.94,.15]]){
  star(outside*x,y,r,r>.2?rim:cream)
 }
 const x=-outside*2.45;
 ellipse(2,rim,x,-.27,1.65,1.65,0,32);
 ellipse(3,warm?0xffb332:0xffc638,x,-.27,1.51,1.51,0,32);
 heart(-3.93*outside,.29,.25,-.25,love,4);
 heart(-.575*outside,1.11,.212,.22,love,4);
 // Ears, white blaze, pied face, fold above the eyes and a pink tongue.
 const tilt=warm?.16:-.11;
 function spot(level,col,dx,dy,w,h,a=0,n=16){
  ellipse(level,col,x+dx*cos(tilt)-dy*sin(tilt),-.36+dx*sin(tilt)+dy*cos(tilt),w,h,a+tilt,n)
 }
 for(const d of both){
  spot(5,cream,d*.89,1.17,.453,1.014,-d*.24);
  spot(6,navy,d*.89,1.17,.38,.932,-d*.24);
  spot(7,0xab5770,d*.895,1.17,.196,.681,-d*.24)
 }
 spot(7,cream,0,.02,1.32,1.29,0,30);
 spot(7,navy,0,.04,1.26,1.2,0,30);
 spot(8,white,0,.57,.25,.717,.053);
 spot(8,cream,0,-.48,1.17,.75,0,30);
 spot(9,navy,0,-.68,.662,.39);
 spot(10,coral,0,-.87,.256,.32);
 spot(11,pink,0,-.99,.237,.174);
 for(const d of both){
  spot(9,0x564053,d*.56,.51,.24,.052,-d*.035);
  if(warm&&d===1){
   spot(9,cream,.57,.23,.284,.123,-.08);
   spot(10,navy,.575,.154,.30,.12,-.08)
  }else{
   spot(9,white,d*.56,.15,.26,.244);
   spot(10,0x080821,d*.525,.16,.215,.236);
   spot(11,white,d*.525-.072,.249,.074,.064,0,11)
  }
  spot(11,white,d*.366,-.398,.474,.38,-.24*d);
  for(const [dx,dy] of [[.466,-.391],[.61,-.344],[.566,-.491]])spot(12,0x605552,d*dx,dy,.043,.043,0,6);
  spot(10,white,d*.70,-1.26,.404,.28);
  for(const u of [-1,1])spot(11,0xc1acb7,d*.70+u*.11,-1.463,.024,.072,-u*.19,10)
 }
 spot(12,black,0,-.08,.394,.226,0,22);
 spot(13,0x7b6874,-.105,.013,.138,.041,.12,11);
 flatten(p,art.sort((a,b)=>a.layer-b.layer))
}
export function poster(parent,variant=0){
 const art=sculpt(parent,'ad'+variant,0,0,0,p=>printArt(p,variant===1),1);
 art.range=185;art.facade=true;
 return art
}
