import {courseURL} from './scenery.js'
import {actionTime} from './action-time.js'
import {duel} from './duel.js'
import {clamp} from './route.js'

// The supplied MP3 is a sequence of shots. Play only the slice for the
// current move. Match its edit length to road speed and resync after a stop.
export function combatSound(ctx,bus){
 let buffer,loading,voice
 function stop(){
  if(!voice)return
  const now=ctx.currentTime
  voice.gain.gain.cancelScheduledValues(now)
  voice.gain.gain.setTargetAtTime(.00001,now,.009)
  voice.src.stop(now+.046);voice=null
 }
 function preload(){
  if(loading)return
  loading=fetch(courseURL('actors/combat-v2.mp3')).then(r=>{
   if(!r.ok)throw Error('Missing combat audio')
   return r.arrayBuffer()
  }).then(b=>ctx.decodeAudioData(b)).then(b=>buffer=b).catch(()=>{loading=null})
 }
 function update(f,speed){
  const id=f.seg.id
  if(id>=12&&id<=14&&!buffer)preload()
  const shot=id===14&&duel(__SCENE_LAB__?actionTime(f.u):f.u)
  if(!shot||!buffer||speed<2||ctx.state!=='running'){stop();return}
  const {name,duration,span,from,fraction}=shot,pos=duration*fraction,now=ctx.currentTime
  const rate=clamp((__SCENE_LAB__?(actionTime(f.u+.001)-actionTime(f.u))*1000:1)*speed*duration/(span*f.seg.len),.46,1.8)
  if(voice&&voice.name===name){
   voice.pos+=(now-voice.time)*voice.rate;voice.time=now
   if(Math.abs(voice.pos-pos)<.1){
    voice.src.playbackRate.value=voice.rate=rate
    return
   }
  }
  stop()
  if(duration-pos<.039)return
  const src=ctx.createBufferSource(),gain=ctx.createGain()
  src.buffer=buffer;src.playbackRate.value=rate;src.connect(gain).connect(bus)
  gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.53,now+.024)
  src.start(now,from+pos,duration-pos)
  voice={src,gain,name,pos,time:now,rate}
 }
 return {stop,update}
}
