import {sleigh} from './sleigh.js';
import {santaWorld} from './santaworld.js';
import {EIGHT,atCross,eight} from './eight.js';
import {eightWorld} from './eightworld.js';
import {PAMPLONA,bullWarning} from './pamplona.js';
import {pamplonaWorld} from './pamplonaworld.js';
import {SANTA} from './santa.js';
import {webHazards,assistX} from './jessepath.js';
import {coastalWorld} from './coastalworld.js';
import {NORTH,northern} from './northern.js';
import {gpWorld} from './gpworld.js';
import {monacoWorld} from './monacoworld.js';
import {MONACO} from './monaco.js';
import {gpCourses} from './gptracks.js';
import {LAVA} from './volcano.js';
import {lavaWorld,lavaSky} from './lavaworld.js';
import {guestGrid} from './collection.js';
import {season,driver,reward} from './season.js';
import {landscape} from './landscape.js';
import {pose,nearestRamp,wrap} from './track.js';
import {moonWorld} from './lunar.js';
import {ringWorld} from './eifel.js';
import {ukWorld} from './ukworld.js';
import {courses,SUMMIT,MOON,RING,isClassic,family,NED,POLLY,JESSE} from './courses.js';
import {nedWorld} from './ned.js';
import {pollyWorld} from './polly.js';
import {jesseWorld} from './jesse.js';
import {backdrop,familyCamera} from './familyview.js';
const familyWorlds={[NED]:nedWorld,[POLLY]:pollyWorld,[JESSE]:jesseWorld};
import {SILVERSTONE,GOODWOOD} from './uktracks.js';
import {GREAT_OCEAN} from './australia.js';
import {australianWorld} from './austrip.js';
import {expeditions,HALF,outward} from './expeditions.js';
import {greatOceanWorld} from './ausworld.js';
import {roadbook} from './roadbook.js';
import {welcomeShot} from './cheers.js';
import {capitals,POZNAN} from './capitals.js';
import {cityWorld} from './cityworld.js';
import {journeyWorld,journeySky} from './journeyworld.js';
import {journeys} from './journeys.js';
import {summitWorld,terrainDisplay} from './summit.js';
import {friends} from './online.js';
import {socialHub} from './social.js';
import {darkWorld} from './night.js';
import {reaperKart} from './monsters.js';
import {weather} from './weather.js';
import {sound} from './sound.js';
import {T,group,renderer,clamp,V} from './render.js';
import {makeKart} from './kart.js';
import {buildTrack,frame,bend,chooseTrack,length as raceLength} from './track.js';
import {fresh,newMotion,pads} from './drive.js';
import {startRun,stepRun,timeString,liveLap,placeNo,LAPS,CELEBRATION} from './race.js';
import {finishCamera,startFinish,showFinish} from './finish.js';
import {circuitMap} from './map.js';
import {board,fastest,record} from './records.js';
import {paddock} from './rivals.js';
import {results} from './results.js';
import {LONDON_LAYOUT} from './capitals.js';
import {RINGS,ringsFormat,RINGS_LAYOUT} from './rings.js';
import {ringsWorld} from './ringsworld.js';
const $=id=>document.getElementById(id);
const mobile=navigator.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches;
const available=mobile&&!!(window.DeviceMotionEvent||window.DeviceOrientationEvent);
let useTilt=available,first=false,enabled=true;
document.body.classList.toggle('mobile',mobile);
document.body.classList.toggle('noSensor',!useTilt);
let r,display;
try {r=renderer($('game'))} catch {
 const freshCanvas=$('game').cloneNode();
 $('game').replaceWith(freshCanvas);
 r=renderer(freshCanvas,true);
}
$('game').addEventListener('webglcontextlost',e=>{e.preventDefault();pause()});
$('game').addEventListener('webglcontextrestored',()=>{r=renderer($('game'));size()});
const scene=group(null),camera=new T.PerspectiveCamera(55,1,.05,700);
const tilt=newMotion(),audioMix=sound(),worlds=[],paint=weather($('sky'),$('mist'));
let kart,mills=[],night=true,level=0,items,world,flash=0,storm=0,thunder=0,clock=0;
let track=-1,boosts=true,menu,view=0,lookBack=false,rotation=0,customKart,shownDesign;
function remodel(design=driver.design){
 shownDesign=design;
 if(customKart)scene.remove(customKart.root);
 customKart=makeKart(scene,design);customKart.root.visible=!isClassic(track);
 if(!isClassic(track))kart=customKart;
 dirty=true
}
function setBoosts(on){
 boosts=on;
 if(!world)return;
 world.pads.clear();items=pads(world.pads,on);dirty=true
}
function selectTrack(id){
 if(track===id)return;
 document.getElementById('londonWalk').hidden=id!==29;
 track=id;night=id===6;document.body.classList.toggle('poznan',id===POZNAN);chooseTrack(id);profile.setup(id);
 document.body.classList.toggle('coastal-drive',!!northern[id]);
 document.body.classList.toggle('on-tour',ringsFormat(id)||id===PAMPLONA||!!capitals[id]||!!northern[id]||!!journeys[id]||!!expeditions[id]||id===GREAT_OCEAN);
 if(world)scene.remove(world.root);
 const root=group(scene);root.terrain=true;
 camera.far=id===29?835:id===LAVA||id===MONACO?1200:700;
 const detail=ringsFormat(id)?ringsWorld(root,id):id===SANTA?santaWorld(root):id===PAMPLONA?pamplonaWorld(root):id===EIGHT?eightWorld(root):northern[id]?coastalWorld(root):id===LAVA?lavaWorld(root):id===MONACO?monacoWorld(root):gpCourses[id]?gpWorld(root):capitals[id]?cityWorld(root):familyWorlds[id]?familyWorlds[id](root):night?darkWorld(root):id===5?{mills:buildTrack(root)}:id===SUMMIT?summitWorld(root):id===MOON?moonWorld(root):id===RING?ringWorld(root):(id===SILVERSTONE||id===GOODWOOD?ukWorld(root):id===GREAT_OCEAN?greatOceanWorld(root):expeditions[id]?australianWorld(root):journeys[id]?journeyWorld(root):landscape(root,id));
 world={root,...detail,pads:group(root)};
 if(!customKart)remodel();customKart.root.visible=!isClassic(id);
 kart=!isClassic(id)?customKart:night?reaperKart(root):makeKart(root);
 setBoosts(boosts);mills=world.mills||[];
 reset();dirty=true;
 document.body.classList.toggle('night',night)
}
function mode(n){
 level=n;document.body.dataset.mode=n;
 document.querySelectorAll('[data-level]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.level===n));
 $('pitch').hidden=!mobile||!available||!n;
 $('hint').textContent=!n?(mobile?'Tilt or tap to steer  ·  Auto drive':'← → to steer  ·  Auto drive'):
  mobile&&driver.pitch?'Tip forward to go · Upright to brake · Buttons always work':
  mobile?(n===1?'Hold GO · Assisted cornering':'Brake before bends · REV to back up'):
  '← → steer    ↑ go    ↓ brake'+(n===2?'    S + ↓ or X reverse':'    ·    Assisted steering');
}
document.querySelectorAll('[data-level]').forEach(el=>el.onclick=()=>mode(+el.dataset.level));
let state='home',q=fresh(),last=performance.now(),nowTime=0,dirty=true,startTime=0,ready=false,pausedPortrait=false,noticeTimeout,actual=0;
const keys=new Set(),touch=new Map();
let loadingRoom=0,roomMap=null;
let journey=null,run=null,eventType='race',drawRivals,previousBest,shownPlace,count=0;
const road=roadbook(),profile=terrainDisplay(),mini=circuitMap(),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const screens=results({prizeLabel:r=>menu.garage.finishLabel(r),prizeOpen:p=>{goHome();menu.showPrize(p)},getRun:()=>run,config:()=>({type:eventType,night,level,track,count:run?.count||menu.count}),
 retry:()=>{if(run?.online){goHome();net.open()}else{initAudio();begin()}},home:goHome,share:r=>net.share(r)});
const net=friends({
 host:()=>menu.host(),
 settings:()=>({series:16,london:LONDON_LAYOUT,rings:RINGS_LAYOUT,night,track,level,count:menu.count,boosts,secret:driver.secret,design:driver.design}),
 prepare:async()=>{initAudio();if(useTilt)useTilt=await tilt.start()},
 preload:async id=>{
  selectTrack(id);
  if(id!==RINGS)return;
  const key=++loadingRoom;
  const map=await openJourney(()=>{});
  if(key!==loadingRoom){map.dispose();return}
  roomMap=map;
 },
 select:(id,n,power)=>{
  selectTrack(id);
  if(power!==boosts){
   setBoosts(power);
   $('padsToggle').setAttribute('aria-pressed',power);
   $('padsToggle').textContent=power?'Boosts on':'Boosts off'
  }
  mode(n)
 },
 exit:goHome,note:tell,
 update:r=>{menu.garage.ranked(r);if(state==='finish')screens.refresh(r)},
 start:r=>{
  run=r;eventType='race';q=r.field[0];q.level=level;
  if(r.track===RINGS){
   journey=roomMap;roomMap=null;journey.reset(r,driver.design,boosts);journey.resize()
  }else drawRivals??=paddock(scene);
  document.body.dataset.event='race';$('timing').hidden=$('position').hidden=false;
  previousBest=null;mini.setup(run);updateLap();updateTimes();countdown();
 }
});
function initAudio(){audioMix.init()}
function audio(){
 const coasting=state==='coast';
 if(journey)journey.sound(state==='drive'&&!document.hidden&&!portrait(),enabled);
 const volume=coasting?clamp(CELEBRATION+1-run.sceneTime):1;
 audioMix.update((state==='drive'||state==='ready'||coasting)&&!portrait()&&!document.hidden,q,night,run?.field,journey?volume*.31:volume)
}
function fx(...args){audioMix.fx(...args)}
function tell(message,ms=1400){
 clearTimeout(noticeTimeout);$('notice').textContent=message;$('notice').hidden=!message;
 if(ms)noticeTimeout=setTimeout(()=>{$('notice').hidden=true},ms);
}
function portrait(){return innerWidth<=innerHeight}
// Lower supersampling in small steps if a busy scene consistently misses
// its frame budget. Keep the controls and timing display at full resolution.
let quality=0,frames=0,windowTime=0;
function adjustResolution(dt){
 if(!mobile||!r.hardware||!dt||dt>.24||document.hidden||
    (track<29&&track!==GREAT_OCEAN&&!expeditions[track]&&!journeys[track]&&run.field.length<=5))return;
 windowTime+=dt;frames++;
 if(windowTime<1.8)return;
 const fps=frames/windowTime;
 const next=clamp(quality+(fps<29?1:fps>51?-1:0),0,3);
 frames=windowTime=0;
 if(next!==quality){quality=next;size()}
}
function size(){
 if(journey){r.resize(1,1);journey.resize();dirty=true;return}
 const standard=r.hardware?(night?1660000:2350000):state==='home'?2650000:650000;
 // Leave room for a centre crop on wide screens, still respecting the
 // device pixel ratio and existing performance-based resolution steps.
 const budget=r.hardware&&display?.fullHD&&quality===0&&state!=='home'?
  Math.max(standard,Math.min(2850000,1080*1080*innerWidth/innerHeight)):standard;
 const full=Math.min(r.hardware?Math.max(1,devicePixelRatio):state==='home'?2:1.15,Math.sqrt(budget/innerWidth/innerHeight));
 const pixel=Math.min(full,Math.max(1,full*.866**quality));
 r.resize(Math.round(innerWidth*pixel),Math.round(innerHeight*pixel));dirty=true;
}
function labels(lens=camera,position){
 const layer=$('labels');
 if(state!=='drive'||!run?.online){layer.hidden=true;return}
 layer.hidden=false;
 if(layer.children.length!==run.field.length-1)layer.replaceChildren(...run.field.slice(1).map(()=>document.createElement('span')));
 lens.updateMatrixWorld();
 const forward=lens.getWorldDirection(V());
 const markers=[];
 run.field.slice(1).forEach((car,i)=>{
  const el=layer.children[i],world=position?position(i+1):frame(car.s).at(car.x,car.design?.[0]===2?3.45:2.99);
  if(!world){el.hidden=true;return}
  if(!position)world.y+=car.air;
  const d=world.clone().sub(lens.position).dot(forward);
  el.hidden=car.dnf||d<3.1||d>51;
  if(el.hidden)return;
  const target=world.project(lens);
  el.style.left=(50+50*target.x)+'%';el.style.top=(50-50*target.y)+'%';
  const label=(car.slot+1)+' · '+car.bot.name;
  if(el.textContent!==label)el.textContent=label;
  if(position)markers.push({el,d,x:(.5+.5*target.x)*innerWidth,y:(.5-.5*target.y)*innerHeight,width:Math.max(86,label.length*8+16)})
 })
 // Keep the closest readable tags when the pack is nose to tail.
 const used=[];
 for(const tag of markers.sort((a,b)=>a.d-b.d)){
  tag.el.hidden=tag.y<62||tag.x>innerWidth-148||tag.x<tag.width*.5||
   used.some(other=>Math.abs(other.y-tag.y)<24&&Math.abs(other.x-tag.x)<(tag.width+other.width)*.5);
  if(!tag.el.hidden)used.push(tag)
 }
}
// With a shield the badge turns blue. Otherwise point to an open lane.
const alertBadge=$('villainCue');
function webCue(q){
 const h=webHazards.find(h=>{const d=h.u*raceLength-q.s;return d<57&&d>1.9});
 if(!h){if(!alertBadge.hidden)alertBadge.hidden=true;return}
 const covered=q.shield>0,side=h.x===0&&q.x>1?1:Math.sign(assistX(h));
 const text=covered?'✓ '+h.name:side<0?'❮❮  '+h.name:h.name+'  ❯❯';
 if(alertBadge.textContent!==text)alertBadge.textContent=text;
 alertBadge.classList.toggle('safe',covered);
 if(alertBadge.hidden)alertBadge.hidden=false
}
function render(dt){
 if(journey&&run?.course){
  dirty=false;
  try{journey.draw(run,dt,{state,view,rear:lookBack,reduced:reduce.matches,count:state==='ready'?count:0})}
  catch(error){mapError(error);return}
  labels(journey.camera,journey.carLabel);
  display?.frame($('journeyScene'),false);
  return
 }
 let home=state==='home',ceremony=state==='coast'||state==='finish',
  cockpit=!lookBack&&first&&!home&&(!ceremony||run.sceneTime<.24);
 // Show the parked kart beyond the scenery at the start. Race positions stay unchanged.
 const inShire=home&&ringsFormat(track);
 const a=innerWidth/innerHeight,f=frame(inShire?26:q.s);
 let spin=q.spin>0?Math.PI*2*(1-q.spin/1.12)*q.spinDir:0;
 pose(kart.root,f,q.x,.012,q.yaw-spin);
 const wobble=!reduce.matches&&q.shock>0?q.jolt*(q.shock/.35)*Math.sin(q.shock*23):0;
 kart.root.rotateZ(wobble*.078);
 if(home&&rotation)kart.root.rotateY(rotation);
 kart.ride?.(q,f);
 if(family.includes(track)||track===GREAT_OCEAN){
  const respawning=q.shield>(track===NED?.45:.80);
  kart.root.visible=!((track===NED||track===GREAT_OCEAN)&&!reduce.matches&&respawning&&!cockpit&&Math.cos(q.shield*25)<-.45)
 }
 const turn=clamp(q.steer+(level===2?0:4.6*bend(q.s)*Math.min(1,q.speed/10)),-1,1);
 kart.animate(dt,q.speed,turn,nowTime,home,cockpit);
 if(ceremony){
  const t=run.sceneTime;
  const look=clamp((t-1.36)*1.7);
  kart.head.rotation.y+=look*(q.roll.side*.32+.103*Math.sin(t*3.7));
  kart.head.rotation.x=look*(.039+.073*Math.sin(7*t));
 }else kart.head.rotation.x=0;
 drawRivals?.(home?null:run,q,dt,nowTime,cockpit,lookBack,view===2);
 mills.forEach((m,i)=>m.rotation.z=.5+i+nowTime*.34);
 camera.aspect=a;
 let teamIntro=false;
 let offset=0,vertical=0;
 if(home){
  camera.fov=32;
  const showcase=document.body.classList.contains('inGarage');
  const tall=!isClassic(track)&&([2,6,28].includes(shownDesign[0])||[3,4,5,9].includes(shownDesign[1]));
  const d=(portrait()?9.1:Math.max(6.78,(showcase?13.9:11.6)/a))*(night?1.086:tall?1.124:1)*(showcase?(portrait()?1.33:1.073):1);
  if(portrait())camera.fov=2*Math.atan(6.75*Math.tan(Math.PI*32/360)/(7.63*a))*180/Math.PI;
  camera.position.set(-.601*d,(night?1.19:1.08)+d*(showcase?.164:night?.043:.071),-.799*d);
  const oriented=inShire||world.citySky||track===EIGHT||track===PAMPLONA;
  if(oriented)camera.position.applyAxisAngle(V(0,1,0),f.yaw).add(f.pos);
  camera.lookAt(oriented?f.pos.x:0,(inShire?f.pos.y:0)+(night?1.19:tall?1.28:1.106),oriented?f.pos.z:0);
  offset=portrait()?0:showcase?.504:.443;vertical=portrait()?(showcase?.502:.204):showcase?.055:.017;
 }else if(ceremony){
  vertical=finishCamera(camera,q,run.sceneTime,first);
 }else if(world.citySky){
  const high=view===2&&!lookBack;
  camera.fov=lookBack?76:cockpit?82:high?69:66+(q.boost?3:0);
  if(lookBack||cockpit){
   camera.position.copy(f.at(q.x,lookBack?2.25:1.64)).addScaledVector(f.dir,lookBack?-1.36:0);
   camera.lookAt(frame(q.s+(lookBack?-10:11)).at(q.x*.86,1.51))
  }else{
   const back=frame(q.s-(high?11.4:7.85));
   const nearStart=Math.min(q.s,world.circuitLength-q.s);
   const highBoom=clamp((nearStart-39)/37);
   const {pan,tilt,broad,rise=0}=reduce.matches||high?{pan:0,tilt:0,broad:0}:world.preview(q.s,f);
   camera.fov+=broad*7;
   // Keep the vehicle close to centre while turning just enough to read the
   // architecture. Lower the overhead boom to clear the start gantry.
   camera.position.copy(back.at(q.x*.85-1.62*pan,high?5.24+6.16*highBoom:4.1+tilt*.31+rise));
   const gaze=frame(q.s+5.6).at(q.x*.86+2.31*pan,high?.5:1.63+tilt*2.46+rise*.49);
   camera.lookAt(gaze);
   if(track===POZNAN&&state==='ready'&&!reduce.matches&&!high&&!run.elapsed){
    const elapsed=run.online?3-(run.waitingUntil-performance.now())/1000:(performance.now()-startTime)/1000;
    welcomeShot(camera,elapsed,!count,gaze)
   }
  }
 }else if(ringsFormat(track)||family.includes(track)||track===SANTA||track===PAMPLONA||track===EIGHT||track===NORTH||journeys[track]||expeditions[track]||track===GREAT_OCEAN){
  familyCamera(camera,q,f,track,cockpit,lookBack,view===2);
  if(ringsFormat(track)&&!cockpit&&!lookBack){
   const high=view===2,focus=world.vista(q.s),pan=reduce.matches||high?0:focus.pan;
   const back=frame(q.s-(high?13:8.8)),height=focus.mine?(high?9.0:4.6):focus.enclosed?(high?9.8:5.05):(high?12:5.8);
   camera.position.copy(back.at(q.x*.82-1.25*pan,height+(q.air||0)));
   camera.fov=(high?67:focus.enclosed?69:65)+clamp(q.speed/65)*5+(reduce.matches?0:(focus.hero||0)*7);
   const ahead=frame(q.s+(focus.enclosed?12:16));
   const target=ahead.at(q.x*.62+pan*(4.5+3*(focus.hero||0)),focus.mine?2.0:focus.mountain?3.30:2.35+(focus.bridge?.40:0)+(reduce.matches?0:(focus.hero||0)*1.45));
   camera.up.set(0,1,0);camera.lookAt(target);
  }
  if((track===JESSE||track===SANTA||track===EIGHT)&&state==='ready'&&!reduce.matches&&!cockpit&&!lookBack&&view!==2&&!run.elapsed){
   const elapsed=run.online?3-(run.waitingUntil-performance.now())/1000:(performance.now()-startTime)/1000;
   teamIntro=world.intro?.(camera,elapsed,!count)
  }
  if(track===GREAT_OCEAN&&q.fall){
   const drop=clamp((3-q.fall)*.65);
   camera.position.copy(f.at(q.x+Math.sign(q.x)*4.4,4.4)).addScaledVector(f.dir,-9);
   camera.position.y=Math.max(-6.4,f.pos.y+4.4+q.air*.83);
   camera.lookAt(f.at(q.x).add(V(0,q.air+.8+drop,0)))
  }
  if(track===NED)profile.update(q,f)
 }else if(lookBack){
  camera.fov=76;camera.position.copy(f.at(q.x,2.14)).addScaledVector(f.dir,-1.18);
  camera.lookAt(frame(q.s-13).at(q.x*.67,.9))
 }else if(view===2){
  camera.fov=59;camera.position.copy(frame(q.s-10).at(q.x*.74,13.2));camera.lookAt(frame(q.s+6).at(q.x*.72,.03))
 }else if(cockpit){
  camera.fov=76+(q.boost?6*clamp(q.boost*2):0);
  camera.position.copy(f.at(q.x,1.542)).addScaledVector(f.dir,-.055);
  const dir=V(0,-.237,-1).applyAxisAngle(V(0,1,0),f.yaw-q.yaw*.83-bend(q.s+3)*1.35);
  dir.y+=f.dir.y;camera.lookAt(camera.position.clone().add(dir));camera.rotateZ(.7*f.bank);
 }else{
  camera.fov=53+(q.boost?6*clamp(q.boost*2):0);
  const dir=f.dir.clone().applyAxisAngle(V(0,1,0),-q.yaw*.45-bend(q.s+2)*1.14);
  camera.position.copy(f.at(q.x*.938,3.38)).addScaledVector(dir,-6.35);
  // Keep the camera inside the barriers even when recovering from a sharp swerve.
  const back=frame(q.s-6.35);
  const lateral=camera.position.clone().sub(back.pos).dot(back.right);
  camera.position.addScaledVector(back.right,clamp(lateral,-6.95,6.95)-lateral);
  camera.position.y=Math.max(camera.position.y,back.pos.y+2.54);
  camera.lookAt(f.at(q.x,.91).addScaledVector(dir,2.75));camera.rotateZ(.22*f.bank);
 }
 if((track===SUMMIT||track===MOON||track===LAVA)&&!home&&!ceremony){
  const moon=track===MOON,lip=nearestRamp(q.s);
  // Retain a world horizon through the hairpins. Look beyond the crest
  // instead of swinging the camera with the brief pitch of the launch lip.
  const jumpZone=Math.abs(q.s-lip)<36||q.air>0;
  const u=clamp((q.s-lip+29)/13)*clamp((lip+36-q.s)/15);
  const land=reduce.matches?0:q.landing/.48*Math.sin(q.landing*25);
  if(lookBack){
   camera.position.y+=q.air;camera.lookAt(frame(q.s-15).at(q.x*.68,.82))
  }else if(view===2){
   // Duck smoothly under suspension portals and the finish gantry.
   const under=(s,w)=>{const t=clamp((w-Math.min(wrap(q.s-s),wrap(s-q.s)))/(w-4));return t*t*(3-2*t)};
   const tunnel=clamp((q.s-642)/29)*clamp((872-q.s)/29);
   const station=clamp((q.s-1646)/29)*clamp((1893-q.s)/29);
   const portal=track===LAVA?Math.max(...[1050,1132,3338,3427,3740,3803].map(s=>under(s,26)))*1.32:moon?Math.max(tunnel,station,1.65*under(100.6,39),1.65*under(1117.35,39)):
    Math.max(under(588,28),under(682,28),under(859,28),under(931,28));
   const height=13.2-5.25*portal-9.6*under(24,38);
   // Keep the high view over the tarmac even at full steering lock.
   camera.position.copy(frame(q.s-10).at(q.x*.49));
   camera.position.y+=height+q.air*.85;
   camera.lookAt(frame(q.s+6).at(q.x*.72,.03+q.air*.6))
  }else if(cockpit){
   camera.position.y+=q.air+land*.09;
   if(u>0||q.air){
    const dir=V(0,-.237+f.dir.y*(1-u)-u*.08-clamp(q.air/3)*.14,-1).applyAxisAngle(V(0,1,0),f.yaw-q.yaw*.83);
    camera.lookAt(camera.position.clone().add(dir))
   }
  }else{
   const back=frame(q.s-7.36),base=f.at(q.x,0);
   camera.fov=55+Math.max(0,q.speed-16)*.34+clamp(q.air/4)*6;
   const dist=jumpZone?7.36+(moon?4.2*clamp(q.air/12):1.64*clamp(q.air/3)):7.36;
   const from=dist===7.36?back:frame(q.s-dist);
   const eye=from.at(q.x*.93,0);
   camera.position.copy(eye);
   camera.position.y+=3.86+q.air*(moon?1.18:.84)+land*.135;
   const ahead=frame(q.s+8),far=frame(q.s+21);
   let focus=ahead.at(q.x*.92,.47).lerp(far.at(q.x*.74,.36),.155);
   const pitch=clamp((far.pos.y-f.pos.y)/21,-.42,.42);
   focus.y=base.y+(track===LAVA?1.22:.13)+(focus.y-base.y)*.63+pitch*.73+q.air*.32;
   if(jumpZone){
    camera.position.y=Math.max(camera.position.y,base.y+3.76+q.air*.78);
    focus.y=focus.y*(1-u)+(base.y-.2+q.air*.16)*u;
   }
   // Constrain screen space around the kart at rapid changes in slope.
   const rootAngle=Math.atan2(base.y+q.air+1-camera.position.y,dist);
   const d=Math.hypot(focus.x-camera.position.x,focus.z-camera.position.z);
   const ideal=Math.atan2(focus.y-camera.position.y,d);
   focus.y=camera.position.y+d*Math.tan(clamp(ideal,rootAngle+.08,rootAngle+.31));
   camera.lookAt(focus);camera.rotateZ(f.bank*(reduce.matches?.1:.23))
  }
  profile.update(q,f)
 }
 if((track===RING||gpCourses[track])&&!home&&!ceremony){
  // Keep both the kart and the road in view when the concrete bowls turn
  // into walls. Use the surface normal for clearance, with partial roll.
  const fast=clamp(q.speed/80);
  if(!lookBack){
   const high=view===2,wall=clamp((Math.abs(f.bank)-.2)*1.12);
   if(cockpit){
    camera.fov=76+fast*9;
    camera.position.copy(f.at(q.x,1.56));
    camera.up.copy(f.up);
    camera.lookAt(camera.position.clone().addScaledVector(f.dir,8).addScaledVector(f.up,-1.66).addScaledVector(f.right,q.yaw*4));
   }else{
    const clearance=s=>clamp((42-Math.min(wrap(q.s-s),wrap(s-q.s)))/32);
    const duck=high?Math.max(clearance(24),...(world.underpasses||[]).map(clearance),track===MONACO&&q.s>=1560&&q.s<=1907?1:0):0;
    const back=frame(q.s-(high?11:7.6));
    const h=high?12.3-8.7*duck-4.1*wall:3.79+.6*fast;
    camera.position.copy(back.at(q.x*(high?.52:.84),h));
    camera.fov=(high?61:55)+fast*10+wall*6;
    const aim=f.at(q.x*(high?.68:.95),high?.12:.88).addScaledVector(f.dir,high?4:3.2);
    camera.up.set(0,1,0).lerp(f.up,high?.67:.52).normalize();
    camera.lookAt(aim)
   }
   camera.up.set(0,1,0)
  }
  profile.update(q,f)
 }
 if(wobble)camera.rotateZ(-wobble*.036);
 if(cockpit&&q.spin)camera.rotateZ(Math.sin(spin)*.16);
 if(!home&&q.grit)camera.position.y+=.034*Math.sin(clock*84);
 camera.updateProjectionMatrix();
 camera.projectionMatrix.elements[8]=-offset;camera.projectionMatrix.elements[9]=-vertical;
 if(teamIntro||document.body.classList.contains('teamIntro'))document.body.classList.toggle('teamIntro',!!teamIntro);
 if(track===SANTA&&run?.online){
  run.santa??=sleigh(level,boosts,run.count,raceLength,14);
  run.santa.advance(run.elapsed)
 }
 if(family.includes(track))world.update(q.s,nowTime,kart,home,cockpit,q,view===2,boosts);
 else if(world.update)world.update(nowTime,q,home,cockpit,state==='drive',fx,run);
 const forward=V(0,0,-1).applyAxisAngle(V(0,1,0),kart.root.rotation.y);
 road(track,q,run);
 if(track===JESSE&&state==='drive'&&!lookBack)webCue(q);
 else if(state==='drive'&&!lookBack&&(track===PAMPLONA||track===EIGHT)){
  const warning=track===PAMPLONA?bullWarning(q):run.field.some(c=>c!==q&&!c.dnf&&c.finish==null&&atCross(q,c,72)&&eight.cross.some(x=>x>q.s&&x-q.s<68))?'Cross traffic!':'';
  alertBadge.hidden=!warning;
  if(warning&&alertBadge.textContent!==warning){
   if(!q.finish)fx(track===PAMPLONA?'horn':'alert');
   alertBadge.textContent=warning;alertBadge.classList.remove('safe')
  }else if(!warning&&alertBadge.textContent)alertBadge.textContent=''
 }else if(!alertBadge.hidden)alertBadge.hidden=true;
 world.pads.showLeg?.(q.s);
 r.draw(scene,camera,{track,backdrop:world.sky?.(q.s)||world.backdrop||world.citySky||(track===LAVA?lavaSky(q.s):gpCourses[track]?journeySky(12,0):expeditions[track]?{trip:true,sunset:clamp((outward(q.s)-6850)/1100),red:expeditions[track].region==='red',sky:[[26,97,194],[63,166,231],[194,231,250],[250,237,203]]}:track===NORTH||journeys[track]||track===GREAT_OCEAN?journeySky(track,q.s):backdrop(track,q.s)),time:nowTime,night,flash,beam:[kart.root.position.x,kart.root.position.z,forward.x,forward.z]});
 labels();
 if(night)paint(camera,world.lights,nowTime,flash,home,q.boost,q.hit,!home&&q.s>430&&q.s<494);
 if(!home)display?.frame($('game'),night);
 dirty=false;
}
function release(){
 lookBack=false;keys.clear();touch.clear();for(let k of ['left','right','gas','brake','reverse'])$(k).classList.remove('down');
}
let centredInPause=false;
function change(next){
 last=performance.now();
 const rolling=state==='ready'&&next==='drive';
 if(rolling&&useTilt)tilt.centre();
 if(next==='pause'){
  centredInPause=false;
  $('centre').textContent='Re-centre steering';
 }
 state=next;document.body.dataset.state=next;$('overlay').hidden=next!=='pause';if(!rolling)release();tell('',0);size();audio();
 $('motion').hidden=!available;$('motion').textContent=useTilt?'Switch to touch only':'Enable tilt steering';
 $('centre').hidden=!useTilt;
}
function reset(){
 quality=frames=windowTime=0;
 flash=storm=thunder=clock=0;document.body.classList.remove('boost');pausedPortrait=false;
 mini.setup(null);$('victory').hidden=true;
 q=fresh();run=null;$('lap').textContent='1';$('mph').textContent='0';actual=shownPlace=0;
}
function updateTimes(){
 if(eventType==='practice')return;
 if(run.type==='race'&&run.place!==shownPlace){
  shownPlace=run.place;
  $('position').innerHTML='<b>'+placeNo(shownPlace)+'</b> / '+run.field.length;
 }
 $('lapClock').textContent=timeString(liveLap(run));
}
function updateLap(){
 const timed=eventType!=='practice';
 $('lapUnit').textContent=journeys[track]?'RUN':'LAP';
 $('lap').textContent=journeys[track]?'1':timed?Math.min(run.count,q.lap)+'/'+run.count:q.lap;
 if(timed){
  let best=Math.min(previousBest??Infinity,...run.laps);
  $('benchmark').textContent=track===SANTA&&eventType==='race'&&run.santa?'Santa '+timeString(run.santa.target*1000):Number.isFinite(best)?(journeys[track]?'Best run ':'Best lap ')+timeString(best):'';
 }
}
function begin(){
 const story=run?.story||menu.story;
 reset();q.level=level;run=startRun(q,eventType,level,night,items,Math.random()*Math.PI*2,menu.count,story?4:menu.rivals);
 run.track=track;run.story=story;menu.close();
 if(!story&&!isClassic(track))guestGrid(run,driver.design);
 if(journey)journey.reset(run,driver.design,boosts);
 else if(eventType==='race')drawRivals??=paddock(scene);
 mini.setup(run);
 document.body.dataset.event=eventType;
 $('timing').hidden=eventType==='practice';$('position').hidden=eventType!=='race';
 previousBest=eventType==='practice'?null:fastest(board(run).quick);
 updateLap();updateTimes();countdown();
}
async function openJourney(progress){
 const {loadMap}=await import('./quest-opening-05/assets/map47.js?v=38-journey23');
 return loadMap({mobile,audio:audioMix,progress,onError:mapError})
}
function goHome(){
 ++loadingRoom;
 if(roomMap){roomMap.dispose();roomMap=null}
 if(journey){journey.dispose();journey=null}
 document.body.classList.remove('boost');
 if(run?.online)net.stop();
 $('finish').hidden=true;
 tilt.stop();document.body.classList.toggle('noSensor',!useTilt);
 reset();mode(level);change('home');menu.sync();
}
function countdown(){
 change('ready');startTime=performance.now();tilt.reset();ready=false;
 count=eventType!=='practice'&&run.elapsed===0?3:0;
 tell(count?(useTilt?'Hold steady · 3':'3'):useTilt?'Hold steady':'Ready?',0);
 if(run.elapsed===0)fx('start',0,.65,night?.85:1);
}
async function launch(type='race'){
 if(state!=='home'||$('drive').disabled)return;
 eventType=type;initAudio();$('drive').disabled=true;
 const load=track===RINGS;
 if(load){
  $('loading').textContent='Loading Hobbiton…';
  $('loading').hidden=false;
  $('home').inert=true;
 }
 try{
  if(useTilt)useTilt=await tilt.start();
  if(load){
   journey=await openJourney((n,total)=>{$('loading').textContent='Loading Hobbiton · '+n+' / '+total});
  }
  begin();
  if(document.hidden)pause()
 }catch(error){
  if(!load)throw error;
  mapError(error)
 }finally{
  if(load){$('home').inert=false;$('loading').hidden=true}
  $('drive').disabled=false
 }
}
function mapError(error){
 console.error(error);
 goHome();$('solo').click();
 $('description').textContent=r.hardware?'The course could not load. Check your connection and try again.':'This map needs WebGL 2. Open the game in Chrome or Safari with 3D graphics enabled.'
}
function pause(){
 if(run?.online){
  if(q.finish!=null||state==='finish'||state==='coast')return;
  document.querySelector('#overlay h2').textContent='AUTOPILOT';
 }else document.querySelector('#overlay h2').textContent='PAUSED';
 $('homeButton').textContent=run?.online?'Leave race · DNF':'Back to start';
 if(state==='drive'||state==='ready'){change('pause');$('resume').focus({preventScroll:true})}
}
function resume(){
 if(state!=='pause')return;
 if(run.online){change(net.rolling?'drive':'ready');return}
 if(!run.elapsed||useTilt&&!(centredInPause&&tilt.ready))countdown();else change('drive');
}
function swap(){
 view=(view+1)%3;first=view===1;$('camera').setAttribute('aria-pressed',String(first));dirty=true;
 if(state!=='ready')tell(['Chase view','Cockpit view','Overhead view'][view],980);
}
$('camera').onclick=swap;
$('rear').onpointerdown=e=>{e.target.setPointerCapture(e.pointerId);lookBack=true};
$('rear').onpointerup=$('rear').onpointercancel=$('rear').onlostpointercapture=()=>lookBack=false;
$('sound').onclick=()=>{
 initAudio();enabled=!enabled;$('sound').querySelector('use').setAttribute('href',enabled?'#soundIcon':'#muteIcon');
 $('sound').setAttribute('aria-pressed',String(enabled));audioMix.mute(!enabled);audio();
};
$('fullscreen').hidden=!document.fullscreenEnabled;
$('fullscreen').onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else{await document.documentElement.requestFullscreen();try{await screen.orientation.lock('landscape')}catch{}}
 }catch{tell('Full screen unavailable')}
};
document.addEventListener('fullscreenchange',()=>{
 $('fullscreen').querySelector('use').setAttribute('href',document.fullscreenElement?'#exitIcon':'#fullIcon');size();
});
$('drive').onclick=()=>launch('race');
$('trial').onclick=()=>launch('trial');
$('practice').onclick=()=>launch('practice');
$('pause').onclick=pause;$('resume').onclick=resume;
$('restart').onclick=begin;
$('homeButton').onclick=goHome;
$('centre').onclick=()=>{
 if(state!=='pause'||!useTilt)return;
 centredInPause=tilt.centre();
 $('centre').textContent=centredInPause?'✓ Steering centred':'Hold upright · Try again';
};
$('motion').onclick=async()=>{
 if(useTilt){tilt.stop();useTilt=ready=false;resume();if(state==='drive')tell('Touch steering')}
 else{useTilt=await tilt.start();countdown()}
};
for(let side of ['left','right','gas','brake','reverse']){
 let el=$(side);
 el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);touch.set(e.pointerId,side);el.classList.add('down')};
 el.onlostpointercapture=el.onpointerup=el.onpointercancel=e=>{touch.delete(e.pointerId);el.classList.remove('down')};
}
window.addEventListener('keydown',e=>{
 let k=e.key.toLowerCase();
 if(!$('loading').hidden)return;
 if(!$('ranking').hidden){if(k==='escape')$('closeRank').click();return}
 if(!$('pit').hidden){if(k==='escape')menu.close();return}
 if(!$('social').hidden){if(k==='escape')$('backOnline').click();return}
 if(!$('scores').hidden){if(k==='escape')screens.hideScores();return}
 if(state==='coast')return;
 if(state==='finish'){
  if(k==='escape'){if(e.target===$('driver'))e.target.blur();else $('mainMenu').click()}
  return;
 }
 if(k===' '&&e.target.tagName==='BUTTON'&&(state==='home'||state==='pause'))return;
 if(k==='r'){lookBack=true;return}
 if(['x','arrowleft','arrowright','arrowup','arrowdown','a','d','w','s'].includes(k)){e.preventDefault();keys.add(k);return}
 if(e.repeat)return;
 if(k==='c')swap();
 if(k==='escape'||k==='p'||k===' '){e.preventDefault();if(state==='pause')resume();else if(state==='home'){if(k===' ')launch()}else pause()}
 if(k==='enter'&&state==='home'&&document.activeElement===document.body)launch();
});
window.addEventListener('keyup',e=>{if(e.key.toLowerCase()==='r')lookBack=false;keys.delete(e.key.toLowerCase())});
window.addEventListener('blur',()=>{release();if(state==='drive'&&!run?.online)pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){release();if(!run?.online)pause()}last=performance.now();audio()});
window.addEventListener('resize',()=>{
 size();
 if(state==='drive'||state==='ready'){
  if(portrait()){pausedPortrait=true;audio()}
  else if(pausedPortrait){pausedPortrait=false;if(run?.online)tilt.reset();else countdown()}
 }
});
screen.orientation?.addEventListener?.('change',()=>{if(useTilt&&(state==='ready'||state==='drive')){if(run?.online)tilt.reset();else countdown()}});
function tick(time){
 let dt=clamp((time-last)*.001,0,1);last=time;
 if(journey?.waiting){if(run?.online&&net.rolling)net.step(dt,0,false,false,false,true);audio();requestAnimationFrame(tick);return}
 if(run?.online&&state==='pause'&&net.rolling){
  net.step(dt,0,false,false,false,true);
  if(run.done)change('drive');
 }
 if(state==='coast'){
  if(run.online)net.apply(dt);
  if(document.hidden||portrait()){audio();if(dirty)render(0);requestAnimationFrame(tick);return}
  dt=Math.min(.5,dt);
  nowTime+=dt;
  if(showFinish(run,dt)){
   if(run.type==='practice')goHome();
   else {change('finish');screens.finish(run)}
  }
  audio();render(dt);requestAnimationFrame(tick);return;
 }
 if(state==='ready'&&portrait())pausedPortrait=true;
 if(state==='ready'&&!portrait()){
  let elapsed=time-startTime;
  if(run?.online){
   if(!net.rolling){
    const n=Math.max(1,Math.min(3,Math.ceil((run.waitingUntil-performance.now())/1000)));
    if(count!==n){count=n;tell(String(n),0)}
   }else{
    ready=tilt.ready;change('drive');dt=0;
    tell(level>0&&!run.elapsed?(mobile?(driver.pitch&&useTilt?'Tilt forward or press GO':'Hold GO to accelerate'):'Hold ↑ to accelerate'):'GO!',level>0?1850:780)
   }
  }else if(count&&elapsed<2400){
   const number=3-Math.max(0,Math.floor(elapsed/800));
   if(count!==number){count=number;tell(String(count),0)}
  }else if(elapsed>1150&&(!useTilt||tilt.ready||elapsed>1900)){
   ready=tilt.ready;change('drive');dt=0;
   const manual=level>0&&(!q.dist||journey&&q.dist<0);
   tell(manual?(mobile?(driver.pitch&&useTilt?'Tilt forward or press GO':'Hold GO to accelerate'):'Hold ↑ to accelerate'):count?'GO!':ready?'Tilt to steer':mobile?'Use the steering buttons':'Go!',manual?0:count?770:1360);
  }
 }
 if(state==='drive'&&!portrait()){
  if(journey)dt=Math.min(dt,.14);
  if(!journey)adjustResolution(dt);
  if(ready!==tilt.ready){ready=tilt.ready;tell(ready?'Tilt steering on':'Use the steering buttons')}
  const held=[...touch.values()],l=held.includes('left')||keys.has('a')||keys.has('arrowleft'),rt=held.includes('right')||keys.has('d')||keys.has('arrowright');
  const input=l||rt?Number(rt)-Number(l):useTilt?tilt.value:0;
  const reverse=level===2&&(held.includes('reverse')||keys.has('x')||keys.has('s')&&keys.has('arrowdown'));
  const power=level&&useTilt&&driver.pitch?tilt.power:0;
  const forward=held.includes('gas')||keys.has('arrowup')||keys.has('w'),slow=held.includes('brake')||keys.has('arrowdown')||keys.has('s');
  const gas=forward||(!slow&&power>0),brake=slow||(!forward&&power<0);
  if(level&&gas&&(q.dist===0||journey&&q.dist<0))tell('',0);
  const {hit,bump,intensity,lap,effect,crash,scare}=run.online?net.step(dt,input,gas,brake,reverse):stepRun(run,dt,input,gas,brake,reverse);
  if(run.done){
   if(track===GREAT_OCEAN&&enabled&&'speechSynthesis' in window)try{
    const voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase()==='en-au');
    if(voice){
     const line=new SpeechSynthesisUtterance('How did you didgeridoo?');
     line.voice=voice;line.lang=voice.lang;line.volume=.8;speechSynthesis.speak(line)
    }
   }catch{}
   document.body.classList.remove('boost');
   // Save at the flag. Leaving the page mid-celebration cannot lose the run.
   reward(run);record(run);hub.finish(run);menu.garage.finish(run);if(run.online)menu.garage.ranked(run);flash=0;startFinish(run);change('coast');
   fx('boost',0,.57,1.21);render(0);
   requestAnimationFrame(tick);return;
  }
  updateTimes();mini.update(run);
  if(hit)fx('skid',Math.sign(q.x)*.6,.55,.71);
  if(scare){
   fx(...scare.sound);
   if(!scare.dodged){
    fx('skid',-scare.dir*.59,.42,.74);
    tell(scare.label+'!'+(scare.loss?'  −'+scare.loss+' MPH':''),845)
   }else if(scare.near)tell('Dodged!',510)
  }
  if(bump)fx('skid',bump*.69,.16+.32*intensity,.6+.26*intensity);
  if(run.online&&!journeys[track]&&!lap&&$('lap').textContent!==Math.min(run.count,q.lap)+'/'+run.count)updateLap();
  if(lap){
   updateLap();
   const next=q.lap===run.count?'Final lap!':'Lap '+q.lap;
   tell(eventType==='practice'?'Lap '+q.lap:next+'  ·  Last '+timeString(run.laps.at(-1)),1850);
  }
  if(effect&&effect!=='touchdown'&&effect!=='checkpoint'&&effect!=='ocean'){ 
   if(['cover','save','web'].includes(effect))fx(effect);
   else fx(effect==='boost'||effect==='fuel'?'boost':'skid',0,.68,effect==='gravel'?.49:.93);
   tell({bull:'Bull bump!',charge:'Charged! Spin out!',cover:'Web shield!',save:'Team save!',rescue:'Give runners space!',magma:'Lava! Cool the tyres',marshal:'Police · Slow down',yield:track===29?'Give way!':'Give way to tourists',truck:'Road train!',train:'Train hit!',fuel:'Full tank!',boost:q.charge>1?'BOOST ×'+q.charge:'BOOST!',goo:'Sticky goo!',gravel:'Gravel',oil:'Oil slick',splash:'Water crossing',plunge:'Splash! Hit the boosts!',yeti:'Yeti smash! Try again',web:'Watch out!'}[effect],850);
  }
  if(crash||bump&&track===EIGHT&&q.spin>1.4)tell('Spin out!',820);
  document.body.classList.toggle('boost',q.boost>0);
  clock+=dt;
  if(night){
   storm-=dt;
   if(storm<=0){storm=6+Math.random()*7;thunder=clock+.42;flash=matchMedia('(prefers-reduced-motion: reduce)').matches?0:.77}
   if(thunder&&clock>thunder){fx('thunder',Math.sin(clock)*.47,.61,.86);thunder=0}
   flash=Math.max(0,flash-dt*1.98)
  }
  const mph=Math.round(Math.abs(q.speed)*2.237);if(mph!==actual){actual=mph;$('mph').textContent=mph}
  audio();dirty=true;
 }else dt=0;
 // Keep the welcome animation and camera running during the countdown.
 // The race clock and kart physics still wait for GO.
 if(state==='ready'&&(journey||track===POZNAN||track===JESSE||track===SANTA||track===PAMPLONA||track===EIGHT)&&!reduce.matches&&!portrait()&&!document.hidden){
  nowTime=time*.001;dirty=true
 }else if(state==='home'&&r.hardware&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&time-nowTime*1000>(ringsFormat(track)?160:40)){
  nowTime=time*.001;dirty=true;
 }else if(state==='drive')nowTime+=dt;
 // Keep physics, normal online inputs and the HUD ticking even with phone graphics asleep.
 if(dirty){
  if(state==='drive'&&display?.resting(track))display.frame(null,false);
  else render(dt);
 }
 requestAnimationFrame(tick);
}
menu=season({choose:selectTrack,remodel,boosts:setBoosts,mode:()=>mode(level),track:()=>track,
 refreshResult:r=>{if(state==='finish'&&run===r)screens.refresh(r)},
 rotate:angle=>{rotation+=angle;dirty=true},
 turn:v=>{rotation=v===false?0:rotation+Math.PI;dirty=true}});
const hub=socialHub({driver,setName:(s)=>menu.setName(s),state:()=>state,
 race:mode=>{if(mode==='close'){net.stop();goHome()}else net.open()},
 rankings:()=>menu.rankings()});
$('league').onclick=()=>hub.open();
size();render(0);net.invite();hub.invite();$('drive').disabled=false;$('loading').hidden=true;requestAnimationFrame(tick);

// Sharing is independent of the simulation. Only this small public snapshot
// is exposed to the TV; never send driver profiles, tickets or room codes.
// Only public visual state. No player keys, ticket, driver names or input authority.
function tvCamera(){
 if(!run||state==='home'||![29,30,36].includes(track))return;
 return {id:track,b:+boosts,c:run.field.slice(0,10).map((car,i)=>{
  const design=i?car.design:driver.design;
  return [Math.round(car.s*100),Math.round(car.x*100),Math.round(car.speed*10),
   Math.round(car.side*10)||0,Math.round(car.yaw*100)||0,design?.[2]??i,
   +!!car.boost,car.finish!=null?1:car.dnf?2:0,car.slot??i,design?.[0]||0,design?.[1]||0];
 })};
}
function tvState(){
 if(!run||state==='home')return {phase:'home'};
 const finished=state==='finish'||state==='coast';
 return {
  phase:state,track:courses[track]?.name||'',kind:run.online?'Friends':run.story?'Story':eventType==='practice'?'Practice':eventType==='race'?'Solo':'Time trial',
  place:run.type==='race'?run.place:0,total:run.field.length,standings:run.online?net.standings():null,
  lap:$('lap').textContent,unit:$('lapUnit').textContent,
  mph:Math.round(Math.abs(q.speed)*2.237),count:state==='ready'?count:0,
  time:timeString(finished&&run.laps.length?run.laps.reduce((a,b)=>a+b,0):run.elapsed*1000),
  progress:eventType==='practice'?null:Math.max(0,Math.min(1,q.dist/(run.finishLine||1))),
  cue:!alertBadge.hidden?alertBadge.textContent:!$('notice').hidden?$('notice').textContent:''
 }
}
import('./tv/share.js?v=5').then(({setup})=>{
 display=setup(tvState,()=>{dirty=true},()=>driver.name,tvCamera);
}).catch(()=>console.warn('TV controls unavailable'));
