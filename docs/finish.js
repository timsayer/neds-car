import {EIGHT} from './eight.js';
import {capitals} from './capitals.js';
import {PAMPLONA} from './pamplona.js';
import {clamp,PI} from './render.js';
import {GREAT_OCEAN} from './australia.js';
import {frame,length,openRoad} from './track.js';
import {stepFinish,finishOrder,timeString,placeNo,CELEBRATION} from './race.js';

const $=id=>document.getElementById(id);
const smooth=t=>(t=clamp(t),t*t*(3-2*t));
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const FADE=1.12;
export function finishCamera(camera,q,time,cockpit){
 // Start just behind the kart. Sweep to the inside of its parking lane,
 // then settle on the reverse view, looking back through the finish gantry.
 const f=frame(q.s);
 const crane=smooth((time-.12)/1.84),pan=PI*crane,side=-q.roll.side;
 const settle=reduce()?Number(time>.77):smooth((crane-.46)/.54);
 const angle=reduce()?0:pan;
 const inside=cockpit?1-smooth(time/.45):0;
 const height=3.38+2.7*Math.sin(angle)-1.838*inside;
 const boom=f.at(clamp(q.x+side*6.2*Math.sin(angle),-6.3,6.3),height);
 boom.addScaledVector(f.dir,-6.35*Math.cos(angle)*(1-inside)-.055*inside);
 const dolly=smooth((time-2)/5);
 const narrow=clamp((1.78-camera.aspect)/.53);
 const end=frame((openRoad?length:0)+40.6-dolly*1.03+narrow*1.22).at(.67*side,4.83-dolly*.69);
 camera.position.copy(boom.lerp(end,settle));
 const target=f.at(q.x,.91+.33*inside).addScaledVector(f.dir,2.75*(1-crane)+inside);
 target.lerp(frame((openRoad?length:0)+25.7).at(0,.84),settle);
 camera.fov=53+23*inside+6*Math.sin(angle)-settle*(7.7+dolly*.87-5.7*narrow);
 camera.lookAt(target);
 return .089*settle;
}
function pieces(){
 const colours=['#fff5ac','#ffcb38','#34e9ed','#fa647d','#fefefe','#a389ff'];
 return Array.from({length:178},(_,i)=>{
  const side=i%2?1:-1,r=Math.random;
  return {side,start:(i%3)*1.68+r()*.36,x:r()*.1,vx:.034+r()*.33,vy:1.04+r()*.65,
   size:.56+r()*.96,rate:2+r()*6,colour:colours[(i+Math.floor(i/6))%colours.length]}
 })
}
function spray(canvas,bits,t){
 const ctx=canvas.getContext('2d'),w=innerWidth,h=innerHeight;
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 ctx.clearRect(0,0,w,h);
 for(const p of bits){
  const u=t-p.start;
  if(u<0||u>3.4)continue;
  const x=p.x+p.vx*(1-Math.exp(-.83*u))*1.7+.017*Math.sin(u*p.rate);
  const y=1.03-u*p.vy+.53*u*u;
  if(y<-.04||y>1.04)continue;
  const s=h*.012*p.size;
  ctx.save();ctx.translate(w*(p.side>0?x:1-x),h*y);
  ctx.rotate(u*p.rate);ctx.fillStyle=p.colour;
  ctx.fillRect(-s*.5,0,s,s*.55*Math.cos(u*p.rate*1.7));
  ctx.restore()
 }
}
function standings(run){
 const order=finishOrder(run),parent=$('crossings');
 for(let rank=parent.children.length;rank<order.length;rank++){
  const car=order[rank];if(car.ms==null)break;
  const row=document.createElement('div'),pos=document.createElement('b'),name=document.createElement('span'),gap=document.createElement('span');
  name.textContent=car.bot?.name||'You';
  pos.textContent=rank+1;
  if(car.bot)pos.style.backgroundColor='#'+car.bot.paint.toString(16).padStart(6,'0');
  else row.className='you';
  gap.textContent=rank?'+'+((car.ms-order[0].ms)/1000).toFixed(3)+' s':timeString(car.ms);
  row.append(pos,name,gap);parent.append(row)
 }
}
export function startFinish(run){
 run.sceneTime=0;
 $('crossings').replaceChildren();$('crossings').hidden=run.type!=='race';
 $('victory').hidden=false;
 $('headline').textContent=run.type==='race'&&run.santa&&!run.online?(run.place===1?'YOU BEAT SANTA!':'SANTA WINS!'):run.type==='race'?(run.place===1?'YOU WIN!':placeNo(run.place).toUpperCase()+' PLACE'):
  (run.record?.lastBest&&run.record.entry.total<run.record.lastBest?'NEW BEST!':'FINISH!');
 $('flagTime').textContent=timeString(run.lastSplit);
 run.bits=reduce()?[]:pieces();
 $('curtain').style.opacity=0;
 if(run.type==='race')standings(run)
}
export function showFinish(run,dt){
 run.sceneTime+=dt;
 // After the first finishers arrive, run the remaining computer drivers
 // on a faster clock. Their real crossing times and the player's flag stand.
 if(!run.online){
  const sprint=run.course||run.track===EIGHT||run.track===PAMPLONA||capitals[run.track];
  const speed=sprint&&run.sceneTime>4?1+19*smooth((run.sceneTime-4)/2):1;
  stepFinish(run,dt*speed)
 }
 if(run.type==='race')standings(run);
 spray($('confetti'),run.bits,run.sceneTime);
 const waiting=run.online?!run.final:run.field.some(c=>c.finish==null);
 if(waiting){$('flagTime').textContent='Finished  '+run.field.filter(c=>c.finish!=null||c.dnf).length+' / '+run.field.length;return false}
 run.fadeAt??=Math.max(CELEBRATION,run.sceneTime+2.2);
 $('flagTime').textContent=run.track===GREAT_OCEAN&&run.sceneTime>1.1&&run.sceneTime<4.5?'How did you didgeridoo?':timeString(run.lastSplit);
 const fade=smooth((run.sceneTime-run.fadeAt)/FADE);
 $('curtain').style.opacity=fade;
 if(fade<1)return false;
 $('victory').hidden=true;
 return true
}
