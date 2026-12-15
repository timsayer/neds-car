// The centreline and slopes are survey-derived. The circuit furniture,
// forest and villages are original scenery built along the driving line.
import {V,group,box,cyl,ball,batch,PI,clamp} from './render.js';
import {frame,bend,gantry,length,ringBank} from './track.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';
const white=0xfffaef,red=0xdc242e,blue=0x162844,metal=0x62717e,yellow=0xffce18;
const rim=(f,k,d,h)=>f.at(k*8.4,-.06).addScaledVector(f.out,k*d).add(V(0,h,0));
const stadium=s=>s<130||s>20730;
const village=s=>s>7600&&s<8260;
const camp=s=>s>14180&&s<14650||s>14960&&s<15180;
const meadow=s=>s>17800&&s<19990||s>1760&&s<2940||s>5000&&s<5450;
function edge(s){
 const f=frame(s);
 f.out=V(-f.dir.z,0,f.dir.x).normalize();
 const level=stadium(s)||village(s)||camp(s);
 // Stay close to the verge on the inside of a hairpin. The course
 // doubles back tightly at Wehrseifen and the two Karussells.
 const tight=Math.max(...[-30,-14,0,14,30].map(u=>Math.abs(bend(s+u))));
 const width=clamp(.54/(tight+.0001),12,74);
 f.banks=[-1,1].map(k=>{
  const valley=Math.sin(s*.0045)*k,shoulder=(1-clamp(ringBank(s)*2));
  const rise=(level?.04:meadow(s)?.18:.59+.11*Math.sin(s*.076))*shoulder;
  const h=rise*(3.5+5.5*valley),w=Math.min(width,21);
  const land=[rim(f,k,0,0),rim(f,k,5,h*.44),rim(f,k,w,h*1.62),rim(f,k,width+5,Math.min(15,h*2)-2)];
  const far=land[3].clone();far.y-=58;land.push(far);
  return land
 });
 return f
}
function road(root){
 let a=edge(0),i=0;
 for(let start=0;start<length;start+=132){
  const mesh=ribbonBatch(root,555),end=Math.min(length,start+132);
  for(let s=start;s<end;i++){
   const wall=ringBank(s)>.06,turn=Math.abs(bend(s));
   const next=Math.min(end,s+(wall?1:turn>.012?1.75:turn>.004?2.7:4));
   const b=edge(next),strip=mesh.between(a,b),kerb=i%2?white:red;
   const slab=wall&&ringBank(s)>.42;
   strip(-6,6,0,0,slab?(i%6?0x94949a:0x71767b):0x505461,-1.25);
   for(let j=0;j<2;j++){
    const k=j?1:-1,band=(x,z,y,h,c,mat)=>strip(k*x,k*z,y,h,c,mat);
    band(5.73,5.94,.016,.016,white);
    band(6,6.75,0,.066,kerb);
    band(6.75,6.92,.066,0,i%2?0xc5c4bb:0x9c1629);
    band(6.92,8.4,0,0,wall?0x263754:0x66992d,-.94);
    if(wall){
     band(7.12,7.41,.02,.02,yellow);
     band(4.6,4.72,.022,.022,0x414149)
    }
    const paint=wall?i%8<4?yellow:blue:turn>.009||stadium(s)?i%6<3?red:white:0xb8c3ce;
    band(8.23,8.23,-.18,.98,0x424b55);
    band(8.22,8.1,.13,.36,paint);
    band(8.1,8.22,.36,.5,wall?blue:metal);
    band(8.22,8.1,.5,.76,paint);
    band(8.1,8.22,.76,.86,wall?blue:metal);
    band(8.1,8.46,.96,.96,wall?yellow:0xdbe1eb);
    if(i%4===0)band(7.48,7.75,.008,.008,white);
    const left=a.banks[j],right=b.banks[j];
    for(let d=0;d<4;d++){
     const col=d===0?0x82b13d:d===1?meadow(s)?0x95b844:0x6d9d34:d===2?0x598a3a:0x38633b;
     mesh.face(left[d],left[d+1],right[d+1],right[d],col,-.94)
    }
   }
   a=b;s=next
  }
  mesh.finish()
 }
}
function trees(rand,pine){
 const g=group(null);
 const green=[0x254f32,0x427021,0x578629,0x77a429,0xa6bd38];
 for(let i=0;i<5;i++){
  const x=(rand()-.5)*6,z=i*3.8-7.4,h=8+8*rand(),r=2.7+rand();
  const fir=pine||rand()<.27;
  cyl(g,0x5e442a,x,h*.16-1,z,.38,h*.58,.22,5,0);
  if(fir){
   for(let l=0;l<3;l++)cyl(g,[0x124732,0x196044,0x327c42][l],x,(.36+l*.22)*h,z,r*(1-l*.18),h*.56,.02,7,0)
  }else{
   const tint=Math.floor(rand()*3);
   ball(g,green[tint],x,.48*h,z,r*1.14,.34*h,r,0,6);
   ball(g,green[tint+1],x+1,.67*h,z-.6,r,.31*h,r,0,6);
   ball(g,green[tint+2],x-1,.77*h,z+1,r*.78,.24*h,r*.86,0,5)
  }
  cyl(g,green[i%3],x*.96,0,z,r*1.5,4,r*.77,6,0)
 }
 return batch(g)
}
function hillside(rand){
 const g=group(null);
 for(let i=-6;i<=6;i++){
  const h=12+rand()*16;
  cyl(g,i%2?0x356b44:0x427844,0,h*.2,i*5,8,h*1.57,.1,5,0)
 }
 return batch(g)
}
function flag(p,x,z){
 cyl(p,0xb2b9c3,x,3.4,z,.065,7,.055,6);
 for(let j=0;j<3;j++)box(p,[0x1a2235,red,yellow][j],x,6.76-j*.47,z+1.24,.095,.48,2.5,0,-1)
}
function stand(rand){
 const p=group(null);
 box(p,0x516372,3,1,0,7,3,16);
 for(let row=0;row<6;row++){
  const x=row*1.02,y=2.4+row*.58;
  box(p,0xacbac5,x,y-1,0,1.1,1.9,16);
  box(p,row%2?red:white,x,y,0,1.1,.24,16);
  for(let n=0;n<20;n++){
   if(rand()<.19)continue;
   const z=n*.78-7.52;
   box(p,[blue,white,red,yellow,0x09a78d,0x448cf0][Math.floor(rand()*6)],x,y+.4,z,.43,.62,.55);
   box(p,0xfcbd86,x,y+.83,z,.29,.32,.32)
  }
 }
 for(let k of [-1,1])box(p,blue,5.83,3.8,k*7.72,.3,9,.35);
 box(p,white,2.8,8.3,0,9.6,.53,16.04).rotation.z=-.065;
 box(p,red,-2,8.6,0,.18,.88,16.04);flag(p,4,0);
 return batch(p)
}
function chalet(i){
 const p=group(null),top=[0x4c4854,0x984037,0x475168][i%3];
 box(p,i%2?0xfff6dc:0xffdc96,0,2.5,0,8,8,10);
 for(let k of [-1,1]){
  box(p,top,k*2.25,7.82,0,5.45,.36,11).rotation.z=-k*.61;
  for(let l=0;l<2;l++)for(let j=-1;j<=1;j++){
   box(p,white,4.02*k,l*2.8+2.05,j*3,.16,1.89,1.75);
   box(p,0x354861,4.1*k,l*2.8+2.05,j*3,.17,1.65,1.55)
  }
 }
 box(p,0x925346,1.6,8.56,-3,1,2.4,1);
 return batch(p)
}
function fans(i){
 const p=group(null),tint=[red,0xffbf12,0x2b89fc,0x4ba433][i];
 box(p,white,0,1,0,4,3,7);box(p,blue,0,1.63,0,4.1,.84,6.4);
 box(p,tint,0,.8,0,4.2,.34,7.08);
 cyl(p,tint,0,3.16,6,4,2,.82,4).rotation.y=PI/4;
 for(let x of [-2,2])for(let z of [4,8])box(p,white,x,1,z,.13,2.8,.13);
 flag(p,-2,3);return batch(p)
}
function castle(){
 const p=group(null);
 cyl(p,0x4d713c,0,-9,0,54,33,26,12);
 cyl(p,0xb3a18a,0,13,0,23,14,23,10);
 for(let j=0;j<9;j++){
  const a=j*2*PI/9,x=Math.cos(a)*20,z=Math.sin(a)*20,h=j%3===0?26:21;
  cyl(p,0xe1c89b,x,h*.5,z,4.5,h,4.3,9);
  cyl(p,0x574b4c,x,h+2,z,5,6,.1,9)
 }
 cyl(p,0xc4ac88,0,23,0,7.1,37,6.7,12);
 for(let j=0;j<12;j++)box(p,0xe5c69c,6*Math.cos(j*PI/6),42,6*Math.sin(j*PI/6),2,2,2);
 flag(p,0,41);return batch(p)
}
function fence(){
 const p=group(null);
 for(let x of [-4,0,4])box(p,metal,0,1.95,x,.1,4,.11);
 for(let y of [1.36,2.12,2.97,3.89])box(p,metal,0,y,0,.055,.045,8);
 return batch(p)
}
export function ringWorld(root){
 road(root);gantry(root);
 const rand=seeded(1984),groves=Array.from({length:10},(_,i)=>trees(rand,i<5)),hill=hillside(rand);
 const banner=group(null);flag(banner,0,0);batch(banner);
 const seats=stand(rand),houses=[0,1,2].map(chalet),crowd=[0,1,2,3].map(fans),wire=fence();
 const pick=list=>list[Math.floor(rand()*list.length)];
 // A spatial index keeps the outer rows off neighbouring stretches of road.
 const index=new Map(),key=p=>Math.floor(p.x/32)*1024+Math.floor(p.z/32);
 for(let s=0;s<length;s+=6){
  const p=frame(s).pos,k=key(p);if(!index.has(k))index.set(k,[]);
  index.get(k).push(p)
 }
 function clear(p,r){
  for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++)
   for(const q of index.get(key(p)+x*1024+z)||[])if((q.x-p.x)**2+(q.z-p.z)**2<r*r)return false;
  return true
 }
 for(let s=0;s<length;s+=16){
  const f=edge(s),yaw=f.yaw;
  for(let k of [-1,1]){
   const j=k===1?1:0,row=f.banks[j],place=(d,h=0)=>rim(f,k,d,h);
   const spin=yaw+(k===1?0:PI),r=rand();
   if(stadium(s)||camp(s)||village(s)||ringBank(s)>.03||Math.abs(bend(s))>.008){
    for(const ds of [-4,4]){
     const u=frame(s+ds);
     stamp(root,wire,u.at(k*8.64),u.yaw,1,170).rotation.set(u.pitch,u.yaw,u.bank,'YXZ')
    }
   }
   if(k<0&&(Math.abs(s-12101)<154||Math.abs(s-17012)<154)){
    if(s%32===0)stamp(root,banner,place(7),yaw,1.12,225);
    continue
   }
   if(k<0&&s>18520&&s<19065)continue;
   if(stadium(s))stamp(root,seats,place(4),spin,1,360);
   else if(camp(s)&&k===1)stamp(root,pick(crowd),place(7),spin,1,310);
   else if(village(s)&&s%48!==0)stamp(root,pick(houses),place(10+7*r),spin,.85+r*.3,390);
   else if(!meadow(s)||r<.14){
    const p=place(9+3*r);p.y=row[1].y-.6;
    if(clear(p,15))stamp(root,pick(groves),p,yaw,.88+rand()*.44,330)
   }
   if(s%64===0){
    const p=place(meadow(s)?55:32);p.y=row[2].y-4;
    if(clear(p,29))stamp(root,hill,p,yaw,1.1,455)
   }
  }
 }
 const hilltop=edge(19024);stamp(root,castle(),rim(hilltop,-1,62,6),hilltop.yaw,1,555);
 return {}
}
