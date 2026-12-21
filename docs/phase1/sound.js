// All sounds synthesised in the browser. Continuous beds share a short noise
// buffer. The two transient cues are edge-triggered in route space.
import {gap, raft, ease, clamp} from './route.js'

export function sound() {
  let ctx, master, noise, wind, gravel, river, surge, motor, last
  let nextBeat=0, beat=0, nextMix=0

  function channel(node,volume,pan) {
    const gain=ctx.createGain()
    gain.gain.value=volume
    node.connect(gain)
    if(ctx.createStereoPanner){
      const stereo=ctx.createStereoPanner()
      stereo.pan.value=pan
      gain.connect(stereo).connect(master)
      return {gain:gain.gain,pan:stereo.pan}
    }
    gain.connect(master)
    return {gain:gain.gain}
  }

  function texture(hz,q,type='bandpass') {
    const source=ctx.createBufferSource(), filter=ctx.createBiquadFilter()
    source.buffer=noise
    source.loop=true
    source.playbackRate.value=.83+Math.random()*.17
    filter.type=type
    filter.Q.value=q
    filter.frequency.value=hz
    source.connect(filter)
    const mix=channel(filter,0,0)
    source.start(0,Math.random()*noise.duration)
    return {...mix,hz:filter.frequency}
  }

  // A short wooden impact. A descending resonant centre keeps the hoof
  // sounds and the broader tyre touchdown free of sustained pitched tones.
  function impact(t,hz,volume,pan,length) {
    const src=ctx.createBufferSource(), filter=ctx.createBiquadFilter()
    src.buffer=noise
    src.connect(filter)
    filter.type='lowpass'
    filter.Q.value=7
    filter.frequency.setValueAtTime(hz,t)
    filter.frequency.exponentialRampToValueAtTime(hz*.25,t+length*.61)
    const {gain}=channel(filter,0,pan)
    gain.setValueAtTime(0,t)
    gain.linearRampToValueAtTime(volume,t+.006)
    gain.exponentialRampToValueAtTime(.0001,t+length)
    src.start(t,Math.random(),length+.01)
  }

  function bell(t) {
    // Hum, prime, minor third, quint and a short bronze shimmer.
    for(const [hz,volume,length] of [
      [116,.032,5],[232,.062,4.5],[233.1,.019,4.2],[278,.026,3.2],
      [348,.017,2.6],[469,.019,2],[638,.011,1.25],[941,.009,.55]
    ]) {
      const tone=ctx.createOscillator()
      tone.frequency.value=hz
      const {gain}=channel(tone,0,-.31)
      gain.setValueAtTime(0,t)
      gain.linearRampToValueAtTime(volume,t+.024)
      gain.exponentialRampToValueAtTime(.00001,t+length)
      tone.start(t)
      tone.stop(t+length+.01)
    }
  }

  function start(){
    const Audio=globalThis.AudioContext || globalThis.webkitAudioContext
    if(!Audio) return
    try {
      if(!ctx || ctx.state==='closed'){
        ctx=new Audio()
        master=ctx.createGain()
        master.gain.value=0
        master.connect(ctx.destination)
        noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*2.83),ctx.sampleRate)
        const samples=noise.getChannelData(0)
        for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1
        wind=texture(365,.82)
        gravel=texture(2040,.7)
        river=texture(810,.6)
        surge=texture(188,1.8,'lowpass')
        const engine=ctx.createOscillator()
        engine.type='triangle'
        motor={...channel(engine,0,0),hz:engine.frequency}
        engine.start()
        nextBeat=nextMix=0
        last=undefined
      }
      if(ctx.state!=='running') ctx.resume().catch(()=>{})
    } catch { stop() }
  }
  function stop(){
    if(!ctx) return
    try { ctx.close().catch(()=>{}) } catch {}
    ctx=undefined
    noise=master=wind=gravel=river=surge=motor=undefined
  }

  function update(s,speed,active,muted) {
    if(!ctx || ctx.state!=='running') return
    const t=ctx.currentTime, audible=active && !muted
    if(audible && last!==undefined && s-last<12){
      if(last<gap+10 && s>=gap+10) impact(t,330,.48,0,.32)
      if(last<2900 && s>=2900) bell(t)
    }
    last=s
    if(t<nextMix) return
    nextMix=t+.035
    const set=(param,v,tau=.1)=>param?.setTargetAtTime(v,t,tau)
    set(master.gain,audible?.56:0,.025)
    if(!audible) return
    const band=(a,b,c,d)=>ease(a,b,s)*ease(d,c,s)
    const v=clamp(speed/41), sail=raft(s)
    const ford=band(684,708,758,778)
    const crest=band(516,610,655,724)
    const water=band(832,912,1298,1395)
    const ground=(1-sail)*(1-ford)*(1-band(gap-12,gap-8,gap+8,gap+12))
    set(wind.gain,.044+.132*v)
    set(wind.pan,.37*Math.sin(.81*t))
    set(wind.hz,195+v*285+59*Math.sin(1.9*t))
    set(motor.gain,(.012+.026*v)*(1-sail))
    set(motor.hz,53+78*v+2*Math.sin(14*t),.047)
    set(gravel.gain,.056*v*ground*(.93+.07*Math.sin(t*24)))
    set(river.gain,.142*water+.12*crest+.206*v*ford)
    set(river.hz,660+990*ford+360*sail)
    set(river.pan,crest*(ease(561,707,s)-.5)*1.65+water*.43*Math.sin(s*.034))
    set(surge.gain,.42*crest+.113*water)
    const herd=band(1680,1740,1918,1986)+.38*band(470,550,571,625)
    if(herd>0 && t>=nextBeat){
      const n=beat++%4, side=n%2 ? -.59 : .59
      impact(t,485+Math.random()*215,herd*[.28,.18,.23,.16][n],side,.092)
      impact(t+.023,325+Math.random()*120,herd*.16,-side,.12)
      nextBeat=t+[.066,.125,.071,.17][n]+.012*Math.random()
    }
  }
  return {start,update,stop}
}
