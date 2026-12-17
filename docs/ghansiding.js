// Roadside life along the Darwin to Adelaide trip. Manguri is a siding
// in the desert, so there is no large station building on that stretch.
import {V,group,box,cyl,rod,quad,ball,batch,PI,TAU} from './render.js';
import {frame} from './track.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';
import {precinct} from './verges.js';
import {sign} from './coastsign.js';
const {sin,cos}=Math,both=[-1,1],white=0xffefcf,wood=0x7a4731,cream=0xead0a6,iron=0x243442,glass=0x4f8393,red=0xc94431;
function darwin(root){
 // Wave Lagoon, waterline and a row of shaded loungers on the near deck.
 const p=precinct(root,49,-32);
 box(p,white,0,-.12,0,36,.61,34);
 box(p,0x08a6bf,0,.24,0,30,.18,33,0,-1.42);
 for(let i=0;i<7;i++){
  const z=4.88*i-14.64;
  cyl(p,white,12.43,1.4,z,.089,3.11,.07,6);
  for(let j=0;j<12;j++){
   const edge=n=>[12.43+cos(n*TAU/12)*2.36,2.51,z+sin(n*TAU/12)*2.36];
   const tip=[12.43,3.47,z];quad(p,j%2?white:i%2?0xf5a027:0x0875ad,edge(j),edge(j+1),tip,tip)
  }
  for(const k of both){
   box(p,0x0d6384,16.5,.413,z+k*.67,2.17,.41,.91);
   box(p,white,17.18,.93,z+k*.67,1.32,.18,.91).rotation.z=.87
  }
 }
 batch(p).range=230;
 // Shaded open-front cafés and awnings below the high-rise hotels.
 for(const [s,x] of [[58,19],[108,19],[146,21]]){
  const g=precinct(root,s,x);
  box(g,0xffdc99,0,1.11,0,10,6,30);
  for(let i=-3;i<=3;i++){
   box(g,glass,-5.03,1.83,4.11*i,.17,2.88,3.77);
   box(g,white,-5.22,1.68,4.11*i,.23,3.4,.13);
   box(g,iron,-5.16,2.77,4.11*i,.21,.11,3.84);
   for(let n=0;n<4;n++)box(g,n%2?white:0x07818c,-5.96,3.66,4.11*i+n-1.49,2.37,.22,1.06).rotation.z=.31
  }
  box(g,white,-.16,4.35,0,10.88,.53,30.55);
  batch(g).range=215
 }
}
function telegraph(root){
 // A small cluster of early repeater-station buildings. The walls show
 // irregular bands of local stone and a water tank stands by the chimney.
 const r=seeded(1567);
 for(const [s,x] of [[3459,-26],[3496,-38],[3523,-44]]){
  const g=precinct(root,s,x,0,PI/2+.19);
  box(g,0xb48c69,0,.5,0,18,7.4,10);
  for(let i=-8;i<=8;i++)for(let j=0;j<9;j++)if(r()>.43)
   box(g,[0xd4af8f,0xab7953,0x8f654f,0xe2c4a4][Math.floor(4*r())],i+(j%2?.5:0),j*.51,5,.95,.48,.15);
  for(const k of both){
   box(g,0x75838d,0,5.45,k*2.91,19.8,.31,6.59).rotation.x=k*.446;
   for(let j=-9;j<=9;j++)box(g,0xa2aeb0,j,5.6,k*2.91,.093,.12,6.61).rotation.x=k*.446;
   quad(g,cream,[k*9,4,-5],[k*9,4,5],[k*9,6.79,0],[k*9,6.79,0])
  }
  for(const k of [-1,0,1]){
   box(g,white,k*5.5,1.87,5.14,2.5,k?2.57:3.86,.22);
   box(g,iron,k*5.5,1.82,5.34,1.96,k?2.24:3.63,.21);
   if(k){
    box(g,white,k*5.5,1.82,5.48,1.98,.13,.13);
    box(g,white,k*5.5,1.82,5.48,.13,2.38,.13)
   }
  }
  box(g,0x934628,5,6,-1,1.69,6.3,1.74);
  box(g,0xc2704a,5,9,-1,2.12,.62,2.11);
  cyl(g,0x53737a,-11.6,1.18,-.86,2.19,6.73,2.19,14);
  for(let j=0;j<8;j++)cyl(g,0x9aa6a7,-11.6,4.2-.51*j,-.86,2.23,.161,2.23,14);
  cyl(g,0xc2c7bf,-11.6,4.96,-.86,2.39,.94,.46,14);
  batch(g).range=258
 }
 // Porcelain insulators and wires sag across the telegraph reserve.
 let last;
 for(let s=3390;s<3560;s+=28){
  const g=precinct(root,s,-11.94),base=g.position;
  cyl(g,wood,0,4.3,0,.231,11,.146,8);
  box(g,wood,0,9.29,0,3.81,.23,.31);
  for(let j of [-1.64,-1,1,1.64]){
   cyl(g,white,j,9.61,0,.132,.39,.16,7);
   if(last){
    const pos=i=>[j+(last.x-base.x)*i,9.73+(last.y-base.y)*i-1.28*sin(i*PI),(last.z-base.z)*i];
    for(let i=0;i<5;i++)rod(g,iron,pos(i/5),pos((i+1)/5),.034,0,4)
   }
  }
  g.rotation.y=0;last=base;batch(g).range=205
 }
}
function siding(root){
 // The desert camp is on the far side of the track. A spare siding splits
 // off the visible rail but all moving rolling stock remains on the main.
 const rails=ribbonBatch(root,280);
 let a=frame(5590);
 const width=i=>13+5*Math.min(1,(i-5590)/34,(5760-i)/34);
 for(let s=5590;s<5760;s+=2){
  const b=frame(s+2);
  const band=(l,r,h,c)=>rails.face(a.at(width(s)+l,h),a.at(width(s)+r,h),b.at(width(s+2)+r,h),b.at(width(s+2)+l,h),c);
  band(-1.72,1.72,.01,0x6c5948);
  for(const k of both){
   band(.84*k,1.15*k,.06,iron);band(.93*k,1.07*k,.096,0xdedac1)
  }
  a=b
 }
 rails.finish();
 const p=precinct(root,5701,25);
 for(let i=-5;i<=5;i++){
  const x=i*4.1;
  cyl(p,iron,-3.4,.91,x,.125,3.1,.125,6);
  if(i<5)rod(p,iron,[-3.4,2.38,x],[-3.4,2.38,x+4.1],.047,0,4);
  for(let j=0;j<4&&i<5;j++){
   ball(p,0xffdb79,-3.4,2.18,x+j+.5,.124,.18,.124,-1,5)
  }
 }
 for(let k of both){
  const b=group(p,0,0,k*12);
  box(b,wood,0,1,0,3.8,2.59,8.4);
  box(b,white,0,2.41,0,4.16,.4,8.63);
  for(let j=0;j<9;j++){
   box(b,0xf2a235,j%2?-.68:.68,2.23,.85*j-3.3,.2,1.42,.24);
   cyl(b,iron,1.44,2.24,.77*j-3.5,.117,1.67,.117,7)
  }
 }
 for(let i=0;i<8;i++){
  const a=TAU*i/8;
  const t=group(p,1.44+cos(a)*4.55,0,sin(a)*4.55);t.rotation.y=-a;
  box(t,wood,0,.54,0,.73,.76,2.79);
  const skin= i%2?0xca805d:0x784327;
  cyl(t,[0x7b3440,0x07818c,0xf9b61a][i%3],0,1.49,0,.51,1.13,.38,6);
  ball(t,skin,0,2.31,0,.34,.42,.35,0,6);
  cyl(t,cream,0,2.59,0,.64,.15,.61,9);cyl(t,white,0,2.77,0,.36,.32,.26,8);
  for(let k of both){
   rod(t,iron,[-.04,.99,k*.24],[-.68,.79,k*.24],.224,0,5);
   rod(t,iron,[-.67,.83,k*.24],[-.79,.2,k*.24],.169,0,5);
   rod(t,skin,[-.04,1.73,k*.39],[-.64,1.24,k*.29],.142,0,6)
  }
  ball(p,0x725037,1.44+1.63*cos(a),.23,1.63*sin(a),.81,.46,.48,0,6);
  rod(p,wood,[1.44+cos(a),.22,sin(a)],[1.53,.92,.05],.21,0,6)
 }
 batch(p).range=243;
 const board=sign(p,'MANGURI',9.61,1.92,0x364553,white);
 board.position.set(-3.3,3.49,14);board.rotation.y=-.71;
 const fire=group(p,1.44,.38,0);
 for(let i=0;i<10;i++)cyl(fire,i%2?0xff7135:0xffce20,.67*cos(i*2.4),1.26,.67*sin(i*2.4),.6,2.52+.33*cos(i),.03,6,-1).rotation.z=.27*sin(i*2.6);
 batch(fire).range=170;
 return t=>{fire.scale.y=.84+.17*cos(17*t)+.072*sin(31*t);fire.rotation.y=t*1.71}
}
function paddocks(root){
 // Low scrub belts and drifts of straw-coloured spinifex behind the rails.
 const r=seeded(860),bands=[];
 for(const c of [0xe1ac5a,0x848046,0xb99038]){
  const p=group(null);
  for(let i=0;i<26;i++){
   const x=r()*14-7,z=r()*7-3.5;
   for(let j=0;j<5;j++){
    const d=x+sin(2.4*j),w=z+cos(2.4*j),tip=[d,1.24+r()*.61,w];
    quad(p,j%2?c:0x706237,[x-.386,-1.34,z],[x+.386,-1.34,z],tip,tip)
   }
  }
  bands.push(batch(p))
 }
 for(let s=1772;s<7360;s+=9+r()*19){
  if((s>3360&&s<3580)||(s>5620&&s<6440)||(s>6920&&s<7130))continue;
  const side=r()<.5?-1:1,f=frame(s),v=f.at(8*side),d=27+r()*29;
  const q=V(v.x+d*side,v.y-.55,v.z);
  stamp(root,bands[(s|0)%3],q,s*.037,.97+r()*.68,196)
 }
 // Alternating pale paddock posts with three strands of wire.
 for(const [a,b,k] of [[1825,1960,-1],[2080,2270,-1],[2560,2715,-1],[3020,3350,-1],[3800,3965,1],[5160,5360,1],[6610,6940,-1],[7030,7180,-1],[7420,7600,1]]){
  const g=group(root);let last;
  for(let s=a;s<b;s+=8){
   const p=frame(s).at(9.63*k,-.08);
   box(g,s%24<8?wood:0x82604d,p.x,p.y+.56,p.z,.13,1.98,.14);
   if(last)for(const h of [.49,.98,1.42])rod(g,0x8b7761,[last.x,last.y+h,last.z],[p.x,p.y+h,p.z],.03,0,4);
   last=p
  }
  batch(g).range=161
 }
}
export function ghanSiding(root){
 darwin(root);telegraph(root);paddocks(root);return siding(root)
}
