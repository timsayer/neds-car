import {journeys,NULLARBOR,ARCTIC} from './journeys.js';
import {greatOcean,GREAT_OCEAN,opposite} from './australia.js';
import {fuelRange,icy} from './roadplay.js';

// Stops are in travelled metres. Each part of the shared road has its own
// sequence so the directions on the return leg read in the right order.
const coastPlaces=[[0,'Aireys Inlet'],[250,'Eastern View'],[480,'Lorne'],[735,'Mount Defiance'],
 [1000,'Wye River'],[greatOcean.glass[0],'Glass bridge'],[1390,'Kennett River'],[1540,'Apollo Bay'],
 [1800,'Great Otway'],[2290,'Gibson Steps'],[2520,'Twelve Apostles']];
const coastStops=[
 ...coastPlaces,[greatOcean.checkpoint,'Turnaround'],
 ...coastPlaces.slice().reverse().map(([at,name])=>[opposite(at)-(name==='Glass bridge'?greatOcean.glass[1]-at:0),name]),
 [greatOcean.length+14,'Finish line']
].map(([s,name])=>({s,name}));
const set=(el,v)=>{if(el.textContent!==v)el.textContent=v};
const distance=m=>m>=1000?(m/1000).toFixed(1)+' km':Math.ceil(Math.max(0,m)/5)*5+' m';

function coastAlert(s,q,run){
 if(q.fall>0)return 'Splash! Back to shore';
 const [a,b]=greatOcean.glass;
 const glass=s>=a-135&&s<=b||s>=opposite(b)-135&&s<=opposite(a);
 const across=opposite(s);
 if(across!=null&&run.field.some(car=>car!==q&&!car.dnf&&car.finish==null&&!car.fall&&
  opposite(car.s)!=null&&(car.s<greatOcean.checkpoint)!==(s<greatOcean.checkpoint)&&
  across>=car.s&&across-car.s<172))return glass?'Traffic on glass! Keep left':'Oncoming! Keep left';
 if(glass)return 'Glass bridge • No rails';
 const gate=greatOcean.checkpoint-s;
 if(gate>0&&gate<285)return 'Checkpoint in '+distance(gate);
 if(gate<=0&&gate>-160)return 'Checkpoint passed';
 return ''
}

export function roadbook(){
 const box=document.createElement('aside');
 box.id='roadbook';box.hidden=true;box.setAttribute('aria-label','Route progress');
 box.innerHTML=`
  <div class="rb-head"><span></span><svg aria-hidden="true"><use href="#flagIcon"/></svg><b></b></div>
  <div class="rb-place"></div>
  <div class="rb-track"><div></div><i></i></div>
  <div class="rb-next"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8h12m-6-6 6 6-6 6"/></svg><span></span><b></b></div>
  <div class="rb-petrol">
   <div class="rb-fuel"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 18h13M3 18V2h9v16M3 9h9m0 2h1q2 0 2 2v1q0 2 1.5 2T18 14V6l-3-3"/></svg><span></span><div><i></i></div><b></b></div>
   <div class="rb-pump"></div>
  </div>
  <div class="rb-alert" role="status"></div>`;
 document.getElementById('hud').append(box);
 const $=selector=>box.querySelector(selector);
 const region=$('.rb-head span'),remaining=$('.rb-head b'),place=$('.rb-place'),
  milestones=$('.rb-track div'),progress=$('.rb-track i'),next=$('.rb-next span'),away=$('.rb-next b'),
  petrol=$('.rb-petrol'),meter=$('.rb-fuel i'),gauge=$('.rb-fuel b'),status=$('.rb-fuel span'),
  pump=$('.rb-pump'),alert=$('.rb-alert');
 let previous=-1,lastCar,lastFuel=100,filledUntil=-1;
 return (id,q,run)=>{
  const coast=id===GREAT_OCEAN,route=journeys[id];
  if(!run||!coast&&!route){if(!box.hidden)box.hidden=true;return}
  const stops=coast?coastStops:route.stops,finish=stops.at(-1).s;
  if(box.hidden||previous!==id||lastCar!==q){
   previous=id;lastCar=q;lastFuel=100;filledUntil=-1;
   box.hidden=false;petrol.hidden=id!==NULLARBOR;
   milestones.replaceChildren();
   for(const stop of stops.slice(1,-1)){
    const dot=document.createElement('i');
    dot.style.left=100*stop.s/finish+'%';
    if(stop.border||stop.fuel||coast&&stop.s===greatOcean.checkpoint)dot.className='gate';
    milestones.append(dot)
   }
  }
  const s=q.dist<0?0:coast&&q.s<14&&q.dist>14?q.s+greatOcean.length:q.s;
  const i=Math.max(0,stops.findLastIndex(t=>t.s<=s)),here=stops[i],to=stops[i+1];
  const welcome=!!(i&&here.border&&s-here.s<125);
  const heading=coast?(s>=greatOcean.checkpoint?'Return':'Outbound'):stops.findLast(t=>t.s<=here.s&&t.border)?.border;
  const country=heading==='Northwest Territories'?'N.W.T.':heading==='South Australia'?'S. Australia':heading==='Western Australia'?'W. Australia':heading;
  box.classList.toggle('rb-welcome',welcome);
  set(region,welcome?'Welcome to':country||route.name);
  set(remaining,distance(finish-s));
  set(place,welcome?here.border:here.name);
  place.classList.toggle('rb-long',place.textContent.length>16);
  progress.style.width=(Math.min(1,Math.max(0,s/finish))*100).toFixed(2)+'%';
  set(next,to?.name||'Finish line');set(away,to?distance(to.s-s):'');
  next.classList.toggle('rb-long',next.textContent.length>16);
  const warning=coast?coastAlert(s,q,run):id===ARCTIC&&icy(s)?'Ice • Steer gently':'';
  if(id===NULLARBOR){
   const fuel=q.fuel??100;
   if(fuel>lastFuel+2)filledUntil=s+96;
   lastFuel=fuel;
   const filled=s<=filledUntil&&s>filledUntil-120;
   const index=route.pumps.findIndex(t=>t.s>=s-10),station=route.pumps[index];
   const d=station?station.s-s:Infinity;
   const needsFuel=d<210&&fuelRange*fuel/100<(route.pumps[index+1]?.s??finish)-s;
   const low=fuel<=30;
   petrol.classList.toggle('rb-low',low);
   petrol.classList.toggle('rb-filled',filled);
   meter.style.width=fuel.toFixed(1)+'%';
   set(status,fuel<=0?'NO FUEL • HALF SPEED':low?'LOW FUEL':'Fuel');
   set(gauge,Math.ceil(fuel)+'%');
   set(pump,filled?'Refuelled!':!station?'Last leg to Norseman':d<210?
    (q.x< -7.12?'Hold left':needsFuel?'← Refuel now':'← Left for fuel')+' · '+distance(d):'Next fuel · '+distance(d));
   petrol.classList.toggle('rb-empty',fuel<=0);
   petrol.classList.toggle('rb-urgent',needsFuel&&!filled);
  }
  set(alert,warning)
 }
}
