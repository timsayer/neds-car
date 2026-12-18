// Flaggy Shore to Kinsale. The passport numbers identify coastal stops even
// if the map labels are localised. Named stops pick out the places between.
// Art is built in metres, in the driving frame, with sea level at -4.
import {group,box,cyl,ball,rod,faces,batch,V as vec} from './render.js';
import {frame} from './track.js';
import {stamp} from './ribbons.js';
import * as C from './wildsouthcoast.js';
import * as V from './wildsouthvillages.js';
import * as D from './wildsouthdetails.js';
const {abs,sin,cos}=Math,white=0xfff8e2,ash=0x746a5c,blue=0x2277ad,gold=0xffb141;
export function wildSouth(root,stops){
 const places=new Map(),cache=new Map(),updates=[],created=new Set();
 for(const p of stops)if(['Clare','Limerick','Kerry','Cork'].includes(p.county))places.set(p.passport||p.name,p);
 function at(id,draw,open=24){
  const p=places.get(id);if(!p)return;
  created.add(id);p.open=Math.max(open,p.open||0);
  function art(fn,x=-23,y=-.26,yaw=.72,scale=1,d=0,sea=false){
   const f=frame(p.s+d),pos=f.at(x);
   pos.y=(sea?-4:f.pos.y)+y;
   let model=cache.get(fn);
   if(!model){
    model=group();fn(model);batch(model);cache.set(fn,model)
   }
   const a=stamp(root,model,pos,f.yaw+yaw,scale,abs(x)>34||p.kind==='signature'?352:253);
   a.name=p.name;
   if((x<-14||fn===V.norman)&&!sea&&fn!==D.green&&fn!==D.cahergall&&model.data.sphere.radius<30){
    model.base??=batch(D.footing(model,p.kind==='town'));
    stamp(a,model.base,vec(),0,1,a.range)
   }
   return a
  }
  function live(g,tick){g.moving=true;updates.push({s:p.s,tick})}
  function boat(x=39,d=6,fn=V.yacht,r=1.23,yaw=.91){
   p.waterFrom=14;
   const b=art(fn,x,.11,yaw,r,d,true);
   live(b,t=>{b.position.y=-3.85+.22*cos(1.81*t+d);b.rotation.z=.068*sin(t*1.6+p.s)})
  }
  function surfLine(parent,spots){
   const g=group(parent,0,(-4-parent.position.y)/parent.scale.y,0);
   for(const s of spots)D.breakers(g,...s);
   batch(g);g.range=250
  }
  function island(fn,x=38,h=3,r=1,w=14,l=12,d=5,yaw=-.67){
   p.waterFrom=13;
   const g=art(a=>{C.reef(a,0,0,0,w,44,l);fn(a)},x,h,yaw,r,d);
   surfLine(g,[[0,0,w*1.32,l*1.32]]);
   // Irish Lights publishes four white flashes per 20 seconds at Loop
   // Head and two per 10 at Old Head. Keep the lit glass between flashes.
   if(id===116||id===188){
    const lamp=group(g,0,id===116?22.2:29.2);
    ball(lamp,0xfffce1,0,0,0,2.69,1.61,2.69,-1,10);
    for(let i=0;i<4;i++)box(lamp,0xfffdec,0,0,0,8.16,.31,.32,0,-1).rotation.y=i*.79;
    batch(lamp);
    live(lamp,t=>{
     const u=t%(id===116?20:10),pulse=u<(id===116?12:6)?Math.max(0,1-((u%3)-.36)**2*5):0;
     lamp.scale.setScalar(.17+.98*pulse)
    })
   }
   return g
  }
  draw({p,art,live,boat,island,surfLine})
 }
 const scene={at,places,created};
 clare(scene);kerry(scene);cork(scene);villages(scene);
 for(const id of [109,116,135,146,148,158,170,173,177,185,188])at(id,({p,art,live})=>{
  const f=frame(p.s-11);
  for(let i=0;i<4;i++){
   const bird=art(D.gannet,0,18,0,.57+.16*i);
   live(bird,t=>{
    const a=t*.53+1.94*i+p.s;
    bird.position.copy(f.at(25+23*sin(a))).addScaledVector(f.dir,18*cos(a));
    bird.position.y=f.pos.y+13+3*sin(a*2)+i*2;
    bird.rotation.set(.061*cos(a*2),f.yaw+Math.PI/2-a,.28+.13*cos(a*3),'YXZ')
   })
  }
 });
 return (t,q)=>{for(const {s,tick} of updates)if(abs(q.s-s)<410)tick(t,q)}
}
const blueSails=g=>V.yacht(g,blue),sunSails=g=>V.yacht(g,gold),carFerry=g=>V.ferry(g,true);
function pier({art,boat},large=false){
 art(g=>C.quay(g,17,8),22,-1.18,0,1,7);
 boat(45,-4,large?carFerry:V.ferry,large?1.47:1.24,1.04)
}
function dolphins({p,art,live}){
 p.waterFrom=12;
 for(let i=0;i<3;i++){
  const d=art(V.dolphin,27+i*9,0,1.18,1.16,i*6,true);
  live(d,t=>{
   const u=sin(t*2.52+i*.92);
   d.position.y=-3.93+3.57*u;d.rotation.x=-.81*cos(t*2.52+i*.92)
  })
 }
}
function clare({at}){
 for(const id of [104,106,110])at(id,({art})=>art(D.burren,-31,-.11,.05,1.12,13));
 at('The Burren',({art})=>art(g=>{D.burren(g);V.dolmen(g)},-31,.18,.08,1.24,8));
 at(105,({art,boat})=>{boat();boat(58,-8,blueSails);art(g=>C.quay(g,19,6),21,-1.1,0)});
 at('Black Head',({island})=>island(C.light,33,0,.72,18));
 at(108,scene=>{pier(scene);scene.art(g=>V.keep(g,0,0,0,15,3.9,ash,true),-26)});
 at(109,({art,p,surfLine})=>{
  p.waterFrom=12;art(C.obrien,-24,-.26,.96,1.01,13);
  surfLine(art(D.cliffs,32,-6,.14,.96,48),[[-7,22,8,9],[22,0,44,20]])
 },48);
 at(113,({art})=>art(D.green,-23,-.24,.8,1.14));
 at(114,({p,art})=>{p.waterFrom=13;art(D.cliffs,61,-3,.07,.76,-6)});
 at(115,({p,art})=>{p.waterFrom=12;art(C.pierArch,40,-5,-.57,1.09,-4)});
 at(116,({island})=>island(C.light,39,1,1.02,20,13,17,.08),40);
 at(117,scene=>{dolphins(scene);scene.art(D.castle,-19)});
 at(118,({boat})=>{boat(36,-12,blueSails);boat();boat(54,17,sunSails)});
 at(119,({art})=>art(g=>C.quay(g,18,8),21,-.92,0));
 at(120,({island})=>island(g=>V.abbey(g,true),46,0,1.11,23,17));
 at(121,a=>pier(a,true));
 at('Clarecastle',({art})=>art(D.castle,-22));
 at('Bunratty Castle',({art})=>art(D.bunratty,-29,-.67,.72,1.24));
 at('Limerick',({art})=>{
  art(V.norman,31,-.4,-.56,1.18,4);
  art(V.cathedral,-32,-.4,.87,1.11,19);
  art(V.georgian,-30,-.3,1.34,1.12,-19);
  art(V.georgian,30,-.42,-1.47,1.04,-34)
 },44);
 at('Askeaton',({art})=>art(V.abbey,-29,-.34,1.1,1.23));
 at(122,({art,live,p})=>{
  const plane=art(V.clipper,0,22,1.03,1.13,23),f=frame(p.s+23);
  live(plane,t=>{
   const a=t*.44;
   plane.position.copy(f.at(61*sin(a)));plane.position.y=f.pos.y+20+3*sin(a*2);
   plane.rotation.z=.12*cos(a);plane.rotation.y=f.yaw+1.09*Math.tanh(4*cos(a))
  })
 });
 at('Glin',({art})=>art(g=>V.countryHouse(g,true),-31,-.2,1.17));
}
function kerry({at}){
 at(123,a=>pier(a,true));
 at(124,({island})=>island(g=>V.keep(g,0,0,0,20,5.9,0x946351,true),31,-1,1.21,11,11));
 at(126,({island,art})=>{island(D.henge,27,2,1.13,9,8);art(D.green,-23)});
 at(129,({boat})=>{boat(44,-7);boat(67,8,blueSails)});
 at(130,({island})=>island(C.light,39,0,.96,18));
 at('Blennerville',({island,live})=>{
  const mill=island(D.blennerville,39,.6,1.04,18,12,17,-.58);
  const sails=group(mill,0,17.3,6.35);D.sails(sails);batch(sails);
  live(sails,t=>sails.rotation.z=t*.85)
 });
 at(132,({art})=>art(D.burren,-25,-.2,.31,.89));
 at(133,({art})=>{for(let k of [-1,1])art(g=>C.reef(g,0,19,0,17,44,17,0x718536,undefined,3+k),k*39,-1,.3,1.17)});
 at(134,({art})=>{
  art(g=>{C.hut(g,-5,.1,0);C.hut(g,1,.1,-4);C.hut(g,3,.1,2)},-21,-.27,.74,1.24);
  art(g=>{box(g,white,0,4.5,0,1.06,11,.91);box(g,white,0,7.32,0,6.13,1.07,.9);box(g,ash,0,.46,0,4.21,2.61,3.1)},14,-.47,-.6)
 });
 at(135,({art})=>art(g=>C.reef(g,0,19,0,30,22,18),93,0,-.19,1,6,true));
 at(136,({art,boat})=>{
  art(dunquin,34,3,-.94,1,0);boat(60,-16,V.ferry)
 });
 at(137,({art,p})=>{p.waterFrom=13;art(blasket,53,0,-.31,.88,24,true)},34);
 at(138,({art})=>art(blasketCentre,-30,-.4,.71,1.04));
 at('Ballyferriter',({art})=>art(D.oratory,-24,-.2,.47,1.32,8));
 at(139,scene=>{dolphins(scene);scene.boat(61,9,V.ferry)});
 at('Killorglin',({art})=>art(puck,-18,-.48,.84,1.37));
 at(142,({art})=>art(g=>C.reef(g,0,32,0,22,44,20),-42,0,.75));
 at('Cahersiveen',({art})=>art(D.cahergall,-30,-.47,.46,1.32,10));
 at('Valentia Island',({island})=>island(C.light,47,-1,1.04,19));
 at(143,({island})=>island(C.tower,31,1,1.22,12,10));
 at(144,({art})=>art(g=>C.reef(g,0,36,0,19,44,21,0x647938),-43));
 at(145,({boat,art})=>{boat(39,-6,V.ferry);art(g=>V.village(g,3,'PORTMAGEE'),-27,-.2,1.18,1.28)});
 at(146,({art,p,surfLine})=>{
  p.waterFrom=12;
  const island=art(C.skellig,55,0,-.29,.94,50,true);
  surfLine(island,[[0,0,50,22]])
 },45);
 at(147,({art})=>art(D.cliffs,53,-6,.52,.85,43));
 at('Skelligs View',({art})=>art(C.littleSkellig,114,0,-.34,1.33,8,true));
 at(148,({art})=>art(g=>C.reef(g,0,28,0,14,39,15),-36));
 at(149,({boat})=>boat(45,4,V.ferry,1.45));
 at(150,({island})=>island(D.castle,30,-1,1.22,10,8));
 at('Waterville',({art})=>art(chaplin,-17,-.44,.59,1.52));
 at(151,({art})=>art(g=>C.reef(g,0,25,0,21,38,21,0x738034),-47));
 at(152,pier);
 at(153,({art})=>art(V.countryHouse,-32,-.1,1.11,1.27));
 at('Kenmare',({art})=>art(D.stoneCircle,-25,-.43,.66,1.38));
 at(154,({boat})=>{boat(45,-8,sunSails);boat(68,15,blueSails)})
}
function cork({at}){
 at('Ardgroom',({art})=>art(D.stoneCircle,-24,-.12,-.33,1.33));
 at(155,({boat})=>boat(49,12,V.yacht,1.41));
 at(156,({art})=>art(D.mine,-27,-.2,.36,1.16));
 at('Allihies',({art})=>art(g=>V.village(g,4,'COPPER MINE'),-26,-.4,1.12,1.26));
 at(157,({art})=>art(D.grove,-26));
 at(158,({art,live,p,surfLine})=>{
  p.waterFrom=13;
  const cable=art(C.dursey,48,-1,-.43,.83,51),car=group(cable);
  surfLine(cable,[[-33,0,15,15],[33,0,21,16]]);
  C.cabin(car);batch(car);
  live(car,t=>{const x=19*sin(t*.61);car.position.set(x,17+4*(x/33)**2,0)})
 },44);
 at(159,({boat})=>boat(55,5,blueSails));
 at(160,({boat,art})=>{boat(46,-5,V.ferry);art(g=>V.village(g,6,'FISH MARKET'),-25,-.22,1.18,1.28)});
 at(161,pier);
 at(162,({island})=>island(D.martello,38,.61,1.2,16));
 at(163,({island})=>island(D.grove,54,-3,1.32,18));
 at(164,({art,boat})=>{art(D.grove,-26,-.11,.44,1.31);boat(43,-9,V.ferry)});
 at(165,({art})=>art(D.grove,-25,-.18,-.18,1.28));
 at(166,({island})=>island(D.italian,43,.33,1.36,18,13));
 at(167,({boat,art})=>{art(g=>V.countryHouse(g,true),-34,-.2,1.28,1.22,-5);boat(40,6,sunSails)});
 at(168,({island})=>island(D.martello,49,-2,1.13,18));
 at(169,({art})=>art(D.grove,-26,-.13,.24,1.14,6));
 at(170,({island})=>island(C.light,32,-1,.76,20));
 at(171,({art})=>art(V.dolmen,-19,-.32,.4,1.05));
 at(172,({art})=>{art(D.hawser,31,.44,0,1.61,0,true);art(V.surf,-17,-.44,.76)});
 at(173,({art,p,surfLine})=>{
  p.waterFrom=12;
  surfLine(art(C.mizen,45,10,.14,.95,52),[[-24,0,14,18],[28,0,22,18]]);
  surfLine(art(C.fastnet,116,0,-.4,.88,62,true),[[0,0,26,13]])
 },42);
 at(174,({boat})=>{boat(39,5,blueSails);boat(57,-11,V.yacht);boat(63,18,sunSails)});
 at(175,pier);
 at(176,({island})=>island(g=>C.cottage(g,0,0,white),47,-2,1.34,20));
 at(177,({island})=>island(C.tower,44,4,1.14,13));
 at('Ballydehob',({art})=>art(viaduct,-24,-1,1.44,1.12));
 at(178,({island})=>island(V.abbey,44,-1,1,19));
 at(179,({island})=>island(g=>{C.cottage(g,-5,1,white);C.cottage(g,4,-1,white,blue)},41,-1,1.16,18));
 at(180,pier);
 at(181,({island,boat})=>{island(C.beacon,33,1.1,1.26,12);boat(65,11,V.ferry)});
 at(182,({island})=>island(D.grove));
 at(183,({island,art})=>{island(D.grove,54,-3,1.49,15);art(D.grove,-28,-.24,.5,1.46)});
 at(184,({island})=>island(C.tower,39,.23,1.06));
 at('Glandore',({boat})=>{boat();boat(51,-8,sunSails)});
 at(185,({island})=>island(C.light,42,2,1.13,20));
 at(187,({art})=>art(V.abbey,-30,-.16,.97,1.41),31);
 at('Courtmacsherry',({boat})=>boat(42,-3,blueSails,1.31));
 at(188,({island,art})=>{
  art(g=>C.tower(g,'kinsale'),-21,-.12,.76,1.16,-11);
  island(g=>C.light(g,true),40,2,1.03,19,12,21)
 },37);
 at('Kinsale',({art,boat,live})=>{
  art(V.promenade,16.7,.11,0,1,36);
  art(V.promenade,-16.7,.11,Math.PI,1,36);
  const bodies=Array.from({length:5},(_,i)=>g=>V.spectator(g,i));
  const arms=bodies.map((_,i)=>{
   const a=group();V.cheer(a,i);return batch(a)
  });
  for(const side of [-1,1])for(let j=0;j<16;j++){
   const i=(j*3+side+2)%5;
   const offset=[2.3,4.4,6.21,8.18,10.61,13.04,15.28,18.75,22,24.4,27.4,32,35,38,43.1,49][j];
   const person=art(bodies[i],side*(11.22+.54*cos(j*2)),.11,-side*(1.56+.38*sin(j)),1.02+.17*cos(j*1.47),offset);
   const arm=stamp(person,arms[i],vec(.59,1.57,.07),0,1,116);
   live(arm,t=>arm.rotation.z=-.21+.55*sin(t*(4.2+.33*i)+j+side))
  }
  art(g=>V.village(g,5,'SEAFOOD'),-25,-.14,1.54,1.27,65);
  boat(33,41,V.yacht,1.44,1.34);
  boat(45,60,blueSails,1.32,.68);
  art(g=>V.village(g,4,'FISH AND CHIPS'),-27,-.3,1.51,1.25,-48);
  art(g=>V.village(g,0,'HARBOUR CAFE'),-24,-.34,1.42,1.31,29);
  art(V.charlesFort,49,0,-.63,1.3,85,true);
  art(g=>{V.village(g,2,'KINSALE');D.bunting(group(g,0,0,6.1))},-26,-.06,1.21,1.39,-8);
  boat(42,-26,blueSails);boat(61,5,V.yacht);boat(37,12,sunSails)
 },40)
}
function villages({at,places,created}){
 let k=0;
 for(const [id,p] of places){
  if(created.has(id))continue;
  if([107,111,112,125,127,128,131,140,141,186].includes(id)){
   at(id,({art,boat})=>{art(id%2?V.surf:V.beach,-19,-.2,.82,1.22,6);if(id%2===1)boat(57,7,blueSails)});
  }else if(p.kind==='town'){
   const n=k++;
   at(id,({art})=>art(g=>V.village(g,n,n%2?'':p.name.toUpperCase()),-25,-.44,1.28,1.28,4))
  }
 }
}
// Great Blasket's grass ridge above the abandoned stone cottages.
// https://www.blasket.ie/ and https://www.discoverireland.ie/kerry/great-blasket-island
function blasket(g){
 C.reef(g,0,5,0,36,9,20);
 ball(g,0x719338,5,3.96,-8,30,19,14,0,12);
 ball(g,0x7a9f3a,-16,4.42,-4,17,12,14,0,9);
 for(let i=-2;i<=2;i++){
  const x=i*9.21,z=9.2+sin(i)*1.78;
  if(i===0||i===-2)C.cottage(group(g,x,5,z),0,0,white);
  else{
   for(const k of [-1,1]){
    box(g,ash,x,6,z+k*2.34,7.84,2.41,.44);
    box(g,ash,x+k*3.81,6.34,z,.42,3,5.01);
    faces(g,ash,[[x+k*3.81,7.8,z+2.52],[x+k*3.81,10.21,z],[x+k*3.81,7.8,z-2.52]],[0,1,2])
   }
  }
 }
 C.reef(g,-12,.45,15,20,4,7,0xf8dea2)
}
function blasketCentre(g){
 for(let i=-2;i<3;i++){
  const x=i*5.7,h=5+.64*i;
  box(g,white,x,h*.5-1,0,5.74,h+2,12);
  box(g,0x256c80,x,h*.73,6,5.51,2,.33);
  box(g,ash,x,h+.32,0,5.71,.57,12.81).rotation.z=.11
 }
 cyl(g,0xc0a989,8,3,5,5,10,5,16);
 cyl(g,0x343946,8,8.42,5,5.1,.8,5.11,16)
}
function dunquin(g){
 C.reef(g,0,0,-6,19,15,11);
 let last=[-13,0,2];
 for(let i=1;i<35;i++){
  const a=[-12*cos(i*.25),-i*.24,2+i*.34];
  const [x,y,z]=last;
  box(g,0x796a58,x,y-7.8,z,4.66,16,3.81);
  rod(g,0xc7b493,last,a,1.49,.04,6);
  rod(g,white,[last[0],last[1]+.8,last[2]+1.3],[a[0],a[1]+.8,a[2]+1.3],.28,.05,6);
  last=a
 }
}
function puck(g){
 const bronze=0x524739;
 box(g,ash,0,.38,0,5.72,2.15,3.4);
 for(const k of [-1,1])for(const j of [-1,1])rod(g,bronze,[k*1.41,1.34,j*.67],[k*1.31,3.67,j*.57],.24);
 ball(g,bronze,0,3.6,0,2.26,.84,1.03);
 rod(g,bronze,[1.41,3.56,0],[2.03,5.14,0],.79);
 ball(g,bronze,2.36,5.2,0,1.06,.71,.58);
 for(let k of [-1,1]){
  rod(g,bronze,[2.16,5.63,k*.21],[1.25,6.96,k*.62],.21);
  rod(g,bronze,[1.25,6.96,k*.62],[.11,6.66,k*.67],.16)
 }
}
function chaplin(g){
 const bronze=0x47554e;
 box(g,ash,0,.36,0,3.9,2.21,3.21);
 for(let k of [-1,1]){
  rod(g,bronze,[k*.63,1.56,0],[k*.46,4.22,0],.53);
  ball(g,bronze,k*.79,1.7,.3,.79,.32,.58);
  rod(g,bronze,[k*1.26,3.65,.59],[k*.81,5.41,0],.34)
 }
 ball(g,bronze,0,4.65,0,1.09,1.73,.86);
 ball(g,bronze,0,6.59,0,.83,.98,.82);
 cyl(g,bronze,0,7.16,0,1.14,.18,1.14);
 ball(g,bronze,0,7.19,0,.81,.74,.81);
 box(g,0x20211e,0,6.33,.79,.44,.23,.17);
 rod(g,bronze,[1.53,1.46,.81],[1.26,3.83,.67],.1)
}
function viaduct(g){
 for(let i=0;i<12;i++){
  const x=i*3.45-19;
  box(g,ash,x,2.38,0,.99,8,4);
  for(let k of [-1,1])box(g,ash,x+k*.76,6.13,0,2.21,.91,4.04).rotation.z=k*.85
 }
 box(g,ash,0,7.09,0,41.05,1.52,4.34);
 box(g,0xc4b595,0,7.91,0,41.12,.34,4.37)
}
