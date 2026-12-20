import {group,batch,box,ball,cyl,rod,shade,PI} from './render.js';
import {along,frame,separation} from './track.js';
import {stamp} from './ribbons.js';
import {lettering,londonProp} from './londonstreet.js';

const both=[-1,1],blue=0x173859,red=0xe84633,ivory=0xfff4dd,lemon=0xffdf28,rubber=0x202332;
const people=[];
function parts(k){
 if(people[k])return people[k];
 const police=k===6,c=[0xff9242,0x3863a2,0x1f928a,0xe75972,0xf5efdb,0xbd3527,blue][k];
 const skin=[0x995843,0xb67344,0xeda176,0x783d27,0xe29662,0xf9b57b,0xc4845d][k];
 const hair=[0x462012,0x272233,0xd98f43,0x342520,0x5e3217,0xb84e28,rubber][k];
 const body=group(null),leg=group(null),arm=group(null),trouser=k%2?0x22335a:0x263041;
 box(body,c,0,1.12,0,.55,.73,.39);
 ball(body,skin,0,1.73,0,.309,.327,.29,.004,7);
 ball(body,hair,0,1.88,-.04,.329,.226,.301,0,7);
 for(const i of both){
  box(body,rubber,i*.124,1.725,.263,.084,.065,.043);
  if(!police)box(body,0x663525,.19*i,1.22,.207,.072,.51,.059)
 }
 if(!police){
  box(body,k%2?red:0x80472b,0,1.14,-.29,.49,.59,.27);
  if(k%3===1){
   box(body,rubber,0,1.25,.24,.37,.24,.15);
   cyl(body,0x7db3c9,0,1.25,.326,.098,.12,.098,9).rotation.x=PI/2
  }
 }else{
  box(body,lemon,0,1.13,0,.573,.35,.421);
  box(body,ivory,0,1.12,0,.58,.073,.425)
 }
 if(police||k%2===0){
  cyl(body,police?blue:0xe6b361,0,2,0,.317,.24,.264,9);
  cyl(body,police?rubber:0xfde487,0,1.918,.041,police?.368:.462,.047,police?.368:.462,10)
 }
 box(leg,trouser,0,-.35,0,.205,.75,.24);
 box(leg,k%3?rubber:ivory,0,-.747,.059,.207,.159,.365);
 box(arm,c,0,-.176,0,.185,.344,.254);
 box(arm,skin,0,-.495,0,.158,.321,.17);
 return people[k]=[batch(body),batch(leg),batch(arm)]
}
function walker(parent,x,z,k,rotation,scale){
 const [body,leg,arm]=parts(k);
 const g=group(parent,x,0,z);
 g.rotation.y=rotation;g.scale.setScalar(scale);
 const mesh=(p,x,y)=>{const obj=group(g,x,y,0);obj.data=p.data;obj.range=126;obj.moving=true;return obj};
 const torso=mesh(body,0,0),limbs=both.map(d=>[mesh(leg,d*.135,.836),mesh(arm,d*.36,1.345)]);
 return {g,walk(a,b=1){
  torso.position.y=Math.abs(Math.sin(a))*.057*b;
  for(let i=0;i<2;i++){
   const swing=Math.cos(a)*.48*both[i]*b;
   limbs[i][0].rotation.x=swing;
   limbs[i][1].rotation.x=-swing*.83
  }
 }}
}
function patrol(parent,uk,pl,id){
 const g=group(parent),p=group(g);
 const white=id===36?0x2980c3:pl?0xbfc8cf:0xf5f7fc,glass=0x233854;
 box(p,white,0,.76,0,2.56,.91,5.14,.12);
 box(p,glass,0,1.48,.1,2.23,.84,3.28,.14);
 box(p,white,0,1.92,.05,2.25,.15,3.23,.05);
 for(const i of both){
  box(p,white,i*1.122,1.52,.27,.094,.84,.12);
  for(let d of both){
   cyl(p,rubber,i*1.25,.5,d*1.59,.48,.28,.48,11).rotation.z=PI/2;
   cyl(p,0x95aaba,i*1.42,.5,d*1.59,.28,.058,.28,8).rotation.z=PI/2;
   box(p,red,i*.97,.94,2.58,.46,.31,.078)
  }
  for(let j=0;j<6;j++){
   box(p,j%2===0&&uk?lemon:0x224aba,i*1.287,1.081,-1.98+j*.798,.043,.262,.796);
   box(p,id===36||id===38?ivory:pl?lemon:uk?j%2===1?lemon:0x1854b0:red,i*1.288,.84,-1.98+j*.798,.043,.191,.796)
  }
  box(p,ivory,i*.842,.97,-2.58,.57,.31,.061,0,-1)
 }
 box(p,uk?lemon:white,0,.63,2.61,1.1,.28,.05);
 lettering(p,pl?'POLICJA':id===36?'POLIZIA':id===37?'RENDŐRSÉG':id===38?'NYPD':'POLICE',0,1.03,2.61,1.33,.38,blue,white);
 box(p,blue,0,2.098,0,1.85,.23,.52);
 shade(p,0,.05,0,2.04,3.25,.37);
 batch(p);p.range=188;
 const lamps=both.map(i=>{
  const a=group(g,i*.63,2.19,0);
  box(a,0x3092ff,0,0,0,.7,.24,.47,0,-1);box(a,0xd8ffff,0,.14,0,.58,.05,.35,0,-1);
  batch(a);a.moving=true;return a
 });
 return {g,light:t=>lamps.forEach((l,i)=>l.visible=Math.floor(t*4)%2===i)}
}
function island(city,{s,side,police}){
 const parent=along(city.root,s);parent.name='island';
 const p=group(parent);
 const wall=city.uk?0xea4b37:0x2857ad;
 for(const k of both){
  for(let j=-3;j<=3;j++){
   box(p,j%2===0?wall:ivory,side*(5.44+j*.76),.47,k*6.68,.756,.74,.42);
   box(p,ivory,side*(5.44+j*.76),.078,k*6.68,.76,.12,.83)
  }
  for(let j=0;j<4;j++)box(p,ivory,k*(j*1.9+.91),.025,0,1,.044,5.42,0,-1);
  box(p,lemon,side*3.36,.46,k*5.58,.22,.86,.22)
 }
 for(let j=-3;j<=3;j++)box(p,j%2===0?wall:ivory,side*3.07,.39,j*1.86,.32,.7,1.87);
 box(p,blue,side*5.36,1.86,6.66,3.38,1.56,.28);
 for(let k of both)box(p,0xffe455,side*5.43,1.86+.31*k,6.843,1.62,.27,.14,0,-1).rotation.z=side*k*.49;
 for(const x of [4.3,6.4])box(p,blue,x*side,1,6.59,.12,.85,.12);
 for(let i=0;i<3;i++){
  const x=(7.75-i*1.38)*side,z=13.3-i*2.34;
  box(p,rubber,x,.05,z,.62,.094,.62);
  cyl(p,0xff7318,x,.46,z,.286,.86,.048,7);
  cyl(p,ivory,x,.53,z,.158,.18,.114,7)
 }
 batch(p);p.range=225;
 if(police){
  const car=patrol(parent,city.uk,city.pl,city.data.id);
  car.g.position.set(5.67*side,0,-.32);
  car.g.rotation.y=side*.168;
  const officer=walker(parent,5.65*side,3.79,6,-.41*side,1.16);
  city.events.push((t,q)=>{if(Math.abs(separation(s,q.s))<218){car.light(t);officer.walk(t*2,.23)}})
 }else{
  const pair=[0,1,2].map((i)=>walker(parent,6*side,(i-1)*2.08,(i+Math.floor(s))%6,0,i===1?.94:1.11));
  city.events.push((t,q)=>{
   if(Math.abs(separation(s,q.s))>175)return;
   pair.forEach((w,j)=>{
    const a=t*.6+j*.81;
    w.g.position.x=side*(6.24+1.84*Math.cos(a));w.g.rotation.y=side*1.57*Math.tanh(-7*Math.sin(a));
    w.walk(t*7+j,Math.abs(Math.sin(a)))
   })
  })
 }
}
export function visitors(city){
 for(const place of city.data.junctions){
  if(city.uk&&!place.police)streetEvent(city,place);else island(city,place)
 }
 const promenades=[];
 for(let s=45,i=0;s<city.data.length-24;s+=city.uk?14+(i*17)%9:39,i++){
  const side=i%2?1:-1;
  if(city.pl&&Math.abs(s-city.data.greetingS)<30)continue;
  if(city.pl&&city.tram&&s>=city.tram.from-8&&s<=city.tram.to+8&&side===city.tram.side)continue;
  if(city.bridgeAt(s,12)||city.pl&&city.wet(frame(s).pos,13))continue;
  if(city.uk&&(city.overlap(s,side)||city.data.slowZones.some(z=>s>z.start-6&&s<z.end+6)||Math.abs(s-city.data.stops.find(a=>a.name==='Borough Market').s-16)<9))continue;
  const home=along(city.root,s,10.68*side,.236);
  home.name='visitors';
  const guests=[];
  for(let j=0;j<(city.uk?1+(i*7)%3:1+(i%3===0?1:0));j++)guests.push(walker(home,city.uk?(j%2)*1.05*side:j*1.13*side,0,(i+j)%6,0,.89+(i%4)*.066));
  promenades.push({s,home,guests});home.visible=false
 }
 city.events.push((t,q)=>{
  for(const row of promenades){
   row.home.visible=Math.abs(separation(row.s,q.s))<142;
   if(!row.home.visible)continue;
   row.guests.forEach((w,j)=>{
    const a=t*.287+row.s+(city.uk&&j===2?0:j*.41);
    w.g.position.z=3.86*Math.cos(a)+(city.uk&&j===2?2.7:0);
    w.g.rotation.y=PI/2+PI/2*Math.tanh(Math.sin(a)*6);
    w.walk(t*6.42+row.s+j,Math.abs(Math.sin(a)))
   })
  }
 })
}

// A walking group always has the same half of the crossing. Even on
// independent multiplayer clocks the opposite lane stays clear.
function streetEvent(city,{s,side,kind}){
 const home=along(city.root,s);home.name='London obstacle · '+kind;
 if(kind==='Crossing'){
  const zebra=group(home);
  for(let j=-6;j<=6;j++)box(zebra,ivory,j*1.24,.033,0,.62,.027,5.22,0,-1);
  for(const k of both){
   for(let i=0;i<7;i++)box(zebra,i%2?ivory:rubber,k*8.91,.36+i*.45,2.8,.13,.47,.13);
   ball(zebra,0xffb71e,k*8.91,3.56,2.8,.36,.36,.36,.06,8)
  }
  batch(zebra);
  const party=[0,1,2].map(i=>walker(home,side*5.2,(i-1)*1.52,(i+Math.floor(s))%6,0,1.13));
  city.events.push((t,q)=>{
   if(q&&Math.abs(separation(s,q.s))>186)return;
   party.forEach((w,i)=>{
    const phase=1.12*t+1.08*i;
    w.g.position.x=side*(6.3+2.53*Math.cos(phase));
    w.g.rotation.y=-side*PI*.5*Math.tanh(Math.sin(phase)*5);
    w.walk(t*7.62+i,Math.abs(Math.sin(phase)))
   })
  });return
 }
 const g=group(home,5.16*side,0,0);
 if(kind==='Taxi'||kind==='Bus'){
  londonProp(g,kind.toLowerCase());
  g.scale.setScalar(kind==='Taxi'?1.32:1.12);g.rotation.y=kind==='Taxi'?.34*side:.075*side
 }else if(kind==='Delivery van'){
  box(g,ivory,0,1.77,0,3.16,2.86,5.8);
  box(g,0x348893,0,1.1,-3.47,3,1.59,2.64);
  box(g,blue,0,2.22,-3.39,2.8,1.22,2.26);
  box(g,ivory,0,2.85,-3.39,2.91,.19,2.42);
  for(let k of both){
   for(const z of [1.86,-3.65])cyl(g,rubber,k*1.46,.53,z,.54,.44,.54,10).rotation.z=PI/2;
   box(g,red,k*1.26,.78,2.94,.26,.62,.11);
   box(g,0x357777,k*.733,1.93,2.91,1.42,2.28,.06)
  }
  lettering(g,'BAKERY',0,2.23,3,2.66,.66,blue,ivory);
  for(const k of both)box(g,0xc0884b,k*.65,.48,3.88+k*.43,1.17,.94,1.26)
 }else{
  box(g,0x217449,0,1.13,0,3.76,.84,2.24);
  for(const k of both){
   cyl(g,rubber,k*1.84,.64,0,.65,.24,.65,11).rotation.z=PI/2;
   box(g,0x763e2b,k*1.73,2,0,.16,3.67,.16)
  }
  for(let i=-4;i<=4;i++){
   box(g,i%2?ivory:red,i*.47,3.52,0,.47,.25,3.18);
   for(let j=-2;j<3;j++)ball(g,[0xfdac22,0xa6c537,red][Math.floor((i+4)/3)],i*.391,1.61,j*.38,.214,.26,.219,.04,6)
  }
  lettering(g,'FRESH FRUIT',0,1.14,1.16,3.2,.62,0x217449,ivory)
 }
 shade(g,0,.048,0,2.36,kind==='Bus'?6.24:3.74,.4);
 batch(g)
}
