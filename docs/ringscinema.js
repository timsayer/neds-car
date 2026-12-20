// Distance-blocked original theatrical sequences. No film assets or footage.
// Animation is attached to travelled metres rather than cutscenes or cameras;
// all effects are cosmetic, continuous and predictable for multiplayer.
import {ringsChapters,ringsRoutes} from './rings.js';
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
export const challengeDefs=[
 ['amonhen',.59,-1,'URUK-HAI CROSSING'],
 ['helmsdeep',.23,1,'SIEGE INFANTRY'],
 ['pelennor',.46,-1,'ROHIRRIM CHARGE'],
 ['morgul',.62,1,'ORC COLUMN']
];
export function theatreChallenges(id){
 const c=ringsChapters(id),len=ringsRoutes[id].length;
 return challengeDefs.map(([key,u,side,name],i)=>{
  const j=c.findIndex(v=>v.key===key),start=c[j].s,end=c[j+1]?.s??len;
  return {id:i,key,s:start+u*(end-start),side,name}
 })
}
export function newTheatre(){return {last:null,passed:new Set(),cleared:new Set(),heard:new Set(),flashUntil:-1,lastText:''}}
export function advanceTheatre(state,events,q,len,loop,time){
 const prev=state.last;state.last={s:q.s,x:q.x,dist:q.dist};state.now=time;
 if(!prev||!Number.isFinite(q.x)||!Number.isFinite(q.dist)||!Number.isFinite(prev.dist)||q.dist<=prev.dist||q.dist-prev.dist>200)return false;
 const span=q.dist-prev.dist;let success=false;
 for(const e of events){
  if(state.passed.has(e.id))continue;
  let delta=e.s-prev.s;if(loop&&delta<0)delta+=len;
  if(delta<0||delta>span)continue;
  const x=prev.x+(q.x-prev.x)*delta/span;
  state.passed.add(e.id);
  if(x*e.side< -1.7){state.cleared.add(e.id);state.lastText='Clear!';success=true}
  else state.lastText='Missed clearance';
  state.flashUntil=time+1.5;
 }
 return success
}
export function theatreHint(state,events,s){
 const e=events.find(e=>!state?.passed.has(e.id)&&e.s>=s&&e.s-s<=100);
 if(e)return e.name+' · '+(e.side>0?'KEEP LEFT ←':'KEEP RIGHT →');
 if(state&&state.now<state.flashUntil)return state.lastText+' · '+state.cleared.size+'/'+events.length;
 return ''
}
// Lighting changes between vignettes. The sky is blended at chapter seams,
// and the driving surface remains legible even during the darkest scenes.
const blue=[[10,18,52],[29,44,76],[67,74,104]];
const storm=[[16,25,47],[42,52,72],[85,88,96]];
const amber=[[67,48,81],[133,88,106],[242,169,111]];
const red=[[37,27,50],[97,44,58],[193,98,65]];
const green=[[17,34,46],[45,76,73],[112,147,113]];
export const theatreGrades={
 hobbiton:[blue,.80],ferry:[blue,.68],oldforest:[green,.61],bombadil:[amber,.21],
 barrows:[storm,.55],bree:[blue,.76],weathertop:[storm,.76],trolls:[amber,.20],
 ford:[null,.04],rivendell:[null,0],caradhras:[storm,.23],westgate:[blue,.76],moria:[blue,.80],
 balrog:[red,.67],lorien:[null,.03],argonath:[null,0],amonhen:[amber,.24],
 emyn:[storm,.25],fangorn:[green,.48],edoras:[null,0],helmsdeep:[storm,.76],isengard:[storm,.42],
 marsh:[green,.59],blackgate:[red,.35],ithilien:[green,.40],dead:[green,.78],
 minas:[amber,.21],osgiliath:[storm,.47],pelennor:[amber,.14],morgul:[green,.75],
 shelob:[blue,.84],baraddur:[red,.45],doom:[red,.45],
 eagles:[amber,.08],coronation:[null,0],returnvalley:[amber,.09],scouring:[null,0],havens:[amber,.13],home:[null,0]
};
export function sceneGrade(ch,base,u){
 const [palette,level]=theatreGrades[ch.key]??[null,0];
 let dark=level,sky=palette??base;
 // Dawn visibly breaks when departing the Hornburg; the night under the
 // Party Tree fades slowly, not at a discontinuous realm boundary.
 if(ch.key==='helmsdeep'){const t=smooth((u-.70)/.30);dark*=1-.85*t;sky=sky.map((a,i)=>a.map((v,j)=>v+(amber[i][j]-v)*t))}
 if(ch.key==='doom'){const t=smooth((u-.78)/.22);dark*=1-.5*t}
 return {sky,dark}
}
// Use the game's existing original sound effects, at modest volume, once
// per pass. No film dialogue, film music or soundtrack is imported.
const cueDefs=[
 ['hobbiton',.05,'bells',-.2,.48,1.08],['hobbiton',.46,'thunder',.2,.27,1.67],
 ['hobbiton',.76,'thunder',-.2,.24,1.72],['weathertop',.39,'howl',.15,.31,.92],
 ['ford',.41,'air',-.15,.37,.86],['westgate',.37,'groan',-.24,.38,.83],
 ['moria',.45,'groan',.22,.38,.73],['balrog',.45,'snarl',.25,.52,.75],
 ['helmsdeep',.21,'thunder',-.2,.25,1.15],['helmsdeep',.57,'thunder',-.35,.47,.91],
 ['isengard',.37,'groan',-.25,.44,.63],['isengard',.68,'air',.3,.42,.76],
 ['osgiliath',.46,'howl',.2,.30,1.03],['pelennor',.27,'howl',-.2,.38,.85],
 ['pelennor',.63,'thunder',.2,.34,.92],['morgul',.51,'howl',.25,.32,.77],
 ['shelob',.49,'snarl',.2,.35,1.1],['doom',.82,'thunder',0,.54,.82]
];
export function theatreCues(id){
 const cs=ringsChapters(id),len=ringsRoutes[id].length;
 return cueDefs.map(([key,u,...sound],i)=>{const j=cs.findIndex(c=>c.key===key),a=cs[j].s,b=cs[j+1]?.s??len;return {id:i,s:a+(b-a)*u,sound}});
}
export function advanceTheatreCues(state,cues,q,len,loop,fx){
 const prev=state.soundLast;state.soundLast=q.dist;
 if(!Number.isFinite(prev)||!Number.isFinite(q.dist)||q.dist<=prev||q.dist-prev>160)return;
 for(const cue of cues){
  const lap=loop?Math.max(0,Math.floor((prev-cue.s)/len)+1):0,s=cue.s+len*lap;
  if(s<=prev||s>q.dist)continue;
  const key=cue.id+':'+lap;
  if(state.heard.has(key))continue;state.heard.add(key);fx?.(...cue.sound);
 }
}
