// Original call and response played by two soft reed and plucked-string voices.
// Both the score and the motion use route distance. A stop never skips a cue.
import {blend} from './route.js';
export function score(){
 let ctx,bus,brook,last=-1,mute=false,active=false;
 const tune=[[.057,1300,.10,2],[.079,1580,.15,2],[.145,1440,.14,2],[.175,1720,.12,2],
   [.209,392,.26],[.252,493.88,.19],[.272,587.33,.25],[.302,659.25,.48],[.355,587.33,.3],
   [.38,392,.17,1],[.405,440,.17,1],[.43,493.88,.34],[.455,587.33,.37],[.496,392,.36],
   [.52,493.88,.42],[.548,587.33,.49,1],[.565,783.99,.65,1],[.591,987.77,.52,1],
   [.61,1174.66,.52,1],[.63,783.99,.41],[.659,659.25,.28],[.68,587.33,.34],[.705,493.88,.33],[.74,392,.67],[.81,587.33,.79,1],[.834,783.99,.71,1]];
 function volume(){if(ctx)bus.gain.setTargetAtTime(mute||!active?0:1,ctx.currentTime,.028)}
 function init(){
  if(!window.AudioContext)return;
  if(ctx){ctx.resume();return}
  ctx=new AudioContext();bus=ctx.createGain();bus.connect(ctx.destination);volume();
  const noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),d=noise.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=2*Math.random()-1;
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
  src.buffer=noise;src.loop=true;filter.type='bandpass';filter.frequency.value=1920;filter.Q.value=.61;
  brook=ctx.createGain();brook.gain.value=0;src.connect(filter).connect(brook).connect(bus);src.start();
 }
 function note(hz,d,v=0){
  const t=ctx.currentTime;
  for(let j=1;j<=2;j++){
   let a=ctx.createOscillator(),g=ctx.createGain();a.type=v===1?'triangle':'sine';
   a.frequency.setValueAtTime(hz*j*(v===2?.73:.985),t);a.frequency.exponentialRampToValueAtTime(hz*j*(v===2?1.35:1),t+d*.39);
   g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime((v===2?.021:.064)/(j*j),t+.022);
   g.gain.exponentialRampToValueAtTime(.0001,t+d+.072);a.connect(g).connect(bus);a.start();a.stop(t+d+.09)
  }
 }
 return {init,mute(v){mute=v;volume()},run(s){active=s;volume()},reset(){last=-1},update(u,t,running){
  if(!ctx||!running)return;
  for(const [p,h,d,v] of tune)if(last<p&&u>=p)note(h,d,v);
  last=Math.max(last,u);brook.gain.setTargetAtTime(.014+.007*Math.cos(t*3)+.079*blend(.78,.832,u)*(1-blend(.868,.94,u)),ctx.currentTime,.081)
 }}
}
