import {londonCourtyards} from './london-courtyards.js';
import {promenades} from './londonriver.js';
import {euroWater,euroCity} from './eurocity.js';
import {nyWater,nyCity} from './newyork.js';
import {capitals,POZNAN} from './capitals.js';
import {geographic} from './poznanroute.js';
import {visitors} from './visitors.js';
import {poznanWater} from './poznanwater.js';
import {supporters} from './cheers.js';
import {suburb} from './strzeszyn.js';
import * as pozCentre from './poznancentre.js';
import * as pozOuter from './poznanouter.js';
import * as pozStreets from './poznanstreets.js';
import {group,batch,V,box,faces,cyl,ball,PI,clamp,T} from './render.js';
import {length,current,frame,point,bend,along,separation} from './track.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';
import {sign} from './roadsigns.js';
import * as londonArt from './london.js';
import * as parisArt from './paris.js';
import {waterfront} from './quays.js';
import {dressStreets,vista} from './streets.js';
import {moreLondon} from './london-sights.js';
import {londonWorldBuilder} from './london-worldbuilder.js';

const ivory=0xfff8db,night=0x102542,gold=0xffbf2c;
function routeIndex(){
 const grid=new Map(),rows=[];
 for(let s=0;s<length;s+=2){
  const p=point(s),key=Math.floor(p.x/40)*1e5+Math.floor(p.z/40);
  if(!grid.has(key))grid.set(key,[]);
  const a={x:p.x,z:p.z,s};grid.get(key).push(a);rows.push(a)
 }
 function nearest(p,r=65){
  let best=null,d=r*r;
  for(let i=Math.floor((p.x-r)/40);i<=Math.floor((p.x+r)/40);i++)
  for(let j=Math.floor((p.z-r)/40);j<=Math.floor((p.z+r)/40);j++){
   const cell=grid.get(i*1e5+j);if(!cell)continue;
   for(const a of cell){
    const d2=(a.x-p.x)**2+(a.z-p.z)**2;
    if(d2<d){best=a;d=d2}
   }
  }
  return best?{...best,d:Math.sqrt(d)}:null
 }
 return {nearest,rows}
}
function deck(city){
 const {root,data,uk,pl}=city;
 const stop=Object.fromEntries(data.stops.map(t=>[t.name,t.s]));
 const n=Math.ceil(length/2.2),step=length/n;
 let road,a=frame(0);
 for(let i=1;i<=n;i++){
  const s=(i-.5)*step,b=frame(step*i),bridge=city.bridgeAt(s);
  if(i%58===1)road=ribbonBatch(root,535);
  const band=road.between(a,b);
  band(-8.5,8.5,0,0,pl?0x535967:uk?s>=stop['Victoria Memorial']&&s<stop['Admiralty Arch']?0x994542:0x525667:0x625e63,-1.23);
  if(data.id===38){for(const k of [-1,1])band(k*.062,k*.187,.026,.026,gold)}
  else if(i%6<=2)band(-.095,.095,.021,.021,ivory);
  for(const k of [-1,1]){
   const strip=(x,w,h,c,spec=-1)=>band(k*x,k*(x+w),h,h,c,spec);
   if(uk&&city.overlap(s,k))continue;
   const edge=bridge?10.6:13.75;
   strip(7.62,.13,.024,ivory);
   if(!bridge&&uk){strip(7.88,.092,.022,gold);strip(8.06,.092,.023,gold)}
   band(k*8.28,k*8.31,0,.22,0x766b63);
   strip(8.31,edge-8.31,.22,pl?0xbeb7aa:uk?0xc9bdb2:0xded0b7,-.88);
   band(k*edge,k*edge,.22,-.74,0x887a6b);
   strip(8.31,.29,.234,ivory);
   if(bridge)band(k*edge,k*edge,-.7,-1.5,0x605660);
   else if(city.wet(frame(s).at(k*(edge+1.6)),2.6)){
    // Let the raised pavement reach the water on the narrow embankments.
    // The dressed stone wall holds the quay up and carries a low parapet.
    band(k*edge,k*edge,city.sea-.15,.91,i%4?0xa99982:0xb4a48d);
    band(k*(edge-.48),k*(edge-.48),.2,.89,0xbca889);
    strip(edge-.55,.61,.92,0xf0dfbf);
    band(k*edge,k*edge,city.sea,city.sea+1.66,0x455656)
   }
  }
  if(bridge)band(-10.6,10.6,-1.45,-1.45,0x595866);
  if(i===n||i%58===0)road.finish();
  a=b
 }
 const grid=along(root,14,0),p=group(grid);
 for(const side of [-1,1]){
  for(let i=0;i<7;i++)box(p,i%2?ivory:uk?0xe5293d:0x2358aa,8.96*side,.79+i*1.47,0,1.03,1.51,.88);
  for(let i=0;i<8;i++)for(let j=0;j<2;j++)box(p,(i+j)%2?ivory:night,(i+.5)*side,.025,j-.5,1,.04,1,0,-1)
 }
 box(p,night,0,9.96,0,19.6,3.26,1);
 box(p,uk?0xfb324b:0x1777d9,0,8.32,0,19.9,.26,1.17);
 for(let j=0;j<5;j++)cyl(p,0x48ff89,(j-2)*1.05,7.77,0,.33,1,.33,8,-1).rotation.x=PI/2;
 batch(p);
 for(const k of [-1,1]){
  const title=sign(grid,data.name.toUpperCase(),19,3.08,uk?0x14294b:0x164b7c,ivory);
  title.position.set(0,9.95,k*.55);title.rotation.y=k<0?PI:0
 }
}
export function cityWorld(root,surveyOnly=false){
 const data=capitals[current],uk=data.id===29,pl=data.id===POZNAN,events=[],reserved=[],sights=[],ticking=new Set();
 const {nearest,rows}=routeIndex();
 const project=(lat,lon)=>{const [x,n]=data.project(lat,lon);return V(x,0,-n)};
 function animate(p,fn){ticking.add(p);events.push(fn)}
 function bridgeAt(s,pad=0){return data.bridges.find(b=>Math.abs(s-b.s)<b.span/2+pad)}
 function bridge(name,build){
  const b=data.bridges.find(b=>b.name===name);
  if(!b)throw Error('Unknown bridge '+name);
  const p=along(root,b.s,0);p.name=name;
  build(p,b.span);
  if(!ticking.has(p))batch(p);
  p.range=590
 }
 function free(p,r=0){
  if(nearest(p,r+9.8)||city.wet(p,r*.7))return false;
  for(const l of reserved){
   const dx=p.x-l.p.x,dz=p.z-l.p.z;
   if(Math.abs(l.c*dx-l.t*dz)<l.x+r&&Math.abs(l.t*dx+l.c*dz)<l.z+r)return false
  }
  return true
 }
 function landmark(name,lat,lon,heading,radius,build){
  const target=project(lat,lon),p=group(root,target.x,-.15,target.z),yaw=PI-heading*PI/180;
  p.name=name;p.rotation.y=yaw;p.scale.setScalar(data.scale);build(p);
  if(!ticking.has(p))batch(p);
  p.range=610;
  // The kart road is wider than the surveyed streets. Keep foundations
  // clear using each building's oriented footprint, not a circular radius.
  const c=Math.cos(yaw),t=Math.sin(yaw),v=p.data?.v;
  let x=0,z=0;
  if(v)for(let j=0;j<v.length;j+=11)if(v[j+1]<45){
   x=Math.max(x,Math.abs(v[j])*data.scale);z=Math.max(z,Math.abs(v[j+2])*data.scale)
  }
  if(!x||!z)x=z=radius*data.scale;
  const closest=nearest(target,400);
  if(closest&&!['HMS Belfast','Golden Hinde','Shakespeare’s Globe','Tower of London'].includes(name)){
   const margin=11.8;
   for(let step=0;step<6;step++){
    let moved=false,mx=0,mz=0;
    for(const a of rows){
     const dx=p.position.x-a.x,dz=p.position.z-a.z;
     const u=c*dx-t*dz,w=t*dx+c*dz,ax=x+margin-Math.abs(u),az=z+margin-Math.abs(w);
     if(ax>0&&az>0){
      const dir=frame(a.s).right;
      const sign=dir.x*(target.x-closest.x)+dir.z*(target.z-closest.z)>=0?1:-1;
      const delta=sign*Math.min(ax/(Math.abs(c*dir.x-t*dir.z)+.01),az/(Math.abs(t*dir.x+c*dir.z)+.01));
      if(Math.abs(delta)>Math.hypot(mx,mz)){mx=delta*dir.x;mz=delta*dir.z;moved=true}
     }
    }
    if(!moved)break;
    p.position.x+=mx;p.position.z+=mz
   }
  }
  reserved.push({p:p.position,c,t,x:x+2,z:z+2});
  sights.push({name,yaw,s:closest?.s,d:closest?.d,move:p.position.distanceTo(target),x,z,pos:p.position});
  return p
 }
 // Drop raised kerbs and pavement props where a one-way loop shares a tangent.
 function overlap(s,k){
  const other=nearest(frame(s).at(11*k),12.1);
  return other&&Math.abs(separation(s,other.s))>32
 }
 const city={uk,pl,reserved,overlap,geo:pl?geographic:undefined,root,project,events,animate,data,nearest,free,landmark,bridge,bridgeAt,sights};
 const ny=data.id===38,central=data.id===36||data.id===37;
 if(ny)nyWater(city);else if(central)euroWater(city);else if(pl)poznanWater(city);else waterfront(city);
 deck(city);
 if(ny)nyCity(city);
 else if(central){euroCity(city);dressStreets(city,parisArt.parisStand)}
 else if(pl){
  pozCentre.poznanCentre(city);
  pozOuter.poznanOuter(city);
  pozStreets.poznanStreets(city);
  suburb(city);supporters(city);visitors(city)
 }else{
  if(uk){londonArt.london(city);moreLondon(city);londonCourtyards(city);
   if(surveyOnly)return {reserved,sights,water:data.mapWater[0]};
   londonWorldBuilder(city,vista(city));promenades(city)}else parisArt.paris(city);
  dressStreets(city,parisArt.parisStand)
 }
 const markers=pl?Object.fromEntries(data.stops.map(a=>[a.name,a.s])):{};
 const citySky={tour:true,city:true,london:uk,sky:pl?[[22,92,161],[93,176,230],[225,239,240],[255,225,175]]:uk?[[31,96,173],[122,180,221],[206,222,234],[249,226,191]]:
  [[28,86,178],[106,166,232],[255,223,194],[255,213,155]]};
 function preview(s,f){
  let pan=0,tilt=0,broad=0;
  for(const sight of sights){
   if(sight.s==null||sight.secondary)continue;
   const d=separation(s,sight.s),tall=/Eiffel|Shard|Gherkin|Fenchurch|Walkie|One World|Empire State|Chrysler|Vanderbilt|St Peter|Parliament|Szent István/.test(sight.name);
   if(d< -8||d>(tall?395:202))continue;
   const ease=v=>{const x=clamp(v);return x*x*(3-2*x)};
   const delta=sight.pos.clone().sub(f.pos),across=delta.dot(f.right),ahead=delta.dot(f.dir);
   const strength=ease((d+8)/48)*ease(((tall?395:202)-d)/(tall?90:83))*ease((ahead+15)/44);
   const h=tall?1.38:/Colosseo|Basilica di San Pietro|Országház|St Paul|London Eye|Big Ben|Notre-Dame|Panthéon|Garnier|Ratusz|Katedra|Zamek|Stadion|Browar|Pi[o]|Buckingham|Globe|Monument|Westminster|Arc de Triomphe/.test(sight.name)?.79:.42;
   if(strength>broad){
    pan=strength*clamp(across/Math.max(22,ahead)*1.84,-1,1);
    broad=strength
   }
   tilt=Math.max(tilt,h*strength)
  }
  let rise=0;
  if(pl){
   const easeZone=(start,ramp,end,out)=>{
    const v=clamp(Math.min((s-start)/ramp,(end-s)/out));
    return v*v*(3-2*v)
   };
   const market=easeZone(markers['Stary Rynek']+5,29,markers.Ratusz,24);
   const water=easeZone(markers.Maltanka,68,markers['Tor regatowy']+7,67);
   const park=easeZone(markers.Jastruna-44,61,markers['Park Alberta Camusa']+18,49);
   const garden=easeZone(data.greetingS-77,52,data.greetingS+24,23);
   const left=Math.max(market,garden*1.36);
   const right=Math.max(water,park);
   pan=pan*clamp(1-left-right)-1.06*left+right*1.08;
   tilt=Math.max(tilt,.95*market,.23*garden,.12*water);
   broad=Math.max(broad,clamp(left),right);rise=water*3.84+park*1.46-1.17*garden
  }
  if(uk){
   const ship=sights.find(a=>a.name==='Golden Hinde');
   const dock=clamp(1-Math.abs(s-ship.s+19)/27);
   pan+=(1.4-pan)*dock;broad=Math.max(broad,dock);
   for(const [i,zone] of data.slowZones.entries()){
    const weight=clamp(Math.min(s-zone.start+27,zone.end+21-s)/28);
    if(!weight)continue;
    const direction=i===2?.69:i===1?-1.14+1.69*clamp(1-Math.abs(s-zone.start-72)/21):-1.14;
    pan+=(direction-pan)*weight;broad=Math.max(broad,weight);
    rise=weight*(i===2?.28:1.39);tilt=Math.max(tilt,.56*weight)
   }
  }
  const tower=uk?clamp((95-Math.abs(s-58))/53):0;
  return {rise,pan:pan*(1-tower),tilt:Math.max(tilt,tower*.64),broad:Math.max(broad,tower)}
 }
 return {citySky,sights,preview,isWater:city.wet,circuitLength:length,mappedSceneryStats:city.mappedScenery?.stats,mappedScenery:city.mappedScenery,update(t,q){
  if(uk&&q&&!q.observer)city.mappedScenery.focus(point(q.s));
  for(const fn of events)fn(t,q)
 }}
}
