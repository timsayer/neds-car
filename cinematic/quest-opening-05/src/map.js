import {fieldState,sampleField} from './field.js'
import {hazards} from './hazards.js'
import {marshSpray} from './marsh-motion.js'
// Loaded on demand by game.js. The parent owns start, pause, tilt, sound,
// the HUD, results and the sole animation loop. Nothing navigates away.
import {createStageView} from './stage-view.js'
import {frame,end,raft,spray} from './route.js'
import {prepare,strips} from './map-rules.js'
import {feedback} from './course-cues.js'
import {titleSequence} from './titles.js'
import {score} from './soundscape.js'
import {brookAmbience} from './brook.js'
import {group,box,glow,bake,random} from './kit.js'

const $=id=>document.getElementById(id)
const ambience=score(),river=brookAmbience()
let warn,titles
function drawStrips(scene){
 const root=group(scene),hot=glow(0x57fff0,1.45),edge=glow(0xffd669,1.12)
 for(const {s,x,span} of strips){
  // Short road-aligned sections follow the camber and elevation.
  for(const row of [-1,0,1]){
   const f=frame(s+row*1.24,x,.052)
   const g=group(root,f.x,f.y,f.z)
   g.rotation.set(f.pitch,f.yaw,f.bank,'YXZ')
   box(g,0x10465d,0,0,0,span*2,.036,1.24)
   for(const side of [-1,1]){
    box(g,edge,side*(span-.12),.029,0,.12,.03,1.24)
    for(const lane of [-1,1])box(g,hot,lane*span*.5+side*.69,.043,0,1.58,.039,.28).rotation.y=-side*.43
   }
  }
 }
 bake(root)
 return root
}
export async function loadMap({mobile,audio,progress,onError}){
 const canvas=document.createElement('canvas')
 canvas.id='journeyScene'
 canvas.setAttribute('aria-label','Lord of the Rings race')
 const stage=createStageView({canvas,high:!mobile,onProgress:progress})
 try{await stage.loadWorld()}catch(e){stage.dispose();throw e}
 const {world,scene,camera,models}=stage
 const pads=drawStrips(scene)
 const drops=$('journeyDrops'),rand=random(42)
 if(!drops.childElementCount)for(let i=0;i<33;i++){
  const el=document.createElement('i'),n=rand(3,19)
  el.style.cssText='left:'+rand(0,100)+'%;top:'+rand(0,100)+'%;width:'+n+'px;height:'+n*rand(.88,1.53)+'px'
  drops.append(el)
 }
 const stageName=$('journeyStage')
 warn??=feedback()
 titles??=titleSequence()
 $('journeyCaptions').append($('story-beat'))
 if(audio.context){river.init(audio.context);ambience.init(audio.context)}
 let disposed=false,splash=0,lap=0,lastId=0,waiting=false,running=false,audible
 function sound(active,enabled){
  active=active&&!waiting&&!disposed
  if(active!==running){river.run(active);ambience.run(active);running=active}
  if(audible!==enabled){river.mute(!enabled);ambience.mute(!enabled);audible=enabled}
 }
 function reset(run,design,boosts){
  prepare(run,boosts,Math.floor(Math.random()*4294967296))
  if(run.online)run.course.snapshot=(c,snap,time)=>{
   const {battle,cleared,...state}=snap.journey
   Object.assign(c,{wedged:0,waiting:false,clutch:0,offline:false,incident:null,grace:0,
    recoil:0,deck:null,trip:null,orthanc:null,volcanic:null},state,{done:snap.finish??null})
   c.cleared=cleared?hazards.find(h=>h.key===cleared):null
   if(!battle)c.battle=null
   else{
    const field=Object.assign(c.battle??fieldState(),battle)
    c.battle=sampleField(field,time-battle.start,run.level,battle.fell==null?-1:time-battle.fell)
   }
  }
  pads.visible=boosts
  stage.clearFleet()
  run.field.forEach((car,i)=>stage.fleet.push(stage.vehicle(i,i?car.design:design)))
  world.reset();ambience.reset(0)
  lap=1;splash=lastId=0
  document.body.classList.add('journey-active')
  if(!canvas.isConnected)$('game').after(canvas)
 }
 function dispose(){
  if(disposed)return
  disposed=true
  sound(false,false)
  if(waiting)$('loading').hidden=true
  document.body.classList.remove('journey-active')
  canvas.remove()
  stage.dispose()
 }
 function draw(run,dt,{state,view,rear,reduced,count}){
  const cars=run.field,q=cars[0],elapsed=run.elapsed+(run.sceneTime||0)
  const s=Math.min(q.s,end-.001),f=frame(s),id=f.seg.id
  const moving=state==='drive',camMode=[0,2,1][view]
  if(lap!==q.lap){
   ambience.reset(0);lap=q.lap
  }
  if(id!==lastId){
   lastId=id
   stageName.textContent=String(id).padStart(2,'0')+' / 39 · '+f.seg.title
   stage.castFiles(id,id+3)
   if(id>=38&&(run.type==='practice'||q.lap<run.count))stage.castFiles(1,2)
   if(id>=9&&id<=14&&!models.balrog&&!stage.monster){
    stage.loadBalrog().catch(e=>{if(!disposed&&waiting)onError(e)})
   }
  }
  const bridge=id===14&&!models.balrog
  if(bridge||stage.castFiles.pending(id)){
   if(!waiting){
    waiting=true
    $('loading').textContent=bridge?'Preparing the bridge…':'Preparing '+f.seg.title+'…'
    $('loading').hidden=false
    const assets=bridge?stage.loadBalrog():stage.castFiles.finish(id)
    assets.then(()=>{
     if(disposed)return
     waiting=false;$('loading').hidden=true
    },e=>{if(!disposed)onError(e)})
   }
   return
  }
  stage.film(s,q.x,f,q.air,{rear,camMode,reduced,state,elapsed,q})
  titles(s,id,count,state==='ready'&&!rear||moving&&!rear,reduced)
  const looping=run.type==='practice'||q.lap<run.count
  world.update(s,elapsed,moving?dt:0,camera,cars,looping)
  stage.animateFleet({s,f,cars,elapsed,dt,moving,reduced,camMode,rear,finish:end,finalLap:!looping})
  warn(q,id,run.level,moving?audio:null,moving)
  stage.foam(q,elapsed)
  if(q.incident?.h.key==='bog')splash=reduced?0:marshSpray(q.incident.time)
  else if(!reduced&&(spray(id,f.u)||q.incident?.h.key==='pond'&&q.incident.time>.43&&q.incident.time<.8))splash=.9
  else splash=Math.max(0,splash-dt*.82)
  drops.style.opacity=splash;drops.style.transform='translateY('+(1-splash)*5+'%)'
  if(moving){
   ambience.update(f,q.speed)
   river.update(spray(id,f.u)?.85:raft(id,f.u)?.827:0,true)
  }
  stage.shadows(s,elapsed,moving,dt)
  stage.render(dt)
 }
 function carLabel(i){
  const v=stage.fleet[i]
  if(!v?.nativeGroup.visible)return
  const p=v.kart.root.position.clone()
  p.y+=2.96
  return p
 }
 return {reset,draw,camera,carLabel,resize:stage.resize,dispose,sound,get waiting(){return waiting}}
}
