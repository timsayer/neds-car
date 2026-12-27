// Recover the original Trial 05 plots, elevations and lane, in local artist units.
import * as T from '../../../../docs/three.js'
export const SCALE=2.05, WIDTH=7.55;
const V=(x,y,z)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp;
export const riverX=z=>111+4.6*Math.sin(z*.032)+2.6*Math.sin(z*.013);
export const riverDistance=(x,z)=>Math.abs(x-riverX(z));
function smooth(a,b,x){let t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
const hills=[[-81,-40,16,32],[-6,-67,15,35],[55,-55,19,35],[-78,68,13,40],[47,118,16,44],[155,98,17,38],[181,-35,22,36],[265,-63,26,44],[307,100,25,49],[320,-12,19,30]];
// Positive offsets face the millpond. The tyre surface and embedded
// grass bank use the same profile in metres, before the pond water plane.
export function millBank(s,x){
 return smooth(251,268,s)*(1-smooth(342,358,s))*smooth(2.68,8.7,x)
}
export const pondDistance=(x,z)=>Math.hypot((x+6.8)/11.8,(z-1.7)/9.2);
export const blend=smooth;
export const hillocks=[];
export function rawGround(x,z){
 if(x>305)return 1.8;
 let g=.72*Math.sin(x*.047)+.48*Math.cos(z*.067)+.28*Math.sin((x+z)*.097)+hills.reduce((a,[cx,cz,h,w])=>a+h*Math.exp(-((x-cx)**2+(z-cz)**2)/(w*w)),0);
 // The ridge climbs towards Bag End then drops to a cut mill pond.
 const hill=Math.exp(-((x+35)**2/390+(z+8)**2/360));
 const mill=pondDistance(x,z);
 g+=hill*3.7;
 g=T.MathUtils.lerp(-1.45,g,smooth(.78,1.35,mill));
 if(x>250&&z>48)g=T.MathUtils.lerp(g,1.7,smooth(250,265,x)*smooth(48,67,z));
 const town=smooth(190,216,x)*(1-smooth(68,108,Math.abs(z-25)));g=T.MathUtils.lerp(g,1.7+.42*Math.sin(x*.031)+.31*Math.cos(z*.049),town*.96);
 g=T.MathUtils.lerp(g,1.8,smooth(243,262,x)*smooth(51,67,z));
 const rd=riverDistance(x,z),bank=smooth(8,17,rd);
 return T.MathUtils.lerp(-3.15,g,bank);
}
function centreHeight(x,z){
 const rd=riverDistance(x,z);
 // Raised bridge deck transitions into the bank on both approaches.
 const normal=rawGround(x,z)+.18;
 return T.MathUtils.lerp(2.0,normal,smooth(11,26,rd));
}
// Survey the two actual crossroads twice. They are level every time.
// The first approach heads north. The second is dead west through the door.
export const oakCentre=[-120,39.5],lawn=2.25
const grass=(x,z)=>[x,z,lawn]
const controls=[
 [-40,71,3.17],[-40,46,3.82],[-40,29,4],[-40,17.5,4],[-40,6,4],
 [-39,-4,3.8],[-33,-13,2.95],[-19,-16,1.87],[-5,-16.6,1.2],[7,-13,1.03],
 [12,-3,.91],[10.8,8,.88],[3,15.7,1.01],[-8,17.8,1.17],[-18,17.5,1.87],
 [-30,17.5,3.78],[-40,17.5,4],[-49,17.5,4],
 [-57.5,17.5,4],[-60,17.5,4],[-64,16.43,4],[-68,17.18,4],[-71.6,18.05,4],[-75,18.05,4],
 [-81,18,3.27],grass(-90,17.5),grass(-98,17.5),grass(-110,17.5),
 ...Array.from({length:13},(_,i)=>grass(-120-22*Math.sin(i*Math.PI/8),39.5-22*Math.cos(i*Math.PI/8))),
 grass(-98,29),grass(-98,17.5),grass(-98,6),grass(-99,-5),[-105,-17,2.05],[-113,-30,1.46],[-114,-46,1.37],
 // A hidden connector only used to index the two independent plot surveys.
 [-112,-65],[-37,-76],[151,-56],[165,35],[183,49],[199,58],[213,61],[226,59],[236,64],[246,72],[256,74],[270,74],[292,74],[308,74,1.8],[332,74,1.8]
]
const curve=new T.CatmullRomCurve3(controls.map(([x,z,y])=>V(x,y??centreHeight(x,z),z)),false,'centripetal')
// Index by horizontal metres, so steering and scenery use the same station.
const path=[],marks=[],n=controls.length-1
let prev=curve.getPoint(0),s=0
for(let i=0;i<=n*128;i++){
 const q=curve.getPoint(i/(n*128))
 const d=Math.hypot(prev.x-q.x,prev.z-q.z)*SCALE
 while(path.length<s+d)path.push(prev.clone().lerp(q,(path.length-s)/d))
 prev=q;s+=d
 if(i%128===0)marks.push(Math.round(s))
}
export const station=i=>marks[i],P0=station(25),P1=station(47),END=station(n-1),INN=station(n-3),BREE=INN-136
export const shire={pondIn:station(7),pondOut:station(14),door:station(18),back:station(23),oakIn:station(26),oakOut:station(42),cross:station(3),crossBack:station(16)}
export const junctions=[[shire.cross,shire.crossBack],[shire.oakIn,shire.oakOut]]
export const tavern={start:BREE-15,entry:INN-6.9,table:INN+32,exit:INN+62.7}
export const GATES=[INN-6.9,INN+62.7]
export const gateOpen=(s,i)=>smooth(-35,-8,s-GATES[i])
const centre=s=>{
 const j=clamp(Math.floor(s),0,path.length-2)
 return path[j].clone().lerp(path[j+1],s-j)
}
function tangent(s){return centre(s+1).sub(centre(s-1)).normalize()}
export function atS(s,offset=0,road=false){
 const p=centre(s),d=tangent(s)
 p.addScaledVector(V(d.z,0,-d.x).normalize(),offset)
 if(!road&&Math.abs(offset)>WIDTH/2+.1)p.y=groundHeight(p.x,p.z)
 return {p,d,s}
}
const grid=new Map(),CELL=14
for(let s=-10;s<=END+17;s+=1.5){
 if(s>P1+8&&s<tavern.start-23)continue
 const p=centre(s),f={dir:tangent(s)},key=Math.floor(p.x/CELL)+','+Math.floor(p.z/CELL)
 if(!grid.has(key))grid.set(key,[])
 grid.get(key).push({s,p,f})
}
function nearest(x,z){
 const i=Math.floor(x/CELL),j=Math.floor(z/CELL);let best=Infinity,hit=null;
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const sample of grid.get((i+a)+','+(j+b))??[]){
  const d=(sample.p.x-x)**2+(sample.p.z-z)**2;if(d<best){best=d;hit=sample}
 }
 return {d:Math.sqrt(best),hit}
}
export function roadDist(x,z){return nearest(x,z).d}
export function groundHeight(x,z){
 let raw=rawGround(x,z);
 // A level party green, with the same floor under guests, props and the kart.
 if(x< -80){
  const dist=Math.hypot(x+120,z-39.5)
  let v=smooth(80,90,-x)*(1-smooth(41,58,dist))
  v=Math.max(v,smooth(80,90,-x)*(1-smooth(17,32,Math.abs(x+98)))*smooth(-23,-8,z)*(1-smooth(50,70,z)))
  raw=T.MathUtils.lerp(raw,lawn-.044,v)
 }
 const {hit,d}=nearest(x,z);
 if(x< -45&&x> -86&&Math.abs(z-17.5)<15){
  // Under Bag End the drive is excavated. A continuous turf roof is laid
  // separately over the carved opening, avoiding a terrain cap at the mouth.
  const a=smooth(46,55,-x)*(1-smooth(75,86,-x))
  const w=1-smooth(4,12,Math.abs(z-17.5))
  raw=T.MathUtils.lerp(raw,3.88,a*w)
  if(d>3.98)raw+=3.53*smooth(3.98,6,d)*(1-smooth(6,13,d))*smooth(55,61,-x)*(1-smooth(72,78,-x))
 }
 // Each round-door frontage has a sloping bank above its lintel and a
 // much wider mass of soil extending up, round and behind the house.
 if(x<55&&z<53&&d>3.8)for(const h of hillocks){
  const dx=x-h.p.x,dz=z-h.p.z;
  const u=(dx*h.c-dz*h.s)/h.w,depth=h.lip-(dx*h.s+dz*h.c);
  if(Math.abs(u)>2.4||depth< -4||depth>21)continue;
  const shoulder=smooth(.77,1.28,Math.abs(u));
  const merge=smooth(-.44-shoulder*3,.78-shoulder*2,depth);
  const t=1-smooth(.09,1,Math.hypot(u*.55,(depth-2.22)/17));
  const y=h.p.y+(h.h+1.35)*Math.max(0,t)+.18*Math.sin(dx*.48+dz*.7);
  raw=T.MathUtils.lerp(raw,Math.max(raw,y),merge*t*(1-smooth(1.05,1.85,Math.abs(u))));
 }
 if(!hit||d>14||riverDistance(x,z)<9.3||Math.abs(x-531)<12.6||Math.abs(x-642)<10||x>331&&x<377)return raw;
 if(hit.s>=0&&hit.s<=133&&x< -40&&x>=-47)return T.MathUtils.lerp(raw,hit.p.y-.085,1-smooth(5.78,7.22,d))
 const {f,p}=hit,dx=x-p.x,dz=z-p.z;
 const y=p.y+(f.dir.y*(dx*f.dir.x+dz*f.dir.z))/(f.dir.x*f.dir.x+f.dir.z*f.dir.z)-.17;
 if(hit.s>P0-9&&hit.s<station(44)&&x< -86)return T.MathUtils.lerp(raw,lawn-.044,1-smooth(8,12,d))
 const edge=WIDTH/2+(x>305?1.03:.57);
 const w=1-smooth(edge,x>305?13.8:7.2,d);
 const height=T.MathUtils.lerp(raw,y,w)
 if(hit.s>250&&hit.s<359){
  const right=(-f.dir.z*dx+f.dir.x*dz)*SCALE
  const cut=millBank(hit.s,right)
  return Math.min(height,height*(1-cut)-.91*cut)
 }
 return height
}

// Rigid placement keeps the old ponds, lanes and the mill together.
export function townPath(id,x,y,z,angle){
 const start=id===1?0:tavern.start,length=(id===1?P1:END)-start
 const origin=centre(start),yaw=s=>{const d=tangent(s);return Math.atan2(-d.x,-d.z)}
 const rot=angle-yaw(start),sn=Math.sin(rot),cs=Math.cos(rot)
 const X=x-SCALE*(origin.x*cs+origin.z*sn),Y=y-origin.y*SCALE,Z=z-SCALE*(origin.z*cs-origin.x*sn)
 const point=d=>{
  const p=centre(start+d)
  return {x:X+SCALE*(p.x*cs+p.z*sn),y:Y+SCALE*p.y,z:Z+SCALE*(p.z*cs-p.x*sn)}
 }
 return {point,start,length,turn:yaw(start+length)-yaw(start),mount(o){
   o.position.set(X,Y,Z);o.rotation.y=rot;o.scale.setScalar(SCALE)
 },local(x,z){return {x:((x-X)*cs-(z-Z)*sn)/SCALE,z:((z-Z)*cs+(x-X)*sn)/SCALE}}}
}
