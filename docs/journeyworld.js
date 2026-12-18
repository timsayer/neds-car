import {coastalWorld} from './coastalworld.js';
import {pacific,pacificSide} from './pacificjourney.js';
import {andes,andesSide} from './andes.js';
import {townEntry} from './townentry.js';
import {bight} from './highwayland.js';
import {roadTrains} from './roadtrains.js';
import {caravanEdge,caravanScatter} from './caravanland.js';
import {group,V,box,cyl,rod,quad,batch,clamp,PI} from './render.js';
import {length,frame,point,bend,along,current} from './track.js';
import {ribbonBatch,seeded} from './ribbons.js';
import {journeys,district,ARCTIC,VENICE_DOLOMITES,NULLARBOR,SILK_ROAD} from './journeys.js';
import {bayWidth,icy} from './roadplay.js';
import {scenery,seaward,scatter} from './wayside.js';
import {sign} from './roadsigns.js';
import {west} from './west.js';
import {arctic} from './arctic.js';
import {europe} from './europe.js';
import {terraces} from './eurostreets.js';
import {caravan} from './caravan.js';

const both=[-1,1],navy=0x122b45,gold=0xffbd28,ivory=0xfff9df,iron=0x646877;
const palettes={
 day:[[25,92,188],[64,165,246],[193,230,255],[255,238,204]],
 sunset:[[59,42,134],[213,96,113],[255,179,106],[255,211,151]],
 morning:[[47,65,153],[114,148,221],[255,208,151],[255,238,213]],
 frost:[[12,70,135],[53,157,214],[189,241,251],[242,246,255]],
 evening:[[12,12,49],[51,41,115],[192,95,150],[253,151,75]],
 polar:[[3,8,32],[13,29,74],[40,86,127],[111,145,183]],
 hot:[[22,91,170],[65,175,226],[255,229,173],[254,218,131]]
};
const weather={
 43:['morning','day','frost','day','sunset'],
 44:['day','morning','frost','sunset','day'],
 39:['morning','day','day','hot','sunset'],
 40:['morning','day','day','frost','day'],
 41:['morning','day','day','frost','sunset'],
 42:['morning','hot','frost','day','sunset'],
 13:['morning','day','hot','sunset','evening'],
 14:['frost','frost','evening','polar','polar'],
 15:['morning','day','day','frost','frost'],
 16:['day','day','morning','frost','sunset'],
 17:['morning','hot','day','hot','sunset'],
 18:['sunset','hot','day','morning','evening'],
 22:['day','hot','frost','hot','sunset']
};
export function journeySky(id,s){
 if(id===12)return {tour:true,sky:palettes.day};
 const scheme=weather[id],u=clamp(s/length),t=u*4,i=Math.min(3,Math.floor(t));
 const a=palettes[scheme[i]],b=palettes[scheme[i+1]];
 const night=id===ARCTIC?clamp((u-.43)*7):scheme[4]==='evening'?clamp((u-.83)*5):0;
 return {tour:true,night,sky:a.map((row,j)=>row.map((v,k)=>v+(b[j][k]-v)*(t-i)))}
}
function panels(root,data){
 const {stops,id}=data,arctic=id===ARCTIC;
 const shade=arctic?0x183c67:id===15?0x12489b:id===18?0x6b345e:id===22?0x12605d:0x075a46;
 function board(s,side,text,colour=shade,ink=ivory,h=2.34){
  const f=frame(s),w=Math.min(14,Math.max(6.4,.72*text.length+1.7));
  const g=along(root,s,side*(9.55+w*.5),0);
  g.rotation.z=g.rotation.x=0;g.rotation.y=f.yaw-side*.28;
  const p=group(g);
  box(p,navy,0,3,0,w+.23,h+.24,.25);
  for(const k of both)box(p,iron,k*w*.39,.1,-.1,.16,6,.17);
  batch(p).range=240;
  sign(g,text,w,h,colour,ink).position.set(0,3,.18)
 }
 function arch(s,title,label,finish=false){
  const g=along(root,s===14?35:s),steel=group(g);
  for(const k of both){
   const x=k*8.9;
   box(steel,navy,x,4.5,0,.64,10,1);
   box(steel,ivory,x,1.5,0,1.1,4,1.42);
   for(let j=0;j<4;j++)box(steel,finish?navy:gold,x,.5+j*.85,0,1.14,.45,1.46);
   rod(steel,navy,[x,4.8,0],[k*6,8,0],.26)
  }
  box(steel,navy,0,9,0,19.3,4.55,.75);
  box(steel,gold,0,6.75,0,19.36,.14,.85);
  for(let i=-8;i<8;i++)for(let j=0;j<2;j++)box(steel,(i+j)%2?ivory:navy,i+.5,.045,j-.5+(s===14?21:0),1,.055,1,0,-1);
  batch(steel).range=395;
  sign(g,title,18.7,2.72,finish?navy:shade,ivory).position.set(0,8.36,.42);
  sign(g,label,13.8,1.38,0xffc232,navy).position.set(0,10.5,.44);
 }
 arch(14,stops[0].name,data.name);
 arch(length+14,stops.at(-1).name,'FINISH',true);
 stops.forEach((p,i)=>{
  if(i>0&&i<stops.length-1){
   if(p.border)arch(p.s+(p.fuel?-222:id===13&&i===4?70:-61),p.border,'WELCOME TO');
   const at=townEntry(id,p);
   board(at,at!==p.s||i%2?1:-1,p.name)
  }
  if(p.fuel){
   const last=p===data.pumps.at(-1);
   board(p.s-164,1,last?'< LAST FUEL 160 M':'< FUEL   160 M',gold,navy);
   if(last)board(p.s-360,1,'LAST FUEL 360 M',0xa2301e,ivory)
  }
  if(p.biome==='ice'&&p.s>300)board(p.s-266,1,'ICE ROAD',gold,navy);
  if(i&&i<stops.length-1&&i%3===0&&length-p.s>720){
   const km=(length-p.s-188)/1000;
   board(p.s+202,1,stops.at(-1).name+'  '+(km<2?km.toFixed(1):Math.round(km))+' KM',0x16345a)
  }
 })
}
function tunnelSpan(data,s){
 const index=data.id===VENICE_DOLOMITES?[4,6,9]:data.id===SILK_ROAD?[14]:data.id===16?[15]:[];
 for(const i of index){
  const a=data.stops[i].s+222,b=Math.min(a+179,data.stops[i+1].s-162);
  if(s>=a&&s<=b)return true
 }
 return false
}
function passage(band,block,a,b,s,i){
 for(let k of both){
  band(8*k,8.52*k,0,7.3,0x545666);
  band(k*8.26,k*8.31,1.08,1.47,0xffb02c);
  band(k*8.51,k*5.3,7.3,11,0x364154);
  band(k*5.3,0,11,11,0x283449);
  band(k*4.3,k*3.97,10.87,10.87,i%4===0?0xffea9a:0x364154);
  band(k*8.5,k*17,7,15,0x817772);
  if(i%4===0){
   const g=group(block,...a.at(k*8,.2).toArray());g.rotation.y=a.yaw;
   box(g,0xffb344,0,3.1,0,.38,6.2,.42,0,-1);
   box(g,ivory,0,5.8,.02,.42,.9,.46,0,-1)
  }
 }
}
function cartridge(root,data,start,clear){
 const g=group(root),m=ribbonBatch(g,500),street=group(g),r=seeded(data.id*683+start);
 const {id}=data,aus=id===17,arctic=id===14,usa=id===13,gb=id===16;
 let a=frame(start);
 for(let i=0;i<30;i++){
  const s=start+i*4+2,b=frame(s+2),band=m.between(a,b);
  const stop=district(data,s),type=stop.biome,at=stop.s-s,abs=Math.abs(at),isTown=type==='city';
  const [land,edge]=scenery[arctic&&type==='alpine'?'snow':type];
  const bristol=gb&&stop===data.stops[6],taunton=gb&&stop===data.stops[5],exeter=gb&&stop===data.stops[4];
  const ravine=bristol&&abs<72;
  const devon=exeter&&Math.abs(at-46)<18,somerset=taunton&&Math.abs(at+42)<13;
  const bridge=ravine||devon||somerset||usa&&stop===data.stops[4]&&abs<62;
  const leftA=aus?10.4*bayWidth(s-2):0,leftB=aus?10.4*bayWidth(s+2):0;
  const bay=Math.max(leftA,leftB)>0,ice=arctic&&icy(s);
  const inTunnel=tunnelSpan(data,s),pavement=inTunnel?0x313341:ice?0x79aece:arctic?0x737f93:aus?0x535059:0x474954;
  // On steep banked bends (especially the descent from Dartmoor),
  // a full-width triangle can rise above the kart's rolling surface.
  // Keep the lateral shader coordinate continuous across the strips.
  if(gb&&Math.abs(a.pitch*bend(s))>.002){
   for(let x=-8;x<8;x+=2)band(x,x+2,0,0,pavement,-1.23)
  }else band(-8,8,0,0,pavement,ice?-.84:-1.23);
  if(usa||id===39){
   // Red brick section south of Springfield, Illinois.
   if(usa&&s>data.stops[3].s+116&&s<data.stops[4].s-164){
    band(-7.84,7.84,.015,.015,0x974132);
    for(let j=0;j<8;j++){
     const off=(j%2)*.39;
     const across=(x,h)=>a.at(x,.025).lerp(b.at(x,.025),h);
     for(let x=-7.5+off;x<6.73;x+=1.21){
      const col=[0xae5541,0xb85c4b,0xab513c,0xa34736][Math.floor(r()*4)];
      const t=j/8,u=t+.117;
      m.face(across(x,t),across(x+1.16,t),across(x+1.16,u),across(x,u),col);
     }
    }
   }
   for(const k of both)band(k*.065,k*.19,.035,.035,gold)
  }else if(i%3===0)band(-.086,.086,.035,.035,ice?0x19589a:ivory);
  if(inTunnel)passage(band,street,a,b,s,i);
  for(let k of both){
   const water=seaward(id,stop,k,s),peak=type==='alpine'||type==='highland'||type==='snow';
   const wide=bay&&k<0;
   const verge=ice?0x8be8ff:arctic?0xe1f8ff:isTown?0xabb2ae:edge;
   if(!wide||i%2===0)band(k*7.45,k*7.66,.029,.029,wide?gold:ivory);
   band(k*7.91,k*8.4,.008,.01,i%2===1&&peak&&!arctic?0xc14b33:verge);
   if(id>=39){(id<41?pacificSide:andesSide)({g,id,s,stop,a,b,m,band,k,i,street,r,clear});continue}
   if(wide){
    // The turn-off tapers between samples. Join neighbouring road and
    // verge sections on exactly the same two outside vertices.
    const x=-8-leftA,y=-8-leftB;
    m.face(a.at(-8,.014),a.at(x,.014),b.at(y,.014),b.at(-8,.014),i%3===1?0x38717b:0x3c5360);
    m.face(a.at(x+.19,.055),a.at(x,.055),b.at(y,.055),b.at(y+.19,.055),gold);
   }
   if(bridge){
    // Drop both verges away from the deck. Water and banks pass all the
    // way beneath the carriageway. Leave a clear view through the rail.
    band(k*8,k*8,-1.15,.12,0x726656);
    band(k*8.07,k*8.07,.75,.94,ravine?0x2e4143:0xb59e79);
    band(k*8.07,k*8.07,.33,.39,0x4a5452);
    box(street,0x444c4b,...a.at(k*8.07,.36).toArray(),.16,1.16,.17);
    continue
   }
   const barrier=water||peak||Math.abs(bend(s))>.012;
   if(!inTunnel&&!wide&&barrier){
    band(k*8.15,k*8.15,.49,.78,arctic?0xef733d:0xced9dd);
    band(k*8.15,k*8.46,.78,.78,0xf5f0dd);
    if(i%2===1)band(k*8.27,k*8.27,-.03,.54,iron)
   }
   if(!wide&&!inTunnel&&i%5===1&&(!(gb||id===15)||!isTown)){
    const v=group(street,...a.at(k*8.73).toArray());v.rotation.y=a.yaw;
    box(v,ivory,0,.52,0,.22,1.23,.2);
    box(v,arctic?0xf34f35:k>0?0x242838:0xe74c36,0,1.04,.02,.235,.28,.23)
   }
   if((id===22||id===18)&&caravanEdge(m,a,b,s,k,data))continue;
   if(bristol&&at<-106&&at>-181&&k>0){
    // The dry dock and harbour, beyond Clifton.
    band(8.3,12.4,.05,.05,0xb3ac9e,-.88);
    band(12.4,12.4,.05,-4,0x765343);
    band(12.4,70,-2.2,-2.2,0x218d9f,-1.42);
    band(70,125,-2.2,-9,0x9c6f50)
   }else if(aus&&water&&(stop.name==='Bunda Cliffs'||stop.name==='Head of Bight')){
    bight(m,a,b,s,stop,i)
   }else if(water&&!wide){
    band(k*8.36,k*11.96,-.04,-.28,edge,-.95);
    band(k*11.96,k*12,-.28,-4,0x9b7551);
    band(k*12,k*18,-2.61,-2.606,0x5ed9d3,-1.42);
    band(k*18,k*52,-2.606,-2.62,0x24a4c2,-1.42);
    band(k*52,k*166,-2.62,-9,0x187dae,-1.42);
    if(i%4)band(k*12,k*(12.5+r()*2),-2.56,-2.56,0xc1ffff);
   }else{
    const col=ice?0xaadcf0:usa&&isTown?0x8b9e68:aus&&type!=='farm'?(s<1930?0xd7a064:s<4880?0xd5b574:s<7600?0xc99568:s<9650?0xb97849:0xa36945):land;
    const historic=isTown&&(gb||id===15);
    const dryWidth=aus?54:abs<80?40:Math.abs(bend(s))>.015?18:34;
    if(wide)m.face(a.at(-8-leftA,.014),a.at(-dryWidth,-.24),b.at(-dryWidth,-.24),b.at(-8-leftB,.014),col,-.95);
    else band(k*8.25,k*dryWidth,-.045,-.24,historic?(taunton?0x85a64b:0x819454):col,ice?-.84:-.95);
    if(!wide&&i%3!==1)band(k*8.44,k*(8.69+r()*.74),-.019,-.03,edge,-.95);
    if(aus){
     band(k*dryWidth,k*95,-.24,-1.4,col,-.95);
     band(k*95,k*242,-1.4,-23,col,-.95)
    }else{
     band(k*dryWidth,k*72,-.24,-38,col,-.95);
     band(k*72,k*197,-38,-172,col,-.95)
    }
    if(type==='farm'&&abs>110&&!wide){
     for(let j=0;j<5;j++)band(k*(14+j*4),k*(16+j*4),-.022,-.022,j%2?0xb9c443:0xe6ca61);
     for(let y of [.46,.98])band(k*10.35,k*10.35,y,y+.12,0xe6bd87);
     if(i%2===0)box(street,0x866142,...a.at(k*10.35,.55).toArray(),.19,1.44,.19)
    }
    if(historic){
     // Dressed kerb, stone flags and setback for shop doorways.
     const paving=id===15?0xcda57d:taunton?0xbc9a79:0xa99c90;
     band(k*8.34,k*8.61,.04,.116,0xd6cebb,-.88);
     for(let j=0;j<3;j++)band(k*(8.61+j*1.65),k*(10.26+j*1.65),.087,.087,(i+j)%2?paving:paving+0x080806,-.88);
     if(!taunton||abs>100)band(k*13.56,k*20,.059,.054,paving,-.88);
     if(i%3===0)band(k*8.19,k*8.29,.069,.069,gold)
    }else if(isTown){
     band(k*8.44,k*13,.065,.065,0xa6a1a1,-.88);
     if(i%3===0)band(k*8.44,k*8.59,.089,.089,gold)
    }
   }
  }
  if(id<39&&i%3===0&&!inTunnel&&!bridge){
   if((gb||id===15)&&isTown)terraces(g,s,stop,clear);
   else if(id!==22&&id!==18||!caravanScatter(g,id,stop,s,r,clear))scatter(g,id,stop,s,r,abs>92&&Math.abs(at+150)>22&&!bay,clear)
  }
  a=b
 }
 m.finish();batch(street).range=276;
 return g
}
export function journeyWorld(root){
 if(journeys[current]?.coastline)return coastalWorld(root);
 const id=current,data=journeys[id],local=group(root);
 const custom=id>=41?andes:id>=39?pacific:id===14?arctic:id===13||id===17?west:id===15||id===16?europe:caravan;
 const tick=custom(local,id,data.stops);
 const traffic=id===NULLARBOR?roadTrains(local):null;
 panels(root,data);
 // Test for nearby sections of mountain road before placing distant scenery.
 const index=new Map(),key=(x,z)=>Math.floor(x/100)*10000+Math.floor(z/100);
 for(let s=0;s<=length+100;s+=10){
  const p=point(s),k=key(p.x,p.z);
  if(!index.has(k))index.set(k,[]);
  index.get(k).push(p)
 }
 function clear(p,r){
  const k=key(p.x,p.z),n=Math.ceil(r/100);
  for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
   const road=index.get(k+10000*i+j);
   if(road&&road.some(v=>(p.x-v.x)**2+(p.z-v.z)**2<r*r))return false
  }
  return true
 }
 // Build a small moving window. At most eleven detailed sections are kept
 // in memory even on the longest trips, including during reverse and rewind.
 const chunks=new Map();
 function load(s){
  const n=Math.floor(s/120);
  for(const [i,g] of chunks)if(Math.abs(n-i)>5){root.remove(g);chunks.delete(i)}
  for(let i=Math.max(-2,n-5);i<=Math.min(Math.ceil(length/120)+2,n+5);i++){
   if(!chunks.has(i))chunks.set(i,cartridge(root,data,i*120,clear))
  }
 }
 load(0);
 return {update(t,q){load(q.s);tick?.(t,q);traffic?.(t,q)}}
}
