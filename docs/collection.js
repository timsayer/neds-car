// Solo milestones never award ranked points, coins or XP. Profile totals are
// capped at the last prize. The ranked component is added by the race server.
import {features,paint,JESSE} from './courses.js';
import {SANTA} from './santa.js';
export const lapTargets=[0,0,0,1,5,10,15,20,30,50];
export const vehicles=lapTargets.slice(3).map((goal,i)=>({
 slot:1,id:i+3,key:'laps',goal,name:features[1][i+4]
}));
export const guests=[
 {slot:0,id:28,key:'santa',goal:1,name:'Santa',track:SANTA},
 {slot:0,id:29,key:'web',goal:3,name:'Spidey',track:JESSE}
];
export const prizes=[...guests,...vehicles];
export function owned(progress,slot,id){
 const prize=prizes.find(p=>p.slot===slot&&p.id===id);
 return !prize||progress[prize.key]>=prize.goal
}
const empty=()=>({laps:0,web:0,santa:false});
const clamp=(x,max)=>Number.isSafeInteger(x)?Math.min(max,Math.max(0,x)):0;
const clean=g=>({laps:clamp(g?.laps,50),web:clamp(g?.web,3),santa:g?.santa===true});
const highest=(a,b)=>({laps:Math.max(a.laps,b.laps),web:Math.max(a.web,b.web),santa:a.santa||b.santa});
const delta=(a,b)=>a.laps>b.laps||a.web>b.web||(a.santa&&!b.santa);
const uuid=()=>crypto.randomUUID().replaceAll('-','');
// Each installation contributes its own high-water marks. A restored phone
// starts at zero contribution, even when its owner has already earned rewards.
// A lost server reply can be replayed without ever counting those laps twice.
export function collection(saved,store){
 const device=/^[a-f0-9]{32}$/.test(saved?.device)?saved.device:uuid();
 let mine=clean(saved?.mine),ack=clean(saved?.ack),cloud=clean(saved?.cloud);
 let paints=Number(saved?.paints)&3;
 const save=()=>store({device,mine,ack,cloud,paints});
 const totals=()=>clean({laps:cloud.laps+mine.laps-ack.laps,web:cloud.web+mine.web-ack.web,santa:mine.santa||cloud.santa});
 const fresh=before=>{
  const after=totals();
  return prizes.filter(p=>before[p.key]<p.goal&&after[p.key]>=p.goal)
 };
 const completed=new WeakSet();
 return {
  totals,get paints(){return paints},get pending(){return delta(mine,ack)},
  request:()=>({action:'garage',device,...mine}),
  finish(run){
   if(completed.has(run)||run.online||!run.done||run.retired||!['race','trial'].includes(run.type)||
    ![1,3,5,10].includes(run.count)||run.laps?.length!==run.count||run.laps.some(t=>!(t>0)))return [];
   completed.add(run);
   const before=totals();
   const won=run.type==='race'&&run.place===1&&run.field?.length>1;
   mine=clean({laps:mine.laps+run.count,web:mine.web+Number(won&&run.track===JESSE),
    santa:mine.santa||!!(won&&run.track===SANTA&&run.santa)});
   save();return fresh(before)
  },
  accept(reply,sent){
   if(!reply?.ok||!('garage' in reply))throw Error('Garage sync unavailable');
   const before=totals();
   paints|=Number(reply.paints)&3;
   // A plain read cannot tell whether an earlier POST reached the server.
   // Re-send our counters first in that case, even after restoring a key.
   if(sent?.device===device&&reply.garage){
    ack=highest(ack,clean(sent));cloud=highest(cloud,clean(reply.garage))
   }else if(!delta(mine,ack))cloud=highest(cloud,clean(reply.garage));
   save();return fresh(before)
  }
 }
}

// Give some computer opponents a new look while keeping each kart's lane,
// pace, start number and collision behaviour. Leave the sleigh and stories alone.
export function guestGrid(run,design,random=Math.random){
 if(run.online||run.story||run.santa||run.type!=='race')return;
 const heads=[20,21,22,23,24,25,26,27].filter(i=>i!==design[0]);
 const bodies=vehicles.map(p=>p.id).filter(i=>i!==design[1]);
 const take=list=>list.splice(Math.floor(random()*list.length),1)[0];
 for(let i=1;i<run.field.length;i+=3){
  const car=run.field[i],head=take(heads),body=take(bodies);
  car.design[0]=head;car.design[1]=body;
  if(body===3)car.design[2]=3;
  if(body===4)car.design[2]=0;
  if(body===7)car.design[2]=7;
  car.bot.name=features[0][head+1];
  car.bot.paint=paint[car.design[2]]
 }
}
