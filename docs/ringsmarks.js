// Optional, local-only steering challenge. Markers are literary waypoints,
// not physics modifiers; ranks, lap times, collisions and the server are unchanged.
import {ringsChapters,ringsRoutes} from './rings.js';
const definitions=[
 ['hobbiton',.235,-2.8,'Bag End'],['ferry',.52,2.7,'Ferry landing'],
 ['oldforest',.42,-3.1,'Old Man Willow'],['barrows',.49,2.9,'Barrow passage'],
 ['bree',.62,-2.8,'Inn courtyard'],['ford',.48,3.0,'Bruinen ford'],
 ['rivendell',.78,-3.0,'Council courtyard'],['caradhras',.56,3.0,'Snow pass'],
 ['westgate',.81,-2.9,'West-gate'],['balrog',.52,2.7,'Durin’s bridge'],
 ['lorien',.53,-3.0,'Mallorn walk'],['helmsdeep',.88,2.9,'Glittering Caves'],
 ['marsh',.50,-3.0,'Marsh causeway'],['ithilien',.46,3.0,'Hidden refuge'],
 ['minas',.80,-2.7,'Citadel'],['shelob',.52,2.9,'Shelob’s lair'],
 ['baraddur',.52,-2.8,'Iron bridge'],['doom',.82,2.7,'Crack of Doom']
];
export function questMarks(id){
 const chapters=ringsChapters(id),length=ringsRoutes[id].length;
 return definitions.map(([key,u,x,label],i)=>{
  const j=chapters.findIndex(c=>c.key===key),a=chapters[j].s,b=chapters[j+1]?.s??length;
  return {id:i,key,s:a+(b-a)*u,x,label}
 });
}
export function newQuest(){return {collected:new Set(),last:null,flashUntil:-Infinity,lastLabel:'',count:0}}
export const MARK_WIDTH=1.97,MARK_REACH=4.8;
export function advanceQuest(state,marks,q,length,loop,time){
 state.now=time;
 const now={s:q.s,x:q.x,dist:q.dist};
 const previous=state.last;
 state.last=now;
 if(!previous||!Number.isFinite(q.dist)||!Number.isFinite(q.x)||q.dist<=previous.dist||q.dist-previous.dist>200)return false;
 // Interpolate lateral location along crossed segments. This works when
 // a slow device advances past the token between render updates.
 const travel=q.dist-previous.dist;
 let found=false;
 for(const p of marks){
  if(state.collected.has(p.id))continue;
  let d=p.s-previous.s;
  if(loop&&d< -MARK_REACH)d+=length;
  if(d< -MARK_REACH||d>travel+MARK_REACH)continue;
  const u=Math.max(0,Math.min(1,d/travel)),x=previous.x+(q.x-previous.x)*u;
  if(Math.abs(x-p.x)<=MARK_WIDTH){
   state.collected.add(p.id);state.count=state.collected.size;state.flashUntil=time+1.75;state.lastLabel=p.label;found=true
  }
 }
 return found
}
export function questHint(state,marks,s){
 const next=marks.find(m=>m.s>=s-4&&!state.collected.has(m.id));
 if(!next||next.s-s>108)return '';
 return (next.x<0?'←':'→')+' '+next.label+' · '+Math.max(0,Math.ceil((next.s-s)/5)*5)+' m'
}
