import {RINGS,RINGS_JOURNEY,ringsFormat} from './rings.js';
import {MONACO} from './monaco.js';
import {EIGHT} from './eight.js';
import {SANTA} from './santa.js';
import {PAMPLONA} from './pamplona.js';
import {NORTH,WILD} from './northern.js';
import {LAVA} from './volcano.js';
import {SPA,MONZA,SUZUKA} from './gptracks.js';
// The printed numbers and the order of browsing belong to the catalogue.
// All records, track geometry, invitations and multiplayer packets use the
// original course ids. The two formats of an Australian drive share a number.
import {LONDON,PARIS,POZNAN} from './capitals.js';
import {NED,POLLY,JESSE,courses, menuIds, tours, family, isClassic, SUMMIT, MOON, RING, SILVERSTONE, GOODWOOD, GREAT_OCEAN} from './courses.js';
import {expeditions} from './expeditions.js';
import {journeys,NULLARBOR} from './journeys.js';
export const baseId=id=>id===RINGS_JOURNEY?RINGS:expeditions[id]?.base??id;
export const categories=[
 {key:'theme',label:'Themed',ids:[...tours.keys(),SUMMIT,MOON,LAVA,EIGHT,SANTA]},
 {key:'classic',label:'Classics',ids:menuIds.filter(isClassic)},
 {key:'circuit',label:'Race circuits',ids:[RING,SILVERSTONE,GOODWOOD,SPA,MONZA,SUZUKA]},
 {key:'city',label:'City races',ids:menuIds.filter(id=>courses[id].city||id===PAMPLONA||id===MONACO)},
 {key:'road',label:'Road trips',ids:menuIds.filter(id=>id===NORTH||journeys[id]&&id!==NULLARBOR&&!ringsFormat(id))},
 {key:'australia',label:'Australia',ids:[GREAT_OCEAN,NULLARBOR,...menuIds.filter(id=>expeditions[id])]},
 {key:'family',label:'Family Race',ids:[...family,RINGS]}
];
export const trackOrder=categories.flatMap(category=>category.ids);
const previews=[...menuIds].sort((a,b)=>a-b);
const gallery=new Map(trackOrder.map((id,i)=>[id,{
 id,number:String(i+1).padStart(2,'0'),
 category:categories.find(group=>group.ids.includes(id)),
 name:expeditions[id]?courses[id].name.split(' •')[0]:courses[id].name,
 preview:previews.indexOf(id)
}]));
export const listing=id=>gallery.get(baseId(id));
export function adjacentTrack(id,delta){
 const n=trackOrder.length;
 return trackOrder[(trackOrder.indexOf(baseId(id))+n+delta)%n]
}
export function description(id){
 const course=courses[id];
 if(isClassic(id))return course.feature+' • Original kart only';
 return course.feature
}
function subtitle(id){
 if(isClassic(id))return id===5?'Original kart':'Original Reaper kart';
 if(id===RINGS)return 'Tim · 39 stages in Solo';
 if(expeditions[id])return 'Loop or one way';
 if(id===NORTH)return 'Scotland • Loop';
 if(id===WILD)return 'Ireland • One way';
 if(journeys[id]){
  const region={39:'California',40:'New Zealand',41:'Norway',42:'Argentina to Chile'}[id];
  return region?region+' • One way':'One way'
 }
 if(id===GREAT_OCEAN)return 'Out and back';
 return {
  0:'Mountain marina',1:'Rock arches',2:'Rainforest ford',3:'Cherry blossom',4:'Ice spires',
  [SUMMIT]:'Suspension bridge',[MOON]:'Low gravity',[RING]:'Germany',[SILVERSTONE]:'British GP',[GOODWOOD]:'West Sussex',
  [NED]:'Yeti ambush',[POLLY]:'Mermaids and unicorns',[JESSE]:'Team Spidey',
  [EIGHT]:'Figure of eight',[PAMPLONA]:'Running of the bulls',[SANTA]:'Sleigh chase',
  [LONDON]:'England',[PARIS]:'France',[POZNAN]:'Poland',
  [LAVA]:'Escape the eruption',[SPA]:'Belgium',[MONZA]:'Italy',[SUZUKA]:'Japan',
  36:'Italy',37:'Hungary',38:'USA',[MONACO]:'Monte Carlo • Grand Prix'
 }[id]
}
function tag(name,value){
 const el=document.createElement(name);
 if(value!=null)el.textContent=value;
 return el
}
function icon(key){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),use=document.createElementNS(ns,'use');
 svg.setAttribute('viewBox','0 0 32 32');svg.setAttribute('aria-hidden','true');
 use.setAttribute('href','#'+key+'Icon');svg.append(use);return svg
}
export function trackBrowser(current,choose){
 const dialog=document.getElementById('mapLibrary');
 const tabs=document.getElementById('mapGroups'),list=document.getElementById('mapList');
 const number=document.getElementById('mapTotal');
 number.textContent=trackOrder.length+' maps';
 const buttons=categories.map(group=>{
  const b=tag('button');
  b.dataset.group=group.key;b.setAttribute('aria-controls','mapList');
  b.append(icon(group.key),tag('span',group.label),tag('small',group.ids.length));
  b.onclick=()=>show(group);tabs.append(b);
  return b
 });
 function show(group){
  const active=baseId(current());
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',categories[i]===group));
  list.dataset.section=group.key;list.classList.toggle('postcards',group.ids.length<=3);
  list.replaceChildren();
  list.setAttribute('aria-label',group.label);
  for(const id of group.ids){
   const {name,number,preview}=listing(id);
   const card=tag('button'),image=tag('i'),title=tag('span',name);
   card.dataset.track=id;card.setAttribute('aria-pressed',id===active);
   const rows=Math.ceil(previews.length/5);
   image.style.backgroundSize='500% '+rows*100+'%';
   image.style.backgroundPosition=preview%5*25+'% '+Math.floor(preview/5)*100/(rows-1)+'%';
   if(group.key==='australia'){
    const trip=expeditions[id];
    title.append(tag('em',trip?trip.from+' to '+trip.to:id===NULLARBOR?'Ceduna to Norseman':'Aireys Inlet to the Twelve Apostles'))
   }
   title.append(tag('small',subtitle(id)));
   card.append(image,tag('b',number),title);
   card.onclick=()=>{dialog.close();choose(id===active?current():id)};
   list.append(card)
  }
  list.scrollTop=0;
  if(dialog.open)reveal()
 }
 function reveal(){
  const card=list.querySelector('[aria-pressed=true]');
  if(card)card.scrollIntoView({block:'nearest'})
 }
 dialog.addEventListener('keydown',e=>e.stopPropagation());
 document.getElementById('mapsClose').onclick=()=>dialog.close();
 return ()=>{
  const group=listing(current()).category;
  show(group);dialog.showModal();buttons[categories.indexOf(group)].focus({preventScroll:true});reveal()
 }
}
