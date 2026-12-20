import {ringsRoutes} from './rings.js';
import {questMarks,questHint} from './ringsmarks.js';
import {theatreChallenges,theatreHint} from './ringscinema.js';
import {PAMPLONA,encierro} from './pamplona.js';
import {northern,WILD} from './northern.js';
import {capitals} from './capitals.js';
import {townEntry} from './townentry.js';
import {journeys,NULLARBOR,ARCTIC} from './journeys.js';
import {expeditions,meetingAt,HALF,strand,outward,tideLine} from './expeditions.js';
import {ghanWarning} from './ghan.js';
import {greatOcean,GREAT_OCEAN,opposite} from './australia.js';
import {fuelRange,icy,lastPump,needsStop} from './roadplay.js';
import {trafficAhead,truckGap} from './freight.js';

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

function tripAlert(trip,s,q,run){
 const near=outward(s);
 if(trip.region==='red'){
  const warning=ghanWarning(q);
  if(warning)return warning
 }
 if(trip.region==='west'&&near>=4360&&near<4980){
  if(strand(s)){
   const offset=(s>HALF?-q.x:q.x)-tideLine(near);
   return offset<-.9?'Deep water · Slow':offset>1.65?'Soft sand · Slow':'Wet sand · Fast line'
  }
  if(s<HALF&&near<4500||s>=HALF&&near>=4880)return 'Follow the waterline'
 }
 if(trip.journey)return '';
 const across=meetingAt(trip.id,s);
 if(across!=null&&run.field.some(c=>c!==q&&!c.dnf&&c.finish==null&&meetingAt(trip.id,c.s)!=null&&across>=c.s&&across-c.s<205))return 'Oncoming! Keep left';
 if(s>HALF-310&&s<HALF)return 'Turnaround in '+distance(HALF-s);
 if(s>=HALF&&s<HALF+140)return 'Checkpoint passed';
 return ''
}
export function roadbook(){
 const cue=document.getElementById('houseCue');
 const title=cue.querySelector('span');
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
  <div class="rb-alert" role="status"></div>
  <div class="rb-quest" aria-label="Steer through the optional golden quest marks" hidden><span></span><b></b></div>`;
 document.getElementById('hud').append(box);
 const $=selector=>box.querySelector(selector);
 const region=$('.rb-head span'),remaining=$('.rb-head b'),place=$('.rb-place'),
  milestones=$('.rb-track div'),progress=$('.rb-track i'),next=$('.rb-next span'),away=$('.rb-next b'),
  petrol=$('.rb-petrol'),meter=$('.rb-fuel i'),gauge=$('.rb-fuel b'),status=$('.rb-fuel span'),
  pump=$('.rb-pump'),alert=$('.rb-alert'),quest=$('.rb-quest'),questCue=quest.querySelector('span'),questTotal=quest.querySelector('b');
 let previous=-1,lastCar,lastFuel=100,filledUntil=-1,marks=[],encounters=[];
 return (id,q,run)=>{
  const coast=id===GREAT_OCEAN,trip=expeditions[id],route=id===PAMPLONA?encierro:trip||ringsRoutes[id]||northern[id]||journeys[id]||capitals[id];
  const d=route?.greetingS-q.s;
  const showHouse=!!(run&&route?.greeting&&d<186&&d>=-22);
  if(cue.hidden===showHouse)cue.hidden=!showHouse;
  if(showHouse)set(title,route.greeting);
  if(!run||!coast&&!route){if(!box.hidden)box.hidden=true;return}
  const stops=coast?coastStops:route.stops,finish=stops.at(-1).s;
  if(box.hidden||previous!==id||lastCar!==q){
   previous=id;lastCar=q;lastFuel=100;filledUntil=-1;
   box.hidden=false;petrol.hidden=id!==NULLARBOR;quest.hidden=!ringsRoutes[id];marks=ringsRoutes[id]?questMarks(id):[];encounters=ringsRoutes[id]?theatreChallenges(id):[];
   milestones.replaceChildren();
   for(const stop of stops.slice(1,-1)){
    if(northern[id]&&stop.kind!=="signature"&&stop.kind!=="bridge")continue;
    const dot=document.createElement('i');
    dot.style.left=100*townEntry(id,stop)/finish+'%';
    if(northern[id]||stop.border||stop.fuel||coast&&stop.s===greatOcean.checkpoint||trip&&stop.s===HALF)dot.className='gate';
    milestones.append(dot)
   }
  }
  const s=q.dist<0?0:(coast||ringsRoutes[id]&&!ringsRoutes[id].journey||id===PAMPLONA||route?.coastline&&!route.journey||route?.city||trip&&!trip.journey)&&q.s<14&&q.dist>14?q.s+(route?.length??greatOcean.length):q.s;
  const i=Math.max(0,stops.findLastIndex(t=>townEntry(id,t)<=s)),here=stops[i],to=stops[i+1];
  const welcome=!!(i&&here.border&&s>=here.s&&s-here.s<82);
  const heading=trip?(!trip.journey&&s>=HALF?'To '+trip.from:trip.region==='east'?'Port Douglas':'To '+trip.to):coast?(s>=greatOcean.checkpoint?'Return':'Outbound'):stops.findLast(t=>t.s<=here.s&&t.border)?.border;
  const country=heading==='Northwest Territories'?'N.W.T.':heading==='South Australia'?'S. Australia':heading==='Western Australia'?'W. Australia':heading;
  box.classList.toggle('rb-welcome',welcome);
  const trail=northern[id]?here.county+(id===WILD?' · '+here.index+'/188':''):'';
  set(region,trail?trail:welcome?'Welcome to':country||route.name);
  set(remaining,distance(finish-s));
  set(place,welcome?here.border:here.name);
  place.classList.toggle('rb-long',place.textContent.length>16);
  progress.style.width=(Math.min(1,Math.max(0,s/finish))*100).toFixed(2)+'%';
  set(next,to?.name||'Finish line');set(away,to?distance(townEntry(id,to)-s):'');
  next.classList.toggle('rb-long',next.textContent.length>16);
  let warning=trip?tripAlert(trip,s,q,run):coast?coastAlert(s,q,run):id===ARCTIC&&icy(s)?'Ice • Steer gently':'';
  if(ringsRoutes[id]&&here.detail){
   const u=(s-here.s)/Math.max(1,(to?.s??finish)-here.s);
   const beats={hobbiton:[[0,'Bilbo’s birthday · Follow the lanterns'],[.07,'Enter Bag End'],[.28,'Party Tree · Fireworks overhead'],[.76,'The celebration continues']],home:[[.04,'Welcome home · Bag End'],[.27,'The Shire restored']],
    ferry:[[.22,'Across Bucklebury Ferry']],barrows:[[.32,'Enter the ancient barrow']],
    bree:[[.40,'Through the Prancing Pony’s courtyard']],ford:[[.28,'The flood of Bruinen approaches']],
    rivendell:[[.26,'Cross the waterfall'],[.66,'Into the Council courtyard']],
    westgate:[[.46,'The Watcher stirs'],[.60,'The Doors of Durin open']],
    moria:[[.32,'Through the Chamber of Mazarbul · Balin’s tomb']],
    helmsdeep:[[0,'Night siege · Approach the Hornburg'],[.35,'Through the fortress gate'],[.55,'The Deeping Wall erupts'],[.76,'Enter Aglarond · the Glittering Caves']],
    isengard:[[0,'Orthanc ahead'],[.22,'Ents attack the tower and works'],[.50,'Floodwater · Wind around Orthanc']],
    pelennor:[[0,'The Rohirrim charge!'],[.25,'Winged Nazgûl overhead'],[.59,'The battle of the Pelennor']],
    minas:[[.05,'Climb through the seven gates'],[.63,'Upper city · White Tree'],[.80,'Smoke at the Citadel · Gandalf and Pippin']],
    baraddur:[[.27,'Cross the iron bridge towards Mount Doom']],
    doom:[[.60,'Enter the Cracks of Doom'],[.75,'Watch for the Ring above the fissure']]};
   const step=beats[here.key]?.findLast(b=>b[0]<=u);
   warning=theatreHint(run.ringsTheatre,encounters,q.s)||(step?.[1]??here.detail);
   const state=run.ringsQuest;
   set(questTotal,(state?.count??0)+'/'+marks.length);
   set(questCue,state?(state.count===marks.length?'Quest complete!':state.now<state.flashUntil?'✓ '+state.lastLabel:questHint(state,marks,q.s)||'Quest marks'):'Quest marks');
  }
  if(here.kind==='signature')warning='★ Signature Point';
  if(here.kind==='detour')warning='Viewpoint or side trip';
  if(route?.city){
   if(showHouse)warning=d>45?'On the left in '+distance(d):'← Wave to Logan!'
   const obstacle=route.junctions.find(h=>h.s-s>0&&h.s-s<113);
   if(id===29){
    const zone=route.slowZones.findIndex(z=>s>=z.start-48&&s<z.end+9);
    if(zone>=0)warning=['↶ Globe circuit','↶ Parliament Square','Through the Tower'][zone];
    const stops=route.stops;
    for(const [name,d,label] of [['Borough Market',10,'Pearly King & Queen'],['HMS Belfast',11,'HMS Belfast'],['Golden Hinde',-2,'Golden Hinde'],['Parliament Square west',20,'Nelson Mandela'],['Churchill',18,'Winston Churchill']]){
     const ahead=stops.find(a=>a.name===name).s+d-s;
     if(ahead<40&&ahead> -6)warning=label
    }
   }
   if(obstacle)warning=(obstacle.kind||(obstacle.police?'Police':'Tourists'))+(obstacle.side>0?' · Keep left':' · Keep right')
  }
  if(id===NULLARBOR){
   const fuel=q.fuel??100;
   if(fuel>lastFuel+2)filledUntil=s+96;
   lastFuel=fuel;
   const filled=s<=filledUntil&&s>filledUntil-120;
   // Once the divider begins, the driver is committed to a lane.
   // Warn *before* that split, not at the point of passing the pumps.
   const station=route.pumps.find(t=>t.s>=s+(q.x< -9.7?-2:45));
   const d=station?station.s-s:Infinity;
   const inLane=q.x< -9.7&&d<120;
   const last=station===lastPump;
   const near=d<(last?370:265);
   const needsFuel=near&&needsStop(q,station);
   const low=fuel<=30,empty=fuel<=0,reserve=empty&&s>lastPump.s+2;
   const truck=trafficAhead(q,143);
   if(truck&&q.x> -7.1){
    warning=truckGap(truck,q)<0?'Road train alongside':'Road train ahead'
   }
   petrol.classList.toggle('rb-low',low);
   petrol.classList.toggle('rb-filled',filled);
   meter.style.width=fuel.toFixed(1)+'%';
   set(status,reserve?'RESERVE · 75% SPEED':empty?'EMPTY · HALF SPEED':low?'LOW FUEL':'Fuel');
   set(gauge,Math.ceil(fuel)+'%');
   const canFinish=fuel*fuelRange/100>=finish-s;
   const guide=!station?'To Norseman':canFinish?'Enough to finish':!near?'Next fuel':
    last?'← Last fuel':needsFuel?'← Refuel now':'← Fuel or skip';
   set(pump,filled?'Full tank · Merge right':inLane?'Fuel lane · Slow':
    !station||canFinish?guide:guide+' · '+distance(d));
   petrol.classList.toggle('rb-empty',fuel<=0);
   petrol.classList.toggle('rb-urgent',needsFuel&&!filled);
  }
  set(alert,warning)
 }
}
