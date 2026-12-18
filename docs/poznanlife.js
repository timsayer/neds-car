// Local landmarks beside the long approaches. Broad parks, platforms and
// stadia are shortened more than their façades to fit our street projection.
// https://posir.poznan.pl/obiekty/malta/tor-regatowy-malta
// https://zzmpoznan.pl/mim/wortals/zzm/news,9860/para-w-buch,267251.html
// https://poznanfilmcommission.pl/lokacja/arena/
// https://visitpoznan.pl/en/plant-based-cuisine
// https://amu.edu.pl/uniwersytet/o-uam/ogrod-botaniczny-i-palace
import {PI,TAU,group,quad,box,cyl,ball,rod,batch} from './render.js';
import {lettering} from './londonstreet.js';
import {along,frame} from './track.js';
const ivory=0xfff8dc,blue=0x115cb7,red=0xc41c37,glass=0x316e86,ink=0x24364a,
 wood=0x995533,green=0x42924c,gold=0xffb522,both=[-1,1];
function regatta(p){
 // Judges' tower, overhanging glazed cabins, pennants and stepped seats.
 box(p,ivory,0,11,0,11,22,12);
 for(let i=0;i<3;i++){
  box(p,glass,0,11.2+i*5,1,16+i*2,4.1,16);
  box(p,ivory,0,13.55+i*5,1,18+i*2,1.05,18);
  for(let j=-3;j<=3;j++)box(p,ivory,j*2.29,11.2+i*5,9.1,.31,4,.36)
 }
 lettering(p,'MALTA',0,25,8.85,22,4,blue,ivory);
 for(const k of both){
  for(let row=0;row<5;row++){
   box(p,ivory,k*27,1+row*.9,8-row*2.45,31,2+row*1.8,2.55);
   for(let i=0;i<11;i++)box(p,(row+i)%4?blue:ivory,k*(13+i*2.75),2.6+row*1.8,7.5-row*2.45,2.41,1.44,1.6)
  }
  box(p,ivory,k*27,15.6,1,33,1.12,19).rotation.x=-.17;
  for(const i of [14,30,40])rod(p,blue,[k*i,6,-4],[k*i,15,-4],.38);
  for(let i=0;i<4;i++){
   const x=k*(14+7.5*i);
   cyl(p,ink,x,19,0,.16,11,.14,5);
   box(p,ivory,x+2.52,23.9,0,5,1.28,.1);box(p,red,x+2.52,22.62,0,5,1.28,.1)
  }
 }
}
function railway(p){
 // Narrow gauge industrial train in the open-air railway display at Rataje.
 box(p,0x709a42,0,.06,0,99,.68,37);
 for(let i=-19;i<=19;i++)box(p,wood,i*2.34,.51,0,1.03,.59,6.4);
 for(const k of both)box(p,ink,0,.89,k*2,89,.37,.46);
 for(let i=0;i<3;i++){
  const g=group(p,-24+i*23,0,0);
  box(g,ink,0,4,0,22,1.18,5.4);
  for(const k of both)for(const x of [-7,7]){
   cyl(g,ink,x,2.35,k*2.1,1.57,.88,1.57,10).rotation.x=PI/2;
   cyl(g,red,x,2.35,k*2.65,1.18,.33,1.18,10).rotation.x=PI/2
  }
  if(i<2){
   box(g,i?0x6b5a42:0xa74f29,0,6.64,0,21,4.62,6.11);
   for(let x=-9;x<=9;x+=3)box(g,ink,x,6.64,3.13,.31,4.75,.21)
  }else{
   box(g,red,0,4.67,0,22.5,.51,5.71);
   box(g,0x215a4e,-6,8.26,0,7,7.8,6.1);box(g,ink,-6,12.41,0,8,.7,7.21);
   box(g,glass,-6,9.32,3.17,4.64,3.44,.33);
   cyl(g,ink,3.74,7,0,2.32,13,2.32,14).rotation.z=PI/2;
   cyl(g,ink,8,10,0,.89,3.86,1.29,9);
   for(let j=0;j<4;j++)cyl(g,0x61686a,-1+j*3,7,0,2.38,.28,2.38,10).rotation.z=PI/2;
   box(g,red,3.75,6,2.31,12,.45,.33)
  }
 }
 for(const k of both)box(p,ink,k*15,6,10,.52,12,.58);
 lettering(p,'PARK RATAJE',0,10.56,10.47,34,4.47,0x126a48,ivory)
}
function arena(p){
 // The Arena roof is a shallow circular saucer on a ring of inclined piers.
 cyl(p,glass,0,8,0,40,16,44,36);
 cyl(p,ivory,0,16,0,48,2,48,36);
 cyl(p,0xb6ab85,0,20.5,0,48,7,36,36);
 cyl(p,0xd4c9ab,0,25,0,36,2,11,36);
 cyl(p,ink,0,26.16,0,10,.52,10,24);
 for(let i=0;i<32;i++){
  const g=group(p);g.rotation.y=i*TAU/32;
  rod(g,ivory,[0,0,49],[0,16,43],1.26,.04,5);
  rod(g,ivory,[0,16,47],[0,24,36],.39,.04,5);
  rod(g,ivory,[0,24,36],[0,26,12],.28,.04,5);
  if(!(i%8)){
   box(g,ivory,0,8,46,25,1,14);
   lettering(g,'ARENA',0,11,49,26,5,ink,ivory)
  }
 }
}
function palmHouse(p){
 for(let i=-2;i<=2;i++){
  const x=i*18,h=20-Math.abs(i)*4;
  box(p,glass,x,h*.5,0,17.94,h,34);
  for(const k of both){
   box(p,0x75bbb8,x+4.5*k,h+3.55,0,11.59,.57,34).rotation.z=-k*.69;
   for(let j=-4;j<=4;j++)rod(p,ivory,[x+k*9,h,j*4.21],[x,h+7.38,j*4.21],.22,.03,5)
  }
  for(let j=-3;j<=3;j++){
   const u=x+j*2.92,H=h+7.38-Math.abs(j)*2.4;
   box(p,0x62a6a4,u,H/2,17.14,2.93,H,.24);
   box(p,ivory,u,H/2,17.54,.37,H,.3)
  }
  for(let j=2;j<=h;j+=4)box(p,ivory,x,j,17.56,18,.3,.26);
  box(p,ivory,x,1,17.61,18,2,.9);
  if(!i)lettering(p,'PALMIARNIA',0,9,18.23,29,4.54,0x11674e,ivory)
 }
 for(const k of both){
  cyl(p,wood,k*28,5,23,.63,10,.52,7);
  for(let j=0;j<8;j++){
   const g=group(p,k*28,10,23);g.rotation.y=TAU*j/8;
   ball(g,j%2?green:0x6d9d32,0,.29,3.38,1.91,1.09,5,.04,6).rotation.x=.33
  }
 }
}
function garden(p){
 // Floral beds, clipped edges and the dancer in a skirt of water.
 for(let i=0;i<16;i++){
  const g=group(p);g.rotation.y=i*TAU/16;
  box(g,0x4a852d,0,.72,20,6.4,1.48,12);
  for(let j=0;j<6;j++)ball(g,[red,0xff779b,ivory,gold][i%4],j%2?1.52:-1.52,1.9,15+j*1.9,1.77,1.5,1.93,-1,6)
 }
 cyl(p,ivory,0,.77,0,13,1.84,13.32,24);
 cyl(p,0x459ad0,0,1.8,0,12.21,.14,12.22,24);
 const bronze=0x2e7461;
 cyl(p,bronze,0,7,0,.92,11,.53,8);
 ball(p,bronze,0,13,0,1.65,3.34,1.31,.02,8);
 ball(p,bronze,0,17,0,1.4,1.64,1.4,.02,8);
 for(const k of both)rod(p,bronze,[0,14,0],[k*7,14+k*3,0],.52);
 cyl(p,bronze,0,10.5,0,4.35,1.03,1.45,16);
 for(let i=0;i<24;i++){
  const g=group(p);g.rotation.y=i*TAU/24;
  for(let j=0;j<5;j++){
   const at=x=>[0,10.59-x*x*.345,3.17+x*1.43];
   rod(g,i%2?0x84d7f7:0xc8faff,at(j),at(j+1),.19,-1,5)
  }
 }
}
function cycling(city,start){
 // Riders are on the wide river promenade, with articulated legs and
 // knees driven by their pedals. Keep them outside both visitor islands.
 for(let j=0;j<3;j++){
  const rider=group(city.root),p=group(rider),paint=[red,blue,gold][j];
  rider.name='Wartostrada';rider.moving=true;rider.scale.setScalar(1.6);
  for(const z of [-.71,.71]){
   cyl(p,ink,0,.44,z,.42,.095,.42,12).rotation.z=PI/2;
   cyl(p,ivory,0,.44,z,.35,.11,.35,12).rotation.z=PI/2;
   rod(p,paint,[0,.44,z],[0,.95,.12],.067);
   rod(p,paint,[0,.44,z],[0,.42,0],.055)
  }
  rod(p,ink,[0,.44,-.71],[0,1.16,-.52],.05);
  rod(p,paint,[0,.97,.19],[0,1.47,-.27],.24);
  ball(p,0xad6644,0,1.78,-.37,.21,.24,.21,0,7);
  ball(p,paint,0,1.91,-.42,.25,.18,.31,0,7);
  const legs=[];
  for(const k of both){
   rod(p,0xad6644,[k*.2,1.54,-.25],[k*.24,1.16,-.53],.068);
   const a=group(rider,k*.14,.98,.15),b=group(null,0,-.4,0);
   rod(b,0xad6644,[0,0,0],[0,-.42,0],.076);
   box(b,ink,0,-.42,-.06,.18,.16,.34);batch(b);b.moving=true;
   rod(a,ink,[0,0,0],[0,-.4,0],.1);
   // Batch the upper leg independently of the lower hinge.
   batch(a);a.add(b);a.moving=true;legs.push({a,b,k})
  }
  batch(p);p.range=172;
  city.events.push((t,q)=>{
   if(!q)return;
   const u=(t*6.7+j*34)%124,s=start+u;
   rider.visible=u>2&&u<122&&Math.abs(q.s-s)<132;
   if(!rider.visible)return;
   const f=frame(s);
   rider.position.copy(f.at(-12.66-.45*(j%2),.256));rider.rotation.y=f.yaw;
   for(const {a,b,k} of legs){
    const z=-.11+.17*k*Math.sin(t*7.2),y=.56+.17*k*Math.cos(t*7.2);
    const knee=Math.acos(Math.min(1,(y*y+z*z-.3364)/.336));
    a.rotation.x=Math.atan2(-z,y)+knee*.5;
    b.rotation.x=-knee
   }
  })
 }
}
export function poznanLife(city){
 const stop=name=>city.data.stops.find(v=>v.name===name).s;
 const stand=(name,s,side,build,scale=1)=>{
  const f=frame(s),[a,b]=city.geo(f.at(side));
  const heading=180-(f.yaw-Math.sign(side)*PI/2)*180/PI;
  return city.landmark(name,a,b,heading,44,p=>{
   const g=group(p);g.scale.setScalar(scale);build(g)
  })
 };
 stand('Tor Regatowy Malta',stop('Tor regatowy')-8,-23,regatta,1.21);
 stand('Skansen Kolejki Parkowej',stop('Żegrze')+59,24,railway,1.21);
 stand('Palmiarnia Poznańska',stop('Śniadeckich')+15,-28,palmHouse);
 stand('Hala Arena',stop('Rondo Jeziorańskiego')-36,-37,arena);
 const fountain=stand('Ogród Botaniczny UAM',stop('Ogrody')+11,26,garden,1.35);
 const streams=group(city.root,...fountain.position.toArray());streams.moving=true;
 for(let i=0;i<18;i++){
  const a=TAU*i/18;
  ball(streams,ivory,4.97*Math.cos(a),1.51+.38*Math.sin(5*a),4.97*Math.sin(a),.12,.31,.13,-1,5)
 }
 batch(streams);streams.range=137;
 city.events.push(t=>{streams.rotation.y=t*.4;streams.position.y=.19*Math.sin(t*7)});
 const training=stand('Boisko przy Bułgarskiej',stop('Bułgarska')+74,-30,pitch,1.55);
 football(city,training);
 stand('Rogale świętomarcińskie',stop('Królowej Jadwigi')-22,19,croissants,1.29);
 stand('Rogale na Jeżycach',stop('Poznańska')+19,-19,croissants,1.29);
 cycling(city,stop('Rondo Rataje')+48)
}

// https://www.lechpoznan.pl/pl/news,2,zakonczono-modernizacje-obiektow-przy-bulgarskiej,43190.html
// https://www.posir.poznan.pl/obiekty/golecin/stadion-lekkoatletyczny
// https://visitpoznan.pl/en/poznan-croissant-museum
function pitch(g){
 for(let j=-5;j<=5;j++)box(g,j%2?0x408d42:0x54a532,j*8,.12,0,8,.38,47);
 for(const k of both){
  box(g,ivory,k*42,.36,0,.37,.1,44);
  box(g,ivory,0,.36,22*k,84,.1,.36);
  box(g,ivory,k*30,.36,0,.37,.1,28);
  box(g,ivory,k*42,6.3,0,.45,.55,18);
  for(const l of both){
   box(g,ivory,k*36,.36,l*14,12,.1,.37);
   box(g,ivory,k*42,3.31,l*9,.41,6,.41);
   cyl(g,steelGrey,k*42,15,l*24,.33,30,.21,5);
   box(g,ink,k*42,30,l*24,8,4,.76);
   for(let i=-1;i<=1;i++)ball(g,ivory,k*42+i*2.51,30,l*24,.94,.94,.87,-1,6)
  }
 }
 box(g,ivory,0,.38,0,.34,.12,44);
 for(let j=0;j<24;j++){
  const v=i=>[8*Math.sin(TAU*i/24),.42,8*Math.cos(TAU*i/24)];
  rod(g,ivory,v(j),v(j+1),.16,.02,4)
 }
 for(let i=-1;i<=1;i+=2){
  const player=group(g,19*i,.48,0);
  box(player,ivory,0,2.7,0,2.16,1.18,1.38);
  box(player,blue,0,4.66,0,2.49,3.11,1.39);
  ball(player,i<0?0xba6b45:0xf8bd84,0,7.03,0,1.02,1.22,1.04,.01,7);
  ball(player,ink,0,7.96,0,1.14,.71,1.06,.06,7);
  for(const k of both){
   rod(player,ivory,[.58*k,2,0],[1.04*k,.11,0],.44);
   rod(player,blue,[1.28*k,5.52,0],[2.5*k,4.3,0],.51);
   ball(player,0xe8ad74,2.8*k,3.99,0,.48,.49,.47,.03,6)
  }
 }
}
const steelGrey=0x486574;
function football(city,p){
 const pass=group(p);pass.moving=true;
 const ballRoot=group(pass);ballRoot.scale.setScalar(1.55);ball(ballRoot,ivory,0,0,0,1.83,1.83,1.83,.04,9);
 for(const k of both)for(const i of [0,1,2]){
  const centre=[0,0,0];centre[i]=k*1.46;
  ball(ballRoot,ink,...centre,.56,.56,.56,.02,5)
 }
 batch(ballRoot);ballRoot.range=181;ballRoot.moving=true;
 city.events.push(t=>{
  const u=(t*.77)%2,v=u%1;
  pass.position.set(1.55*17.5*(1-2*Math.abs(u-1)),1.55*(2.12+22*v*(1-v)),0);
  ballRoot.rotation.z=t*4.77
 })
}
function croissants(g){
 box(g,wood,0,2,0,29,4.8,10);
 for(const k of both)box(g,wood,k*14.2,8,0,.56,16,.56);
 for(let i=-5;i<=5;i++)box(g,i%2?ivory:blue,i*2.82,13,0,2.85,.45,13).rotation.x=.25;
 lettering(g,'ROGALE',0,10.44,6.64,22,4.66,blue,ivory);
 for(let i=-4;i<=4;i++){
  const a=i*.31,d=3.08-.41*Math.abs(i);
  ball(g,i%2?0xdb8632:0xe9ab47,8*Math.sin(a),12+7*Math.cos(a),1,d,1.2*d,2.72,.04,8);
  ball(g,ivory,8*Math.sin(a),12.22+7*Math.cos(a),3.41,.82,.93,.64,.04,5);
  ball(g,0xbe762e,i*2.96,5,1,1.42,.96,1.31,.04,6)
 }
}
