import assert from 'node:assert/strict';
import {gpCourses,SPA,MONZA,SUZUKA} from '../docs/gptracks.js';
import {gpWorld} from '../docs/gpworld.js';
import {courses,menuIds} from '../docs/courses.js';
import {chooseTrack,length,openRoad,bend,frame,grade,point} from '../docs/track.js';
import {fresh,pads} from '../docs/drive.js';
import {startRun,stepRun,stepFinish} from '../docs/race.js';
import {grid,simulate,neutral} from '../multiplayer/race.js';
import {group,V} from '../docs/render.js';

for(const [id,metres,relief] of [[SPA,7004,102.2],[MONZA,5793,12.8],[SUZUKA,5807,40.4]]){
 chooseTrack(id);
 const data=gpCourses[id];
 assert(menuIds.includes(id)&&!openRoad);
 assert.equal(length,metres);
 assert.equal(courses[id].path,data.path);
 assert(data.corners.every(([s,title],i)=>title&&s<metres&&s>(data.corners[i-1]?.[0]||0)));
 assert(frame(0).dir.z<-.99);
 assert(point(0).distanceTo(point(length))<1e-5);
 let hi=-Infinity,lo=Infinity,max=0;
 for(let i=0;i<metres;i++){
  const {pos,dir,up,right}=frame(i);
  assert(Math.abs(dir.dot(up))<1e-5&&Math.abs(up.dot(right))<1e-5);
  assert(Math.abs(bend(i))<.088); // inner kerb stays inside the turn radius
  assert(Math.abs(grade(i))<.183);
  max=Math.max(max,grade(i));hi=Math.max(hi,pos.y);lo=Math.min(lo,pos.y)
 }
 assert(Math.abs(hi-lo-relief)<1);
 if(id===SPA)assert(max>.16&&point(1360).y-point(1090).y>33);
 const root=group(),world=gpWorld(root);
 world.update(1,{s:0});root.updateWorldMatrix(true,true);
 let moving=0;
 root.traverse(o=>{if(o.moving)moving++});
 assert(moving>12);
 // Key sections of each crossing must remain clear below and above the
 // bridge. Intersect upward rays against the actual rendered triangles.
 const paths=id===SUZUKA?[2562,4918]:id===MONZA?[3219]:[6838];
 for(const s of paths){
  const {pos,at}=frame(s);
  const points=[-5,0,5].map(x=>at(x));
  let ceiling=Infinity;
  const a=V(),b=V(),c=V();
  root.traverse(o=>{
   if(!o.data)return;
   const {v,idx,sphere}=o.data;
   if(sphere.center.clone().applyMatrix4(o.matrixWorld).distanceTo(pos)>sphere.radius*o.scale.x+40)return;
   for(let j=0;j<idx.length;j+=3){
    a.fromArray(v,11*idx[j]).applyMatrix4(o.matrixWorld);
    b.fromArray(v,11*idx[j+1]).applyMatrix4(o.matrixWorld).sub(a);
    c.fromArray(v,11*idx[j+2]).applyMatrix4(o.matrixWorld).sub(a);
    const d=b.x*c.z-b.z*c.x;
    if(Math.abs(d)<1e-7)continue;
    for(const p of points){
     const x=p.x-a.x,z=p.z-a.z,u=(x*c.z-z*c.x)/d,w=(b.x*z-b.z*x)/d;
     if(u<0||w<0||u+w>1)continue;
     const y=a.y+b.y*u+c.y*w-p.y;
     if(y>.13)ceiling=Math.min(ceiling,y)
    }
   }
  });
  assert(ceiling>5.1,'Obstructed carriageway '+data.name+' at '+s);
  if(s===2562||s===3219)assert(world.underpasses.includes(s)&&ceiling<15)
 }
 if(id===SUZUKA){
  const a=frame(2562),b=frame(4918);
  assert(Math.abs(a.dir.dot(b.dir))<.65);
  assert(Math.hypot(a.pos.x-b.pos.x,a.pos.z-b.pos.z)<1.2);
  assert(b.pos.y-a.pos.y>14)
 }
 const laps=[];
 for(const boost of [true,false]){
  const r=startRun(fresh(),'trial',0,false,pads(null,boost),0,1);
  stepRun(r,210,0,true,false,false);
  assert(r.done&&r.laps[0]>=120000&&r.laps[0]<=180000);
  laps.push(r.laps[0]/1000)
 }
 const race=startRun(fresh(),'race',0,false,pads(null),.5,1,9);
 stepRun(race,310,0,true,false,false);stepFinish(race,240);
 assert.equal(race.field.length,10);assert(race.field.every(q=>q.lap>=2&&q.finish));
 const room=grid(['N','J','P','L'],false,0,id,2,true);
 simulate(room,540,room.field.map(()=>({...neutral(),auto:true})));
 assert(room.field.every(q=>q.laps.length===2&&q.finish>0&&q.roll.stopped));
 console.log(data.name,metres+' m, easy laps (boosts on/off):',laps.join(' / '),'s')
}
