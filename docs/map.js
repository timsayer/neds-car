import {northern,chart} from './northern.js';
import {capitals} from './capitals.js';
import {RING} from './courses.js';
import {expeditions,twoWay,meetingAt,checkpoint} from './expeditions.js';
import {northOffset} from './nordschleife.js';
import {length,frame,current,openRoad} from './track.js';
import {LINE,placeNo} from './race.js';
import {clamp,TAU} from './render.js';

const W=240;
const colour=b=>'#'+b.paint.toString(16).padStart(6,'0');
function ink({paint}){
 const r=paint>>16,g=paint>>8&255,b=paint&255;
 return .213*r*r+.715*g*g+.072*b*b<14000?'white':'#08102c'
}
function path(s){
 if(northern[current])return chart(northern[current],s);
 const f=frame(s),a=current===RING?northOffset:twoWay(current)||expeditions[current]?Math.PI/2:0;
 return {x:f.pos.x*Math.cos(a)-f.pos.z*Math.sin(a),y:f.pos.x*Math.sin(a)+f.pos.z*Math.cos(a),angle:Math.atan2(f.dir.x,-f.dir.z)+a}
}
function geometry(course){
 const plot=course?.path??path,distance=course?.length??length;
 const flagAt=course?distance:(openRoad?length:0)+LINE;
 const coast=twoWay(current)||!!expeditions[current],H=coast?128:174;
 const count=northern[current]||current===RING?1500:360;
 const points=Array.from({length:count},(_,i)=>plot(i*distance/count));
 const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
 const left=Math.min(...xs),top=Math.min(...ys);
 const w=Math.max(...xs)-left,h=Math.max(...ys)-top;
 const scale=Math.min((W-52)/w,(H-47)/h);
 const project=({x,y,angle})=>({x:W/2+scale*(x-left-w/2),y:H/2+scale*(y-top-h/2)*(expeditions[current]?5:1),angle});
 const canvas=document.createElement('canvas');canvas.width=W*2;canvas.height=H*2;
 const c=canvas.getContext('2d');c.scale(2,2);
 const water=capitals[current]?.mapWater;
 if(water){
  c.beginPath();
  for(const poly of water){
   const start=project(poly[0]);c.moveTo(start.x,start.y);
   for(const v of poly){const p=project(v);c.lineTo(p.x,p.y)}
   c.closePath()
  }
  c.fillStyle='#0d89b9';c.fill('evenodd');c.strokeStyle='#64dfff';c.lineWidth=1.6;c.stroke()
 }
 c.beginPath();c.lineJoin='round';
 for(let p of points){const {x,y}=project(p);c.lineTo(x,y)}
 if(!openRoad&&!course)c.closePath();
 for(let [width,col] of northern[current]?[[5,"#071732"],[2.6,"#89fff3"]]:water?[[8,'#061329'],[5,'#f7f5dc'],[2.3,'#647383']]:current===RING?[[6,'#050921'],[4,'#dce6ff'],[1.8,'#545680']]:[[16,'#050921'],[12,'#dce6ff'],[7,'#545680']]){
  c.lineWidth=width;c.strokeStyle=col;c.stroke()
 }
 const flag=project(plot(flagAt));
 c.save();c.translate(flag.x,flag.y);c.rotate(flag.angle);
 for(let i=-3;i<3;i++)for(let j=-1;j<=0;j++){
  c.fillStyle=(i+j)%2?'white':'#050921';c.fillRect(i*3,j*4,3.2,4.1)
 }
 c.restore();
 return {canvas,project,coast,H,plot,flagAt};
}
export function relativeGap(car,player){
 if(car.finish!=null)return 'Finished';
 const d=Math.round(car.dist-player.dist);
 return d===0?'Level':Math.abs(d)+' m '+(d>0?'ahead':'behind');
}
function circle(c,x,y,r,fill,stroke){
 c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=fill;c.fill();
 if(stroke){c.lineWidth=2.1;c.strokeStyle=stroke;c.stroke()}
}
// Draw exact anchors first. When karts are nose to tail, fan out just their
// numbered badges and connect them to the true positions on the racing line.
// Each leg of Great Ocean Road occupies the same physical road. Use the
// space above it for drivers heading out and below for drivers coming back.
function coastalBadges(dots,field,H){
 const out=[],back=[];
 for(let i=1;i<dots.length;i++){
  const car=field[i];
  (car.finish!=null||openRoad||car.s<checkpoint(current)?out:back).push(dots[i])
 }
 for(const leg of [out,back]){
  leg.sort((a,b)=>a.x-b.x);
  let left=13;
  leg.forEach((dot,i)=>{
   dot.y=leg===out?21:H-21;
   dot.x=clamp(dot.x,left,W-13-25*(leg.length-1-i));
   left=dot.x+25
  })
 }
}
function drawCars(c,track,field){
 const {H,coast}=track;
 const positions=field.map(car=>track.project(track.plot(car.finish!=null?track.flagAt:car.s)));
 const dots=positions.map(({x,y})=>({x,y}));
 if(coast)coastalBadges(dots,field,H);
 else for(let n=0;n<12;n++)for(let i=0;i<dots.length;i++)for(let j=i+1;j<dots.length;j++){
  const a=dots[i],b=dots[j];
  const vx=b.x-a.x,vy=b.y-a.y,d=Math.hypot(vx,vy),space=i?22:25;
  if(d>=space)continue;
  const angle=d<.35?j*2.4:Math.atan2(vy,vx);
  const shift=(space-d)*(i?.5:1);
  const dx=Math.cos(angle)*shift,dy=Math.sin(angle)*shift;
  if(i){a.x=clamp(a.x-dx,12,W-12);a.y=clamp(a.y-dy,12,H-12)}
  b.x=clamp(b.x+dx,12,W-12);b.y=clamp(b.y+dy,12,H-12)
 }
 for(let i=1;i<dots.length;i++){
  const a=positions[i],b=dots[i],col=colour(field[i].bot);
  c.strokeStyle=col;c.lineWidth=2.4;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
  circle(c,a.x,a.y,3.6,col)
 }
 c.font=coast?'bold 17px Arial':'bold 15px Arial';c.textAlign='center';c.textBaseline='middle';
 for(let i=1;i<dots.length;i++){
  const {x,y}=dots[i];
  const bot=field[i].bot;
  circle(c,x,y,coast?11.5:10,colour(bot),'#080c27');
  c.fillStyle=ink(bot);c.fillText(bot.id+1,x,y+.7);
 }
 const me=positions[0];c.save();c.translate(me.x,me.y);c.rotate(me.angle);
 circle(c,0,0,14,'#091534','#ffe04d');
 c.beginPath();c.moveTo(0,-11);c.lineTo(8,8);c.lineTo(0,4);c.lineTo(-8,8);c.closePath();
 c.fillStyle='white';c.fill();c.restore()
}
export function circuitMap(){
 const box=document.getElementById('raceMap'),canvas=document.getElementById('mapView');
 const ctx=canvas.getContext('2d'),gaps=document.getElementById('gaps');
 let track,rows=[],last=-1;
 function setup(run){
  box.hidden=run?.type!=='race';
  if(box.hidden)return;
  track=geometry(run.course);last=-1;gaps.replaceChildren();
  canvas.height=track.H*2;
  box.classList.toggle('coastal',track.coast);
  rows=run.field.slice(1).map(({bot})=>{
   const el=document.createElement('div'),badge=document.createElement('b');
   const name=document.createElement('span'),gap=document.createElement('span');
   badge.style.backgroundColor=colour(bot);badge.textContent=bot.id+1;
   badge.style.color=ink(bot);
   name.textContent=bot.name;el.append(badge,name,gap);gaps.append(el);
   return {el,gap,id:bot.id}
  });
  update(run)
 }
 function update(run){
  if(box.hidden||run.elapsed-last<.05)return;
  last=run.elapsed;
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,track.H);
  ctx.drawImage(track.canvas,0,0,W,track.H);drawCars(ctx,track,run.field.filter(q=>!q.dnf));
  const me=run.field[0];
  const mirror=track.coast?meetingAt(current,me.s):null;
  const order=run.field.slice(1).sort((a,b)=>Number(!!a.dnf)-Number(!!b.dnf)||(a.finish??Infinity)-(b.finish??Infinity)||b.dist-a.dist);
  order.forEach((car,rank)=>{
   const {gap,el}=rows.find(x=>x.id===car.bot.id);
   // The race gap follows the route, even when two karts are side by side
   // on opposite legs. Flag the short approach until they pass each other.
   const traffic=mirror!=null&&mirror>=car.s&&mirror-car.s<165&&meetingAt(current,car.s)!=null;
   const text=car.dnf?'DNF':car.finish!=null?placeNo(rank+1)+' · Done':traffic?'Oncoming':relativeGap(car,me);
   if(gap.textContent!==text)gap.textContent=text;
   if(+el.style.order!==rank)el.style.order=rank;
   const status=car.dnf||car.finish!=null?'done':traffic?'traffic':car.dist<me.dist?'behind':'ahead';
   if(el.className!==status)el.className=status
  })
 }
 return {setup,update}
}
