import {RINGS} from './rings.js';
import {journeys} from './journeys.js';
import {tourIds,GREAT_OCEAN} from './courses.js';
// Keep the original three-lap classic keys for existing family records.
const fallback=new Map();
// The shorter layouts use their own times. Keep earlier saved records intact.
export const recordLayout=track=>track===RINGS?4:track===29?6:[30,31,36,37,38].includes(track)?5:journeys[track]||track>=23?3:track===21||track===10||track===11||track===GREAT_OCEAN?2:1;
const keyFor=({type,night,level,track,count=3})=>'nedsCar.records.v'+recordLayout(track)+'.'+[type,tourIds.includes(track)?'tour'+track:night?'night':'day',level].join('.')+(count===3?'':'.'+count);
function read(key){
 if(fallback.has(key))return fallback.get(key);
 try{return localStorage.getItem(key)}catch{return null}
}
function write(key,value){
 try{localStorage.setItem(key,value);fallback.delete(key);return true}
 catch{fallback.set(key,value);return false}
}
export const initials=name=>String(name||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,3);
function saved(key){
 try{return JSON.parse(read('tour.'+key))}catch{return null}
}
const driverKey=id=>id?'nedsCar.driver.'+id:'nedsCar.driver';
export function driverName(){
 const id=saved('id');
 // Only the original profile inherits initials saved before family switching.
 const inherited=saved('profiles')?.[0]===id?read(driverKey()):null;
 return initials(read(driverKey(id)))||initials(inherited)||initials(saved('alias.'+id))||'NED'
}
function isEntry(e){
 return !!e&&e.name&&initials(e.name)===e.name&&Array.isArray(e.laps)&&[1,3,5,10].includes(e.laps.length)&&
 e.laps.every(v=>Number.isSafeInteger(v)&&v>0)&&e.laps.reduce((a,b)=>a+b,0)===e.total&&
 Number.isSafeInteger(e.date)&&Number.isInteger(e.place)&&e.place>=1&&e.place<=10
}
const empty=()=>({top:[],quick:null});
export function board(filter){
 try{
  const data=JSON.parse(read(keyFor(filter)));
  if(!Array.isArray(data?.top))return empty();
  const top=data.top.filter(isEntry).sort((a,b)=>a.total-b.total).slice(0,5);
  return {top,quick:isEntry(data.quick)?data.quick:top[0]||null};
 }catch{return empty()}
}
export const fastest=e=>e?Math.min(...e.laps):null;
export function record(run){
 if(!run.done||!['trial','race'].includes(run.type)||run.laps.length!==(run.count||3))return null;
 if(run.record)return run.record;
 const entry={id:Date.now().toString(36)+Math.random().toString(36).slice(-6),date:Date.now(),
  name:run.name||driverName(),laps:run.laps.slice(),total:run.lastSplit,place:run.place};
 if(run.online)return run.record={entry,rank:run.place,lapBest:false,lastBest:null,persistent:false};
 if(!isEntry(entry))return null;
 const table=board(run),lastBest=table.top[0]?.total??null;
 const lapBest=fastest(table.quick)==null||fastest(entry)<fastest(table.quick);
 if(lapBest)table.quick=entry;
 table.top.push(entry);table.top.sort((a,b)=>a.total-b.total);
 const rank=table.top.indexOf(entry)+1;table.top.length=Math.min(5,table.top.length);
 const persistent=write(keyFor(run),JSON.stringify(table));
 run.record={entry,rank,lapBest,lastBest,persistent};
 return run.record;
}
export function rename(run,value){
 const name=initials(value);
 if(!name||!run?.record)return;
 let b=board(run),e=run.record.entry;e.name=name;
 for(let row of [...b.top,b.quick])if(row&&row.id===e.id)row.name=name;
 write(driverKey(saved('id')),name);run.record.persistent=write(keyFor(run),JSON.stringify(b));
}
