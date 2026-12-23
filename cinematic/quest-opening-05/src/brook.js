// The river is filtered noise. Only the native race start has pitched cues.
import {ease as blend} from './route.js';
export function brookAmbience(){
 let ctx,bus,brook,mute=false,active=false;
 function volume(){if(ctx)bus.gain.setTargetAtTime(mute||!active?0:1,ctx.currentTime,.028)}
 function init(shared){
  if(!window.AudioContext)return;
  if(ctx){ctx.resume();return}
  ctx=shared||new AudioContext();bus=ctx.createGain();bus.connect(ctx.destination);volume();
  const noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),d=noise.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=2*Math.random()-1;
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
  src.buffer=noise;src.loop=true;filter.type='bandpass';filter.frequency.value=1920;filter.Q.value=.61;
  brook=ctx.createGain();brook.gain.value=0;src.connect(filter).connect(brook).connect(bus);src.start();
 }
 return {
  init,
  mute(v){mute=v;volume()},
  run(s){active=s;volume()},
  update(u,racing){
   if(!ctx)return;
   const ford=blend(.78,.832,u)*(1-blend(.868,.94,u));
   brook.gain.setTargetAtTime(racing ? .014+.079*ford : 0,ctx.currentTime,.081)
  }
 }
}
