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
export function caravanEdge(m,a,b,s,k,data){
 const {id,stops}=data;
 const town=district(data,s),d=abs(s-town.s),name=town.name;
 if(name==='Makgadikgadi'){
  // White crust and shallow seasonal pools, instead of a sand desert.
  const edge=t=>21+9*cos(t*.042)+2*sin(t*.32),pool=d<113;
  const near=8.32;
  m.face(a.at(k*near,-.03),a.at(k*edge(s-2),-.13),b.at(k*edge(s+2),-.13),b.at(k*near,-.03),0xf4e4bf);
  m.face(a.at(k*edge(s-2),-.13),a.at(k*66,-.28),b.at(k*66,-.28),b.at(k*edge(s+2),-.13),pool?0xb6d7cf:0xebdfa9,pool?-1.42:-1);
  m.face(a.at(k*66,-.28),a.at(k*170,-7),b.at(k*170,-7),b.at(k*66,-.28),0xe9e3be);
  return true
 }
 if(town.biome==='city'||(['Addis Ababa','Tehran','Erzurum'].includes(name)&&d<136)){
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
  strip(0,120,near,near,w?0x95704d:water,w?-1:-1.42);
  strip(120,200,near,-depth-44,w?0x95704d:water);
  if(!w)for(let j=0;j<3;j++){
   const start=11+j*29+13*abs(cos(s*7+j));
   strip(start,start+4+3*cos(s),.08-depth,.08-depth,falls?0x79d3d5:ochre?0xd6b370:0x64b0ad,-1.42)
  }
  return true
 }
 return false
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
export function caravanScatter(g,id,stop,s,r,clear){
 const africa=id===22,d=abs(stop.s-s),n=Math.round(s/12),name=stop.name;
 if(name==='Makgadikgadi')return true;
 if(africa&&abs(journeys[22].stops[2].s-s)<362||['Victoria Falls','Lanzhou','Turkmenabat'].includes(name)&&d<128)return true;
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
