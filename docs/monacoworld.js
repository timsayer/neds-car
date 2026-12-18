// A compact Mediterranean street circuit, built in world space around the
// same centreline used by solo and network races. All props clear the lanes.
import {group,box,ball,cyl,rod,faces,batch,quad,V,PI,TAU,clamp} from './render.js';
import {frame,point,length,bend,along,gantry,separation} from './track.js';
import {ribbonBatch,seeded} from './ribbons.js';
import {sign} from './roadsigns.js';
import {monaco,tunnel} from './monaco.js';
const red=0xcd2337,white=0xfff7e6,cream=0xe2c9a5,ink=0x253443,glass=0x47728a,bronze=0x9f764a;
const colours=[0xe4cda5,0xffe8bd,0xd9a28c,0xdab89a,0xf4e0be,0xf6efdd];

const put=(p,s,x,h=0)=>{const f=frame(s),g=group(p,...f.at(x,h).toArray());g.rotation.y=f.yaw;return g};
function label(g,t,x,y,z,w,h,bg=red){const a=sign(g,t,w,h,bg);a.position.set(x,y,z);a.range=220;return a}
export function monacoWorld(root){
 const rand=seeded(1929);
 const samples=Array.from({length:Math.ceil(length/5)},(_,i)=>point(i*5));
 const near=(x,z)=>{
  let best=Infinity,p=samples[0],index=0;
  for(let i=0;i<samples.length;i++){const a=samples[i],d=(a.x-x)**2+(a.z-z)**2;if(d<best){best=d;p=a;index=i}}
  return {d:Math.sqrt(best),p,s:index*5}
 };
 const clear=(x,z,r)=>near(x,z).d>r+10;
 // Blue Mediterranean and harbour. Keep the ground above the sea on the
 // inland side of the quay, with the mountain profile rising behind town.
 const sea=group(root,360,-3.8,80);
 box(sea,0x218ea9,0,-.15,0,2800,.2,2500,0,.05);batch(sea).range=1700;
 const land=(x,z)=>{const n=near(x,z),N=-z;return n.d<13||x<-14||N>205&&x<760||x<28&&N>-370||N>650&&x<1130};
 const height=(x,z)=>{const n=near(x,z);return n.p.y-2.8-4.5*clamp((45-n.d)/25)+Math.min(86,Math.max(0,n.d-55)*.21)*(x<-15||-z>660?1:0)};
 const size=22;
 for(let a=-20;a<47;a+=5)for(let b=-43;b<24;b+=5){
  let g;
  for(let i=a;i<a+5;i++)for(let j=b;j<b+5;j++){
   const x=i*size,z=j*size;
   if(!land(x+size/2,z+size/2))continue;
   const p=(X,Z)=>V(X,height(X,Z),Z);
   g??=ribbonBatch(root,750);
   g.face(p(x,z),p(x+size,z),p(x+size,z+size),p(x,z+size),x<-180||z<-735?0x95a96f:0xbcb09a)
  }
  g?.finish()
 }
 // Continuous asphalt, low kerbs and tight Armco barriers. The width is
 // matched to the game's lane limits. No grass run-off amid the city.
 const n=Math.ceil(length/2.9),ds=length/n;
 let f=frame(0),g;for(let i=0;i<n;i++){
  if(i%36===0)g=ribbonBatch(root,480);
  const s=i*ds,b=frame(s+ds),band=g.between(f,b),inside=s>=tunnel[0]&&s<=tunnel[1];
  band(-7.13,7.13,0,0,inside?0x555762:0x535963,-1.23);
  for(const k of [-1,1]){
   band(k*6.72,k*6.96,.012,.012,white);
   band(k*7.13,k*7.59,0,.1,i%2?red:white);
   band(k*7.59,k*8.0,.1,.09,0x95918b);
   band(k*8.03,k*8.03,0,1.07,inside?cream:0x8a99a5);
   band(k*8.03,k*8.32,1.07,1.07,white);
   band(k*8.32,k*8.32,1.07,-.3,0x6d7a82);
   band(k*8.32,k*9.35,-.17,-.17,0xd9c6a6);
   band(k*9.35,k*9.35,-.17,-8,0x9f9889);
   if(inside){
    band(k*8.55,k*8.55,1.07,8.1,0xcfc6ac);
    band(k*8.55,k*8.55,3.26,3.58,bronze);
   }else if(i%4===0){
    const p=f.at(k*8.17,1.07),q=f.at(k*8.17,2.75),r=b.at(k*8.17,2.75),t=b.at(k*8.17,1.07);
    g.face(p,q,q.clone().lerp(r,.07),p.clone().lerp(t,.07),0x73818a)
   }
  }
  if(inside){
   band(-8.55,8.55,8.1,8.1,0x9a9586);
   band(-8.55,8.55,9,9,cream);
   if(i%3===0){band(-6.7,-5.6,8.03,8.03,0xffdfa3);band(5.6,6.7,8.03,8.03,0xffdfa3)}
  }
  f=b;if(i%36===35||i===n-1)g.finish()
 }
 gantry(root);
 // Each landmark is bespoke and placed outside the swept corridor.
 const occupied=[];
 function place(s,x,w,d,y=0){
  const f=frame(s),p=f.at(x,y),r=Math.hypot(w,d)/2;
  if(!clear(p.x,p.z,r)||occupied.some(a=>Math.hypot(p.x-a.x,p.z-a.z)<r+a.r+1))return null;
  occupied.push({x:p.x,z:p.z,r});
  const o=group(root,p.x,p.y,p.z);o.rotation.y=f.yaw-Math.sign(x)*PI/2;o.range=510;return o
 }
 function facade(g,w,d,h,index,style=0){
  const c=colours[index%colours.length],floors=Math.max(2,Math.floor(h/3.7)),floor=h/floors;
  box(g,c,0,h/2-5.5,0,w,h+11,d);
  box(g,cream,0,h+.12,0,w+.8,.64,d+.8);
  box(g,style?0x9eacaa:0xb06b45,0,h+.63,0,w-.55,.65,d-.55);
  for(const k of [-1,1]){
   const z=k*(d/2+.03),m=Math.max(2,Math.floor(w/3.4));
   for(let l=0;l<floors;l++){
    const y=1.1+l*floor;
    box(g,0xf7e6cc,0,y-.9,z,w+.1,.18,.16);
    for(let i=0;i<m;i++){
     const x=(i+.5)*w/m-w/2;
     box(g,0xfff0ce,x,y,z,1.87,2.47,.14);
     box(g,l===0&&style?0x29485b:glass,x,y,z+k*.1,1.48,2.1,.11);
     if(l>0&&l%2===1){box(g,cream,x,y-1.28,z+k*.53,2.2,.2,1.03);box(g,ink,x,y-.96,z+k*.98,2.1,.68,.07)}
    }
   }
  }
  return g
 }
 // Casino de Monte-Carlo, its Belle Époque twin cupolas and the Hôtel de Paris.
 function casino(){
  const g=place(805,42,49,25)||place(838,-45,49,25)||place(858,-52,49,25);
  if(g){
   facade(g,46,23,14,1,1);
   box(g,0xfce3bd,0,7,13,22,15,7);
   for(const j of [-1,1]){
    box(g,cream,j*14.8,16,0,10.9,9.5,12.2);
    cyl(g,bronze,j*14.8,21,0,5.6,1.8,5.2,16);
    ball(g,0x668c91,j*14.8,22,0,5.6,5.4,5.6,.05,16);
    cyl(g,bronze,j*14.8,28,0,.32,2.2,.32,8);
    for(let i=0;i<3;i++)box(g,glass,j*14.8+(i-1)*2.55,16.9,6.17,1.55,4.2,.14)
   }
   for(let j=-4;j<=4;j++)cyl(g,white,j*2.5,5.1,16.9,.55,10.5,.48,10);
   faces(g,cream,[[-12,11,17],[12,11,17],[0,17.6,17],[-12,11,11],[12,11,11],[0,17.6,11]],[0,1,2,0,3,4,0,4,1,0,2,5,0,5,3,1,4,5,1,5,2]);
   batch(g);label(g,'CASINO DE MONTE-CARLO',0,11.3,17.24,24,1.65,0x554534)
  }
  const h=place(885,-52,42,23);
  if(h){facade(h,42,23,25,5,1);box(h,0x81949a,0,26,0,39,2.7,20);batch(h);label(h,'HOTEL DE PARIS',0,4.8,11.8,17,1.7,bronze)}
 }
 casino();
 const hotel=place(1252,-70,49,24)||place(1295,-70,49,24);
 if(hotel){facade(hotel,49,24,20,5,1);for(let j=1;j<=5;j++)box(hotel,white,0,j*3.45,12.7,49,.28,1.9);
 batch(hotel);label(hotel,'FAIRMONT MONTE CARLO',0,21.5,12.1,27,1.7,ink)}
 // A succession of compact residential terraces, shuttered façades,
 // balconies and taller hotels set back up the hillside.
 for(let s=45;s<length;s+=27){
  if(s>1510&&s<1935||s>790&&s<920||s>1190&&s<1370)continue;
  const sides=s<1510?[-1,1]:[-1];
  for(const k of sides){
   const w=14+rand()*10,d=10+rand()*7,h=10+rand()*18;
   const x=k*(21+rand()*9),p=frame(s).at(x);
   if(!land(p.x,p.z))continue;
   const o=place(s,x,w,d);
   if(o){facade(o,w,d,h,Math.floor(rand()*6),rand()>.7);batch(o)}
  }
 }
 for(let s=210;s<1490;s+=78){
  for(const k of [-1,1]){
   const p=frame(s).at(k*83);
   if(!land(p.x,p.z))continue;
   const o=place(s,k*83,30,23,3);
   if(o){facade(o,30,23,24+rand()*30,Math.floor(rand()*6),1);batch(o)}
  }
 }
 // Hillside apartments above Boulevard de Suisse, in small stepped clusters.
 for(let row=0;row<3;row++)for(let i=0;i<18;i++){
  const x=-158+i*49,z=-565-row*70+Math.sin(i*.9)*34;
  if(!clear(x,z,23)||occupied.some(a=>Math.hypot(x-a.x,z-a.z)<a.r+22))continue;
  const o=group(root,x,height(x,z)+1,z);
  o.rotation.y=(i%3-1)*.16;o.range=680;facade(o,23+rand()*8,20,17+rand()*26,(row+i)%6,1);batch(o)
 }
 // Harbour water glints on the quay side, small floating pontoons and masts.
 for(let s=2015;s<2880;s+=45){
  const p=frame(s).at(-31);
  if(land(p.x,p.z)||!clear(p.x,p.z,9))continue;
  const q=group(root,p.x,-3.05,p.z);q.rotation.y=frame(s).yaw;
  box(q,0xc5b99f,0,0,0,4.8,.42,24);batch(q).range=380
 }
 // Palm-lined pavements. A distinctive Mediterranean silhouette.
 function palm(s,k){
  const p=frame(s).at(k*15.5);
  if(!land(p.x,p.z)||!clear(p.x,p.z,4.4))return;
  const g=group(root,p.x,p.y-1,p.z);
  cyl(g,0x977347,0,4,0,.43,8,.26,8);
  for(let j=0;j<9;j++){
   const a=j*TAU/9,dx=Math.cos(a),dz=Math.sin(a);
   rod(g,0x426d36,[0,8,0],[dx*4,7.6,dz*4],.21,0,7);
   ball(g,j%2?0x6b9948:0x4b8242,dx*2.25,7.8,dz*2.25,2.2,.32,.83,0,7).rotation.y=-a
  }batch(g).range=300
 }
 for(let s=34;s<length;s+=38){if(s>1510&&s<1930)continue;palm(s,-1);if(s<1490)palm(s,1)}
 // Yacht harbour: real deck levels, windscreens and railings; gentle bob.
 const boats=[];
 function yacht(x,z,L,angle){
  if(land(x,z)||!clear(x,z,L*.54))return;
  const g=group(root,x,-3.4,z),w=L*.24;
  g.rotation.y=angle;g.range=640;
  faces(g,white,[[-w/2,0,L*.33],[w/2,0,L*.33],[w/2,1.9,L*.3],[0,2.5,-L*.53],[-w/2,1.9,L*.3],
   [0,-.7,-L*.39]], [0,1,2,0,2,4,1,5,3,1,3,2,0,4,3,0,3,5,2,3,4]);
  box(g,white,0,1.85,L*.09,w,1.5,L*.49,.24);
  box(g,glass,0,3,L*.02,w*.78,1.22,L*.35,.12);
  box(g,white,0,3.7,L*.04,w*.92,.48,L*.5,.13);
  box(g,white,0,4.2,L*.09,w*.55,.9,L*.23,.1);
  box(g,glass,0,4.2,-L*.055,w*.45,.55,.12);
  for(const k of [-1,1])rod(g,white,[k*w*.48,2.9,L*.36],[k*w*.48,2.9,-L*.28],.075);
  rod(g,white,[0,4.6,.1],[0,7.2,.1],.14);
  batch(g);g.moving=true;boats.push(g)
 }
 for(let j=0;j<8;j++)for(let i=0;i<7;i++)yacht(70+i*38+j*6,-290+j*57,26+(i+j)%3*8,PI*.48);
 for(let s=2140;s<2900;s+=56){
  const f=frame(s),p=f.at(-42);
  yacht(p.x,p.z,33+(Math.floor(s/56)%2)*10,f.yaw+PI/2)
 }
 // The Stade Nautique swimming pool on the quay, plus race grandstands.
 const pool=place(2652,-35,37,15)||place(2636,-48,37,15);
 if(pool){box(pool,cream,0,.1,0,38,.5,17);box(pool,0x2bbbe0,0,.38,0,34,.12,13);
 for(let i=-2;i<=2;i++)box(pool,white,0,.46,i*2.2,33,.025,.13);batch(pool);label(pool,'STADE NAUTIQUE',0,1.8,8.7,18,1.3,glass)}
 function stand(s,k){
  const o=place(s,k*28,25,16);
  if(!o)return;
  for(let i=0;i<6;i++){
   box(o,i%2?red:cream,0,i*.78-1,-i*1.68+4,24,2+i*1.56,1.72);
   for(let j=-10;j<=10;j+=1.15){const c=[red,white,0x275a98,0xf2c463,0x1f7e61][Math.floor(rand()*5)];box(o,c,j,i*.78+.7,-i*1.68+4,.56,.87,.47);ball(o,0xd7a581,j,i*.78+1.35,-i*1.68+4,.25,.29,.25,0,6)}
  }
  box(o,white,0,5.8,-.5,24.6,.3,12.6);batch(o)
 }
 for(const s of [22,74,118,213,2340,2420,2530,2750,2820,3120,3200])stand(s,-1);
 for(let s=2005;s<length;s+=140)stand(s,1);
 // Readable corner names on boards and a larger tunnel portal.
 for(const [s,t] of monaco.corners){
  if(s>=tunnel[0]&&s<tunnel[1])continue;
  const w=Math.min(8.3,Math.max(4,t.length*.51));
  let x=-15.2,p=frame(s-32).at(x);
  if(!clear(p.x,p.z,w/2)){x=-x;p=frame(s-32).at(x)}
  if(!clear(p.x,p.z,w/2))continue;const q=put(root,s-32,x);
  box(q,ink,0,1.85,0,.23,3.7,.23);
  label(q,t,0,3.05,.1,w,1.35);
 }
 for(const s of tunnel){
  const p=along(root,s);for(const k of [-1,1])box(p,cream,k*9.1,4.7,0,1.1,9.5,1.6);
  box(p,cream,0,9,0,19.3,1.8,1.6);batch(p);label(p,'MONTE CARLO',0,9,.83,12,1.25);
 }
 return {underpasses:[tunnel[0],tunnel[1]],backdrop:{sky:[[15,102,196],[53,167,230],[172,227,249],[250,238,208]],tour:true},update(t){
  boats.forEach((b,i)=>{b.position.y=-3.4+.13*Math.sin(t*1.2+i);b.rotation.z=.012*Math.sin(t+i)});
 }}
}
