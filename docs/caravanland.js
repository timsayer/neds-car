// Cut the mine and the river crossings out of the standard verge mesh.
// Ribbons match the banked shoulder exactly, then level out into world space.
import {RIM,LAKE} from './kimberley.js';
import {group,box,cyl,ball,quad,batch,clamp,PI,TAU} from './render.js';
import {journeys,district} from './journeys.js';
import {frame} from './track.js';
import {stamp,seeded} from './ribbons.js';
const {sin,cos,abs,max}=Math;
const rock=[0x84543d,0x9a6049,0xba7557,0xa76143,0xb16a41,0xd59053];
function mineEdge(m,a,b,s,k,center){
 const jitter=.93+.07*sin(s*83);
 function vein(f,t){
  const u=t-center,core=clamp((255-abs(u))/42),r=.64*sin(.25*t)+.28*cos(2.4*t);
  const pos=(x,y)=>{const p=f.at(k*x);p.y=y;return p};
  const start=f.at(k*8.24,-.04),y=start.y,wall=max(y+2,RIM+2+sin(t*.09)*1.65+r);
  const p=[start,pos(9.6,y-.18)];
  if(k<0){
   for(let i=0;i<6;i++){
    const z=(i+1)/6,w=10+i*2.86;
    const h=y+core*(wall-y)*z-.18;
    p.push(pos(w+1.54+r*(.36+z*.66),h),pos(w+2.84+r*.44,h+.22))
   }
   p.push(pos(67,p.at(-1).y-1.16),pos(118,y-76));
  }else{
   const depth=core*max(0,y-LAKE+2.5);
   for(let i=0;i<6;i++){
    const z=(i+1)/6,w=9.8+i*1.8;
    const h=y-depth*z-.21;
    p.push(pos(w+1.02+r*.78,h),pos(w+1.79+r*.45,h-.13))
   }
   const shelf=clamp((abs(u)-182)/42);
   p.push(pos(21+48*shelf,p.at(-1).y-.16),pos(23+76*shelf,y-80));
  }
  return p
 }
 const p=vein(a,s-2),q=vein(b,s+2);
 for(let i=0;i<p.length-1;i++){
  const c=(i===0||i>12)?0xc48b48:i%2?rock[k<0?i>>1:5-(i>>1)]:0xd69f65;
  m.face(p[i],p[i+1],q[i+1],q[i],jitter<.91?c-0x0d0d0d:c)
 }
}
// A level pool inside an irregular hand-dug bowl. Opposite the racing shelf
// are carved, oxidised sections of the rim and the museum's lookout.
export function mineLake(root,s){
 const f=frame(s),g=group(root,f.pos.x+94,LAKE,f.pos.z);
 const rand=seeded(174),n=84;
 cyl(g,0x047777,0,-.55,0,85.7,1,85.7,n,-1.42);
 cyl(g,0x005861,0,-.06,0,66,.05,66,48,-1.42);
 for(let i=0;i<80;i++){
  const a=rand()*TAU,r=rand()*70;
  box(g,i%3?0x329e9a:0x77beb1,cos(a)*r,0,sin(a)*r,rand()*6+.4,.036,.18,0,-1.42).rotation.y=.4
 }
 const foot=t=>[Math.cos(t),Math.sin(t)];
 let last;
 for(let j=0;j<=39;j++){
  const t=(j/39-.5)*1.18,[x,z]=foot(t),r=78+rand()*4,points=[];
  for(let k=0;k<=6;k++){
   const y=k/6*(RIM-LAKE+2+rand()*4)-2;
   const w=r+k*2.17+rand();
   points.push([x*w,y,z*w],[x*(w+1.25),y+.15,z*(w+1.25)])
  }
  points.push([x*112,RIM-LAKE,z*112],[x*112,0,z*112]);
  if(j)for(let k=0;k<points.length-1;k++){
   const c=k===12?0xbf8d54:k%2?rock[(k>>1)%6]:0xdeab69;
   quad(g,j%3?c:c-0x0d1109,last[k],last[k+1],points[k+1],points[k])
  }
  last=points
 }
 const y=RIM-LAKE+2.6;
 for(let k of [-1,1]){
  const z=k*3.1;
  box(g,0x28394a,85,y+.65,z,34,1.4,.32);
  box(g,0x46535c,96,y-3,z,.5,10,.53);
  for(let j=0;j<=9;j++)box(g,0xf4eee0,68+j*3.75,y+2,z,.16,2.2,.16);
  box(g,0xeae6d0,85,y+3.06,z,34,.17,.17)
 }
 box(g,0xb29272,85,y+1.3,0,34,.26,6.4);
 box(g,0xeae6d0,68,y+3,0,.17,.16,6.4);
 batch(g).range=475
}
function crossing(id,stops,s){
 const ix=id===22?6:abs(stops[9].s-s)<82?9:21;
 return abs(stops[ix].s-s)<70?stops[ix]:null
}
// Each band is a cross-section of the local countryside. Keep the tilled
// ground, irrigation, paths and masonry aligned even on the banked turns.
const squares=new Set(['Erzurum','Mashhad','Bukhara','Samarkand','Kashgar','Tehran','Gondar','Addis Ababa','Dodoma','Luxor']);
const irrigated=new Set(['Fergana','Turpan','Mbeya','Dodoma','Luxor','Serenje']);
const desert=new Set(['Merv','Bukhara','Turkmenabat','Dunhuang','Jiayuguan','Meroe','Abu Simbel','Giza','Osh','Marsabit','Turpan']);
const mountain=new Set(['Irkeshtam Pass','Mount Ararat','Mount Kenya','Kilimanjaro']);
const chasm=new Set(['Cappadocia','Maijishan','Kucha']);
function regionalEdge(m,a,b,s,k,name,d,city,africa){
 const town=city||name==='Istanbul'||name==='Cape Town'&&d<148||squares.has(name)&&d<144;
 const coast=['Istanbul','Cape Town','Aswan','Rift Valley'].includes(name);
 if(coast&&k===1){
  if(!town&&name!=='Aswan')return false;
  // At the urban waterfront the promenade and quay continue around
  // the bends. On the far bank the shore recedes into the haze.
  const tint=name==='Aswan'?0xe2b87a:0xdebf9e;
  strip(8.32,8.68,.02,.11,0xffedce);
  strip(8.68,11.71,.11,.11,tint-(Math.floor(s/4)%2===0?0x0a0908:0));
  strip(11.71,12,.11,.11,0xffe1be);
  strip(12,12,.11,-4.1,0x8d6151);
  for(let i=0;i<2;i++)strip(11.83,11.83,.49+i*.49,.59+i*.49,0x24445a,-1);
  const post=a.at(11.83,.07).lerp(b.at(11.83,.07),.032);
  m.face(a.at(11.83,.07),post,post.clone().setY(post.y+1.07),a.at(11.83,1.14),0x24445a);
  strip(12,19,-2.61,-2.61,0x56bbbf,-1.42);
  strip(19,48,-2.61,-2.64,0x238ea9,-1.42);
  strip(48,166,-2.64,-9,0x187da5,-1.42);
  return true
 }
 const rock=chasm.has(name),sand=desert.has(name),snow=name==='Irkeshtam Pass';
 const field=irrigated.has(name)&&(!town||name==='Luxor'&&k<0&&d>87);
 const tile=name==='Samarkand'||name==='Bukhara'||name==='Mashhad'||name==='Kashgar';
 const high=mountain.has(name),tuff=name==='Cappadocia',safari=['Livingstone','Chobe','Tarangire'].includes(name);
 const karoo=name==='Great Karoo',nile=['Aswan','Luxor','Khartoum'].includes(name);
 const granite=name==='Maijishan',rocky=granite?0x687d41:tuff?0xc99774:0xb45634;
 const tone=snow?0xe2e8ef:field?0xb9b654:karoo?0xc88051:nile?0xa6b454:rock?rocky:high?0x8d9946:
  sand?0xe6ad61:safari?0xcf9d48:africa?0x839e41:0xb1a55f;
 function strip(x,y,h,j,c,l=-.95){m.face(a.at(k*x,h),a.at(k*y,j),b.at(k*y,j),b.at(k*x,h),c,l)}
 if(town){
  const slab=Math.floor(s/4)%2===0?0:0x080705;
  const paving=(tile?0xe6caa3:name==="Xi'an"?0xabb0ac:africa?0xdebd8d:0xd0af93)-slab;
  strip(8.32,8.68,.02,.11,0xffebc6);
  strip(8.68,9.15,.11,.11,tile?0x148389:0x987b65);
  for(let i=0;i<3;i++)strip(9.15+i*1.13,10.28+i*1.13,.11,.11,paving-(i===1?0x0c0907:0));
  strip(12.54,12.87,.12,.12,tile?0x266295:0x886248);
  strip(12.87,14.22,.09,.09,tile?0xd9a573:0x85a244);
  strip(14.22,60,.03,-.31,paving-0x0c1109);
  strip(60,103,-.31,-37,tone);
  strip(103,191,-37,-157,tone);
  if(tile){
   const p=(t,x)=>a.at(k*x,.134).lerp(b.at(k*x,.134),t);
   for(let t of [.25,.75]){
    m.face(p(t-.216,10.85),p(t,10),p(t+.216,10.85),p(t,11.7),0x18798b);
    m.face(p(t-.12,10.85),p(t,10.34),p(t+.12,10.85),p(t,11.36),0xf8ca70)
   }
  }
  return true
 }
 const pale=tone+(snow?0x0d0904:0x100e09),dark=tone-0x17130d;
 const x=t=>10.5+.67*sin(t*.21)+.29*cos(t*.74);
 const z=t=>14.9+1.21*cos(t*.13)+.69*cos(t*.61);
 const y=t=>-.15+.072*sin(t*.16);
 m.face(a.at(k*8.32,-.015),a.at(k*x(s-2),-.04),b.at(k*x(s+2),-.04),b.at(k*8.32,-.015),snow?pale:sand||karoo?0xe4b579:high?0xb9ad8f:0xcfa469,-.95);
 m.face(a.at(k*x(s-2),-.04),a.at(k*z(s-2),y(s-2)),b.at(k*z(s+2),y(s+2)),b.at(k*x(s+2),-.04),snow?0xced6e3:dark,-.95);
 m.face(a.at(k*z(s-2),y(s-2)),a.at(k*19,-.15),b.at(k*19,-.15),b.at(k*z(s+2),y(s+2)),tone,-.95);
 if(field){
  strip(19,20,-.15,-.4,0x855731);
  strip(20,22,-.4,-.4,0x408e86,-1.42);
  strip(22,22.64,-.4,-.11,0x906237);
  for(let j=0;j<7;j++){
   const v=22.64+j*2.48;
   strip(v,v+1.3,-.11,.32,j%3?0x7a9539:0xafb344);
   strip(v+1.3,v+2.48,.32,-.11,0x687731)
  }
  strip(40,66,-.11,-34,tone)
 }else{
  strip(19,37,-.15,-.31,tone);
  strip(37,66,-.31,-34,high||safari||rock?pale:dark)
 }
 strip(66,97,-34,-68,tone);
 strip(97,176,-68,-168,dark);
 return true
}
export function caravanEdge(m,a,b,s,k,data){
 const {id,stops}=data;
 const town=district(data,s),d=abs(s-town.s),name=town.name;
 if(name==='Dunhuang'&&k>0&&d<80){
  const u=st=>{
   const v=Math.min(1,abs(st-town.s)/78),shore=12+v*v*20;
   return [shore,shore+22*(1-v*v)]
  };
  const [x,y]=u(s-2),[w,z]=u(s+2);
  m.face(a.at(8.34,-.02),a.at(x,-.32),b.at(w,-.32),b.at(8.34,-.02),0xeaba75,-.95);
  m.face(a.at(x,-.32),a.at(y,-.32),b.at(z,-.32),b.at(w,-.32),0x1a9c93,-1.42);
  m.face(a.at(y,-.32),a.at(53,-.03),b.at(53,-.03),b.at(z,-.32),0xd5a350,-.95);
  m.face(a.at(53,-.03),a.at(110,-14),b.at(110,-14),b.at(53,-.03),0xe7b258,-.95);
  return true
 }
 if(name==='Makgadikgadi'){
  // White crust and shallow seasonal pools, instead of a sand desert.
  const edge=t=>21+9*cos(t*.042)+2*sin(t*.32),pool=d<113;
  const near=8.32;
  m.face(a.at(k*near,-.03),a.at(k*edge(s-2),-.13),b.at(k*edge(s+2),-.13),b.at(k*near,-.03),0xf4e4bf);
  m.face(a.at(k*edge(s-2),-.13),a.at(k*66,-.28),b.at(k*66,-.28),b.at(k*edge(s+2),-.13),pool?0xb6d7cf:0xebdfa9,pool?-1.42:-1);
  m.face(a.at(k*66,-.28),a.at(k*170,-7),b.at(k*170,-7),b.at(k*66,-.28),0xe9e3be);
  return true
 }
 if(id===22&&town.biome==='city'){
  const bots=name==='Gaborone',egypt=name==='Cairo',china=name==="Xi'an",nairobi=name==='Nairobi';
  const color=bots?0xc79d74:egypt?0xe4bd85:china?0x8c9292:nairobi?0xb69472:0xc69c7e;
  function strip(x,z,h,y,c,l=-1){m.face(a.at(k*x,h),a.at(k*z,y),b.at(k*z,y),b.at(k*x,h),c,l)}
  const shade=(Math.floor(s/4)%2===0?0:0x040404);
  strip(8.32,9.42,.02,.02,china?0x878b91:0xa3795b);
  strip(9.42,9.69,.075,.075,0xffefd1);
  strip(9.69,11.87,.075,.075,(china?0xa5a7a9:0xd2bb94)-shade);
  strip(11.87,14.27,.02,.02,egypt?0xce9d67:nairobi?0x5f983a:0x869447);
  strip(14.27,36,-.04,-.16,color-shade);
  if(egypt&&k===-1&&d<106){
   strip(36,36,0,-4,0x645658);
   strip(36,141,-2.56,-2.58,0x1778a6,-1.42);
   strip(141,167,-2.56,-12,0x236995,-1.42)
  }else{
   strip(36,74,-.16,-1.41,(id===18||egypt)?color:0x9da05f);
   strip(74,129,-1.41,-33,china?0x747981:egypt?0xd9a957:0x9e8844)
  }
  return true
 }
 if(id===22&&abs(stops[2].s-s)<304){mineEdge(m,a,b,s,k,stops[2].s);return true}
 const river=crossing(id,stops,s);
 if(river){
  const falls=id===22,ochre=river.name==='Lanzhou';
  const depth=falls?35:6,water=falls?0x1f8c9e:ochre?0xb18847:0x37878c;
  const w=abs(s-river.s)>66,near=w?-.28:-depth;
  function strip(x,z,h,y,c,l=-1){
   m.face(a.at(k*x,h),a.at(k*z,y),b.at(k*z,y),b.at(k*x,h),c,l)
  }
  strip(0,8.6,-1.04,-1.04,0x323d50);
  strip(8,8.66,.04,.04,0xc5baa5);
  strip(8.66,8.66,.04,-1.04,0x788393);
  for(let i=0;i<3;i++)strip(8.5,8.5,.42+i*.51,.57+i*.51,0x385167);
  if(w){
   // End the soil strip inside the abutment. Extending it over the
   // water exposes a sliver of the underside beyond each riverbank.
   strip(0,62,near,near,0x95704d);
   strip(62,77,near,-depth-4,0x95704d)
  }else{
   strip(0,120,near,near,water,-1.42);
   strip(120,200,near,-depth-44,water,-1.42)
  }
  if(!w)for(let j=0;j<3;j++){
   const start=11+j*29+13*abs(cos(s*7+j));
   strip(start,start+4+3*cos(s),.08-depth,.08-depth,falls?0x79d3d5:ochre?0xd6b370:0x64b0ad,-1.42)
  }
  return true
 }
 return regionalEdge(m,a,b,s,k,name,d,town.biome==='city',id===22)
}
const atlas=new Map();
const cream=0xffedcb,slate=0x36445b,clay=0xaf5742,iron=0xaac1ce;
function make(key,fn){
 if(!atlas.has(key)){const g=group(null);fn(g);atlas.set(key,batch(g))}
 return atlas.get(key)
}
function home(g,region,i){
 const africa=region==='veld',karoo=region==='karoo',east=region==='china',nile=region==='nile',iran=region==='iran';
 const paint=(region==='copper'?[0x9e4431,0xb65939,0xca7b60,0xb46a4b]:region==='rialto'?[0x9abbae,0xf6cfaf,0x55a79c,0x6da8be]:africa?[0xd38456,0xffb987,0xf0dfbd,0xc8895c]:karoo?[0xfef6de,0xf1debb,0xffe4c4,0xfff7d6]:
  east?[0x858481,0xd6c7ad,0x93826b,0xffe9c1]:nile?[0xe39959,0xffd696,0xb46945,0xe9ae70]:
  [0xe8c290,0xc38252,0xd48b68,0xf2ca97])[i];
 const roof=region==='copper'?0x6d4939:africa?[clay,0x217e89,0xffd18e,iron][i]:karoo?[leaf,iron,clay,leaf][i]:east?slate:paint;
 const floors=region==='copper'?1+i%2:region==='rialto'?2+i%3:africa||karoo?1:nile||iran?2+i%3:1+i%2,h=floors*3.4;
 box(g,paint,0,h/2-2.6,0,9.3,h+5.2,7);
 if(africa||karoo||east||region==='copper'){
  for(let k of [-1,1])box(g,roof,0,h+.61,k*2,10.3,.32,4.8).rotation.x=k*.39;
  box(g,roof,0,h-.32,4.56,10.4,.16,3.47).rotation.x=.22;
  for(let j=-2;j<=2;j++)box(g,east?clay:cream,j*2.4,h/2-.56,6,.22,h-.21,.21);
  box(g,cream,0,-.23,4.96,10.43,.71,3.47)
 }else{
  box(g,cream,0,h,0,9.75,.39,7.25);
  box(g,paint,1.28,h+.67,-1,3,1.68,3);
  if(nile)cyl(g,0x32343e,-2,h+.98,1,1,1.73,1,7)
 }
 for(let j=0;j<floors;j++){
  for(let n=-2;n<=2;n++){
   const door=j===0&&!n,win=door?2.61:1.38;
   box(g,cream,n*1.81,j*3.4+(door?1.34:1.77),3.6,1.41,win+.18,.29);
   box(g,door?0x56281a:slate,n*1.81,j*3.4+(door?1.34:1.77),3.76,1.17,win,.23)
  }
  if(j&&region==='rialto'){
   box(g,cream,0,j*3.4+.08,4.27,9.7,.39,2.46);
   box(g,0x126156,0,j*3.4+.96,5.36,9.63,.17,.24);
   for(let v=-4;v<=4;v++)box(g,slate,v,j*3.4+.58,5.36,.08,.91,.09)
  }
  if(j&&nile)box(g,cream,0,j*3.4+.21,3.93,9.64,.54,1.55)
 }
 if(iran)for(let i=-4;i<=4;i++)box(g,0x087f92,i,h-.53,3.6,.63,.63,.14).rotation.z=.79
}
const leaf=0x63893b;
function flora(g,i,dry){
 const bark=dry?0x603c26:0x5b4a34;
 cyl(g,bark,0,2,0,.44,6,.29,7);
 for(let j=0;j<5;j++){
  const a=j*2.51,d=j?2.66:0,x=d*sin(a),z=d*cos(a);
  const color=(dry?[0x7b8e42,0x566831,0x8c9239,0xa49c48]:[0x2a6f42,0x5f983e,0x7cb441,0x41864c])[(i+j)%4];
  cyl(g,bark,x*.51,4.79,z*.51,.2,3.3,.14,6).rotation.z=-x*.31;
  ball(g,color,x,6+cos(a)+i*.34,z,2.8,dry?1.1:2.6,2.9,0,7)
 }
}

// A modular, planted edge between the retail streets and the main road.
// Turn the path in to the plinths, leaving their view open to the driver.
function garden(g,style){
 const china=style==='china',bots=style==='Gaborone';
 const wall=china?0x414450:bots?0xca8855:0xc59871;
 for(let k of [-1,1]){
  box(g,wall,0,.42,4.39*k,.79,1.12,3.1);
  box(g,cream,0,1,4.39*k,.93,.16,3.25);
  box(g,0x49516b,0,.86,k*1.44,.11,.11,2.97);
  for(let i=0;i<5;i++)box(g,0x414753,0,.48,k*(.15+.53*i),.081,.81,.08);
  box(g,wall,0,.56,2.9*k,.83,1.51,.81);
  box(g,cream,0,1.29,2.9*k,.93,.18,.91);
  box(g,0x467732,.68,.55,3.97*k,1.09,.91,3.77);
  for(let j=0;j<5;j++){
   const z=k*(2.6+j*.68);
   ball(g,j%2?0x6a9829:0x59843c,.67,1.12,z,.62,.29,.55,0,6);
   box(g,j%2?0xffbd29:0xe33f43,.29,1.33,z,.24,.27,.24)
  }
 }
}
function datePalm(g){
 cyl(g,0x8b5639,0,3,0,.48,8,.25,8);
 for(let j=0;j<16;j++){
  const a=j*2.4,l=j%2?3.7:2.8,h=j%2?8.63:9.16;
  const p=(r,y,x)=>[r*cos(a)+x*sin(a),y,r*sin(a)-x*cos(a)];
  for(let k of [-1,1])quad(g,j%4?0x318549:0x6b9834,p(0,7,0),p(l*.47,h,0),p(l,h-2,0),p(l*.54,h-.42,k*.54))
 }
}
function streetlight(g,china){
 cyl(g,china?0xca3730:0x333f49,0,3.2,0,.16,6.8,.1,6);
 cyl(g,slate,0,.25,0,.34,.94,.21,6);
 box(g,slate,-.85,6.57,0,2,.12,.14);
 box(g,0xfff49a,-1.28,6.42,0,1.23,.25,.34);
 if(china){
  for(let j=0;j<2;j++){
   ball(g,0xee3c21,-1.11,5.53-j*1.39,0,.59,.64,.56,0,8);
   cyl(g,0xffcb26,-1.11,4.86-j*1.39,0,.27,.29,.27,7)
  }
 }
}
// Reusable ground plants and rocks keep nearby details legible on a small
// screen. Their local Y axis follows the shoulder on bends.
function scatterPatch(g,kind,i){
 const r=seeded(74711+i),snow=kind==='scree',dry=kind==='salt'||kind==='dry',gold=kind==='grass';
 const stone=kind==='gravel',saline=kind==='salt',grass=kind==='lush';
 for(let j=0;j<12;j++){
  const x=r()*3.4-1.7,z=(j-6)*.89+r()*.65;
  if((j%4===0||saline||stone||snow)&&(!grass||j===8)){
   const w=.16+r()*(snow?.82:saline?.16:.39),boulder=snow?0x7a7280:saline?0xfff4da:stone?0xb5764f:0x917955;
   const rock=cyl(g,boulder,x,-.02,z,w,w*(saline?.51:1.2),w*.68,5);
   rock.rotation.z=r()-.5;
   if(snow)cyl(g,0xf7fdff,x,w*.55,z,w*.87,w*.48,w*.53,6).rotation.z=rock.rotation.z;
   continue
  }
  const h=(.48+r()*.74)*(gold?1.11:dry?.64:1);
  const blades=gold?[0xb7762d,0xedc25f,0x8b7931,0xfbe081]:dry?[0x687838,0x8e984b,0xaf9d56,0x889353]:[0x3f7834,0x769433,0x50813c,0x9cb536];
  for(let v=0;v<6;v++){
   const a=2.4*v+1.27*j,dx=sin(a)*h,dz=cos(a)*h,t=.19+v*.112;
   const p=[x+dx*t,h*(1.1-t*.66),z+dz*t];
   quad(g,blades[(j+v)%4],[x-.21*dz,-.25,z+.21*dx],[x+.21*dz,-.25,z-.21*dx],p,p)
  }
  if(grass&&j%3===0)ball(g,j%2?0xffba34:0xf35242,x,h*.85,z,.24,.19,.25,0,5)
 }
}
function poplar(g,i){
 cyl(g,0x745039,0,1.9,0,.32,5,.18,6);
 for(let j=0;j<3;j++){
  cyl(g,[0x326944,0x507f3c,0x7ea03a][j],.16*sin(j+i),4.3+j*3,0,1.73-j*.24,5.26,j===2?.08:1.18,7)
 }
}
function thorn(g,i){
 const c=i%2?0x3d6a3f:0x5b7934;
 cyl(g,0x67422a,0,1.2,0,.53,5,.27,6);
 for(let k of [-1,1]){
  cyl(g,0x694029,k*1.12,3.7,0,.24,4.1,.11,6).rotation.z=-k*.79;
  ball(g,c,k*3.1,5,0,3.46,.98,3.44,.01,7);
  ball(g,c+0x222004,k*1.8,5.68,k*.91,3.37,.88,3.3,.01,7)
 }
}
function cypress(g,i){
 cyl(g,0x65432c,0,1,0,.29,3,.22,5);
 cyl(g,0x254d39,0,2.3,0,.71,1.9,1.16,7);
 cyl(g,i%2?0x347752:0x3f7342,0,5.72,0,1.16,5,.06,7)
}
// Variations in summit shapes and material, from terraced loess to the
// sandstone ribs of Turpan. The back faces extend below the valley floor.
function foothills(g,kind,i){
 const r=seeded(39213+i*31);
 const glacier=kind==='snow',cliff=kind==='cliff',red=kind==='red',forest=kind==='forest',sand=kind==='sand';
 const palette=glacier?[0x626c73,0x8f8790,0x9c9faa,0xe5eaf2,0xfafaff]:red?[0x9a412c,0xbd603e,0xd77c45,0xb84c36,0xea9867]:
  cliff?[0xb67658,0xc6875f,0xf8be83,0xd48761,0xf3ce9b]:forest?[0x406448,0x557645,0x698b52,0x64835e,0x89a363]:
  sand?[0xc8854c,0xe2a052,0xf5bc5d,0xe6ac57,0xffca73]:[0x716443,0x968054,0xa08f65,0xaf9a79,0xafa281];
 const height=glacier?89:cliff||red?42:forest?29:sand?20:32;
 const strips=[];
 for(let j=0;j<22;j++){
  const ramp=Math.max(0,Math.min(1,Math.min(j,21-j)*.25));
  const crown=ramp*(.65+.22*sin(2*i+j*.39)+r()*(glacier?.32:.16)),ridge=red&&j%2===0?3:r()*6;
  const n=height*crown;
  const at=(x,y,z)=>[x+(r()-.5)*2,y,(j-10.5)*4.2+z];
  const width=cliff?28:glacier?19:red?22:18;
  strips.push([at(-32,-32,0),at(-width+ridge,-1+r()*4,0),at(-width*.56+ridge,n*.39,0),
   at(-width*.38+ridge,n*(glacier?.59+r()*.19:.49),-1),at(-width*.16+ridge,n*.85,-1),at(ridge,n,0),at(29,-19,1)]);
  if(!j)continue;
  const u=strips[j-1],v=strips[j];
  for(let l=0;l<6;l++){
   const color=palette[Math.min(4,l)];
   const variation=red&&j%2?0x291811:r()>.67?0x0c080a:0;
   quad(g,color-variation,u[l],v[l],v[l+1],u[l+1])
  }
 }
}
// Porticoes and enclosed timber bays face the pavement. Upper brickwork
// and shutters change with the region, rather than reusing one city block.
function rowhouse(g,style,i){
 const ist=style==='ottoman',east=style==='eaves',kash=style==='kash',uz=style==='sam',market=style==='tabriz';
 const r=seeded(413+i);
 const painted=(ist?[0xc5644a,0xb5cfd7,0xffdb92,0xeeeada]:east?[0x9d948b,0x827e7c,0xc6ae94,0xefdfb9]:
   kash?[0xd09863,0xb97550,0xe8b377,0xbf7743]:uz?[0xcb935e,0xebcc98,0xe1ae74,0xcda27c]:[0xbe6950,0xe1ad7d,0xba7350,0xc78667])[i];
 const dark=ist?0x514541:east?0x773830:kash?0x703927:0x704327;
 const trim=east?0xca301a:ist?0xf7e5ca:[0x18919c,0x305087,0xc73b36,0x438456][i];
 const h=ist?10.3:uz||market?6.1:7.2+(i%3)*1.1;
 box(g,painted,0,h/2-3,0,11.65,h+6,9);
 for(let j=-1;j<=1;j++){
  const x=j*3.73;
  box(g,dark,x,1.67,4.53,3.04,3.66,.17);
  box(g,0x23343d,x,1.74,4.65,2.66,3.39,.15);
  if(!ist&&!east){
   const arch=cyl(g,dark,x,3.31,4.54,1.53,.19,1.53,10);arch.rotation.x=PI/2;
   const inside=cyl(g,0x23343d,x,3.31,4.64,1.35,.19,1.35,10);inside.rotation.x=PI/2
  }
  if(j!==0||market)box(g,trim,x,.58,4.85,2.82,1.15,.54)
 }
 if(ist||kash||east){
  const face=ist?5.54:4.53;
  if(ist){
   box(g,painted,0,7.21,4.81,9.82,5.75,1.34);
   for(let k of [-1,1])box(g,dark,k*4.31,3.98,5.06,.34,1.66,.24).rotation.x=.81
  }
  for(let j=-2;j<=2;j++){
   const x=j*1.93;
   for(let n=0;n<(ist?2:1);n++){
    const y=5.79+n*2.7;
    box(g,trim,x,y,face,1.62,2.26,.24);
    box(g,east?0xe1994a:0x345068,x,y,face+.13,1.29,1.86,.17);
    box(g,dark,x,y,face+.23,.1,1.91,.11)
   }
   if(kash){
    box(g,dark,x,4.62,5.63,.16,1.55,.23);
    box(g,dark,x,7.53,5.63,.16,2.24,.23)
   }
  }
  if(kash){
   box(g,dark,0,4.21,5.11,11.74,.43,2.28);
   box(g,dark,0,5.32,5.56,11.7,.19,.27);
   box(g,trim,0,7.09,5.56,11.72,.41,.4)
  }
 }
 if(ist||east){
  const roof=east?0x444b58:0xa94734;
  for(let k of [-1,1])box(g,roof,0,h+.76,k*2.87,12.35,.46,6.6).rotation.x=k*.41;
  box(g,dark,0,h-.41,0,12.28,.42,12.15);
  if(east)for(let k of [-1,1]){
   box(g,trim,k*5.71,h*.5,5.51,.44,h,.41);
   ball(g,0xeb3123,k*4.27,h-1.57,5.7,.62,.83,.55,0,7);
   cyl(g,0xffbf30,k*4.27,h-2.41,5.7,.21,.39,.21,6)
  }
 }else{
  box(g,painted,0,h-.04,0,12,.44,9.52);
  box(g,dark,0,h-.49,4.47,11.8,.31,.74);
  if(!kash)for(let j=-5;j<=5;j++)box(g,trim,j,5.52,4.61,.42,.42,.17).rotation.z=.785;
  if(market||uz)ball(g,market?0xb96844:0xe0b077,0,h,0,4.91,2.56,4.46,.03,11)
 }
 if(!ist&&!kash)for(let j=-4;j<=4;j++)box(g,j%2?trim:0xffe5b6,j*1.19,3.67,5.65,1.19,.27,2.51).rotation.x=.31;
 if(ist)for(let j=0;j<3;j++)box(g,dark,0,4.31+j*2.76,5.53,11.6,.16,.32)
}
// Slivers of schist pushed into the embankment form a staggered cutting.
// Keep the lower poles well outside the lane on the steep pass.
function cut(g,kind,i){
 const r=seeded(22+i),ice=kind==='ice',ash=kind==='ash',ochre=kind==='clay';
 const c=ice?[0x7e899b,0x5c6271,0x9cadba,0xb8c3d2,0xe1edff]:
   ash?[0xb57453,0xe1ac84,0xf7ca9a,0xbb8163,0x985c3e]:
   ochre?[0x843d2a,0xc76a42,0xe18950,0xa53f2a,0xea9150]:
   [0x6c6256,0x82766d,0x534844,0x998a74,0x7a7d57];
 let prev;
 for(let n=0;n<12;n++){
  const z=n*2-11,pitch=r()*3.51;
  const rim=(7+sin(n*.63+i)*1.46+r()*3.3)*(ice?1.29:ochre?.97:.74);
  const p=(x,y)=>[x+pitch,y,z];
  const pts=[p(-6,-7),p(-5,1.32+r()),p(-3,rim*.47),p(-2,rim*.73),p(.11,rim*.89),p(2.3,rim),p(9,-6)];
  if(prev)for(let j=0;j<6;j++){
   const tone=c[Math.min(4,j)]-(n%2?0x080509:0);
   quad(g,tone,prev[j],prev[j+1],pts[j+1],pts[j])
  }
  prev=pts
 }
}
function orchard(g,i){
 const r=seeded(535+i);
 for(let m=0;m<3;m++){
  const a=group(g,(m-1)*2.83,0,(m-1)*4);
  cyl(a,0x70432f,0,.81,0,.31,5.71,.21,6);
  for(let j=0;j<3;j++){
   const x=1.35*Math.sin(j*2.2),z=1.35*Math.cos(j*2.2);
   ball(a,[0x438742,0x58903a,0x7ea945][j],x,3.42+j*.47,z,2.33,1.53,1.96,0,6);
   for(let k=0;k<3;k++)ball(a,k%2?0xdb681e:0xf5ba1b,x*2.29+1.05*r(),2.97+j*.47+.74*r(),z*1.93,.22,.24,.21,0,5)
  }
 }
}
function palaceWall(g){
 const sepia=0x936b4d;
 box(g,sepia,0,1,0,1.72,5.71,12.61);
 box(g,0xabba9c,0,3.9,0,1.88,.19,12.71);
 for(let n=-3;n<=3;n++)box(g,sepia,0,4.18,n*1.8,1.82,.75,.9);
 cyl(g,0xb1784a,0,2.21,3.16,2.08,9.7,1.91,11);
 cyl(g,0x704837,0,8.1,3.16,2.38,3,.21,11);
 box(g,0x231e2c,-1.89,5.07,3.16,.18,1.41,.52)
}
// Preserve sight lines to the sets in the middle of each town. Use the
// same cached shapes on both sides, rotating their shopfronts inwards.
function detail(g,id,stop,s,r,clear){
 const {name,biome}=stop,d=abs(stop.s-s),africa=id===22,n=Math.round(s/12),f=frame(s);
 const ice=name==='Irkeshtam Pass',tuff=name==='Cappadocia',tall=mountain.has(name);
 const cliffs=chasm.has(name),sands=desert.has(name),oasis=['Aswan','Luxor','Khartoum','Merv','Turkmenabat'].includes(name);
 const tilled=irrigated.has(name)&&d>110,urban=biome==='city'||squares.has(name)&&d<155;
 const acacia=['Tarangire','Chobe','Livingstone','Serenje','Marsabit','Mount Kenya','Kilimanjaro'].includes(name);
 const style=['Istanbul','Ankara','Erzurum'].includes(name)?'ottoman':name==="Xi'an"||name==='Lanzhou'?'eaves':name==='Kashgar'?'kash':
  name==='Bukhara'||name==='Samarkand'?'sam':'tabriz';
 const civic=urban||name==='Istanbul'||name==='Lanzhou'&&d>122||name==='Fergana'&&d<107;
 const oasisTown=style==='kash'||style==='sam'||name==='Mashhad'||name==='Fergana';
 const oppositeWater=name==='Dunhuang'&&d<118||name==='Rift Valley'||name==='Aswan'||name==='Istanbul'||name==='Cape Town';
 const region=ice?'snow':tuff?'cliff':name==='Turpan'||name==='Kucha'?'red':sands?'sand':biome==='forest'||biome==='farm'?'forest':'bluff';
 const seed=()=>Math.floor(4*r());
 for(const side of [-1,1]){
  const yaw=f.yaw+(side<0?PI:0),i=seed();
  if(side>0&&(oppositeWater||name==='Khartoum'&&d<70)||name==='Cairo'&&d<107&&side<0)continue;
  if(n%6===0&&name!=='Makgadikgadi'&&!(name==='Cape Town'&&s<159)){
   const h=f.at((104+r()*31)*side);h.y=f.pos.y-6;
   if(clear(h,93)){
    const slab=stamp(g,make(region+'bank'+i,h=>foothills(h,region,i)),h,yaw,1,510);
    slab.scale.z=1.56;
    slab.scale.y=urban?.35:1
   }
  }
  if(name==='Gondar'){
   const p=f.at(38*side,-.23);
   if(d<95&&clear(p,16))stamp(g,make('castleWall',palaceWall),p,yaw,1,249);
   const trench=f.at(15*side,-.1);
   if(d>87&&n%2&&clear(trench,11))stamp(g,make('cypress'+i,h=>cypress(h,i)),trench,yaw,1.2,204)
  }
  if(name==='Makgadikgadi'){
   if(d>123&&n%3===0)stamp(g,make('salt'+i,h=>scatterPatch(h,'salt',i)),f.at(side*11.76),f.yaw,1,152);
   continue
  }
  if(!africa&&civic){
   const x=d<100?43:22,p=f.at(side*x,-.27);
   const inside=d<100,margin=inside?17:13;
   if(clear(p,margin)){
    const u=stamp(g,make(style+i,h=>rowhouse(h,style,i)),p,f.yaw-side*1.56,1,300);
    u.scale.y=.93+.34*r()
   }
   if(inside&&n%2===1){
    const x=f.at(side*56,-.52);
    if(clear(x,20))stamp(g,make(style+(i+1)%4,h=>rowhouse(h,style,(i+1)%4)),x,f.yaw-side*1.56,1.45,338)
   }
   if((n%2===1&&d>61||n%5===0&&d>15)&&!['Lanzhou'].includes(name)){
    const p=f.at(side*13.31,.06);
    if(oasisTown||name==='Tehran')stamp(g,make('cypress'+i,h=>cypress(h,i)),p,yaw,1,185);
    else if(![3,4].includes(n%5))stamp(g,make('tree'+i,h=>flora(h,i,false)),p,yaw,.86,174)
   }
   if(n%4===0&&d>15){
    const lamp=make('civiclamp'+(style==='eaves'),h=>streetlight(h,style==='eaves'));
    stamp(g,lamp,f.at(side*9.48),yaw,1,156)
   }
   continue
  }
  if((ice||tall||cliffs||name==='Osh'||name==='Great Karoo')&&n%2===1&&d>96){
   if(side*(ice||tuff?1:-1)>0||cos(s*.039)>-.18){
    const p=f.at(side*(21.44+r()*3.41),-.92);
    const source=ice?'ice':tuff?'ash':name==='Kucha'?'clay':'granite';
    if(clear(p,20.5)){
     const panel=stamp(g,make('cut'+source+i,h=>cut(h,source,i)),p,yaw,1,242);
     panel.scale.z=1.23;panel.scale.y=.73+r()*.61
    }
   }
  }
  if(tilled&&n%3===1){
   const p=f.at(side*30,-.54);
   if(clear(p,18.6))stamp(g,make('orchard'+i,h=>orchard(h,i)),p,yaw,1,210)
  }
  if(!urban||d>124){
   const patch=ice?'scree':cliffs||name==='Great Karoo'?'gravel':acacia?'grass':sands?'dry':'lush';
   const p=stamp(g,make(patch+i,h=>scatterPatch(h,patch,i)),f.at(11.02*side,-.017),f.yaw,1,151);
   p.rotation.set(f.pitch,f.yaw,f.bank,'YXZ')
  }
  if((acacia&&d>107||oasis&&d>60||tilled)&&n%3===0){
   const v=f.at((14.31+r()*1.51)*side,-.17);
   if(clear(v,12))stamp(g,acacia?make('thorn'+i,h=>thorn(h,i)):tilled&&!oasis?make('poplar'+i,h=>poplar(h,i)):make('date',datePalm),v,r()*PI,.79+r()*.47,248)
  }
  if((acacia||tilled||oasis)&&n%3!==0){
   const v=f.at((30+r()*5)*side,-.28);
   if(clear(v,19))stamp(g,acacia?make('thorn'+i,h=>thorn(h,i)):tilled&&!oasis?make('poplar'+i,h=>poplar(h,i)):make('date',datePalm),v,r()*PI,.94+r()*.65,265)
  }
 }
}
export function caravanScatter(g,id,stop,s,r,clear){
 const africa=id===22,d=abs(stop.s-s),n=Math.round(s/12),name=stop.name;
 if(africa&&abs(journeys[22].stops[2].s-s)<362||['Victoria Falls','Lanzhou','Turkmenabat'].includes(name)&&d<128)return true;
 detail(g,id,stop,s,seeded(n*83+id),clear);
 if(!africa||name==='Makgadikgadi'||name==='Gondar'||['Tarangire','Chobe','Livingstone','Marsabit','Mount Kenya','Kilimanjaro','Meroe','Abu Simbel','Giza','Khartoum'].includes(name))return true;
 const urban=stop.biome==='city'||['Addis Ababa','Tehran','Lanzhou','Great Karoo','Erzurum','Dodoma'].includes(name);
 if(!urban&&!(africa&&['forest','lagoon','outback','alpine','farm'].includes(stop.biome)))return false;
 const f=frame(s),dry=['Gaborone','Lusaka','Great Karoo','Dodoma','Marsabit'].includes(name);
 const region=name==='Nairobi'||name==='Addis Ababa'?'rialto':name==='Lusaka'?'copper':name==='Great Karoo'?'karoo':name==='Cairo'?'nile':africa?'veld':["Xi'an",'Lanzhou'].includes(name)?'china':'iran';
 for(const side of [-1,1]){
  if(stop.biome==='lagoon'&&side===1)continue;
  const i=Math.floor(4*r());
  if(urban&&d<92&&name!=='Great Karoo'){
   const civic=stop.biome==='city'||name==='Addis Ababa'||name==='Tehran';
   const plaza=name==='Gaborone'&&side<0&&abs(s-stop.s-21)<13;
   const river=name==='Cairo'&&side<0&&d<106;
   const china=region==='china',palm=region==='nile';
   if(civic&&!plaza&&n%4!==0){
    const q=f.at(14.22*side,.015);
    const style=china?'china':name==='Gaborone'?name:'garden';
    stamp(g,make('garden'+style,h=>garden(h,style)),q,f.yaw+(side<0?PI:0),1,181)
   }else if(plaza){
    const door=make('path',h=>{
     for(let j=0;j<6;j++)box(h,j%2?0xd1ad87:0xad7754,j*.76,.11,0,.75,.23,11.94)
    });
    stamp(g,door,f.at(12*side,.05),f.yaw+PI,1,160)
   }
   if(civic&&n%4===1&&d>9)stamp(g,make('lamp'+china,h=>streetlight(h,china)),f.at(9.24*side),f.yaw+(side<0?PI:0),1,214);

   const p=f.at(13*side,-.2);p.y=f.pos.y;
   if(civic&&((n%3===0&&d>49)||(palm&&n%2)))stamp(g,palm?make('date',datePalm):make('tree'+dry+i,h=>flora(h,i,dry)),p,r()*TAU,1.09,278);
   if(civic&&n%2===1&&!river){
    const q=f.at((35+r()*2)*side,-.22);
    if(clear(q,14))stamp(g,palm?make('date',datePalm):make('tree'+dry+i,h=>flora(h,i,dry)),q,r()*TAU,1.68,305)
   }
   if(!plaza&&n%2===0&&!(name==='Gaborone'&&side<0&&s-stop.s>56)){
    const bench=make('bench',h=>{
     for(let k of [-1,1])box(h,slate,.12,.35,k*.91,.39,.7,.11);
     box(h,0x783e24,0,.72,0,.77,.13,2.52);box(h,0x9d532b,.41,1.17,0,.16,.57,2.52)
    });
    stamp(g,bench,p,f.yaw+(side<0?PI:0),1,200)
   }
   const back=f.at(45*side,-.48);back.y=f.pos.y-.11;
   if(!river&&n%2&&clear(back,14))stamp(g,make(region+i,h=>home(h,region,i)),back,f.yaw-side*1.42,1.6,280)
   if(civic&&!river){
    const row=f.at(63*side,-1.42);
    if(clear(row,21))stamp(g,make(region+i,h=>home(h,region,i)),row,f.yaw-side*1.52,1.3+(n%3)*.25,333)
   }
  }
  if(urban&&d>94&&n%2===0&&(region!=='karoo'||n%6===0)){
   const x=side*(19+r()*4),p=f.at(x,-.13);p.y=f.pos.y-.1;
   if(clear(p,14))stamp(g,make(region+i,h=>home(h,region,i)),p,f.yaw-side*1.1,r()*.26+1,295)
  }
  if(d>95&&(n%3||!urban)){
   const p=f.at(side*(12.5+r()*4),-.2);
   if(clear(p,11))stamp(g,make('tree'+dry+i,h=>flora(h,i,dry)),p,r()*TAU,.61+.59*r(),230)
  }
  if(n%4===0&&dry&&name!=='Great Karoo'&&d>100){
   const p=f.at(31*side,-1);
   if(clear(p,12))stamp(g,make('tree'+dry+i,h=>flora(h,i,dry)),p,r()*TAU,1.5,330)
  }
 }
 return true
}
