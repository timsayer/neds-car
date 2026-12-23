import {EIGHT,atCross,eight} from './eight.js';
import {webHazards,assistX,assistLead,assistBit} from './jessepath.js';
import {RING,JESSE} from './courses.js';
import {expeditions,meetingAt} from './expeditions.js';
import {wrap,length,current} from './track.js';
const clips=['motor','start','thunder','groan','howl','air','boost','cave','skid','snarl'];
export function sound(){
 let ctx,bus,master,on=true,loops={},loading,alive=false;
 const data={},buf={};
 function preload(){
  for(let n of clips)data[n]=fetch('./audio/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
 }
 const gain=(v,t)=>{let g=ctx.createGain();g.gain.value=v;g.connect(t);return g};
 function init(){
  if(!window.AudioContext)return;
  if(!ctx){
   ctx=new AudioContext();
   const comp=ctx.createDynamicsCompressor();comp.threshold.value=-12;comp.ratio.value=4;comp.connect(ctx.destination);
   master=gain(on?.86:0,comp);bus=gain(0,master);
   loading=Promise.all(clips.map(async n=>{
    try{let a=await data[n];if(a)buf[n]=await ctx.decodeAudioData(a)}catch{}
   })).then(()=>{
    for(let [id,n,pan,cut] of [['bass','motor',-.18,520],['rev','motor',.16,5100],['rival','motor',0,3400],['air','air',0,6000],['storm','cave',0,4800],['skid','skid',0,6200]]){
     if(!buf[n])continue;
     let src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),p=ctx.createStereoPanner(),mix=gain(0,bus);
     src.buffer=buf[n];src.loop=true;f.frequency.value=cut;p.pan.value=pan;src.connect(f).connect(p).connect(mix);src.start(0,id==='rev'?1.11:id==='rival'?.37:0);loops[id]={src,mix,p};
    }
   });
  }
  ctx.resume().catch(()=>{});
 }
 // Short original cues. The falling chirp comes from the side where
 // the web touches down. A two- or three-note reply confirms an assist.
 const notes={
  bells:[[0,1318,1316,.36],[0,2755,2750,.13],[.148,1760,1757,.53],[.148,3524,3515,.15]],
  alert:[[0,622,622,.18],[.18,466,466,.26]],
  horn:[[0,220,246,.39],[.029,277,311,.38]],
  cast:[[0,1260,296,.129],[.037,575,151,.11]],
  cover:[[0,487,659,.135],[.084,807,988,.225]],
  save:[[0,415,523,.116],[.082,580,784,.14],[.155,806,1047,.25]],
  web:[[0,257,123,.19],[.084,188,69,.19]]
 };
 function chirp(n,pan){
  for(const [delay,start,end,span] of notes[n]){
   const osc=ctx.createOscillator(),p=ctx.createStereoPanner(),mix=gain(0,bus),t=ctx.currentTime+delay;
   osc.type=n==='web'?'triangle':'sine';p.pan.value=pan;
   osc.frequency.setValueAtTime(start,t);osc.frequency.exponentialRampToValueAtTime(end,t+span*.61);
   mix.gain.setValueAtTime(0,t);mix.gain.linearRampToValueAtTime(n==='bells'?.036:n==='cast'?.081:.127,t+.012);
   mix.gain.exponentialRampToValueAtTime(.0001,t+span);
   osc.connect(p).connect(mix);osc.onended=()=>{osc.disconnect();p.disconnect();mix.disconnect()};
   osc.start(t);osc.stop(t+span+.001)
  }
 }
 function fx(n,pan=0,volume=.7,rate=1){
  if(!ctx||!on)return;
  if(notes[n]&&alive)return chirp(n,pan);
  loading.then(()=>{
   if(!buf[n]||!on||!alive)return;
   let src=ctx.createBufferSource(),p=ctx.createStereoPanner(),mix=gain(volume,bus);
   src.buffer=buf[n];src.playbackRate.value=rate;p.pan.value=pan;
   src.connect(p).connect(mix);
   const d=src.buffer.duration/rate;
   mix.gain.setValueAtTime(volume,ctx.currentTime+d*.7);mix.gain.linearRampToValueAtTime(0,ctx.currentTime+d);
   src.start();src.onended=()=>{src.disconnect();p.disconnect();mix.disconnect()};
  });
 }
 let lastCast,lastBells=-5;
 function update(running,q,night,field,volume=1){
  alive=running;if(!ctx)return;
  const t=ctx.currentTime;
  bus.gain.setTargetAtTime(running?volume:0,t,.046);
  if(!running)return;
  if(current===JESSE){
   const i=webHazards.findIndex(h=>{const d=h.u*length-assistLead-q.s;return d>18&&d<52});
   if(i>=0&&lastCast!==i&&q.speed>2&&!(q.webMask&assistBit(i))){
    lastCast=i;fx('cast',assistX(webHazards[i])*.22)
   }
   if(i<0)lastCast=undefined
  }
  const gearing=current===RING?2.5:expeditions[current]?(expeditions[current].journey?1.65:2.8):1;
  let v=Math.abs(q.speed)/gearing,gear=Math.min(4,Math.floor(v/10)),rpm=(v-gear*6.5)/15;
  function set(id,value,rate,pan){
   const l=loops[id];if(!l)return;
   l.mix.gain.setTargetAtTime(value,t,.09);l.src.playbackRate.setTargetAtTime(rate,t,.092);
   if(pan!==undefined)l.p.pan.setTargetAtTime(pan,t,.076);
  }
  let load=q.throttle||0;
  set('bass',.54+.14*load,(night?.57:.71)+rpm*.41);
  set('rev',.14+.28*load+Math.min(v/120,.25),(night?.85:.98)+rpm*.71+.08*load,.17+q.steer*.19);
  // Bring a passing engine into the stereo field, including alongside or
  // just behind the player, where the chase camera cannot see it.
  let near=19,pan=0,pitch=1;
  const mirror=meetingAt(current,q.s);
  if(field)for(let c of field){
   if(c===q||c.dnf||c.roll?.stopped)continue;
   if(c.sleigh){
    const gap=c.dist-q.dist;
    if(!c.finish&&Math.abs(gap)<41&&t-lastBells>2.42){
     lastBells=t;fx('bells',Math.sin(t)*.34)
    }
    continue
   }
   if(current===EIGHT&&atCross(q,c,38)){
    const distance=Math.hypot(c.s-eight.cross[+(c.s>=length/2)],q.s-eight.cross[+(q.s>=length/2)]);
    if(distance<near){
     near=distance;pan=Math.sign(q.s-length/2)*.66;pitch=1.33+c.speed*.004
    }
    continue
   }
   // For a car coming the other way, both its lane and its velocity
   // have the opposite sign. Let the engine drop in pitch as it passes.
   const meeting=mirror!=null&&meetingAt(current,c.s)!=null&&Math.abs(mirror-c.s)<38;
   const dz=meeting?mirror-c.s:wrap(c.s-q.s+length/2)-length/2,dx=(meeting?-c.x:c.x)-q.x;
   const distance=Math.hypot(dx,dz)*(meeting?.54:1);
   if(distance>=near)continue;
   near=distance;pan=dx/(Math.hypot(dx,dz*(meeting?.24:1))+.5);
   pitch=meeting?1.43+.006*c.speed+.31*Math.tanh(dz*.36):
    .71+.023*c.speed/gearing+Math.max(-.15,Math.min(.15,Math.sign(dz)*(v-c.speed/gearing)*.012));
  }
  set('rival',.33*(1-near/19)**1.45,pitch,pan);
  set('air',q.air?.91:Math.min(.68,v*.018),.67+v*.021,-q.steer*.27);
  set('storm',night?.39:0,.82);
  set('skid',q.air?0:q.landing?q.landing*.91:q.spin>0?.44:q.oil>0?.24:q.slide>.5?.16:0,.8+Math.min(.5,v/80),q.steer*.5);
 }
 preload();
 return {init,update,fx,get context(){return ctx},mute(value){on=!value;if(ctx)master.gain.setTargetAtTime(on?.86:0,ctx.currentTime,.03)}};
}
