import assert from 'node:assert/strict';
import {capitals,junctions} from '../docs/capitals.js';
import {frame,length,chooseTrack,bend,openRoad} from '../docs/track.js';
import {fresh,pads,advance} from '../docs/drive.js';
import {startRun,stepRun,stepFinish} from '../docs/race.js';
import {cityWorld} from '../docs/cityworld.js';
import {group,V} from '../docs/render.js';
import {grid,simulate,neutral} from '../multiplayer/race.js';
import {menuIds} from '../docs/courses.js';
import {geographic,projectPoznan} from '../docs/poznanroute.js';
import {localGreeting} from '../docs/strzeszyn.js';
assert.equal(localGreeting('sign=Birds%20%26%20Bees'),'Birds & Bees');
assert.equal(localGreeting('race=123456'),'');
assert.equal(localGreeting('sign=%3C%3E'),'');
assert.equal(localGreeting('sign='+'S'.repeat(128)).length,24);
for(const [lat,lon] of [[52.4086,16.934], [52.45610,16.86661], [52.38478,16.99742]]){
 const [x,n]=projectPoznan(lat,lon), [a,b]=geographic(V(x,0,-n));
 assert(Math.abs(a-lat)<1e-8&&Math.abs(b-lon)<1e-8)
}
const times=[];
for(const id of [29,30,31,36,37,38]){
 chooseTrack(id);
 const data=capitals[id],uk=id===29,pl=id===31;
 const metres=length;
 assert(!openRoad&&menuIds.includes(id));
 assert.equal(data.stops[0].s,0);
 assert(data.stops.every(({s},i)=>i===0||s>data.stops[i-1].s));
 assert.equal(data.stops.at(-1).s,length+14);
 assert(frame(0).pos.distanceTo(frame(length).pos)<.01);
 for(let s=0;s<length;s+=.5)assert(Math.abs(bend(s))<.09,'turn radius at '+s);
 assert.equal(data.bridges.length,id>=36?2:uk?4:pl?3:5);
 assert.equal(new Set(data.bridges.map(b=>b.name)).size,data.bridges.length);
 const root=group(null),world=cityWorld(root);
 if(pl){
  assert.equal(data.greeting,'Edd & Marta’s House');
  for(const item of ['Start and finish crowd','Friends on the pavement','House sign','Logan 1','Logan 2']){
   assert.equal(root.children.filter(o=>o.name===item).length,1,item)
  }
  assert(length>5100&&length<5400);
  assert(data.greetingS>data.stops.find(o=>o.name==='Literacka').s);
  assert(data.greetingS<data.stops.find(o=>o.name==='Plac Bystrzyckiego').s);
  for(const name of ['Strzeszyn','Park Alberta Camusa','Brzoza'])assert(root.children.some(c=>c.name===name),name)
 }
 const expected=id===36?['Colosseo','Basilica di San Pietro','Fontana di Trevi','Faro del Gianicolo','Pantheon','Castel Sant’Angelo']:
 id===37?['Országház','Mátyás-templom','Budavári Sikló','Budapest Eye','Operaház','Budavári Palota','Széchenyi fürdő']:
 id===38?['One World Trade Center','Oculus','Empire State Building','Chrysler Building','New York Public Library','Jane’s Carousel','Grand Central Terminal']:
 uk?['St Paul’s Cathedral','The Shard','Buckingham Palace','The Gherkin','20 Fenchurch Street','HMS Belfast','National Theatre','Royal Festival Hall','Shakespeare’s Globe','Tower of London','Palace of Westminster']:
 pl?['Ratusz','Katedra Poznańska','Browar Lech','Stary Browar','Stadion Poznań','Św. Ojca Pio','Maltanka','Palmiarnia Poznańska','Zamek Cesarski']:
 ['Le Louvre','Tour Eiffel','Arc de Triomphe','Palais Garnier','Les Invalides','Panthéon'];
 for(const name of expected)assert(world.sights.some(o=>o.name===name),name);
 for(const b of data.bridges){
  assert(root.children.some(n=>n.name===b.name));
  assert(world.isWater(frame(b.s).pos),b.name+' must cross water')
 }
 assert.equal(data.mapWater.length,id>=36?(id===36?2:1):uk?1:pl?4:3);
 // Check the actual walls, including the far bank and building corners.
 world.update(0,{s:0,speed:40});root.updateWorldMatrix(true,true);
 const sample=V();
 for(const obj of root.children){
  if(!obj.facade)continue;
  const v=obj.data.v;
  for(let i=0;i<v.length;i+=11){
   if(v[i+1]>1)continue;
   sample.fromArray(v,i).applyMatrix4(obj.matrixWorld);
   assert(!world.isWater(sample),obj.name+' foundation over water')
  }
 }
 let crossings=0,wasWet=false;
 for(let s=0;s<length;s+=1){
  const wet=world.isWater(frame(s).pos);
  if(wet&&!wasWet)crossings++;
  wasWet=wet
 }
 assert.equal(crossings,data.bridges.length);
 for(const place of junctions(id)){
  const {s,side,police}=place;
  world.update(s/40,{s,speed:40});root.updateWorldMatrix(true,true);
  const make=x=>Object.assign(fresh(),{dist:s-8.12,s:s-8.12,speed:40,x});
  const slow=make(side*4),pass=make(-side*4);
  assert.equal(advance(slow,0,.02).effect,police?'marshal':'yield');
  assert(!advance(pass,0,.02).effect);
  assert(Math.abs(slow.x)<2&&slow.speed<pass.speed*.6);
 }
 for(const boost of [true,false]){
  const q=fresh(),r=startRun(q,'trial',0,false,pads(null,boost),0,1);
  stepRun(r,pl?330:200,0,true,false,false);
  assert(r.done);
  const t=r.laps[0]/1000;times.push([data.name,boost,t]);
  assert(t>=60&&t<=90,'Duration '+t)
 }
 const race=startRun(fresh(),'race',0,false,pads(null),.5,1,9);
 stepRun(race,pl?420:215,0,true,false,false);stepFinish(race,210);
 assert.equal(race.field.length,10);assert(race.field.every(c=>c.lap>=2&&c.finish));
 const room=grid(Array.from({length:8},(_,j)=>'CAR'+j),false,0,id,3,true);
 assert.equal(room.count,3);simulate(room,pl?1400:720,room.field.map(()=>({...neutral(),auto:true})));
 assert(room.field.every(q=>q.laps.length===3&&q.finish>0&&q.roll.stopped));
 chooseTrack(0);chooseTrack(id);assert.equal(length,metres);
 assert(data.stops.every(({s},i)=>i===0||s>data.stops[i-1].s));
 console.log(data.name,world.sights.length,'models,',crossings,'bridges, ten solo karts and eight online karts finished')
}
console.log('Beginner laps (s)',times)
