import {EIGHT} from './eight.js';
import {PAMPLONA} from './pamplona.js';
import {SANTA} from './santa.js';
import {northern} from './northern.js';
import {NED,POLLY,JESSE,GREAT_OCEAN} from './courses.js';
import {V,clamp} from './render.js';
import {length,frame,wrap,onLoop,openRoad} from './track.js';
import {expeditions} from './expeditions.js';
import {journeys,LANDS_END,NULLARBOR,CAPE_CAIRO,ROUTE66} from './journeys.js';
import {realm} from './pollypath.js';

const day=[[38,111,231],[79,188,255],[198,240,251],[247,234,255]];
const sea=[[43,221,248],[15,162,213],[15,86,145],[21,35,91]];
const sunset=[[47,39,133],[166,76,183],[255,159,125],[255,225,155]];
const stars=[[11,10,52],[30,19,90],[85,43,141],[224,116,180]];
const snow=[[16,75,153],[58,148,226],[189,225,252],[236,245,253]];
const mix=(a,b,t)=>a.map((row,i)=>row.map((v,j)=>v+(b[i][j]-v)*t));
const transition=(u,start,end,width)=>clamp(.5+(u-start)/width)*clamp(.5+(end-u)/width);
// Precompute twilight and underwater colour transitions, including the fog.
const skies=Array.from({length:1024},(_,i)=>{
 const u=i/1024,wet=transition(u,realm.dive,realm.surface,.026),night=transition(u,realm.land,realm.dawn,.045);
 const dusk=transition(u,realm.land-.041,realm.dawn+.025,.05);
 return {sky:wet?mix(day,sea,wet):night||dusk?mix(mix(day,sunset,dusk),stars,night):day,wet,night}
});
export function backdrop(track,s){
 if(track===POLLY)return skies[Math.floor(wrap(s)/length*1024)%1024];
 if(track===JESSE)return {sky:sunset};
 if(track===NED)return {sky:snow}
}
export function familyCamera(camera,q,f,track,cockpit,rear,high){
 const full=onLoop(q.s,12),air=q.air,forward=f.dir,up=f.up;
 const lift=V(0,air,0);
 const speed=clamp(q.speed/56),fly=clamp(Math.abs(air)/8);
 const eye=f.at(q.x,0).add(lift);
 camera.up.set(0,1,0);
 if(full)camera.up.copy(up);
 if(cockpit||rear){
  const dir=forward.clone();
  if(air){
   dir.y=0;dir.normalize();dir.y=clamp(q.vy/Math.max(8,q.speed),-.45,.36)
  }
  camera.position.copy(eye).addScaledVector(up,rear?2.2:1.55).addScaledVector(forward,rear?-1.25:-.06);
  camera.fov=rear?76:78+8*speed;
  camera.lookAt(camera.position.clone().addScaledVector(dir,rear?-9:9)
   .addScaledVector(up,rear?-1.3:-1.77).addScaledVector(f.right,rear?0:q.yaw*4));
  if(!full)camera.rotateZ(f.bank*.65)
 }else{
  // Let the water be visible beyond the edge of the bridge deck. The boom
  // eases back down before leaving the flat section at the next tower.
  const avon=track===LANDS_END?clamp((76-Math.abs(q.s-journeys[LANDS_END].stops[6].s))/57):0;
  const mine=track===CAPE_CAIRO?clamp((234-Math.abs(q.s-journeys[CAPE_CAIRO].stops[2].s))/96):0;
  const mississippi=track===ROUTE66?clamp((70-Math.abs(q.s-journeys[ROUTE66].stops[4].s))/45):0;
  const bazaar=track===18?Math.max(...journeys[18].stops.map(st=>clamp((149-Math.abs(q.s-st.s+60))/96))):0;
  const liftAt=Math.max(avon,mine,mississippi,bazaar*.48);
  const reveal=liftAt*liftAt*(3-2*liftAt);
  const pit=mine*mine*(3-2*mine);
  const distance=pit*1.4+reveal*4+(high?10.5:6.75)+speed*.7+fly*2.25;
  const from=frame(q.s-distance);
  const arch=openRoad?1:clamp((43-Math.min(wrap(q.s-20),wrap(20-q.s)))/22);
  const boom=track===PAMPLONA&&high?5.2-.91*arch:pit*2.5+reveal*(high?6.6:5.2)+(high?((expeditions[track]||northern[track]||track===SANTA)?5.64:openRoad?6.12:10.5-arch*6):3.55+speed*.54+fly*1.12);
  const bay=track===NULLARBOR?clamp((-q.x-7)/6):0;
  const offset=high?.56:.91;
  camera.position.copy(from.at(q.x*(offset+(1-offset)*bay*bay*(3-2*bay)),boom)).add(lift);
  camera.fov=(high?62:53)+speed*9+fly*5+pit*5+bazaar*7;
  const clearSign=(openRoad||expeditions[track]||track===GREAT_OCEAN)&&q.s>=0?clamp((50-q.s)/43):0;
  const aim=eye.clone().addScaledVector(up,(high?.17:.92)+clearSign*.82).addScaledVector(forward,high?4.4:2.82);
  if(track===PAMPLONA&&!high){
   // Look up towards the clock, towers and grandstand on approach.
   const landmark=Math.max(...[258,688,1337,1626].map(s=>clamp(1-Math.abs(q.s-s)/65)));
   aim.y+=.46+.69*landmark
  }
  if((track===JESSE||track===SANTA||track===EIGHT)&&!high)aim.y+=1.05;
  if(northern[track]&&!high){
   camera.position.addScaledVector(forward,-1.13);camera.position.y+=.61;aim.y+=1.24;
   const d=northern[track].bridges.find(b=>Math.abs(q.s-b.s)<b.span/2+60);
   if(d){
    const t=clamp((d.span/2+60-Math.abs(q.s-d.s))/54);
    camera.position.y+=1.5*t;aim.y+=.38*t
   }
  }
  if(bazaar)aim.y+=bazaar*.73;
  if(pit)aim.addScaledVector(f.right,1.7*pit);
  if(!full){
   // The camera is kept above crests, with a wider view of the landing zone.
   const ahead=frame(q.s+10).at(q.x*.8);
   aim.x+=(ahead.x-eye.x-forward.x*10)*.22;aim.z+=(ahead.z-eye.z-forward.z*10)*.22;
   if(air)aim.y=eye.y+.9+clamp(q.vy/Math.max(10,q.speed),-.45,.3)*2.65;
   camera.position.y=Math.max(camera.position.y,eye.y+1.6);
   if(air<0)camera.position.y=Math.max(camera.position.y,0);
   camera.up.lerp(up,.28).normalize()
  }
  camera.lookAt(aim)
 }
 camera.up.set(0,1,0)
}
