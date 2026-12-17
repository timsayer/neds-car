// Roadside stops and small craft from the Pacific and Indian Oceans.
import {V,group,box,cyl,rod,quad,ball,batch,PI} from './render.js';
import {frame} from './track.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';
import {precinct} from './verges.js';
import {sign} from './coastsign.js';
const {sin,cos,abs}=Math,both=[-1,1],white=0xfff8e8,gold=0xffbf31,rust=0xb7462b,teal=0x06788a,ink=0x163c50,wood=0x80543b;
function brighton(root){
 // Slatted timber doors, gable roofs and long wooden runners make the
 // bathing boxes read differently from the houses around the bay.
 const paint=[0x145890,0xfbb728,0xd54732,0x13beb3,0xf5723c,0x4f931e];
 for(let i=0;i<13;i++){
  const s=62+7.1*i,c=paint[i%6],g=precinct(root,s,18,-.75,-1.44);
  box(g,c,0,2,0,5.74,4.2,6);
  for(let k of both){
   box(g,wood,k*2,-1,0,.53,2.81,8);
   box(g,white,k*1.5,4.77,0,3.63,.223,6.58).rotation.z=-.474*k;
   quad(g,c,[-2.91,4,3*k],[2.91,4,3*k],[0,5.51,3*k],[0,5.51,3*k]);
   box(g,white,k*2.86,2.11,3,.234,4.21,.24);
   box(g,white,k*1.8,1.94,3.071,.198,3.94,.193)
  }
  for(let j=0;j<10;j++)box(g,(i%2?j:j>>1)%2===0?paint[(i+1)%6]:c,j*.341-1.541,1.9,3.051,.342,3.87,.19);
  box(g,white,0,3.88,3.088,3.91,.186,.281);
  box(g,white,0,1.87,3.17,.116,3.82,.1);
  box(g,ink,0,1.96,3.25,.733,.123,.11);
  batch(g).range=221
 }
}
function paintedRocks(root){
 // The Town Beach Breakwall at Port Macquarie is a public gallery. Draw
 // original little sunbursts, flowers and bright fish on the seaward blocks.
 const r=seeded(921);
 for(let i=0;i<29;i++){
  const c=[0x0b87bc,0x954e9a,0x36b59a,0xf25a48,0x2b5aa0,0xfda92f][i%6];
  const g=precinct(root,2636+3.95*i,16.37,-.36,-1.32);
  const p=group(g,0,0,0);
  p.rotation.z=(r()-.5)*.33;
  box(p,c,0,.67,0,4.17,2.85+r(),4.56,.74);
  box(p,0x53433f,.77,.11,-3.56,4,3.7,5.68,.68).rotation.x=.63;
  const disc=(x,y,w,h,colour,z)=>ball(p,colour,x,y,z,w,h,.049,0,9);
  if(i%3===0){
   disc(.19,1.08,.88,.523,gold,2.306);
   quad(p,0xff901a,[-.58,1.092,2.393],[-1.22,.52,2.393],[-1.24,1.543,2.393],[-.58,1.082,2.393]);
   disc(.69,1.178,.125,.13,ink,2.37)
  }else if(i%3===1){
   disc(0,1,.62,.62,white,2.326);
   for(let j=0;j<8;j++)box(p,white,.947*sin(j*PI/4),1+.947*cos(j*PI/4),2.331,.098,.384,.053).rotation.z=-j*PI/4
  }else{
   for(let j=0;j<6;j++)disc(.64*cos(j*PI/3),.97+.64*sin(j*PI/3),.371,.377,white,2.324);
   disc(0,.98,.44,.45,gold,2.41)
  }
  batch(g).range=171
 }
}
function maheno(root){
 // The Maheno sits at the edge of the surf. Broken ribs and missing
 // upper strakes leave real gaps in the rusted hull, clear on both legs.
 const r=seeded(1935),g=precinct(root,5408,27,0,-.175);
 g.position.y=-3.28;
 const ship=group(g);
 ship.rotation.z=-.168;ship.rotation.x=-.042;
 const iron=[0x8f3523,0xa34c28,0xb75622,0xc36332,0x672c23];
 const paint=()=>iron[Math.floor(r()*5)];
 const side=(i,d,y)=>{
  const u=i/16;
  return [d*(1+.13*y)*(4-3.83*Math.pow(abs(u),3.75)),y+1.8*Math.pow(abs(u),5),i*2.12]
 };
 for(let i=-16;i<=16;i++){
  const h=(i<-8?4.4:i<1?3:i<10?4.2:5.41)+r()*1.54;
  for(const k of both){
   const a=(j,y)=>side(i+j,k,y);
   rod(ship,paint(),a(0,-2),a(0,h+1.1),.196,0,6);
   if(i===16)continue;
   quad(ship,paint(),a(0,-2),a(0,3.14),a(1,3.14),a(1,-2));
   if(i%4||i>12)quad(ship,paint(),a(0,3.13),a(0,h),a(1,h-r()*.43),a(1,3.13));
   if(i%5&&h>4.9)rod(ship,0x542419,a(0,h-.14),a(1,h-.14),.17,0,5);
   if(i%3===0)rod(ship,paint(),a(0,4.31),side(i,-k,3.42),.196,0,6)
  }
  if(i>=-6&&i<0)rod(ship,paint(),side(i,-1,2.63),[.41,5.68+cos(i),2.12*i+2],.228,0,6)
 }
 // Eroded forward deck plates and circular hawse holes.
 for(let i=0;i<2;i++){
  const z=24-4.2*i;
  box(ship,paint(),0,6.77,z,6.21,.39,4.44).rotation.z=.21;
  for(const k of both)cyl(ship,0x803c23,k*1.68,7.32,z,.43,1.46,.37,7)
 }
 for(let i=0;i<7;i++)ball(g,0xfff2d5,6.6+sin(i),.21,i*8.92-27,1.53,.14,6.7,-1.46,6);
 batch(g).range=333
}
function bulls(root){
 // Brahman hump, broad shoulders, short horns and a heavy dewlap.
 for(const [i,s] of [5647,5683,5734].entries()){
  const g=precinct(root,s,16.71,0,-1.04),c=[0xe8d5ac,0xa34421,0x483932][i],hide=i?0x482720:0xc3996b;
  box(g,0xc39778,0,.33,0,5.68,2.5,7.73);
  box(g,0xffeac1,0,1.65,0,6.01,.32,7.95);
  const animal=group(g,0,1.82,-.75);
  const oval=(col,x,y,z,w,h,d)=>ball(animal,col,x,y,z,w,h,d,.056,8);
  oval(c,0,2.47,0,1.17,1.31,2.29);
  oval(c,0,3.14,.91,1.17,i?1.02:1.65,1.33);
  oval(c,0,3.48,2.33,.923,.978,1.04);
  oval(hide,0,2.97,3.04,.76,.428,.58);
  oval(c,0,2.04,1.77,.44,.861,.38);
  for(const k of both){
   for(const d of both){
    const x=k*.7,z=d*1.41+.12*k;
    oval(c,x,1.82,z,.43,.96,.48);
    cyl(animal,c,x,.72,z,.178,1.16,.27,7);
    oval(hide,x,.14,z,.241,.22,.319)
   }
   oval(ink,k*.654,3.64,2.942,.12,.128,.126);
   oval(ink,k*.331,3.08,3.574,.126,.096,.066);
   oval(c,k*1.024,3.69,2.39,.563,.213,.212).rotation.z=k*.41;
   rod(animal,white,[k*.542,4.1,2.32],[k*1.27,4.33,2.4],.173,0,7);
   rod(animal,white,[k*1.27,4.336,2.4],[k*1.48,4.93,2.54],.093,0,6)
  }
  rod(animal,c,[0,2.92,-1.8],[.45,.68,-2.42],.089,0,6);
  oval(hide,.45,.57,-2.43,.213,.4,.186);
  batch(g).range=237
 }
}
function charter(root,s,x,animate){
 const f=frame(s),boat=group(root);
 const colour=x<0?0x03869e:0x1f66b8;
 // Twin hulls with angular forward bows, split cabin windows and a
 // shaded viewing deck. Keep the vessel and the wake on the water.
 for(const k of both){
  const p=[k*4,.15,13],q=[k*4,.29,-16];
  box(boat,white,k*4,.322,0,2.19,2.79,24);
  box(boat,colour,k*4,.94,0,2.26,.57,24);
  for(const d of both){
   quad(boat,white,[k*4+d*1.09,-.51,-12],[k*4+d*1.09,1.69,-12],[k*4,1.69,-16],q);
   for(let i=0;i<3;i++){
    const dy=24+i*6;
    quad(boat,0xcaf7ed,p,[k*4+d*(3+i*.52),.12,dy],[k*4+d*2.12,.15,dy-3],[k*4,.14,19]).gloss=-1.46
   }
  }
  for(let i=-4;i<=4;i++){
   box(boat,ink,k*4.94,3.69,2.04*i,.15,1.72,1.89);
   box(boat,white,k*5.06,5.71,2.04*i,.131,2.91,.115)
  }
  for(let h of [5.73,6.41])box(boat,white,k*5.1,h,0,.13,.093,17.24);
  box(boat,ink,k*2.25,3.74,-9.64,4.21,1.63,.18);
  cyl(boat,gold,3.39*k,6,6,.576,2.18,.51,8)
 }
 box(boat,white,0,2.1,0,10.47,1.064,23.32);
 box(boat,white,0,3.54,0,9.74,2.31,19.19);
 box(boat,colour,0,4.86,0,10.64,.43,21.39);
 box(boat,colour,0,7.31,0,10.75,.4,17.79);
 box(boat,white,0,6,-5.68,6.53,2.78,4.31);
 box(boat,ink,0,6.32,-5.74,6.64,1.16,4.35);
 cyl(boat,white,0,9,2,.091,4,.091,6);
 box(boat,ink,0,10,2,2,.23,.22);
 batch(boat).range=285;
 const a=frame(s-28).at(x),b=frame(s+28).at(x);
 const buoy=group(root);
 for(let j=0;j<4;j++){
  const p=f.at(x*.59,0);
  cyl(buoy,j%2?gold:rust,p.x,-3.17,p.z+8*j,.54,1.78,.21,8)
 }
 batch(buoy).range=152;
 animate.push(t=>{
  // A short shuttle loop with a visible turn, clear of the shore.
  const u=t*.14+s;
  boat.position.copy(a).lerp(b,.5+.5*sin(u));
  boat.position.x+=11*cos(u);boat.position.y=-3.49+.19*cos(t*1.64);
  boat.rotation.y=Math.atan2(11*sin(u)-.5*(b.x-a.x)*cos(u),-.5*(b.z-a.z)*cos(u));
  boat.rotation.z=.048*sin(t*2)
 })
}
export function pacificStops(root,animate){
 brighton(root);paintedRocks(root);maheno(root);bulls(root);
 charter(root,6219,108,animate);charter(root,7452,79,animate)
}

function banana(root){
 // Irrigated Gascoyne orchards. Finely torn, recurved leaf blades and
 // clusters of green fruit amongst the stalks around the roadside stalls.
 const r=seeded(293501);
 const plants=Array.from({length:3},(_,m)=>{
  const g=group(null);
  cyl(g,0x99a64e,0,1.26,0,.34,5.22,.18,6);
  for(let i=0;i<10;i++){
   const a=i*2.4+.15*m,h=2+r()*2,w=2.26+r()*1.6,tip=i<6?2.9:.44;
   for(const k of both)for(let j=0;j<5;j++){
    const p=(x,y)=>[w*x*sin(a)+y*cos(a),3.55+x*(2.7+h)-x*x*(tip+2.2)-.32*abs(y),w*x*cos(a)-y*sin(a)];
    const width=x=>k*.78*sin(x*PI);
    const t=j/5,b=(j+1)/5;
    quad(g,k===1?0x8da741:i%2?0x348346:0x559330,p(t,0),p(t+.019,width(t)),p(b,width(b)),p(b,0)).gloss=0
   }
  }
  for(let i=0;i<10;i++){
   const a=i*1.91;
   const fruit=ball(g,i>5?0x7da234:0xe7ba2c,.26*cos(a)-.43,3.45-.108*i,.26*sin(a),.15,.362,.128,0,5);
   fruit.rotation.z=.65*sin(a)
  }
  return batch(g)
 });
 for(let s=4981;s<5160;s+=5.39)for(let j=0;j<4;j++){
  const f=frame(s),p=f.at(19.4+j*7.31);
  p.y=f.at(8).y-.345;
  if(j<2&&abs(s-5054)<17)continue;
  stamp(root,plants[Math.floor(r()*3)],p,s*.42,.8+r()*.73,182-j*12)
 }
 const g=precinct(root,5054,18.77,-.06,-1.35);
 box(g,0x765338,0,.31,0,21,2.37,7);
 for(let k of both){
  box(g,wood,k*9,2.45,2.9,.29,6.2,.33);
  box(g,wood,k*9,2.43,-2.9,.29,6,.33)
 }
 for(let i=-10;i<=10;i++){
  box(g,i%2?white:0x2b8858,i,5.21,.09,1.02,.282,8.74).rotation.x=.166;
  box(g,i%2?white:0x2b8858,i,4.12,4.36,1.03,.75,.19)
 }
 for(let j=-3;j<=3;j++){
  const fruit=group(g,2.84*j,1.26,2.27);
  box(fruit,0xcc8a40,0,.224,0,2.68,.55,2.63);
  for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){
   const q=ball(fruit,j%2?0xffc51a:0xfc651f,a*.72,.73+.19*r(),b*.61,.32,.47,.27,.05,5);
   q.rotation.x=.77*r()
  }
 }
 batch(g).range=236;
 const stall=sign(g,'BANANAS',13,2.42,0x185c46,0xffd93b);stall.position.set(0,5.9,4.44);
 const board=sign(g,'FRUIT',7,1.72,0xc64425,white);board.position.set(10.67,3.37,0);board.rotation.y=PI/2
}
function karijini(root){
 // Fractured ironstone bluffs close up around Fortescue Falls. Extrude
 // away from the road edge in world X to keep the layers out of the bends.
 const r=seeded(23132),rock=[0x612c28,0xae482b,0xd47545,0x70342a,0xa24021,0xe4995c];
 for(const k of both){
  const bank=ribbonBatch(root,397);
  let last;
  for(let s=6230;s<=6650;s+=4){
   const p=frame(s).at(k*8),q=(w,h)=>V(p.x+k*w,p.y+h,p.z);
   const lift=Math.max(0,Math.min((s-6230)/64,(6650-s)/64,1));
   const h=(22+5*sin(.067*s)+7*cos(.033*s))*lift;
   const w=(k<0&&abs(s-6465)<78?41:17)+8*cos(s*.037)+r()*2.46;
   const row=[q(w,-5)];
   for(let j=0;j<12;j++){
    const y=h*(j+1)/12-1.19;
    row.push(q(w+2.3*j-.084*j*j-.58*(j%3)+cos(j*4+s*.063),y+r()*.63));
    if(j%3===1)row.push(q(w+2.3*j+3.46,y+r()*.64+.08))
   }
   row.push(q(w+64,h*.27-8));
   if(last)for(let j=1;j<row.length;j++)bank.face(last[j-1],last[j],row[j],row[j-1],rock[(j+3)%6],-1.275);
   last=row
  }
  bank.finish()
 }
}
function saltworks(root){
 // Beyond the ore trucks, white salt stacks contrast with pink-edged
 // evaporating ponds and a long raised stacker at Port Hedland.
 const g=precinct(root,6967,53,.03,.27);
 box(g,0xebd1a1,0,-1.9,0,48,3.56,188);
 for(let j=-1;j<=1;j++){
  box(g,j===0?0x62aeb1:0xf1b0a9,0,-.02,57*j,46,.422,54);
  for(let i=0;i<4;i++)cyl(g,i%2?0xf7e0cc:0xfff8ee,13,.51,57*j-15+11*i,15,21-1.03*i,3.58,13)
 }
 for(let j=-4;j<=4;j++){
  const z=8*j-17,h=8.6+1.474*j;
  box(g,ink,-4,h,z,2.3,.78,8.41).rotation.x=-.184;
  for(const k of both){
   rod(g,gold,[-4+k*1.16,-2,z],[-4+k*1.16,h+1,z],.186,.03,6);
   rod(g,white,[-4+k*1.16,h+.23,z-4],[-4+k*1.16,h+1.79,z+4],.084,0,4)
  }
 }
 batch(g).range=370
}
function lugger(root,animate){
 // Pearling lugger under two cream sails, at the Broome end of the drive.
 const f=frame(7885),p=f.at(-49),g=group(root,p.x,-3.5,p.z);g.rotation.y=.74;
 for(let i=-10;i<=10;i++){
  const d=i/10,w=3.3-3*Math.pow(abs(d),2.34),lift=d*d;
  box(g,0x813624,0,.44+lift,i,2*w,3.13,1.092);
  box(g,white,0,1.73+lift,i,2*w+.1,.26,1.07);
  box(g,wood,0,2.09+lift,i,2*w+.34,.29,1.13)
 }
 for(let k of both){
  const a=4*k,h=k>0?17:22;
  cyl(g,wood,0,h/2,a,.169,h,.093,9);
  for(let j=0;j<8;j++){
   const sail=(u,v)=>[1.16*sin(v*PI)*(1-u*.65),4.22+u*(h-5),a+v*(7.53-4.73*u)];
   quad(g,j%2?0xffeaba:0xfff2ce,sail(0,j/8),sail(0,(j+1)/8),sail(1,(j+1)/8),sail(1,j/8)).gloss=.01
  }
  rod(g,wood,[0,4.15,a],[0,4.18,a+7.66],.131,0,6);
  for(let d of both)rod(g,ink,[0,h-.17,a],[3.02*d,2.23,a-.83],.054,0,4)
 }
 quad(g,white,[0,4,-12],[0,4,-4.52],[0,19.34,-4.56],[0,19.34,-4.56]);
 box(g,teal,0,3.11,1.28,4,2.39,4.17);
 for(let k of both)box(g,ink,2.068*k,3.52,1.24,.188,.88,3.48);
 box(g,white,0,4.39,1.28,4.6,.29,4.66);
 batch(g).range=334;
 animate.push(t=>{g.rotation.z=.069*cos(t*1.42);g.position.y=-3.49+.19*sin(t*1.42)})
}
export function indianOceanStops(root,ticks){
 banana(root);karijini(root);saltworks(root);lugger(root,ticks);
 charter(root,5592,-68,ticks)
}
