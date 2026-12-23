// Keep the game's existing sensitivity, but calibrate only after the new
// screen orientation has stopped moving. Sensor and resize events can arrive
// in either order. A browser toolbar resize isn't a change of orientation.
export function fitScreen(sensor,mobile,onChange){
 const portrait=()=>mobile && innerHeight>innerWidth
 let upright=portrait(),angle=screen.orientation?.angle??window.orientation??0
 let settle=0,waiting=false,resetTimer
 function changed(){
  const a=screen.orientation?.angle??window.orientation??0,p=portrait()
  if(p===upright&&a===angle)return
  upright=p;angle=a
  sensor.reset();waiting=true;settle=performance.now()+430
  clearTimeout(resetTimer)
  resetTimer=setTimeout(()=>{
   if(!waiting||portrait())return
   sensor.reset();waiting=false
  },435)
  onChange(p)
 }
 window.addEventListener('resize',changed)
 screen.orientation?.addEventListener?.('change',changed)
 window.addEventListener('orientationchange',changed)
 function centre(){
  if(portrait()||performance.now()<settle)return false
  if(waiting||!sensor.centre())return false
  waiting=false;return true
 }
 function ready(){
  if(portrait())return false
  if(waiting){
   if(performance.now()<settle)return false
   // Don't reuse motion from the quarter turn. Start an entirely new
   // sample window, even when the device was still at the end of the turn.
   sensor.reset();waiting=false
   return false
  }
  return sensor.ready
 }
 return {portrait,centre,get ready(){return ready()},get value(){return ready()?sensor.value:0},
  start:()=>sensor.start(),stop:()=>sensor.stop()}
}
