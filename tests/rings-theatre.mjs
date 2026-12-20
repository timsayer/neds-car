// Original theatrical scenes: each trigger is distance-locked, optional,
// and deterministic, independent from player speed and remote race authority.
import assert from 'node:assert/strict';
import {ringsChapters,ringsRoutes,RINGS_LAYOUT} from '../docs/rings.js';
import {theatreChallenges,newTheatre,advanceTheatre,theatreHint,sceneGrade,theatreCues,advanceTheatreCues} from '../docs/ringscinema.js';
import {chooseTrack,length,frame,bend,grade} from '../docs/track.js';
assert.equal(RINGS_LAYOUT,4);
for(const id of [49,50]){
 chooseTrack(id);
 const cs=ringsChapters(id),ch=k=>cs.find(c=>c.key===k),span=k=>cs[cs.indexOf(ch(k))+1].s-ch(k).s;
 assert(span('hobbiton')>490,'two sweeping village circuits');
 assert(span('isengard')>300,'circumnavigate the tower');
 assert(span('minas')>205,'more city streets and gate spacing');
 const first=ch('hobbiton'),last=frame(span('hobbiton')*.99).pos;
 const points=Array.from({length:100},(_,j)=>frame(span('hobbiton')*j/100).pos);
 assert(Math.min(...points.map(p=>p.x))<-80&&Math.max(...points.map(p=>p.x))>100);
 assert(frame(ch('minas').s+span('minas')*.98).pos.y-frame(ch('minas').s).pos.y>25);
 // The tower sits in the inside of the orbit, approximately 55m from the
 // road at the midpoint; approach and getaway see distinct viewing angles.
 const tower=frame(ch('isengard').s+span('isengard')*.63).at(-55,0);
 const a=frame(ch('isengard').s+span('isengard')*.17).pos,b=frame(ch('isengard').s+span('isengard')*.86).pos;
 assert(a.distanceTo(tower)>25&&b.distanceTo(tower)>25);
 for(let i=0;i<length;i+=2){assert(Math.abs(bend(i))<.10);assert(Math.abs(grade(i))<.50)}
 const events=theatreChallenges(id);assert.equal(events.length,4);
 const state=newTheatre();let t=1;
 for(const e of events){
  const near=e.s-75;assert(theatreHint(state,events,near).includes(e.side>0?'KEEP LEFT':'KEEP RIGHT'));
  const x=-e.side*3.2;
  const a={s:e.s-12,dist:e.s-12,x},b={s:e.s+12,dist:e.s+12,x};
  advanceTheatre(state,events,a,length,id===49,t++);
  assert(advanceTheatre(state,events,b,length,id===49,t++),'safe lane counts on missed render frame');
  assert(state.cleared.has(e.id));
  assert(!advanceTheatre(state,events,{...a,dist:a.dist},length,id===49,t++),'reverse does not score');
 }
 assert.equal(state.cleared.size,events.length);
 const fail=newTheatre(),e=events[0];
 advanceTheatre(fail,events,{s:e.s-4,dist:e.s-4,x:e.side*3},length,id===49,0);
 assert(!advanceTheatre(fail,events,{s:e.s+4,dist:e.s+4,x:e.side*3},length,id===49,1));
 assert(fail.passed.has(e.id)&&!fail.cleared.has(e.id));
 const cues=theatreCues(id),audible=[];const snd=newTheatre(),emit=(...v)=>audible.push(v);
 for(const c of cues){advanceTheatreCues(snd,cues,{dist:c.s-5},length,id===49,emit);advanceTheatreCues(snd,cues,{dist:c.s+5},length,id===49,emit)}
 assert.equal(audible.length,cues.length);
 const day=[[50,110,180],[130,180,220],[220,225,200]];
 assert(sceneGrade(first,day,.2).dark>.7);
 assert(sceneGrade(ch('helmsdeep'),day,.95).dark<sceneGrade(ch('helmsdeep'),day,.3).dark);
 assert(sceneGrade(ch('doom'),day,.9).dark<sceneGrade(ch('doom'),day,.1).dark);
 console.log(id,'theatrical curves, fade, four fair lane clearances and high-speed interpolation')
}
