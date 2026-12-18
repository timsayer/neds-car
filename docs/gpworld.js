// Three closed courses. All surface paint, barriers, structures and crowd
// anchors are measured on the same banked centreline as the racing physics.
import {group,batch,box,rod,ball,cyl,ring,faces,quad,PI,TAU,V,clamp} from './render.js';
import {frame,bend,length,current,along,gantry,point,separation} from './track.js';
import {sign} from './roadsigns.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';
import {gpCourses,SPA,MONZA,SUZUKA} from './gptracks.js';

const white=0xfffdf2,red=0xde253a,navy=0x182844,slate=0x37415a,steel=0x99acb9,
 glass=0x26526b,ink=0x212137,gold=0xffc834,grass=0x749e46,green=0x159564,
 orange=0xff7819,cream=0xffe7bd;
const paint={
 [SPA]:{stripe:gold,accent:0xb81230,wall:[gold,red],lawn:0x70a03f,flag:[ink,gold,red],pit:1},
 [MONZA]:{stripe:white,accent:0x007557,wall:[0x156c55,0x18765b],lawn:0x8ea943,flag:[green,white,red],pit:1},
 [SUZUKA]:{stripe:white,accent:0xc6233c,wall:[green,white,red],lawn:0x82ab50,flag:[white,white,white],pit:1}
};
// The two passes cross in plan, with over 14 m of separation.
const under=2562,over=4918;
function lane(root,p){
 const n=2*Math.round(length/4.42),ds=length/n,jp=current===SUZUKA,it=current===MONZA;
 let a=frame(0),strip;
 for(let i=0;i<n;i++){
  if(i%40===0)strip=ribbonBatch(root,535);
  const s=i*ds,b=frame(s+ds),d=separation(0,s),band=strip.between(a,b);
  const bridge=jp&&Math.abs(s-over)<38,turn=Math.abs(bend(s))>.0028;
  band(-6.6,6.6,0,0,it?0x52535a:0x515866,-1.23);
  for(const k of [-1,1]){
   const pit=k===p.pit&&d>-215&&d<215,colour=p.wall[Math.floor(i/4)%p.wall.length];
   band(k*6.6,k*6.86,0,0,white);
   band(k*6.86,k*8.03,0,.026,i%2?red:p.stripe);
   band(k*8.03,k*8.62,.026,-.02,it||jp?green:0x428d6c);
   band(k*8.62,k*10.65,-.02,-.09,turn?0xcbb48b:pit||bridge?steel:p.lawn,-.95);
   // Three stack impact barriers and a continuous upper rail.
   band(k*10.65,k*10.65,-.1,.76,pit?white:colour);
   band(k*10.65,k*11.11,.76,.76,pit?p.accent:white);
   band(k*11.11,k*11.11,.76,-.16,slate);
   band(k*11,k*11,.87,1.05,it?0x74847a:steel);
   if(i%2===0){
    const high=pit||bridge?2.92:1.29;
    strip.face(a.at(k*11,.65),a.at(k*11,high),a.at(k*11,high).lerp(b.at(k*11,high),.07),a.at(k*11,.65).lerp(b.at(k*11,.65),.07),slate)
   }
   if(pit||bridge)band(k*11,k*11,2.8,2.92,steel);
   if(bridge){
    band(k*11.1,k*11.85,-.15,-.15,white);
    band(k*11.85,k*11.85,-.15,-2.35,0x245960);
    band(k*11.85,k*11.85,-2.35,-2.69,white);
    band(k*11.85,0,-2.69,-2.69,0x33394a);
   }else{
    // Narrow the inside run-off continuously around tight apexes.
    const edge=(u,d)=>k*(12+5.5*clamp(1.46-bend(u)*k*32)+
      (k===p.pit?8.5*clamp((245-Math.abs(d))/30):0));
    const x=edge(s,d),z=edge(s+ds,d+ds);
    strip.face(a.at(k*11.1,-.13),a.at(x,-.35),b.at(z,-.35),b.at(k*11.1,-.13),
      pit?0x888e98:turn?0xd2ba94:p.lawn,pit?-1:-.95);
    // Vertical skirts stay clear of the opposing lane at hairpin exits.
    strip.face(a.at(x,-.35),a.at(x,-11),b.at(z,-11),b.at(z,-.35),grass,-.95)
   }
  }
  a=b;
  if(i%40===39||i===n-1)strip.finish()
 }
 // Staggered start slots, aligned with the original kart grid.
 for(let i=0;i<10;i++){
  const col=i%3;
  const g=along(root,i===9?1.26:13.87-4.36*Math.floor(i/3)-.34*col,i===9?0:(col-1)*3.94,.024);
  box(g,white,0,0,0,2.52,.008,.15,0,-1);
  for(let k of [-1,1])box(g,white,k*1.2,0,.36,.12,.008,.75,0,-1);
  g.range=130;batch(g)
 }
 gantry(root)
}
function label(g,name,x,y,z,w,h,bg,fg=white,r=195){
 const a=sign(g,name,w,h,bg,fg);a.position.set(x,y,z);a.range=r;return a
}
function trackside(root,s,x,h=0){
 const f=frame(s),g=group(root,...f.at(x,h).toArray());
 g.rotation.y=f.yaw-Math.sign(x)*PI/2;g.range=420;return g
}
function boards(root,id,p){
 for(const [s,title] of gpCourses[id].corners){
  const side=bend(s)<0?1:-1;
  for(let j=0;j<3;j++){
   if(j&&Math.abs(bend(s))<.004)continue;
   const w=j?2.35:Math.max(5,title.length*.92),h=j?1.55:2.18;
   const g=along(root,s-[132,80,40][j],(title==='Raidillon'?1:side)*(11.18+w/2));
   for(const k of [-1,1])box(g,steel,k*w*.32,.8,0,.13,4,.16);
   box(g,slate,0,2.3,0,w+.17,h+.16,.17);
   batch(g);g.range=185;
   label(g,j?j===1?'80':'40':title,0,2.3,.1,w,h,j?white:p.accent,j?navy:white,185)
  }
 }
}
function overroad(root,s,name,c){
 const g=along(root,s);g.range=420;
 for(const k of [-1,1]){
  box(g,steel,k*12.4,2.2,0,.89,12,1.58);
  rod(g,steel,[k*12.4,3,0],[k*8,7.3,0],.22,0,6)
 }
 box(g,navy,0,7.54,0,26,2.82,1.55);
 for(let i=-11;i<12;i+=2)box(g,white,i,9.09,0,.08,.44,1.1);
 batch(g);label(g,name,0,7.54,.8,25.9,2.72,c)
}
// Four- and six-tree clumps share buffers, including the distant forest.
// A gridded ground surface extends through the infield and follows the
// neighbouring asphalt down into valleys and back up onto the ridges.
function landscape(root,id,rng,reserved){
 const spa=id===SPA,it=id===MONZA;
 const wood=(size,i)=>{
  const g=group(),conifer=spa||it&&i===0;
  for(let j=0;j<size;j++){
   const t=group(g,7*(j%3-1)+rng()*2,-1.8,(j%2-.5)*7+rng()*4);
   t.scale.setScalar(.82+rng()*.52);
   const c=spa?[0x26573e,0x326748,0x3c7452]:[0x387045,0x608337,0x74993b];
   cyl(t,0x674733,0,3,0,.51,9,.34,5);
   if(conifer){
    for(let k=0;k<3;k++)cyl(t,c[k],0,7.1+3.85*k,0,spa?4.6-k*.66:2.85-k*.33,9.2,.1,6);
   }else{
    ball(t,c[i],0,9.5,0,5.4,7,5.3,0,6);
    ball(t,c[(i+1)%3],j%2?3:-3,8,2,3.6,4.3,3.6,0,5)
   }
  }
  return batch(g)
 };
 const stand=[wood(5,0),wood(4,1),wood(6,2)];
 const path=[];
 for(let s=0;s<length;s+=10)path.push(point(s));
 const unit=20,cells=new Map(),key=(x,z)=>x*10000+z;
 // Sample each terrain vertex once, keeping the lower surface at Suzuka.
 for(let j=0;j<path.length;j+=3){
  const p=path[j],a=Math.round(p.x/unit),b=Math.round(p.z/unit);
  for(let x=a-14;x<=a+14;x++)for(let z=b-14;z<=b+14;z++){
   const k=key(x,z);if(cells.has(k))continue;
   const X=x*unit,Z=z*unit;
   let d2=1e8,h=0,s=0,low=Infinity;
   for(let l=0;l<path.length;l++){
    const t=path[l],r=(X-t.x)**2+(Z-t.z)**2;
    if(r<d2){d2=r;h=t.y;s=l*10}
    if(id===SUZUKA&&r<1550)low=Math.min(low,t.y)
   }
   const d=Math.sqrt(d2),e=Math.max(0,d-29);
   const slope=spa?.22+.14*Math.sin(X/83)*Math.sin(Z/46):it?.017:.085+.046*Math.sin(X/47);
   h=Math.min(h,low);
   h+=(slope*e+(rng()-.5)*Math.min(e*.095,8))-(spa?4:3);
   cells.set(k,{x,z,d,s,p:V(X,h,Z)})
  }
 }
 const patches=new Map();
 for(const [k,{x,z,d,s,p}] of cells){
  const area=key(Math.floor(x/8),Math.floor(z/8));
  if(!patches.has(area))patches.set(area,ribbonBatch(root,560));
  if(cells.has(k+10001)&&cells.has(k+10000)&&cells.has(k+1)){
   const colour=d>105?(spa?0x416d42:0x719649):(x+z)%3?0x82a249:0x86a94b;
   patches.get(area).face(p,cells.get(k+1).p,cells.get(k+10001).p,cells.get(k+10000).p,colour,-.95)
  }
  if(d<29||d>245)continue;
  const close=d<85;
  if(close&&reserved.some(([a,b])=>Math.abs(separation(a,s))<b))continue;
  const chance=spa?(close?.76:.38):it?(close?.9:.18):(close?.37:.23);
  if(rng()>chance)continue;
  stamp(root,stand[Math.floor(rng()*3)],p,rng()*TAU,(close?.95:1.24)+rng()*.48,close?300:360)
 }
 for(const p of patches.values())p.finish()
}
// A reusable bleacher module. The flags and overhead roof trusses are
// separate from the fans, so distant grandstands stay cheap.
function seating(id,rng,p){
 const g=group(),fans=group(),colour=id===SPA?red:id===MONZA?0xdf393f:0x407ccb;
 const tops=[white,p.accent,gold,0x5b94e1,red,white,orange,red,navy,0x13bc96];
 box(g,steel,0,-1,0,31.9,7.3,11);
 box(g,navy,0,1.45,5.51,31.9,.74,.04);
 for(let i=0;i<8;i++){
  const y=2.8+.77*i,z=4.8-1.34*i;
  box(g,colour,0,(2.5+y)/2,z,31.82,y-2.46,1.35);
  box(g,white,0,y+.057,z+.53,31.84,.108,.27);
  for(let x=-14.4;x<15;x+=1.06){
   if(Math.abs(x)<.8||rng()<.135)continue;
   const h=.61+rng()*.47,c=tops[Math.floor(rng()*tops.length)];
   // Painted flat panels keep silhouettes readable at phone resolution.
   quad(fans,c,[x-.23,y,z],[x+.23,y,z],[x+.3,y+h,z],[x-.3,y+h,z]);
   const t=y+h,a=rng()<.64?0xffc596:0x976140;
   quad(fans,a,[x-.18,t,z],[x+.18,t,z],[x+.169,t+.375,z],[x-.169,t+.375,z]);
   if(rng()<.26)quad(fans,c,[x-.22,t+.32,z],[x+.22,t+.32,z],[x+.18,t+.5,z],[x-.18,t+.5,z]);
   if(rng()<.23)for(const k of [-1,1])quad(fans,a,[x+.2*k,t-.18,z],[x+.28*k,t-.18,z],[x+.55*k,t+.44,z],[x+.445*k,t+.44,z])
  }
 }
 for(const x of [-15.6,0,15.6])box(g,slate,x,4.2,-5.3,.34,9,.4);
 return [batch(g),batch(fans)]
}
function stand(root,p,model,s,x,n,roof=false){
 const id=current,spa=id===SPA;
 for(let i=0;i<n;i++){
  const g=trackside(root,s+(i-(n-1)*.5)*31.95,x),h=roof?(spa?14.5:id===MONZA?11.2:16.7):0;
  g.data=model[0].data;
  const crowd=group(g);crowd.data=model[1].data;crowd.range=175;
  if(!roof)continue;
  const top=group(g);
  for(const k of [-1,1]){
   const a=k*15.6;
   box(top,white,a,5,-5.8,.58,h+5,.58);
   rod(top,steel,[a,h-5,-5.8],[a,h+.6,5.6],.2,0,6);
   rod(top,steel,[a,h+2,-5.8],[a,h+.73,7.4],.12,0,5)
  }
  box(top,spa?slate:white,0,h,0,32,.6,19).rotation.x=-.105;
  box(top,p.accent,0,h+1,9.5,32,.66,.22);
  for(let k=-12;k<=12;k+=4)box(top,navy,k,h-.4,0,.18,.41,18).rotation.x=-.105;
  if(spa)box(top,0xbb0e28,0,8.7,-5.65,31.75,5,.3);
  top.range=400;batch(top)
 }
}
function flags(root,p,moves,s,x,count,pitch=10){
 for(let i=0;i<count;i++){
  const f=frame(s+i*pitch),g=group(root,...f.at(x).toArray());
  g.rotation.y=f.yaw-Math.sign(x)*.42;
  rod(g,steel,[0,-3,0],[0,8.25,0],.079,0,6);g.range=245;batch(g);
  const q=group(g,0,8,0);
  if(current===SUZUKA){
   box(q,white,1.49,-.86,0,3,1.8,.052);
   cyl(q,red,1.49,-.86,0,.54,.075,.54,16,-1).rotation.x=PI/2
  }else p.flag.forEach((c,j)=>box(q,c,j+.5,-.86,0,1.02,1.8,.052,0,-1));
  batch(q);q.moving=true;q.range=245;
  moves.push(t=>{q.rotation.y=.26*Math.sin(t*3.15+i*.65);q.rotation.z=.075*Math.sin(t*6+i*.71)})
 }
}
function pits(root,p,moves,model){
 const side=p.pit,id=current,it=id===MONZA;
 // Pit boxes face inwards. Each garage block has a recessed lower storey
 // with team colours, a glazed gallery and a railed hospitality deck.
 for(let i=-4;i<5;i++){
  const g=trackside(root,i*35.7,side*30),height=it?11:14;
  if(i===-4){
   for(const k of [-1,1]){
    box(g,glass,k*17.9,7.6,0,.42,4.6,12);
    box(g,p.accent,k*17.94,10.4,0,.45,.8,14);
    for(const j of [-2,-1,0,1,2])box(g,white,k*18.18,7.6,j*2.5,.21,4.8,.18)
   }
  }
  box(g,white,0,(height-4)/2,0,35.7,height+4,14);
  box(g,glass,0,8,6.65,35.3,3.5,1.2);
  box(g,slate,0,5.81,7.55,35.76,.52,2.34);
  box(g,p.accent,0,10.27,7.62,35.72,.72,1.87);
  box(g,it?white:steel,0,height,0,36,.57,18);
  for(let j=-15;j<17;j+=6){
   const c=[red,navy,gold,green,0x4098ce][(i+5)%5];
   box(g,ink,j,2.6,7.07,5.6,5.37,.18);
   box(g,c,j,4.85,7.21,5.72,.78,.29);
   box(g,white,j-2.92,7.86,7.42,.23,3.97,.28);
   box(g,white,j,height+1,7.46,.11,2,.14);
   if(!it)box(g,glass,j,height-1.8,7.05,5.68,2.47,.28);
   if(id===SUZUKA)cyl(g,white,j,height+1.4,0,4.06,2.41,.05,4).rotation.y=PI/4
  }
  box(g,white,0,height+1.88,7.47,35.8,.14,.16);
  batch(g);
  label(g,id===SPA?'SPA  FRANCORCHAMPS':it?'AUTODROMO  MONZA':'SUZUKA  CIRCUIT',0,10.4,8.66,23,1.56,p.accent)
 }
 stand(root,p,model,10,-side*22,9,true);
 for(const d of [-100,45])flags(root,p,moves,d,-side*13.5,6,14)
}
function trackLife(root,p){
 const booth=group();
 box(booth,white,0,-.4,0,3.65,3.6,3.5);
 box(booth,p.accent,0,1.2,0,3.74,.42,3.6);
 box(booth,navy,0,3.82,0,4.3,.22,4);
 for(const k of [-1,1]){
  for(const j of [-1,1])box(booth,steel,1.68*k,2.46,1.6*j,.14,2.65,.14);
  cyl(booth,orange,k*.72,1.89,0,.35,.95,.32,6);
  ball(booth,white,k*.72,2.59,0,.24,.26,.22,0,6);
  box(booth,ink,k*.72,2.59,.19,.4,.091,.09);
  box(booth,white,k*.72,1.99,0,.71,.124,.71)
 }
 batch(booth);
 for(let s=320;s<length-210;s+=365){
  const k=Math.round(s/365)%2?1:-1;
  const h=trackside(root,s,k*14.2);h.rotation.y+=k*.61;h.data=booth.data;h.range=160
 }
}
// Spa. The lower pit straight tumbles away from La Source, with the old
// garages to the right and the covered Raidillon stand above the left bank.
// https://www.spa-francorchamps.be/en/the-circuit
function ardennes(root,p,model,moves,view){
 view.push([386,68],[900,446],[2425,120],[3040,110],[3880,130],[4540,108],[6760,136]);
 stand(root,p,model,385,-31,2);
 stand(root,p,model,738,-27,5,true);
 stand(root,p,model,937,-29,5);
 stand(root,p,model,1244,-40,5,true);
 stand(root,p,model,2430,-32,3);
 stand(root,p,model,3050,-39,3);
 stand(root,p,model,3880,39,5);
 stand(root,p,model,4510,-33,3);
 stand(root,p,model,6712,-35,3);
 for(let s=609;s<931;s+=29){
  const q=trackside(root,s,30);
  box(q,0x956e58,0,1.5,0,29.4,11,13);
  box(q,glass,0,5.21,6.57,29,2.4,.3);
  box(q,white,0,7.07,0,29.5,.5,14.2);
  box(q,red,0,3.8,6.56,29.5,.54,.57);
  for(let x=-12;x<=12;x+=6){
   box(q,white,x,1.56,6.63,5.5,3.5,.24);
   box(q,navy,x,2,6.81,5,.7,.15);
   box(q,white,x+2.76,5.19,6.8,.25,2.51,.32)
  }
  batch(q)
 }
 // White stucco building at the foot of the climb, terracotta roof,
 // small chimneys, timber trim and balcony facing the valley.
 const lodge=trackside(root,1079,-23);
 lodge.rotation.y-=.89;
 box(lodge,cream,0,.95,0,15,13,10);
 for(const k of [-1,1]){
  box(lodge,0x9c3724,0,9,k*2.8,16.8,.55,6.54).rotation.x=k*.568;
  box(lodge,0x704339,0,3.2,k*5.36,16,.44,1.44);
  faces(lodge,cream,[[k*7.5,7.3,-5],[k*7.5,7.3,5],[k*7.5,10.4,0]],[0,1,2]);
  for(let j=-2;j<=2;j++){
   box(lodge,0x553b31,j*3,5.3,k*5.06,1.83,2.56,.21);
   box(lodge,glass,j*3,5.3,k*5.18,1.55,2.26,.14);
   box(lodge,white,j*3,5.3,k*5.28,.12,2.41,.11)
  }
  box(lodge,cream,4.5*k,10.24,1.36,1.43,2.65,1.45)
 }
 batch(lodge);label(lodge,'EAU ROUGE',0,2,5.3,11.3,2,p.accent);
 // Rough stone retaining wall with a jagged skyline along Kemmel.
 for(let s=1460;s<1950;s+=19){
  const g=trackside(root,s,-23),h=4+2*Math.cos(s/37);
  for(const k of [-1,1]){
   const r=cyl(g,k<0?0x85766c:0x706967,k*5,h*.5,0,8.8,12+h,4.2,6);
   r.rotation.set(Math.sin(s)*.18,s,.18*k);
   cyl(g,0x97a05c,k*5,h+5.65,0,4.55,.82,4.2,6).rotation.copy(r.rotation)
  }
  batch(g)
 }
 for(const [s,k] of [[226,-1],[915,-1],[1001,1],[1206,-1],[2320,-1],[3020,-1],[3840,1],[6590,-1]])flags(root,p,moves,s,14*k,6);
 for(const start of [2380,3860,4500])for(let j=-3;j<=3;j++){
  const g=trackside(root,start+j*9,start===3860?57:-51);
  cyl(g,j%2?orange:cream,0,4.5,0,6,6,.12,4).rotation.y=PI/4;
  box(g,white,0,-.5,0,8,4.3,8);batch(g)
 }
 overroad(root,1488,'ARDENNES',p.accent);overroad(root,4130,'SPA  FRANCORCHAMPS',p.accent);
 overroad(root,6040,'BLANCHIMONT',navy);
 return [1488,4130,6040]
}
// Monza. Old high-speed north bank crosses the descent from the Lesmos.
// The winners' platform cantilevers out over the main straight.
// https://www.monzanet.it/en/circuit/
// https://www.monzanet.it/en/category/news-en/page/24/
function lombardy(root,p,model,moves,view){
 view.push([480,163],[1800,105],[2160,90],[2480,102],[3220,96],[3580,172],[4820,168]);
 for(const [s,k,n] of [[382,-1,5],[529,-1,3],[630,1,3],[1772,1,5],[2168,-1,3],[2480,-1,2],[3490,1,4],[3625,-1,4],[4720,-1,5],[4870,-1,4],[5020,-1,4],[5400,-1,7]])stand(root,p,model,s,k*27,n,s===4720||s===5400);
 for(const [s,k] of [[212,-1],[499,-1],[620,1],[1720,1],[2130,-1],[3510,1],[4630,-1],[4970,-1],[5370,-1]])flags(root,p,moves,s,k*14,7);
 const win=along(root,78);
 box(win,white,14,7.6,0,24,1.29,5.1);
 for(const k of [-1,1]){
  rod(win,white,[15.8,-1,k*1.65],[9.4,7,k*1.65],.56,0,7);
  box(win,slate,14,8.85,k*2.54,24,1.55,.28)
 }
 cyl(win,white,1,7.56,0,4.12,1.26,4.12,24);
 cyl(win,red,1,8.44,0,4.09,.94,4.09,24);
 cyl(win,glass,1,8.98,0,4.03,.82,4.03,24);
 for(let k=0;k<3;k++)cyl(win,[white,gold,red][k],1.9*k-.9,9.64,0,.72,k===1?1.52:1.21,.72,8);
 batch(win);label(win,'MONZA',1,8.09,4.18,7.55,1.53,red);
 // Detection tower and track commentary booth behind the tricolour.
 const tower=trackside(root,148,18);
 cyl(tower,cream,0,6.8,0,2,19,1.42,9);
 cyl(tower,white,0,16,0,4.72,.63,4.72,12);
 cyl(tower,glass,0,17.6,0,4.24,2.75,4.72,12);
 cyl(tower,white,0,19.31,0,5,.62,5,12);
 rod(tower,white,[0,19,0],[0,24,0],.15,0,6);batch(tower);
 label(tower,'MONZA',0,14,2.6,7.5,1.83,p.accent);
 const bank=along(root,3219,0,1.35);bank.range=390;
 // Vary centre, tangent and crossfall along the disused oval.
 const v=(x,z,h)=>[x,8.4+(.22+.001*x)*z+h,z+x*x*.00192];
 for(let x=-99;x<99;x+=6){
  const face=(z,y,Z,Y,c)=>quad(bank,c,v(x,z,y),v(x+6,z,y),v(x+6,Z,Y),v(x,Z,Y));
  face(-8,0,8,0,0x93918d);face(-8,-1.6,8,-1.6,0x685f54);
  for(const k of [-1,1]){
   face(k*8,-1.62,k*8,.53,0xc9bda6);
   face(k*8,.82,k*8,1.12,steel);
   face(k*8,1.4,k*8,1.57,steel);
   rod(bank,slate,v(x,k*8,.35),v(x,k*8,1.65),.087,0,5);
   if(Math.abs(x)>12){
    rod(bank,0xb1ab9b,v(x,k*7,-18),v(x,k*7,-1.5),.68,0,5);
    rod(bank,0xaba294,v(x,k*7,-8),v(x-3,k*7,-1.4),.49,0,5)
   }
  }
 }
 batch(bank);label(bank,'AUTODROMO NAZIONALE  MONZA',0,10.1,10,22,2.2,p.accent);
 // Terracotta park lodges between the old trees.
 for(const [s,x] of [[1160,-39],[2800,48],[4150,-45]]){
  const g=trackside(root,s,x);g.rotation.y+=Math.sign(x)*.6;
  box(g,0xe6b66f,0,1,0,24,17,13);
  box(g,cream,0,9.6,0,25,.6,14);
  for(const k of [-1,1]){
   box(g,0xac4a2d,0,11,k*3.6,26,.67,7.9).rotation.x=k*.32;
   for(let j=-2;j<=2;j++){
    box(g,cream,4.7*j,6.85,6.6*k,2.7,3.85,.21);
    box(g,0x164e35,4.7*j,6.85,6.81*k,2.1,3.36,.2)
   }
  }
  batch(g);view.push([s,45])
 }
 overroad(root,1580,'ROGGIA',red);overroad(root,4016,'MONZA',p.accent);
 overroad(root,5240,'FORZA',red);
 return [78,1580,3219,4016,5240]
}
// Japan. The park's Circuit Wheel stands outside the final right-hander.
// Counter-rotating hangers keep its gondolas upright throughout the lap.
// https://www.suzukacircuit.jp/eng/park/attraction/circuit-wheel/
function park(root,moves){
 const base=trackside(root,5613,-72);
 base.rotation.y-=.52;base.range=540;
 box(base,white,0,-.32,0,51,5,14);
 box(base,0xb51333,0,2.55,0,48,1.05,13.8);
 for(let k of [-1,1])for(let j of [-1,1]){
  rod(base,white,[k*15,2,j*6],[0,27,j*2.5],.69,0,8);
  rod(base,red,[k*13,2,j*5.9],[0,27,j*2.5],.38,0,6)
 }
 rod(base,navy,[0,27,-5],[0,27,5],1.46,0,12);
 batch(base);label(base,'SUZUKA  CIRCUIT  PARK',0,3.35,7.2,29,2.65,0xc6193b);
 const wheel=group(base,0,27,0);wheel.moving=true;wheel.range=510;
 ring(wheel,red,0,0,0,21.5,.38,0,48);
 ring(wheel,white,0,0,.12,19.3,.29,0,48);
 ring(wheel,red,0,0,.12,13.1,.32,0,48);
 for(let i=0;i<24;i++){
  const a=TAU*i/24,b=TAU*(i+.5)/24;
  const at=(a,r,z=0)=>[Math.cos(a)*r,Math.sin(a)*r,z];
  for(const j of [-1,1])rod(wheel,i%2?red:white,[0,0,j*1.6],at(a,21.5),.125,0,5);
  rod(wheel,red,at(a,21.5),at(b,19.3),.2,0,5);
  rod(wheel,red,at(a+TAU/24,21.5),at(b,19.3),.2,0,5)
 }
 for(const k of [-1,1]){
  cyl(wheel,white,0,0,k*2.1,4.2,.41,4.2,20).rotation.x=PI/2;
  cyl(wheel,red,0,0,k*2.4,2.45,.41,2.45,20).rotation.x=PI/2
 }
 batch(wheel);
 const cabins=[];
 for(let i=0;i<24;i++){
  const a=TAU*i/24,g=group(wheel,Math.cos(a)*21.5,Math.sin(a)*21.5,0);
  const colour=[red,orange,gold,green,0x1699dd,0xb85896][Math.floor(i/4)];
  rod(g,navy,[0,0,0],[0,-.88,0],.112,0,5);
  cyl(g,colour,0,-1.8,0,1.25,2.37,1.2,8);
  cyl(g,glass,0,-1.58,0,1.29,1.2,1.3,8);
  cyl(g,white,0,-.9,0,1.32,.18,1.32,8);
  batch(g);g.range=510;cabins.push(g)
 }
 moves.push(t=>{wheel.rotation.z=t*.071;for(const c of cabins)c.rotation.z=-wheel.rotation.z})
}
function mie(root,p,model,moves,view){
 view.push([684,198],[1160,210],[1730,179],[2460,169],[2910,140],[3870,185],[4915,126],[5480,350]);
 for(const [s,k,n] of [[450,-1,5],[678,-1,5],[815,-1,3],[1100,-1,5],[1584,1,4],[1750,-1,5],[2256,-1,3],[2925,1,4],[3770,1,4],[3960,1,4],[5280,-1,6],[5445,-1,4],[5620,-1,3]])stand(root,p,model,s,k*28,n,s===450||s===5280);
 for(const [s,k] of [[450,-1],[637,-1],[1015,-1],[1450,1],[1710,-1],[2225,-1],[2825,1],[3740,1],[5260,-1],[5530,-1]])flags(root,p,moves,s,k*14.2,5);
 park(root,moves);
 // Carry the deck above Degner on flared concrete piers. None of these
 // support surfaces touches the lower asphalt or its run-off.
 for(const s of [over-28,over+28]){
  const g=along(root,s);
  for(let k of [-1,1]){
   box(g,steel,k*7,-12,0,3.72,19,4.4);
   box(g,white,k*7,-4.4,0,8.7,3.5,5.55);
   box(g,p.accent,k*7,-5.64,0,8.9,.6,5.7)
  }
  box(g,steel,0,-3.21,0,23.6,1.32,6);batch(g)
 }
 const b=along(root,under-11);
 box(b,navy,0,10.32,0,29,2.5,1.15);batch(b);
 label(b,'SUZUKA  CIRCUIT',0,10.32,.65,28.8,2.41,navy);
 const g=trackside(root,183,21);
 box(g,white,0,4.6,0,9,18,9);
 for(let y of [11.1,14.6,18.1]){
  box(g,white,0,y,0,13,.9,12);
  box(g,glass,0,y+1.55,0,12.1,2.73,11)
 }
 box(g,white,0,21.3,0,14,1,13);batch(g);
 label(g,'SUZUKA',0,7.62,4.68,8.9,2,p.accent);
 overroad(root,1880,'DUNLOP',navy);overroad(root,3590,'SPOON',p.accent);
 overroad(root,4655,'130R',navy);
 return [1880,under,3590,4655]
}
// Pit-board gantry and the marshal at the finish line. The flagstaff
// pivots in the marshal's hand while the cloth pitches in its own frame.
function finishPost(root,p,moves){
 const platform=along(root,18,10.6),uniform=current===MONZA?red:orange;
 platform.range=165;
 box(platform,slate,0,1.4,0,2.52,3.7,2.3);
 box(platform,white,0,2.17,0,2.55,.72,2.35);
 for(const k of [-1,1])box(platform,navy,k,3.84,-1,.11,2.24,.14);
 box(platform,p.accent,0,5.27,0,3,.33,2.72);
 cyl(platform,uniform,0,3.72,0,.37,.91,.3,7);
 cyl(platform,white,0,3.63,0,.36,.085,.36,7);
 ball(platform,white,0,4.36,0,.278,.317,.256,0,8);
 ball(platform,ink,-.061,4.37,.134,.239,.132,.155,0,8);
 rod(platform,uniform,[-.22,4,0],[-.53,4.41,.33],.106,0,6);
 rod(platform,uniform,[.2,4,0],[.48,3.68,.29],.106,0,6);
 batch(platform);
 const pole=group(platform,-.53,4.41,.33),cloth=group(platform,-.53,4.41,.33);
 box(pole,cream,-1.16,0,0,2.82,.076,.076);
 batch(pole);pole.moving=true;cloth.moving=true;pole.range=cloth.range=165;
 for(let i=0;i<6;i++)for(let j=0;j<4;j++){
  const x=-2.55+i*.29,z=.11*Math.sin(i*1.46);
  box(cloth,(i+j)%2?white:ink,x+.145,-.15-j*.29,z,.312,.31,.062,0,-1).rotation.y=-.39*Math.cos(i*1.46)
 }
 batch(cloth);
 moves.push(t=>{
  const angle=-.11-.53*Math.sin(t*4.32);
  pole.rotation.z=angle;
  cloth.rotation.set(.26*Math.sin(7*t),0,angle,'ZXY')
 })
}
// Local race-weekend vignettes. Their positions are artistic placements,
// independent of the plan-accurate racing line and timing points.
function motorhomes(root,view){
 const camper=group();
 box(camper,white,0,2.2,0,7.7,3.05,3.1);
 box(camper,steel,.3,3.79,0,3.75,.28,1.8);
 box(camper,white,4.61,1.61,0,2.13,2.12,2.9);
 box(camper,glass,4.63,2.35,0,2.25,1.06,2.99);
 for(const k of [-1,1]){
  box(camper,glass,-1.66,2.66,k*1.56,3.22,1.14,.14);
  box(camper,navy,1.81,2.06,k*1.56,1.35,2.39,.13);
  box(camper,orange,0,1.35,k*1.57,7.7,.37,.17);
  for(const x of [-2.45,4.02]){
   cyl(camper,ink,x,.64,k*1.51,.65,.42,.65,8).rotation.x=PI/2;
   cyl(camper,steel,x,.64,k*1.73,.39,.09,.39,8).rotation.x=PI/2
  }
 }
 batch(camper);
 for(const [s,k] of [[1870,1],[3550,-1],[5530,1]]){
  view.push([s,63]);
  for(let j=-3;j<=3;j++){
   const g=trackside(root,s+j*15,k*24);
   box(g,grass,0,-3.2,0,15.2,6,12);
   if(j%3===0){
    box(g,cream,0,.68,0,7.3,2,7.3);
    cyl(g,orange,0,3.1,0,5.32,3,.08,4).rotation.y=PI/4
   }
   batch(g);
   if(j%3){
    const v=group(g,0,-.195,1);v.rotation.y=.27*j;v.data=camper.data;v.range=206
   }
  }
 }
}
// Original open-wheel racing cars in the park's fan zone.
// https://www.monzanet.it/evento/monza-revival-2/2026-07-26/
function festival(root,view,moves,p){
 const models=[red,0x2287d2,gold,0x099359].map(c=>{
  const car=group();
  ball(car,c,0,1.07,0,3.65,.77,.89,.13,10);
  box(car,steel,.1,.68,0,5.41,.36,1.76);
  ball(car,ink,-.7,1.61,0,.88,.38,.65,.04,7);
  for(let k of [-1,1]){
   cyl(car,white,1.04,1.25,k*.77,.48,.07,.48,10).rotation.x=PI/2;
   for(let x of [-2.28,2.26]){
    cyl(car,ink,x,.72,k*1.25,.76,.75,.76,12).rotation.x=PI/2;
    cyl(car,steel,x,.72,k*1.66,.46,.11,.46,10).rotation.x=PI/2
   }
  }
  return batch(car)
 });
 for(const [s,k] of [[1240,-1],[4280,1]]){
  view.push([s,66]);flags(root,p,moves,s-42,k*12.9,5,18);
  for(let j=-2;j<=2;j++){
   const g=trackside(root,s+j*16,k*19);
   box(g,slate,0,-2,0,15.84,5.8,10);
   box(g,white,0,1.16,0,15.83,.52,10);
   for(const x of [-7.53,7.53])for(const z of [-4.55,4.55])box(g,steel,x,3.24,z,.17,5.72,.17);
   box(g,red,0,6.32,0,15.84,.71,10.23);
   box(g,white,0,6.75,0,15.84,.17,10.23);
   batch(g);g.range=220;
   const v=group(g,0,1.43,1);v.rotation.y=.69*k;v.scale.setScalar(1.25);v.range=200;v.data=models[(j+2)%4].data
  }
 }
}
function blossoms(root,view){
 const tree=group();
 cyl(tree,0x614738,0,.65,0,.51,10,.37,7);
 for(const k of [-1,1]){
  rod(tree,0x614738,[0,3,0],[3.7*k,7,1],.29,0,6);
  ball(tree,0xee8eaa,k*3.2,7.46,.3,3.95,2.8,3.6,.02,7);
  ball(tree,0xffc0cd,k*2.72,8.53,-1.2,3.26,2.68,3.31,.02,7);
  ball(tree,0xffadbf,k*1.71,7.08,2.94,2.72,2.04,2.51,.02,7)
 }
 ball(tree,0xffd7d7,0,9.54,0,4.78,2.85,4.5,.02,8);batch(tree);
 for(const [s,k] of [[355,1],[1430,-1],[3130,-1],[4190,1],[5540,-1]]){
  view.push([s,80]);
  for(let j=-4;j<=4;j++){
   const g=trackside(root,s+j*14,k*(s===5540?44:23+Math.cos(j)*2),-1);
   g.scale.setScalar(1.05+.21*Math.sin(j*4.1));g.rotation.y+=j;
   g.data=tree.data;g.range=235
  }
 }
}
export function gpWorld(root){
 const id=current,p=paint[id],moves=[],rng=seeded(791*id),model=seating(id,rng,p);
 const reserved=[[0,228]];
 lane(root,p);boards(root,id,p);pits(root,p,moves,model);trackLife(root,p);finishPost(root,p,moves);
 const underpasses=(id===SPA?ardennes:id===MONZA?lombardy:mie)(root,p,model,moves,reserved);
 if(id===SPA)motorhomes(root,reserved);
 else if(id===MONZA)festival(root,reserved,moves,p);
 else blossoms(root,reserved);
 landscape(root,id,rng,reserved);
 return {underpasses,update(t){for(const move of moves)move(t)}}
}
