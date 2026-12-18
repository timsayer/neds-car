// Muff to Traught Beach. Headlands and coastal landmarks are silhouettes
// seen from a shortened driving line. Offshore ferries are shown at the pier.
// https://www.discoverireland.ie/donegal/doe-castle
// https://www.discoverireland.ie/donegal/dunree-head
// https://www.discoverireland.ie/donegal/glencolmcille-loop
// https://leitrimtourism.com/heritage/tullaghan-cross/
// https://www.discoverireland.ie/sligo/carrowmore-megalithic-cemetery
// https://www.discoverireland.ie/mayo/croagh-patrick
// https://www.discoverireland.ie/mayo/newport-railway-viaduct
// https://www.discoverireland.ie/mayo/blacksod-lighthouse
// https://www.discoverireland.ie/mayo/aasleagh-falls
// https://www.discoverireland.ie/galway/salthill-promenade
// https://www.discoverireland.ie/galway/the-spanish-arch
import {group,box,batch,PI,TAU,cyl,ball,rod,quad,faces,V} from './render.js';
import {frame} from './track.js';
import {stamp,seeded} from './ribbons.js';
import {signatures,massif,lighthouse} from './wildnorthcape.js';
import {both,white,red,gold,navy,glass,iron,slate,stone,ash,cream,grass,moss,child,pane,sash,roof,cottage,shop,tower,steeple,church,cross,island,ledge,ship} from './wildnorthart.js';

const paddy=0x0d7a58;
export function wildNorth(root,stops){
 const callbacks=[],positions=new Map(),names=new Map(),boats=new Map(),drawn=new Set();
 for(const p of stops){
  if(!names.has(p.name))names.set(p.name,p);
  positions.set(p.s,p);
  if(p.name==='Traught Beach')break
 }
 const stop=s=>positions.get(s);
 function at(name,draw,open=14){
  const p=names.get(name);
  if(!p)return;
  drawn.add(name);
  if(p.kind==='signature')open=19;
  p.open=Math.max(open,p.open||0);
  draw(p.s,p)
 }
 function live(s,fn){callbacks.push({s,fn})}
 function anchor(s,x,h,yaw,d=0,world=false){
  const g=group(root),f=frame(s+d);
  g.position.copy(f.at(x));g.position.y=h+(world?0:f.pos.y);
  g.rotation.y=f.yaw+yaw;g.name=stop(s)?.name||'Atlantic shore';return g
 }
 function art(s,x,h,yaw,fn,d=0,world=false){
  const p=anchor(s,x,h,yaw,d,world);
  fn(p);batch(p);p.range=Math.abs(x)>55?370:285;
  return p
 }
 function boat(s,x,d,hooker=false,hull=red,size=1){
  const tag=hooker?'sail':hull;
  if(!boats.has(tag)){
   const p=group();ship(p,hooker,hull);boats.set(tag,batch(p))
  }
  const p=anchor(s,x,-4,1.14,d,true);
  stamp(p,boats.get(tag),V(),0,size,207);
  p.moving=true;
  live(s,t=>{p.position.y=-4+.19*Math.cos(t*1.84+d);p.rotation.z=.089*Math.sin(t*1.51+s)})
 }
 function air(s,x,h,d){
  const rig=anchor(s,0,0,0,d);rig.moving=true;
  return group(rig,x,h,0)
 }
 const scene={at,art,boat,stop,live,air,drawn};
 signatures(scene);donegal(scene);sligo(scene);mayo(scene);galway(scene);shorelife(scene,names);
 return (t,q)=>{for(const entry of callbacks)if(Math.abs(q.s-entry.s)<410)entry.fn(t,q)}
}
function flag(p,x,y,z){
 cyl(p,iron,x,y+5,z,.084,10.17,.09,6);
 for(const [i,c] of [0x0f975d,white,0xfa8b27].entries()){
  const a=x+i*1.45;
  quad(p,c,[a,y+9.8,z],[a+1.46,y+9.76,z],[a+1.46,y+7.1,z],[a,y+7.2,z])
 }
}
function hold(p,colour=ash,kind=0){
 tower(p,0,15.77,-.14,8.74,7.57,colour,true);
 box(p,colour,0,.45,6.79,20,7,1.27);
 box(p,iron,0,1.53,7.46,2.54,3.36,.13);
 for(const i of both){
  box(p,colour,i*9,.43,-.7,1.51,7,14);
  if(kind===1){
   cyl(p,stone,i*8.7,2.47,6.02,1.97,7.46,2.07,9);
   cyl(p,slate,i*8.7,8.06,6.02,2.36,3.77,.06,9)
  }else{
   tower(p,i*8.8,5.01,6.12,3.84,3.57,stone);
   box(p,stone,i*8.88,.15,-6.77,3.26,5.59,3.04)
  }
 }
 for(let j=-3;j<=3;j++)box(p,colour,j*2.03,4.31,6.78,1.15,.89,1.27);
 if(kind!==2)flag(p,-.48,15.72,0)
}
function town(p,pattern=0,num=4){
 const wall=[0xd25043,0xf1bc54,0x68b7a3,0xe7d5b1,0xe69286,0x699bcc,0xf2ecdf,0xc58648],trim=[0x18445e,0x972c23,0x176448,0x43365e];
 for(let j=0;j<num;j++)shop(p,(j-(num-1)/2)*8.18,0,8.13,10.49+(j+pattern)%2*2.8,wall[(pattern+j)%8],trim[(pattern+3*j)%4])
}
function quay(p){
 box(p,stone,0,-3,0,23,7,6.14);box(p,ash,0,.7,0,23.22,.48,6.51);
 for(let j=-2;j<3;j++){
  cyl(p,iron,j*4.71,1.39,2.28,.33,1.1,.46,7);
  box(p,slate,j*4.71,-2.4,3.11,.96,6.72,.41)
 }
}
function ridge(p,k=0){
 const h=k===2?57:38;
 massif(p,[[-33,1],[-27,14],[-21,18],[-17,h*.65],[-12,h*.74],[-6,h*.71],[0,h],[5,h*.8],[8,h*.84],[16,h*.5],[20,14],[30,9],[36,2]],23,47+k,true)
}
function donegal({at,art,boat,live,air}){
 at('Muff',s=>{
  art(s,-23,.13,.93,p=>{town(p,1);flag(p,4,13.5,0)},16);
  art(s,29,0,-1.05,p=>{island(p,13,9,11);cottage(p,2,.06,-1,white,.08,1.14,gold);flag(p,-6,0,1)},8)
 });
 at('Moville',s=>{art(s,-24,0,.92,p=>town(p,6));boat(s,36,0,false,0x284673)});
 at('Greencastle',s=>{
  art(s,-22,0,.52,p=>{tower(p,0,10.89,0,7.44,6.96,stone,false);box(p,ash,4,.36,-2,9.42,7.6,3.33);box(p,stone,-5,.1,2,4.26,10.43,3.62)});
  boat(s,37,3)
 });
 at('Inishowen Head',s=>art(s,37,1,-.83,p=>{island(p,14,11,33);lighthouse(child(p,-3,0,0,0,.65),true);cottage(p,4,0,0,white,0,.76)}));
 at('Magilligan Point View',s=>art(s,65,-3,-.32,p=>{island(p,27,8,6);tower(p,0,8,0,7.65,7.38,stone,false)},0,true));
 at('Ballyliffin',s=>art(s,-21,0,.61,p=>{cottage(p,0,.1,0);ball(p,grass,1,.23,7.3,7,.57,2.93,0,10);rod(p,white,[1,.6,7.51],[1,3.95,7.51],.074);faces(p,red,[[1,3.94,7.51],[2.38,3.51,7.51],[1,3.11,7.51]],[0,1,2])}));
 at('Gap of Mamore',s=>{
  for(const k of both)art(s,k*52,-7,-k*1.39,p=>ridge(p,k+1));
  art(s,-16,0,.33,p=>cross(p,5.43))
 });
 at('Dunree Head',s=>{
  art(s,32,.63,-1.02,p=>{
   island(p,15,9,28);
   box(p,stone,0,.16,-2,21,4.83,6.55);
   for(let j=-2;j<=2;j++)pane(p,j*3.24,1.48,1.35,1.75,.87,navy);
   for(const k of both){
    cyl(p,ash,k*5,1.2,4,2.88,2.58,2.84,12);
    cyl(p,iron,k*5,3.01,4,1.46,1.33,1.25,8);
    rod(p,navy,[k*5,3.23,4],[k*7.21,4.65,9.41],.42)
   }
  })
 });
 at('Buncrana',s=>art(s,-23,.15,1.13,p=>{tower(p,-4,11,0,5.6,6.5,ash);cottage(p,4,0,0,cream,0,.94)}));
 at('Grianán of Aileach',s=>art(s,-31,3,.58,p=>{
  island(p,15,14,19);
  for(let j=0;j<4;j++){
   cyl(p,j%2?0x8b8172:stone,0,.75+j*1.46,0,11-j*.34,1.48,10.66-j*.34,23);
   for(let i=0;i<23;i++){
    const g=child(p,0,j*1.46,0,(i+j%2*.5)*TAU/23);
    box(g,stone,0,1.19,10.61-j*.34,2.69,.16,.43)
   }
  }
  box(p,navy,0,1.43,10.96,2.04,2.89,.17);box(p,ash,0,3.01,10.88,3.28,.53,.44)
 }));
 at('Manorcunningham View',s=>art(s,88,-4,-1.27,p=>{
  // Long, low profile of Whale Head across Lough Swilly.
  massif(p,[[-37,1],[-29,7],[-23,10],[-12,11],[-4,14],[5,14],[15,11],[21,10],[34,2]],15,24,true)
 },0,true),9);
 at('Letterkenny',s=>art(s,-29,0,1.05,p=>{church(p,0x8f806d,24);steeple(p,8,-3,18)}));
 at('Rathmullan',s=>{art(s,24,.07,.02,quay);boat(s,35,9)});
 at('Doe Castle',s=>art(s,33,.23,-.77,p=>{island(p,15,10,14);hold(p,0xc4beb1)}));
 at('Ros Goill',s=>art(s,56,-4,-.88,p=>massif(p,[[-24,1],[-13,12],[-6,26],[5,19],[22,3]],12,16,true),0,true));
 at('Horn Head',s=>{
  art(s,43,-4.6,-.5,p=>ledge(p,16,15,26,7,384),0,true);
  art(s,-21,.61,.6,p=>{island(p,7,8,9);tower(p,0,7.59,0,7.61,6.36,0xb3aea3,false)})
 });
 at('Tory Island',s=>art(s,48,-.41,-.5,p=>{island(p,19,10,10);lighthouse(child(p,-4,.1,0,0,.74),true);cottage(p,4,.2,0,white,0,.76)},0,true));
 at('Bloody Foreland',s=>art(s,-50,-5,1.34,p=>massif(p,[[-35,1],[-20,23],[-7,30],[3,33],[18,29],[31,4]],22,77)));
 // The stripped wooden ribs of Bád Eddie on Magheraclogher beach.
 at('Bunbeg',s=>art(s,23,-.05,-.81,p=>{
  island(p,11,7,8,0xeac47d);
  const hull=child(p,0,0,0,.19);hull.rotation.z=-.16;
  for(const k of both)for(let j=-6;j<=6;j++){
   const x=j*1.17,y=j*j*.066,z=3.1-j*j*.048;
   rod(hull,0x513327,[x,0,0],[x,y+2.04,z*k],.18,0,5);
   if(j<6)rod(hull,0x916344,[x,y+1.46,z*k],[x+1.19,y+1.46+j*.132,(z-j*.096)*k],.27,0,5)
  }
 },0,true));
 at('Carrickfinn Beach',s=>plane(s,air,live));
 at('Arranmore',s=>art(s,53,0,-.8,p=>{island(p,21,13,12);cottage(p,-4,0,0,white,0,.74);lighthouse(child(p,5,0,0,0,.54))},0,true));
 at('Glengesh Pass',s=>both.forEach(k=>art(s,k*56,-6,-k*1.34,p=>ridge(p,k+1))));
 at('Glencolmcille',s=>art(s,-24,.18,1.07,p=>{for(let j=-1;j<=1;j++)cottage(p,j*10.34,.05,0,white,j*-.08,.87,gold)}));
 at('Malin Beg',s=>art(s,44,-4,-.54,p=>ledge(p,11,9,22,9,31,true),18,true));
 at('Muckross Head',s=>art(s,42,-4,-.76,p=>ledge(p,17.4,9,19,13,33),6,true));
 at('Killybegs',s=>{
  art(s,22,.46,.05,quay);
  for(let i=-1;i<=1;i++)boat(s,34+i*3,i*15,false,[red,0x007f7f,0x237bbc][i+1],1.26);
  art(s,-30,0,1.33,p=>{
   for(const k of both){
    box(p,0x6f9ba4,k*6,.26,0,11.94,10.68,12);
    roof(p,5.68,12,12,1.68,stone,ash);
    box(p,white,k*6,1.53,6.04,7.5,4.71,.23)
   }
   cyl(p,gold,0,9,-3,.91,18,.87,8);rod(p,gold,[0,16,-3],[13,21,-3],.65);
   rod(p,iron,[12,21,-3],[12,11,-3],.12,0,5)
  })
 });
 at('Donegal Town',s=>art(s,-28,.26,.91,p=>{
  tower(p,-5.7,15.34,.12,8.95,8.66,stone);
  roof(p,15.5,8.86,8.29,4.83,slate,stone);
  box(p,ash,4,4.01,-1,12,13,7.35);roof(p,10.53,12,7.8,5.49,slate,ash);
  for(const y of [2.1,5.71,9.05])for(const x of [1,4,7])sash(p,x,y,2.71,1.41,2.04,stone);
  for(const k of both)box(p,stone,4+k*4.45,13.51,-1,1.73,7.56,2.26)
 }));
 at('Ballyshannon',s=>art(s,-21,0,.98,p=>{church(p,cream,14)}));
 at('Bundoran',s=>{
  art(s,-22,.07,.93,p=>town(p,4));
  art(s,28,1,-.87,p=>{
   island(p,11.69,9.6,13);
   const wheel=child(p,0,10,0);
   for(let i=0;i<14;i++){
    const a=i*TAU/14,pt=v=>[8*Math.cos(v),8*Math.sin(v),0];
    rod(wheel,white,[0,0,0],pt(a),.132,0,5);
    rod(wheel,iron,pt(a),pt(a+TAU/14),.19,0,5);
    box(wheel,[red,gold,paddy][i%3],...pt(a),1.67,1.51,1.24)
   }
   for(const k of both)rod(p,red,[k*5.61,.13,.72],[0,10,.72],.45,0,6)
  })
 })
}
function plane(s,air,live){
 const rig=air(s,0,19,-15);
 const body=group(rig);
 cyl(body,white,0,0,0,1.38,14.29,.93,10).rotation.x=PI/2;
 ball(body,white,0,0,-6.9,1.4,1.38,1.94,.04,8);
 box(body,navy,0,.47,-7.7,2.2,.42,.81);
 box(body,white,0,.78,-1,22,.29,3.11);box(body,white,0,.22,6,7.68,.35,2.12);
 box(body,paddy,0,1.48,5.58,.47,3.82,2.17).rotation.x=.42;
 for(const k of both){
  cyl(body,paddy,k*4,-.03,-1.86,.68,4.51,.64,8).rotation.x=PI/2;
  for(let j=-2;j<=2;j++)box(body,navy,k*1.3,.26,j*1.32,.16,.56,.63)
 }
 batch(body);
 const props=both.map(k=>{const m=group(rig,k*4,-.04,-4.25);box(m,iron,0,0,0,3.67,.16,.13);return batch(m)});
 live(s,(t,q)=>{
  const turn=Math.min(1,Math.max(0,(q.s-s+154)/189));
  rig.position.x=56-107*turn;rig.position.y=18.1-6.61*turn;
  rig.rotation.y=1.62;for(const m of props)m.rotation.z=t*30
 })
}
// Spandrels, keystones and intrados. Reuse the same segment for the viaduct,
// Spanish Arch, the Abbey ruins and the little Connemara bridge.
function arches(p,n,r,h,d,c){
 const span=r*2+.94;
 box(p,c,0,h+r+.76,0,n*span+.94,1.63,d);
 for(let i=0;i<=n;i++){
  const x=(i-n*.5)*span;
  box(p,c,x,(h-12)*.5,0,.94,h+12,d);
  if(i===n)break;
  const w=child(p,x+span*.5,h,0);
  for(let j=0;j<12;j++){
   const pt=(a,z,R=r)=>[Math.cos(a*PI/12)*R,Math.sin(a*PI/12)*R,z];
   const front=d*.5;
   quad(w,slate,pt(j,front),pt(j,-front),pt(j+1,-front),pt(j+1,front));
   for(const k of both){
    const a=pt(j,k*front),b=pt(j+1,k*front);
    quad(w,c,a,b,[b[0],r,k*front],[a[0],r,k*front])
   }
   quad(w,j%2?ash:stone,pt(j,front+.015),pt(j+1,front+.015),pt(j+1,front+.015,r+.42),pt(j,front+.015,r+.42))
  }
 }
}
function sligo({at,art,boat}){
 at('Tullaghan Cross',s=>art(s,-16,.4,.36,p=>{cross(p,6.95);box(p,stone,.34,.35,0,5.47,1.31,4.9)}),14);
 at('Streedagh Beach',s=>art(s,-18,.17,.66,p=>{
  // Three vessels of the Spanish Armada came ashore here in 1588.
  for(const i of [-1,0,1]){
   const x=i*3.72;
   box(p,0x77695e,x,1.31,0,3.05,5.11,1.27);
   rod(p,iron,[x,3,0],[x,6.84,0],.09,0,5);
   faces(p,cream,[[x,6.75,.1],[x-1.36,4.49,.1],[x,4.49,.1]],[0,1,2])
  }
 }),15);
 at('Drumcliffe',s=>art(s,-25,0,.93,p=>{
  church(p,stone,14);
  cross(child(p,6,0,7),6.41,true);
  cyl(p,stone,13,1.07,-1,2.55,7.78,2.28,12);
  for(let i=-3;i<=1;i++)box(p,ash,i*2.05,.88,6.8,1.26,2.3,.36)
 }));
 at('Rosses Point',s=>art(s,32,-4,-.71,p=>{
  // The Metal Man, an iron sailor, points the way into Sligo Harbour.
  cyl(p,white,0,5,0,4.2,11,2.98,14);
  cyl(p,iron,0,10.56,0,3.26,.46,3.26,14);
  for(const k of both)rod(p,white,[.54*k,10.6,0],[.46*k,12.78,0],.42);
  cyl(p,navy,0,13.78,0,.88,2.14,1.12,9);
  ball(p,0xd39569,0,15.24,0,.66,.79,.67,0,8);
  cyl(p,navy,0,15.81,0,.91,.42,.69,9);
  rod(p,navy,[.81,14.4,0],[3.08,14.55,0],.37);
  rod(p,cream,[2.93,14.54,0],[3.82,14.61,0],.16);
  rod(p,navy,[-.83,14.43,0],[-1.35,12.82,0],.31)
 },0,true));
 at('Sligo',s=>art(s,-26,.2,.94,p=>{
  tower(p,1,18,-2.6,6,7,stone,true);
  arches(p,5,1.58,3.63,1.24,stone);
  for(const k of both){
   const g=child(p,10*k,0,-4.6,PI/2);
   arches(g,2,1.55,6,1.2,stone);
   faces(g,ash,[[-4.58,8.9,0],[4.58,8.9,0],[0,14,0]],[0,1,2])
  }
 }));
 at('Carrowmore',s=>{
  art(s,-23,.36,.88,p=>{
   island(p,10,9,7);
   for(let j=0;j<15;j++){
    const a=TAU*j/15;
    ball(p,j%2?stone:ash,Math.cos(a)*8,.51,Math.sin(a)*7,1.09,1.02,1.45,.04,5)
   }
   for(const k of both)for(const j of both)ball(p,stone,k*1.7,1.6,j*1.49,1.18,2.05,1.31,.03,5);
   ball(p,ash,0,3.89,0,4.77,1.18,3.82,.03,6).rotation.z=.13
  });
  art(s,-55,-5,1.14,p=>{
   massif(p,[[-37,3],[-25,22],[-15,29],[-8,32],[11,32],[20,29],[31,17],[39,2]],23,14,true);
   cyl(p,stone,0,34,-2.47,6.24,5.25,3.44,12)
  })
 });
 at('Aughris Head',s=>art(s,-19,.33,.82,p=>cottage(p,0,0,0,white,0,1.17,gold)));
 at('Easkey Pier',s=>art(s,32,.22,-.66,p=>{
  island(p,11,9,11);
  tower(p,0,15.6,0,7.91,7.6,0x8a7a67,false);
  for(const k of both)box(p,stone,k*3.48,15.84,-2,.87,k===1?4.6:1.81,4.23)
 }));
}
function mayo({at,art,boat,live}){
 at('Ballina Quay',s=>{
  art(s,-24,.21,1.04,p=>town(p,2,4));boat(s,34,4,false,paddy)
 });
 at('Killala Quay',s=>art(s,-23,0,.73,p=>{
  steeple(p,1,-1,22.6,true);
  cottage(p,-7,.05,1.7,cream,0,.84);cross(child(p,5,0,3),4.4,true)
 }));
 at('Céide Fields',s=>art(s,33,.68,-1.1,p=>{
  island(p,14,11,28);
  cyl(p,grass,0,3.86,0,15.4,8.1,6,4).rotation.y=PI/4;
  cyl(p,0x54b6c5,0,10.48,0,6.12,5.16,0,4).rotation.y=PI/4;
  for(const sign of both){
   for(const k of both)rod(p,white,[sign*4.34,7.9,k*4.34],[0,13.12,0],.13,0,5);
   const edge=child(p,sign*7.4,.03,7,sign*.33);
   for(let i=0;i<7;i++)box(edge,i%2?stone:ash,(i-3)*1.93,.74,0,1.95,1.69+.29*Math.sin(i),1.1)
  }
  box(p,stone,0,1.65,9.8,5.38,3.32,1.36);pane(p,0,1.44,10.5,3.7,2.96,navy)
 }));
 at('Benwee Head',s=>{
  for(const [i,x] of [39,62,77].entries())art(s,x,-4,-1,p=>ledge(p,8+i*4,9+i,21+i*9,8,i+56),i*10-16,true);
  art(s,-54,-4,1.3,p=>ridge(p))
 });
 at('Belmullet',s=>{art(s,-22,.05,1.18,p=>town(p,7,3));boat(s,43,-3,false,0x308991)});
 at('Erris Head',s=>{
  art(s,33,-4,-.68,p=>ledge(p,15,14,24,11,95),0,true);
  art(s,-21,1,.61,p=>{
   island(p,8,5,9);
   box(p,stone,0,1.78,0,6.18,3.59,3.36);
   box(p,ash,0,3.62,0,6.64,.36,3.91);
   pane(p,0,2.23,1.71,4.71,.62,navy)
  })
 });
 at('Blacksod Lighthouse',s=>{
  art(s,-25,.4,.81,p=>{
   island(p,11,10,31,stone);box(p,stone,0,3.35,0,12,10.48,10.8);
   box(p,ash,0,8.54,0,12.18,.39,11.02);
   for(const k of both)for(const y of [2.23,5.84])sash(p,k*3.98,y,5.42,1.62,2.53);
   box(p,stone,0,5.71,4.16,4.25,11.89,4.2);
   box(p,red,0,1.52,6.34,1.49,3.08,.18);
   for(const y of [5.06,8.61])sash(p,0,y,6.32,1.19,1.78);
   cyl(p,white,0,12,4.16,3.29,.72,3.34,12);
   cyl(p,0xffdd7b,0,13.89,4.16,1.95,3.01,1.95,12,-1);
   for(let j=0;j<10;j++)rod(p,iron,[Math.sin(j*.628)*2,12.33,4.16+Math.cos(j*.628)*2],[Math.sin(j*.628)*2,15.42,4.16+Math.cos(j*.628)*2],.092,0,5);
   ball(p,white,0,15.47,4.16,2.39,1.44,2.39,.03,11);
   cyl(p,navy,0,17.01,4.16,.14,2.6,.08,5)
  });
  boat(s,39,21)
 });
 at('Ballycroy',s=>art(s,-48,-3,1.22,p=>ridge(p,1)));
 at('Mulranny',s=>art(s,-25,.3,1.13,p=>{
  box(p,white,0,3.33,0,24,11.2,9.8);roof(p,8.91,24.6,10,3,slate,white);
  for(const y of [2.22,6.33])for(let x=-10;x<=10;x+=3.3)sash(p,x,y,4.92,1.61,2.41,ash)
 }));
 at('An Chéibh Bheag',s=>{
  art(s,-20,.07,1.03,p=>tower(p,0,12.67,0,7.63,6.62,0x786858,false));
  art(s,23,-.18,.03,quay);boat(s,36,0,false,0x16587a,1.16)
 });
 at('Achill Sound',s=>art(s,37,.15,-1.12,p=>{
  // Swing span and its blue girders, seen in profile across the channel.
  for(const k of both){
   box(p,stone,16*k,-4,0,5,9,7);
   box(p,0x326497,0,.51,k*3.08,35,1.1,.52);
   for(let i=-7;i<=7;i++){
    const x=i*2.21;
    rod(p,0x4088b4,[x,.91,k*3.08],[x,2.62,k*3.08],.11,0,5);
    rod(p,0x4088b4,[x,.91,k*3.08],[x+2.2,2.62,k*3.08],.09,0,5)
   }
   rod(p,0x4088b4,[-17.2,2.63,k*3.08],[17.2,2.63,k*3.08],.16,0,5)
  }
  box(p,slate,0,.39,0,35,.77,6);cyl(p,stone,0,-4,0,3.99,8.74,3.99,12)
 }));
 at('Minaun Heights',s=>art(s,-53,-1,1.35,p=>{
  ridge(p);cyl(p,red,0,41.5,-1.7,.4,9,.18,6)
 }));
 at('Clew Bay',s=>art(s,78,-4,-1.3,p=>{
  const r=seeded(365);
  for(let j=0;j<16;j++){
   const a=child(p,(j%4-1.5)*23+r()*7,0,(Math.floor(j/4)-1.5)*24+r()*7,r()*.5);
   ball(a,j%2?grass:moss,0,-1,0,9+r()*5,4.25+r()*5,6+r()*3,.05,8)
  }
 },0,true));
 at('Newport',s=>art(s,39,.26,-1.06,p=>{
  arches(p,7,2.58,3.45,3.22,0x948879);
  for(const k of both)box(p,stone,k*21.35,-.49,0,2.2,16.2,4.11)
 }));
 at('Westport',s=>{
  art(s,-25,.1,1.18,p=>town(p,0,4));
  art(s,38,.2,-.92,p=>{
   island(p,18,12,14);
   box(p,ash,0,4.7,0,26,10.95,11.2);
   roof(p,10.14,26,11.18,2.67,iron,stone);
   for(let i=-4;i<=4;i++)for(const h of [2.96,7.45])sash(p,i*2.86,h,5.64,1.45,2.7,cream);
   for(const side of both){
    box(p,ash,side*9.5,12.22,0,1.9,5.67,2.03);
    for(const x of [1,3])cyl(p,cream,x*side,2.59,7,.31,4.93,.29,8)
   }
   box(p,cream,0,5.17,6.64,7.1,.54,3.17);
   faces(p,cream,[[-3.65,5.44,8.22],[3.65,5.44,8.22],[0,7.17,8.22]],[0,1,2])
  })
 });
 at('Croagh Patrick',s=>art(s,78,-4,-.81,p=>{
  const r=[[-53,1],[-41,14],[-34,22],[-26,26],[-21,33],[-16,37],[-8,49],[-4,55],[5,55],[14,42],[20,34],[27,26],[36,21],[42,11],[51,1]];
  massif(p,r,34,90,true);
  const g=child(p,0,55,-2.97,0,.76);
  cottage(g,0,.01,0);
  cyl(g,white,-4.96,7.08,0,1.21,3.6,.91,6);
  cyl(g,slate,-4.96,10.22,0,1.15,3.1,.02,6)
 },-9,true));
 at('Doolough Valley',s=>{
  art(s,-49,-5,1.3,p=>ridge(p,2));
  art(s,62,-8,-1.24,p=>ridge(p));
  art(s,-15,.37,.48,p=>cross(p,5.02,true))
 });
 at('Aasleagh Falls',s=>{
  art(s,35,-4,-.98,p=>{
   for(let i=-5;i<=5;i++){
    const h=7.47+Math.cos(i*3.29),x=i*2.53;
    ball(p,slate,x,h*.42,-2.7,2.29,h*.76,4.02,.12,6);
    quad(p,i%2?0xa0edee:0x52b3c7,[x-1.29,h,0],[x+1.3,h,0],[x+1.3,0,4.88],[x-1.29,0,4.88]);
    for(let j=0;j<2;j++)rod(p,white,[x+j,h,0],[x+j,.41,4.98],.17,0,5)
   }
  },0,true);
  const froth=art(s,35,-4,-.98,p=>{
   for(let i=-10;i<=10;i++)ball(p,white,i*1.34,.46,5.21,1.44,1.08+.45*Math.sin(i),1.67,-1,6)
  },0,true);
  froth.moving=true;live(s,t=>froth.position.y=-4+.31*Math.sin(6*t))
 })
}
function galway({at,art,boat,live,air}){
 at('Kylemore Abbey',s=>{
  // Neo-Gothic facade across Pollacapall Lough. Pale stone window
  // surrounds, parapets and uneven turrets stand out against the slope.
  art(s,67,-4,-.88,p=>ridge(p,2),4,true);
  art(s,40,-2.61,-.84,p=>{
   island(p,22,11,9);
   const gray=0x9d9b92;
   for(const i of [-1,0,1]){
    const a=child(p,i*10,0,i===0?1.41:0);
    const h=12.8+(i+1)*1.39;
    box(a,gray,0,h*.5-.34,0,10.05,h+.68,8.1);
    box(a,cream,0,h,0,10.22,.48,8.45);
    for(let j=-2;j<=2;j++)box(a,gray,j*2.14,h+.72,3.96,1.2,.93,.56);
    for(const k of both)for(const j of both){
     const top=h+1.18+(j>0?2:0);
     cyl(a,ash,k*4.68,top*.5,j*3.82,.81,top,.74,8);
     cyl(a,cream,k*4.68,top,j*3.82,.91,.63,.91,8)
    }
    for(let j=0;j<3;j++)for(const x of [-2.67,0,2.67])sash(a,x,(j+.5)*h/3,4.08,1.49,2.81,cream)
   }
   const keep=child(p,-8,0,1.4);
   tower(keep,0,22,0,6.27,7.8,gray);
   for(const k of both){
    cyl(keep,ash,3*k,12.3,3.88,.73,24.6,.68,8);
    cyl(keep,cream,3*k,24.63,3.88,.94,.59,.92,8)
   }
   for(const k of [-1,0,1])for(const h of [3.26,8.24,13.36,18.14])sash(keep,k*1.42,h,3.95,1.06,3.08,cream);
   box(p,ash,1.04,3,6.13,5.46,6.21,3.31);
   pane(p,1.04,1.99,7.82,2.6,4.06,navy);
   for(const k of both)cyl(p,cream,1.01+k*2.68,3.44,7.83,.41,7.66,.46,6)
  },0,true)
 });
 at('Letterfrack',s=>art(s,-54,-3,1.15,p=>massif(p,[[-34,1],[-26,9],[-13,27],[-4,37],[1,40],[8,32],[14,26],[23,10],[33,3]],21,19,true)));
 at('Sky Road',s=>{
  art(s,-23,.16,.72,p=>{
   tower(p,0,13,0,6,6.4,0x887967);
   for(const k of both)arches(child(p,6.3*k,0,-2.41),2,1.31,5,1.03,stone)
  });
  art(s,65,-3,-.46,p=>{island(p,19,8,10);island(child(p,33,2,-12),8,6,12)},0,true)
 });
 at('Clifden',s=>{
  art(s,-24,.34,1.24,p=>{town(p,5);steeple(p,1,-8,21);steeple(p,13,-13,14)})
 });
 at('Roundstone',s=>{
  art(s,-23,.11,1.04,p=>town(p,3));
  boat(s,35,-9,true);boat(s,47,8,false,paddy)
 });
 at('Pearse’s Cottage',s=>art(s,-21,.24,.8,p=>{
  cottage(p,0,0,0,white,.02,1.3,gold);
  for(const k of both)for(let j=0;j<5;j++)box(p,j%2?stone:ash,k*(3+j*1.61),.28,5.91,1.68,1.55+.13*Math.sin(j),.64)
 }));
 at('Droichead Charraig an Logáin',s=>art(s,34,-1,-.81,p=>arches(p,3,2.87,2.04,4.73,ash)));
 at('Inis Oírr',s=>art(s,30,-.31,-.92,p=>{
  // The rusted Plassey, seen above Inisheer's limestone shore.
  island(p,14,8,8,ash);
  const h=child(p,0,0,0,-.02);h.rotation.z=.1;
  box(h,0x9b452c,0,1.81,0,19.53,3.78,5.83);
  box(h,0xae5736,4.41,4.71,0,6,3.76,5.41);
  box(h,0x8a422a,4.05,7.35,0,4.11,2.93,4.88);
  for(let j=0;j<3;j++)pane(h,2.82+1.29*j,7.49,2.48,.93,.99,navy);
  rod(h,0x77321d,[-6,3.61,0],[-5,10.72,0],.18)
 },0,true));
 at('Inis Mór',s=>art(s,40,8,-.71,p=>{
  island(p,17,12,17);
  for(let i=0;i<3;i++){
   const r=10-i*.64;
   cyl(p,i===1?0x897d71:stone,0,.8+i*1.49,-1,r,1.51,r-.4,17)
  }
  box(p,iron,0,1.19,8.91,1.54,2.31,.41)
 },0,true));
 at('Connemara Airport',s=>plane(s,air,live));
 at('Spiddal',s=>art(s,-24,.12,1.16,p=>{
  for(let j=0;j<3;j++)cottage(p,(j-1)*11.29,0,0,[0xe78d66,0x6ac3c3,0xf4cd66][j],.02,.96)
 }));
 at('Salthill',s=>art(s,31,-4,-.31,p=>{
  // Blackrock Diving Tower, yellow concrete, blue rails and stacked boards.
  const paint=0xf5cb50,rail=0x177297;
  for(const k of both){
   box(p,paint,k*2.63,5,0,1.07,11.74,4.35);
   for(const h of [5.1,10.47]){
    box(p,paint,1.5,h,0,12.91,.81,5.08);box(p,rail,7.61,h,0,.81,.81,5.09);
    for(let j=-4;j<8;j++)rod(p,rail,[j,h+.26,k*2.36],[j,h+2.06,k*2.36],.09,0,5);
    rod(p,rail,[-4,h+2.06,k*2.36],[7,h+2.06,k*2.36],.13,0,5)
   }
  }
  box(p,paint,-8,2.89,0,12,.82,3.31).rotation.z=.44
 },0,true));
 at('Claddagh',s=>{
  for(const i of [-1,0,1])boat(s,35+11*(i+1),i*14,true,red,1.37+i*.13)
 });
 at('Galway',s=>{
  art(s,-29,.24,.82,p=>{
   const dome=child(p,-2,.44,-13,.11);
   box(dome,stone,0,5,0,20,13,17);
   cyl(dome,ash,0,14.1,0,7,6,7,12);
   for(let i=0;i<12;i++)pane(child(dome,0,0,0,i*PI/6),0,14,7.02,1.91,4.31,navy);
   cyl(dome,0x39867c,0,17.1,0,7.76,1.04,7.76,12);
   ball(dome,0x468879,0,17.42,0,7.6,7,7.6,.08,14);
   cyl(dome,0x386e69,0,25.64,0,1.1,2.84,.88,9);
   rod(dome,gold,[0,26.9,0],[0,29.86,0],.13);rod(dome,gold,[-1,28.94,0],[1,28.94,0],.13);
   for(const k of both)tower(dome,8*k,15,7,4.36,4.36,ash,false);
   arches(p,2,3.21,2.12,4.58,stone);
   shop(p,-11.69,0,7.71,12.33,cream,0x11704f);
   shop(p,11.5,0,7.32,10.59,0xdead7d,red)
  },13);
  boat(s,33,4,true)
 });
 at('Oranmore',s=>art(s,32,-1.2,-.85,p=>{
  island(p,11,8,10);tower(p,0,15,0,11.1,8.77,ash);
  roof(p,15,10.47,8.5,3.71,slate,stone)
 },0,true));
 at('Rinville Park',s=>art(s,-26,.02,.95,p=>{
  tower(p,1,11.21,0,6.4,6.13,stone,false);
  for(const k of both){
   box(p,stone,k*6.01,1.68,0,5.71,8.32,2.06);
   for(let j=0;j<3;j++)pane(p,k*(4.27+j*1.74),3.73,1.05,1.13,2.07,navy)
  }
 }));
 at('Kinvara',s=>{
  art(s,35,-1,-.71,p=>{island(p,16,11,11);hold(p,stone,2)},0,true);
  boat(s,31,-20,true,red,1.2)
 })
}
// Ferry approaches show the offshore islands in a compressed channel. Keep
// the drivable line ashore. The Irish road signs are handled by wildSigns.
function shorelife({at,art,boat,live,drawn},names){
 at('Malin',s=>art(s,31,-1.41,-1.21,p=>arches(p,10,1.32,1.94,3.24,stone)));
 at('Falcarragh',s=>art(s,-63,-4,1.12,p=>massif(p,[[-41,2],[-28,17],[-12,35],[-8,38],[12,38],[20,34],[35,11],[41,3]],24,21,true)));
 at('Dún na mBó',s=>{
  art(s,65,2,-.66,p=>{
   island(p,13,9,11,ash);
   lighthouse(child(p,-2,.05,0,0,.66));
   cottage(p,4,.03,1,white,0,.63)
  },8,true);
  art(s,35,-4,-.54,p=>ledge(p,12,14,13,6,81),0,true);
  const spray=art(s,35,8,-.54,p=>{
   for(let i=-4;i<=4;i++){
    const r=seeded(12+i);
    const h=9+r()*9;
    rod(p,0xa5dce8,[0,0,0],[i*1.3,h,-r()*3],.39,0,5);
    ball(p,white,i*1.3,h,-1.2,1.16,1.36,.88,-1,6);
    ball(p,white,i*1.66,h+1.86,1.83,.54,.76,.64,-1,5)
   }
  },0,true);
  spray.moving=true;live(s,t=>spray.scale.y=.03+.9*Math.pow(.5-.5*Math.cos(t*2.41),3))
 });
 at('An Fál Mór',s=>art(s,-17,.12,.7,p=>cross(p,5.97,true)),15);
 at('Clare Island',s=>art(s,48,-.14,-.77,p=>{
  island(p,17,9,9);
  tower(p,0,12.09,0,7.74,6.56,stone,false);
  for(const k of both)box(p,ash,k*3.14,12.61,0,.71,1.13,6.74)
 },0,true));
 at('Spanish Armada View',s=>art(s,56,-3,-.82,p=>{
  island(p,23,12,8);
  massif(p,[[-19,1],[-13,15],[-6,24],[2,28],[6,21],[12,14],[17,1]],9,158,true)
 },0,true));
 at('Inch Island',s=>{
  art(s,43,-1.64,-.85,p=>{island(p,17,11,10);tower(p,2,9,0,7.49,6.82,stone,false)},0,true);
  // Wildfowl rising over the reserve.
  const flock=art(s,22,11,0,p=>{
   for(let j=-5;j<=5;j++){
    const g=child(p,j*2.74,Math.sin(j*4)*.83,Math.abs(j)*2.25);
    ball(g,white,0,0,0,.29,.21,.69,.01,5);
    rod(g,white,[0,.12,.48],[0,.48,1.23],.11,0,5);
    for(const k of both)faces(g,white,[[0,0,-.21],[0,.13,.51],[1.36*k,.45,0]],[0,1,2])
   }
  });
  const y=flock.position.y;flock.moving=true;
  live(s,t=>{flock.position.y=y+2.02*Math.sin(t*1.62);flock.rotation.z=.22*Math.cos(t*1.26)})
 });
 for(const [name,o] of names){
  if(drawn.has(name))continue;
  const {s,kind}=o,r=seeded(Math.round(s*2)),k=1+Math.floor(r()*7);
  if(kind==='ferry'||/Pier|Harbour/.test(name)){
   o.open=14;
   art(s,23,-.18,.03,quay);
   boat(s,36,0,false,[red,0x0d5885,paddy][k%3],kind==='ferry'?1.41:1.11);
   continue
  }
  if(/Island|Inis|Inish/.test(name)){
   art(s,50,-2,-.92,p=>{
    island(p,15+k,9+k*.41,10,moss,123+k);
    if(/Inis Meáin|Gola|Inis Bó/.test(name)){
     cottage(p,3,0,0,white,.2,.72,gold);
     cottage(p,-6,0,0,white,.14,.52)
    }else if(!/Omey/.test(name)){
     ball(p,grass,-3,.13,0,13,4+k,7,.03,7)
    }
   },0,true);
   continue
  }
  if(kind==='town'){
   o.open=14;
   if(/Carrigart|Dunfanaghy|Dungloe|Glenties|Louisburgh|Carna|Ardara/.test(name))art(s,-21,.11,.94,p=>town(p,k,3));
   else art(s,-21,.16,1,p=>{
    cottage(p,-5,0,1,white,.04,.98,k%2?slate:gold);
    cottage(p,6,0,0,k%2?cream:0xf0bb70,-.15,.89)
   });
   continue
  }
  if(/Head|Dumhach|Claggan/.test(name)){
   art(s,45,-4,-.74,p=>ledge(p,14,11,9+o.height,6+k,k*12),4,true);
   continue
  }
  if(/Strandhill|Keel Strand|Rossnowlagh|Carrownisky|Tullan Strand|Dugort/.test(name)){
   // Arcing power kites and a rider tacking over the break.
   const body=art(s,39,-4,-.83,p=>{
    const c=k%2?0xe73b24:0x22abbe;
    ball(p,gold,0,.38,.18,2.37,.11,.54,.1,8);
    ball(p,navy,0,1.44,.18,.46,1.14,.36,.03,7);
    ball(p,0xcc8752,0,2.64,.22,.32,.37,.36,.04,7);
    const edge=j=>[j*1.56+5,20-.41*j*j,0];
    for(const j of both)rod(p,navy,[0,1.85,.17],edge(j*4),.047,0,5);
    for(let j=-4;j<4;j++){
     const a=edge(j),b=edge(j+1);
     quad(p,j===1||j===-2?gold:c,a,b,[b[0],b[1]-2.14,.38],[a[0],a[1]-2.14,.38]);
     rod(p,white,a,b,.12,0,5)
    }
   },0,true);
   body.moving=true;
   live(s,t=>{body.rotation.z=.35*Math.sin(t*1.4+k);body.position.y=-4+.39*Math.cos(t*2.1)});
   continue
  }
  if(/Bay|Strand|Beach|Trá|Feadóige|Marble Hill/.test(name)){
   // Keep the white sand and quartz beaches of Connemara open.
   if(/Dog’s Bay|Silver Strand|Ballymastocker|Coral Strand/.test(name)){
    o.waterFrom=17;
    art(s,39,-3.41,-1.53,p=>{
     for(let j=-2;j<=2;j++)ball(p,0xffe2ab,j*8,.22,j*j*.91,8.9,.97,6.5,.02,8)
    },0,true)
   }else if(/Culdaff|Pollan Bay|Lisfannon|Ballyhiernan|Fintra|Traught|Lackan|Murvagh|Portnoo/.test(name)){
    art(s,17,.11,-1.13,p=>{
     for(let j=-1;j<=1;j++){
      const x=j*6.12;
      cyl(p,cream,x,.26,0,.092,6,.08,5);
      cyl(p,[0xdf4d3b,gold,0x2493bf][(k+j)%3],x,3.44,0,2.26,1.15,.03,9);
      cyl(p,white,x,3.86,0,.81,.43,.03,9)
     }
    })
   }else boat(s,47,0,/Galway/.test(o.county),[red,paddy,0x2e77aa][k%3],1.06)
  }
 }
}
