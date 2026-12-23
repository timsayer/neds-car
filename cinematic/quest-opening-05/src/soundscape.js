import {quake} from './route.js'
import {combatSound} from './duel-audio.js'
// Original location audio. No soundtrack, quoted tunes, dialogue or
// looping pitched cues. Cues fire on forward crossing once per run.
import {ease,mix,windowed,raft,spray,stages} from './route.js'
import {random} from './kit.js'
const beats=[
 '3 hoof 5 twig 7 rustle 28 water 43 creak 46 door 49 board 56 cheer 57 launch 59 crack 63 wing 68 wing 72 burst 79 hush 81 rustle 94 hoof',
 '5 hoof 21 hoof 32 creak 37 board 42 hoof 46 water 67 surge 71 board',
 '32 creak 44 twig 50 crack 55 rustle',
 '31 step 43 cloth 57 water 60 splash',
 '32 rumble 53 door 58 deep 66 breath 71 fire 74 rustle',
 '13 clang 54 door 72 cheer 88 door',
 '7 wind 18 hoof 31 fire 34 deep 37 clash 41 steel 45 fire 48 hoof 53 cloth 76 wind',
 '9 twig 19 chirp 26 stone 40 leaf 54 chirp 63 hoof 76 hoof 88 water',
 '7 hoof 20 hoof 31 deep 36 surge 42 wave 48 wave 55 splash 66 water 76 hush 87 chirp',
 '3 harp 10 water 16 surge 25 water 32 leaf 41 cloth 44 harp 47 step 53 cloth 63 chirp 71 harp 83 step 88 splash 94 wind',
 '13 wind 31 snow 42 crack 46 slide 54 rumble 69 snow 83 wind',
 '9 water 22 surge 30 rise 38 grind 46 splash 54 door 69 deep 91 step',
 '8 step 19 deep 35 clang 41 stone 49 rumble 54 clash 60 impact 69 step 79 steel 91 deep',
 '9 deep 37 clash 46 steel 57 crack 61 impact 69 fall 74 deep 85 wind',
 '9 leaf 28 harp 48 water 52 cloth 55 rise 80 board',
 '24 board 35 splash 52 wind 61 splash 73 board',
 '33 arrow 42 clash 49 arrow 58 impact',
 '34 twig 53 step 65 rustle',
 '17 creak 29 stomp 43 twig 57 creak 68 stomp',
 '12 hoof 36 cloth 48 breath 69 hoof',
 '19 steel 31 creak 43 fall 55 crack 67 rumble 88 hoof',
 '21 stomp 31 impact 42 crack 56 creak 63 surge 79 wave 88 splash',
 '14 water 37 splash 48 shriek 53 wing 67 twig',
 '13 march 28 grind 41 door 71 march',
 '14 step 29 water 53 cloth 71 splash 85 surge',
 '17 wind 41 rustle 56 steel 67 march',
 '27 stone 43 shriek 43 wing 57 step 71 crack',
 '2 hoof 7 hoof 12 hoof 17 hoof 22 hoof 27 hoof 32 hoof 37 hoof 42 hoof 47 hoof 52 hoof 54 clash 56 impact 57 hoof 59 steel 60 stomp 62 clash 64 shriek 64 wing 65 hoof 67 impact 69 steel 71 stomp 73 hoof 77 clash 80 steel 83 impact 87 hush',
 '7 arch 18 arch 28 arch 39 arch 49 shriek 53 arch 64 arch 76 arch 81 cloth',
 '19 march 34 shriek 35 wing 46 march 62 step',
 '21 twig 35 rustle 44 stomp 49 rise 55 creak 72 steel 74 rise',
 '16 clash 24.5 impact 41 step 53 step 59 shriek 68 march',
 '28 fire 52 deep 63 cloth 68 fall 72.3 crack 72.8 rumble 74 burst 82 deep 87 impact 92 crack',
 '22 wing 39 wing 54 wing 68 wind',
 '18 cheer 41 cloth 58 cheer 70 step 79 cheer',
 '27 water 45 cloth 65 surge',
 '19 creak 37 march 46 impact 58 twig 74 cheer',
 '22 water 42 creak 58 cloth 69 wind 78 water',
 '35 leaf 54 step 66 door 74 cheer 95 cheer'
]
const fx={
 water:[1700,870,.74,.15],wave:[350,1490,1.77,.31],surge:[430,1260,1.49,.26],splash:[2200,368,.54,.17],
 door:[364,133,.72,.17],board:[399,131,.36,.16],creak:[720,218,1.45,.129],twig:[1250,672,.31,.14],
 rustle:[2200,1100,.67,.084],leaf:[3890,1784,.64,.058],arch:[352,175,.78,.116],
 cloth:[1730,430,.38,.071],step:[360,131,.29,.14],breath:[920,1700,.89,.067],
 steel:[3010,1900,.31,.07],clash:[5300,917,.59,.115],clang:[3400,2300,.31,.069],
 arrow:[2540,710,.25,.093],stone:[360,179,.45,.21],crack:[986,105,.87,.22],
 impact:[442,99,.58,.32],stomp:[212,69,.62,.31],deep:[109,58,2.49,.23],rise:[225,820,1.28,.082],
 wing:[864,115,.75,.11],wind:[600,186,1.93,.11],slide:[1400,350,1.41,.15],snow:[3600,2150,1.26,.077],
 fire:[1400,362,1.37,.14],fall:[1317,105,1.36,.166],grind:[239,110,1.39,.24],rumble:[196,73,1.77,.26],
 cheer:[824,608,1.73,.078],hush:[1200,910,.37,.06],launch:[1167,3860,.77,.077],burst:[318,88,.83,.29]
}
export function score(){
 const rand=random(394),cues=beats.flatMap((row,i)=>{
  let a=row.split(' '),out=[]
  for(let j=0;j<a.length;j+=2)out.push({s:stages[i].start+stages[i].len*Number(a[j])/100,name:a[j+1],pan:rand(-.62,.62)})
  return out
 })
 let combat,ctx,mixBus,noise,tremor,bed,wind,current=-1,on=false,muted=false,last=-1
 const triggered=new Set()
 function gain(){if(!on||muted)combat?.stop();if(ctx)mixBus.gain.setTargetAtTime(on&&!muted?.88:0,ctx.currentTime,.035)}
 function init(shared){
  if(!window.AudioContext)return
  if(ctx){ctx.resume();return}
  ctx=shared||new AudioContext();mixBus=ctx.createGain();mixBus.connect(ctx.destination);gain();combat=combatSound(ctx,mixBus)
  noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
  const channel=noise.getChannelData(0)
  for(let j=0;j<channel.length;j++)channel[j]=rand(-1,1)
  const src=ctx.createBufferSource();src.buffer=noise;src.loop=true
  bed=ctx.createGain();bed.gain.value=0
  wind=ctx.createBiquadFilter();wind.type='bandpass';wind.Q.value=.53;wind.frequency.value=260
  const low=ctx.createBiquadFilter()
  low.type='lowpass';low.frequency.value=161;low.Q.value=3.1
  tremor=ctx.createGain();tremor.gain.value=0
  src.connect(low).connect(tremor).connect(mixBus)
  src.connect(wind).connect(bed).connect(mixBus);src.start()
 }
 function puff(name,pan=0,time=0,scale=1){
  const [f,cut,life,volume]=fx[name]
  const filter=ctx.createBiquadFilter(),panner=ctx.createStereoPanner(),env=ctx.createGain(),src=ctx.createBufferSource()
  const t=ctx.currentTime+time
  src.buffer=noise;src.playbackRate.value=rand(.92,1.05)
  filter.type='bandpass';filter.Q.value=name==='launch'?10:name==='steel'?3:.93
  filter.frequency.setValueAtTime(f,t);filter.frequency.exponentialRampToValueAtTime(cut,t+life)
  env.gain.setValueAtTime(.0001,t)
  env.gain.linearRampToValueAtTime(volume*scale,t+Math.min(.15,life*.19))
  env.gain.exponentialRampToValueAtTime(.0001,t+life)
  panner.pan.setValueAtTime(pan,t)
  if(['wing','arrow','wave','launch'].includes(name))panner.pan.linearRampToValueAtTime(-pan,t+life*.75)
  src.connect(filter).connect(env).connect(panner).connect(mixBus)
  src.start(t,rand(0,.79));src.stop(t+life+.04)
 }
 function play({name,pan}){
  if(name==='shriek'){
   const start=ctx.currentTime,loc=ctx.createStereoPanner()
   loc.pan.setValueAtTime(-.72,start);loc.pan.linearRampToValueAtTime(.72,start+1.58)
   loc.connect(mixBus)
   for(let [j,pitch] of [.51,1,1.041,1.93].entries()){
    const v=ctx.createOscillator(),env=ctx.createGain(),t=start+.026*j
    v.type=j===1?'triangle':'sine'
    for(let [dt,f] of [[0,271],[.154,836],[.45,992],[.596,895],[.79,1012],[1.08,751],[1.72,197]])v.frequency.exponentialRampToValueAtTime(pitch*f,t+dt)
    const shake=ctx.createOscillator(),depth=ctx.createGain()
    shake.frequency.value=13+j;depth.gain.value=25
    shake.connect(depth).connect(v.detune)
    env.gain.setValueAtTime(.0001,t);env.gain.linearRampToValueAtTime([.032,.037,.019,.009][j],t+.18)
    env.gain.setValueAtTime(.018/(j+1),t+.865);env.gain.exponentialRampToValueAtTime(.0001,t+1.73)
    v.connect(env).connect(loc)
    for(let o of [v,shake]){o.start(t);o.stop(t+1.76)}
   }
   puff('breath',pan,0,1.12);puff('wing',-pan,.38,.71)
   return
  }
  if(name==='harp'||name==='chirp'){
   const bird=name==='chirp',notes=bird?[2240,2790,2010]:[293.66,440,659.25,739.99]
   for(const [i,hz] of notes.entries()){
    const t=ctx.currentTime+i*(bird?.136:.185),life=bird?.117:1.573
    const tone=ctx.createOscillator(),level=ctx.createGain(),loc=ctx.createStereoPanner()
    tone.frequency.setValueAtTime(hz,t)
    if(bird)tone.frequency.exponentialRampToValueAtTime(hz*1.38,t+life)
    level.gain.setValueAtTime(.0001,t);level.gain.linearRampToValueAtTime(bird?.013:.037,t+.022)
    level.gain.exponentialRampToValueAtTime(.0001,t+life)
    loc.pan.value=pan
    tone.connect(level).connect(loc).connect(mixBus)
    tone.start(t);tone.stop(t+life+.02)
   }
  }else if(name==='hoof'||name==='march'){
   const hoof=name==='hoof'
   for(let j=0;j<(hoof?12:8);j++)puff(j%2?'step':'board',pan+(j%2?.16:-.13),j*(hoof?.123:.21)+(j%3===1?.027:0),.88)
  }else{
   puff(name,pan)
   if(name==='wave'||name==='surge'||name==='burst'||name==='impact')puff('deep',-pan,.08,1.29)
   if(name==='crack'||name==='burst'||name==='fire')for(let j=0;j<12;j++)puff('twig',rand(-.86,.86),rand(.15,.93),.31)
   if(name==='wing')puff(name,-pan,.47,.85)
   if(name==='cheer')for(let j=0;j<6;j++)puff('breath',rand(-.87,.87),j*.13,.61)
  }
 }
 function update(f,speed){
  if(!ctx||!on)return
  if(!muted)combat.update(f,speed)
  const id=f.seg.id,time=ctx.currentTime
  const wet=raft(id,f.u)||spray(id,f.u)||[9,10,23,25,38].includes(id),cave=[5,13,14,26,31,33].includes(id)
  tremor.gain.setTargetAtTime(quake(f)*(.41+.094*Math.cos(16*time)),time,.05)
  wind.frequency.setTargetAtTime(wet?1200:cave?119:id===11?571:345,time,.31)
  bed.gain.setTargetAtTime((id===10?.075-.065*windowed(f.u,.374,.582,.11):wet?.071:cave?.12:.023)*(.4+.6*ease(0,16,speed)),time,.17)
  if(last>=0&&last<f.s)for(let e of cues)if(e.s>last&&e.s<=f.s&&!triggered.has(e)){triggered.add(e);if(!muted)play(e)}
  last=f.s
 }
 return {init,update,run(v){on=v;gain()},mute(v){muted=v;gain()},reset(s){combat?.stop();last=s;triggered.clear()}}
}
