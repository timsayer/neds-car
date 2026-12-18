// The navigator uses surveyed/approximate geographic waypoints. Race metres
// are deliberately compressed, with breathing room at the notable stops.
import {wildRoute} from './wildroute.js';
import {northRoute} from './northroute.js';
export const WILD=43,NORTH=44;
const {sin,cos,sqrt,atan2,hypot,abs,PI}=Math;
const norm=v=>Math.min(1,Math.max(0,v));
const smooth=t=>norm(t)**2*(3-2*norm(t));
const delta=(a,b)=>[(b.lon-a.lon)*cos((a.lat+b.lat)*PI/360)*111.32,(b.lat-a.lat)*111.32];
function ireland(o,i){
 const n=o.name,port=/beach|pier|strand|harbou?r|quay|port |trá|ferry|landing|bay|cove|slipway|docks|castle|inis |inish|village/i.test(n)||o.kind==='ferry';
 const inland=/limerick|pass|gap|mamore|glencar|glenveagh|mountain|gougane|tullaghan|glenties|ardara|bunratty|foynes|adare|listowel|tralee|cashel|ennisty|connor|letterkenny|skibbereen|clifden|clonakilty|derrycunnihy|gleniff/i.test(n);
 const high=/cliffs|malin head|moher|sliabh|slieve|loop head|slea head|skellig|sceilig|dursey|mizen|old head|lighthouse|ceann|head|horn|crohy|downpatrick|bray|benwee|burren|fánad|fanad/i.test(n);
 o.sea=inland?0:1;
 o.height=/pass|mamore|gap|glengesh/i.test(n)?38:high?16+6*cos(i*1.5)**2:port||o.kind==='town'?2:5+6*sin(i*4)**2;
}
function drive(id,name,slug,length,feature,points){
 const irish=id===WILD;
 const route=points.map(([name,lat,lon,county,kind,value,water,elevation],i)=>{
  const p={name,lat,lon,county,kind,passport:irish?value||0:0,sea:water??-1,height:irish?0:value||0};
  if(irish){ireland(p,i);p.sea=water??p.sea;p.height=elevation??p.height}
  return p
 });
 if(!irish)route.push({...route[0],kind:'finish',name:'Inverness Castle'});
 const weights=route.slice(1).map((p,i)=>{
  const prev=route[i],km=hypot(...delta(prev,p));
  const scenic=a=>a.kind==='signature'?2:a.kind==='bridge'?3:0;
  return (irish?1.65:1)+Math.min(6,sqrt(km))*.62+Math.max(scenic(p),scenic(prev))*.46+abs(prev.height-p.height)*.046
 });
 const multiplier=length/weights.reduce((a,b)=>a+b);
 let s=14,stamp=0;
 for(const [i,p] of route.entries()){
  if(i)s+=weights[i-1]*multiplier;
  p.u=(s-14)/length;
  p.s=i===route.length-1?length+14:s;
  if(p.passport)stamp++;
  p.index=stamp;
  p.biome=p.kind==='town'?'city':p.height>18?'highland':p.sea?'coast':'farm'
 }
 const stops=route.filter(p=>p.name&&p.kind!=='waypoint');
 const bridges=stops.filter(p=>p.kind==='bridge');
 for(const p of bridges){
  const i=stops.indexOf(p),radius=Math.min(p.s-stops[i-1].s,stops[i+1].s-p.s);
  p.span=Math.round(Math.min(radius*1.3,/kessock|cromarty|dornoch|tongue/i.test(p.name)?124:/kylesku/i.test(p.name)?88:54));
  p.open=p.span*.5+9
 }
 return {id,name,slug,feature,banks:5.5,coastline:true,length,stops,route,bridges,pumps:[],journey:irish}
}
export const atlantic=drive(WILD,'Wild Atlantic Way','wild-atlantic-way',15480,'Muff to Kinsale • 9 counties • 188 passport stops • 6 min',wildRoute);
export const north=drive(NORTH,'North Coast 500','north-coast-500',12600,'Inverness • Applecross • John o’ Groats • 5 min loop',northRoute);
export const northern={[WILD]:atlantic,[NORTH]:north};
export function indexAt(data,s){
 let a=0,b=data.route.length-1;
 while(b-a>1){const m=(a+b)>>1;if(data.route[m].s<=s)a=m;else b=m}
 return a
}
export function chart(data,s){
 const p=data.route,i=indexAt(data,s),a=p[i],b=p[i+1],t=norm((s-a.s)/(b.s-a.s)),[dx,dy]=delta(a,b);
 return {x:(a.lon+(b.lon-a.lon)*t)*cos(data.id===NORTH?1.012:.932),y:-a.lat-(b.lat-a.lat)*t,angle:atan2(dx,dy)}
}
// Keep the coastal bearings on the navigator. Widen hairpins and fit a
// smooth racing line under the kart even where a real spur doubles back.
export function coastSamples(data,count,T){
 const {length,route,id}=data,ds=length/count,island=id===WILD;
 const elevation=s=>{
  const i=indexAt(data,s),a=route[i],b=route[i+1];
  const left=a.span?a.span*.5+4:0,right=b.span?b.span*.5+4:0;
  const t=smooth((s-a.s-left)/Math.max(1,b.s-a.s-left-right));
  return a.height+(b.height-a.height)*t
 };
 const y=[];
 for(let i=0;i<=count;i++)y.push(elevation(i*ds));
 // Smooth steep neighbours, keeping the summits, drops and level decks.
 for(let j=0;j<4;j++){
  for(let i=1;i<=count;i++)y[i]=Math.min(y[i],y[i-1]+.237*ds);
  for(let i=count-1;i>=0;i--)y[i]=Math.min(y[i],y[i+1]+.237*ds)
 }
 for(let pass=0;pass<4;pass++){
  const a=y.slice();
  for(let i=1;i<count;i++){
   if(data.bridges.some(p=>Math.abs(p.s-i*ds)<p.span*.5+1))continue;
   for(let j=-4;j<=4;j++)y[i]+=(a[Math.min(count,Math.max(0,i+j))]-a[i])*(5-Math.abs(j))/25;
  }
 }
 if(!island)y[count]=y[0];
 else{
  // After the flag the engine extrapolates the final segment to park
  // the field. Ease out of the descent onto a level Kinsale quay.
  const start=count-12,drop=y[start]-y[start-6];
  for(let i=start+1;i<=count;i++){
   const t=Math.min(1,(i-start)/10);
   y[i]=y[start]+drop*(10/6)*(t-t*t*.5)
  }
 }
 for(const p of route)p.height=y[Math.min(count,Math.round(p.s/ds))];
 const v=T.Vector3,points=[new v(0,y[0],0)];
 const raw=route.map((p,i)=>{
  const [x,z]=delta(p,route[i+1]||p);
  return island?Math.atan2(x,-z||.01):Math.atan2(x,z)
 });
 let northEnd=route.find(p=>/Durness/i.test(p.name))?.u??.5;
 const corners=[[0,-2.13],[.095,-1.72],[.135,-.52],[.178,.12],[.238,-.64],[.29,.35],[.34,1.16],[.394,-.55],[.45,.51],[northEnd,.77],[.61,1.47],[.697,1.47],[.744,2.15],[.806,3.50],[.873,3.73],[.945,3.48],[1,2*PI-2.13]].sort((a,b)=>a[0]-b[0]);
 // Centreline headings interpolate between Atlantic headlands. Soften
 // small backtracks with a short weighted average.
 for(let i=1;i<=count;i++){
  const s=(i-.5)*ds,t=s/length,prev=points[i-1],j=indexAt(data,s),taper=smooth((Math.min(s,length-s)-42)/58);
  const local=route[j],next=route[j+1],u=norm((s-local.s)/(next.s-local.s));
  const heading=k=>sin(raw[Math.max(0,Math.min(k,raw.length-1))]);
  const offset=heading(j-1)*.5*(1-smooth(u))+heading(j)*.5+heading(j+1)*.5*smooth(u);
  let angle;
  if(island)angle=taper*(offset*.73+.386*sin(s*.014)+.26*sin(s*.029-1.2)+.133*cos(s*.041)+.25*sin(s*.0061));
  else{
   const k=corners.findIndex(c=>c[0]>t),[l,a]=corners[k-1],[r,b]=corners[k];
   const base=a+(b-a)*smooth((t-l)/(r-l));
   const turn=.38+.66*smooth((y[i]-22)/32);
   const bridge=Math.max(...data.bridges.map(b=>1-smooth((abs(b.s-s)-b.span/2)/60)),0);
   angle=base+taper*(1-bridge)*(turn*sin(.018*s)+.23*sin(.032*s+.7)+.39*offset+.22*sin(.006*s))
  }
  points.push(new v(prev.x+ds*sin(angle),y[i],prev.z-ds*cos(angle)))
 }
 if(island)return points;
 // Remove the residual drift of the closed loop and resample it at uniform
 // chainage. Preserve every control's position relative to the turns.
 const end=points[count],dist=[0];
 for(let j=1;j<=count;j++){
  points[j].x-=end.x*j/count;points[j].z-=end.z*j/count;
  dist.push(dist[j-1]+points[j].distanceTo(points[j-1]))
 }
 const k=length/dist[count];
 const output=[];
 for(let i=0,j=1;i<count;i++){
  while(j<count&&dist[j]*k<i*ds)j++;
  const p=points[j-1].clone().lerp(points[j],(i*ds/k-dist[j-1])/(dist[j]-dist[j-1]));
  p.x*=k;p.z*=k;output.push(p)
 }
 for(const p of route){
  const a=norm(p.s/length)*count,i=Math.min(count-1,Math.floor(a));
  p.s=p.s>=length?length+14:p.s<=14?14:(dist[i]+(a-i)*(dist[i+1]-dist[i]))*k
 }
 return output
}
