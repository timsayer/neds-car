// Distances are in metres, x is the driver's right. A station is never
// inferred from a nearest world position, including at stacked crossings.
import {townPath,millBank} from './heritage/route.js'
import * as T from 'three'
import {cards} from './stages.js'
export const PI=Math.PI, TAU=2*PI, clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mix=(a,b,u)=>a+(b-a)*u
export function ease(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
export const windowed=(x,a,b,f=.07)=>ease(a-f,a,x)*ease(b+f,b,x)
const {sin,cos,atan,hypot}=Math
// Radius, approach, exit, change of level, crossing construction.
// The winding village lane and the town are surveyed separately.
const orbits={

 7:[30,78,73,14,'jump'],10:[44,125,133,22,'ivory'],13:[45,118,121,21,'basalt'],
 20:[35,83,82,17,'wood'],21:[43,85,103,20,'jump'],22:[29,78,72,13,'jump',1],
 24:[32,86,71,16,'iron'],27:[32,80,71,15,'stone'],
 30:[32,83,77,19,'ledge'],31:[18.7,56,56,17,'web',1],33:[29,84,82,23,'lava',1]
}
// Non-circuit stages. Forward reach, bend, vertical relief, waves and net climb.
const lines={
 2:[251,17,6,1,-5],3:[272,-23,7,2,5],8:[222,-19,4,1,-8],
 9:[341,11,4,1,4],11:[278,-26,31,2,4],12:[265,16,5,1,-9],
 15:[267,-19,9,2,4],16:[421,25,5,2,-6],17:[264,-20,8,1,10],18:[228,21,11,2,-9],
 19:[276,-19,6,2,8],23:[257,-16,3,1,-5],25:[273,-20,9,2,8],26:[251,20,10,1,-6],
 28:[663,-15,2,1,-5],32:[370,28,11,2,7],34:[263,20,15,1,-15],35:[289,18,6,1,10],
 36:[243,-15,10,1,-5],37:[288,21,6,2,-2],38:[284,-14,4,1,-6],39:[238,19,5,1,5]
}
export const stages=[],path=[],crossings=[]
// Back-surveyed grid origin. Meet the existing Weathertop start at
// (1128.9,-12,-173) facing east so stages 7 onwards keep their world positions.
let ox=455.07629951824936,oy=-9.83219021255351,oz=546.6855848485484,angle=6.040939426176644,side=-1
for(const [id,slug,title,seconds] of cards){
 const start=path.length, spec=orbits[id],seg={id,slug,title,seconds,start,side,angle}
 const place=(x,y,z)=>({x:ox+x*cos(angle)+z*sin(angle),y:oy+y,z:oz-x*sin(angle)+z*cos(angle)})
 let point,limit,turn=0
 if(id===1||id===6){
  const plot=seg.plot=townPath(id,ox,oy,oz,angle)
  // The source curve is already sampled at one-metre intervals.
  for(let j=0;j<plot.length;j++)path.push({...plot.point(j),seg})
  const p=plot.point(plot.length)
  Object.assign(seg,{end:path.length,len:plot.length})
  stages.push(seg)
  angle+=plot.turn;ox=p.x;oy=p.y;oz=p.z
  if(id===1)side*=-1
  continue
 }else if(id===4||id===5){
  // Recover the original Withywindle horseshoe in its own coordinate system.
  // The cottage and duet share a level terrace. Leave by a wooded bank.
  const points=id===4?[[-34,2.85,-15.7],[-25,1.82,-13.65],[-15,.85,-12.9],[-6,.61,-12.25],[0,.66,-12.25],
    ...Array.from({length:11},(_,i)=>{const t=(i+1)/11,a=t*2.99
      return [12.25*sin(a),.66+.12*sin(a),-12.25*cos(a)]}),
    [-5,.54,12.83],[-10,.13,12.63],[-13,-.15,12.25],[-16,-.12,12.26],[-21,.72,13.69],
    [-27,1.99,16.6],[-32,2.65,18.57],[-41,3.2,26],[-45,3.6,39],[-43,3.8,54]]:
    [[0,0,0],[0,.9,-24],[-10,2.32,-51],[-14,2.46,-78],[-5,1.57,-100],[8,.04,-123],
     [11,-1.31,-143],[11,-1.42,-160],[11,-1.42,-195],[11,-1.42,-227],[18,-1.23,-250],[25,-1.15,-266]]
  const points3=points.map(v=>new T.Vector3(...v).multiplyScalar(id===4?2.05:1))
  const curve=new T.CatmullRomCurve3(points3),o=points3[0]
  const heading=u=>{const d=curve.getTangent(u);return Math.atan2(-d.x,-d.z)}
  const rot=angle-heading(0)
  const transform=({x,y,z})=>place((x-o.x)*cos(-heading0)+(z-o.z)*sin(-heading0),y-o.y,(z-o.z)*cos(-heading0)-(x-o.x)*sin(-heading0))
  const heading0=heading(0)
  if(id===4)Object.assign(seg,{centre:transform({x:0,y:0,z:0}),gardenYaw:rot})
  limit=curve.getLength();turn=heading(1)-heading0;point=d=>transform(curve.getPointAt(d/limit))
 }else if(spec){
  const [r,lead,tail,dy,kind,extra=0]=spec, arc=PI*(1.5+extra*2),outer=id===33?47:r,a=lead-r,b=lead+r*arc+outer
  Object.assign(seg,{r,lead,tail,kind,dy,a:start+a,b:start+b,centre:place(side*outer,0,-lead)})
  crossings.push(seg)
  limit=b+tail;turn=-side*arc
  point=d=>{
   const t=clamp((d-lead)/r,0,arc),out=Math.max(0,d-lead-r*arc)
   // Climb on a wide outer loop, then close onto the crater rim.
   const wobble=id===33?(outer-r)*(1-ease(3.8,6.04,t)):r*.075*sin(2*t)**2*sin(3*t)
   let x=side*(outer-(r+wobble)*cos(t)-out),z=-Math.min(d,lead)-(r+wobble)*sin(t)
   const h=extra?dy*clamp((d-lead+r)/(r*TAU),0,2):dy*ease(id===4?lead+2.4*r:a+14,b-17,d)
   let y=h
   if(id===4)y-=.7*windowed(d,lead+67,lead+73,16)
   if(id===7)y=mix(y,13.34,windowed(d,lead+40,lead+91,58))
   if(id===10)y=mix(y,14.14,windowed(d,lead+84,lead+146,72))
   if(id===5)y+=4*windowed(d,lead+16,lead+48,55)
   if(kind==='jump')y+=1.15*windowed(d,b-10,b+10,17)
   return place(x,y,z)
  }
 }else if(id===17){
  // S-bends meet a 135 degree arc. The middle is an unobstructed
  // grass stage with a fixed centre, not actors travelling with the kart.
  const a=1.18,r=24,b=36,entry=132-(r+b)*sin(a),cx=b-(r+b)*cos(a)
  limit=2*(entry+(r+b)*a)
  seg.clearing=place(cx,5,-132)
  point=d=>{
   const t=Math.min(d,limit-d)-entry
   const p=clamp(t/b,0,a),q=clamp((t-b*a)/r,0,a)
   const x=b*(1-cos(p))+r*(cos(a-q)-cos(a))
   const z=entry+Math.min(t,0)+b*sin(p)+r*(sin(a)-sin(a-q))
   return place(x,5*ease(0,entry+8,d)+5*ease(limit-entry-8,limit,d),d>limit/2?z-264:-z)
  }
 }else if(id===29){
  // Seven inhabited terraces. Six rising hairpins join level streets.
  const r=17.3,run=39,span=run+PI*r,lead=54,tail=83
  limit=lead+6*span+run+tail
  Object.assign(seg,{span,run,r,lead,tail,dy:49.2})
  point=d=>{
   const n=clamp(Math.floor((d-lead)/span),0,6),q=d-lead-n*span
   const dir=n%2?-1:1,t=n===6?0:clamp((q-run)/r,0,PI)
   const z=-lead+(n%2?-run:0)-dir*((n===6?q:Math.min(run,q))+r*sin(t))
   return place(side*(2*r*n+r*(1-cos(t))),8.2*(n+ease(0,PI,t)),z)
  }
 }else if(id===14&&typeof __SCENE_LAB__!=='undefined'&&__SCENE_LAB__){
  // Two semicircular adits link three open crossings at different heights.
  // Integrate the course in metres so each bend joins on a tangent.
  const q=18,r=17.5,lead=26,a=lead+PI*q/2,b=a+145,c=b+r*PI,d=c+145,e=d+r*PI,f=e+168,h=f+PI*q/2
  limit=h+95;turn=PI
  Object.assign(seg,{r,lead,centre:place(-73,0,-126),seconds:31,trial:true})
  point=s=>{
   const at=(x,z)=>place(x-73,5*ease(0,a,s)+4*ease(b-22,c+30,s)-6*ease(d-22,e+12,s)-15*ease(f,limit,s),z-126)
   if(s<lead)return at(73,126-s)
   if(s<a){const t=(s-lead)/q;return at(55+q*cos(t),100-q*sin(t))}
   if(s<b)return at(55-(s-a),82)
   if(s<c){const t=(s-b)/r;return at(-90-r*sin(t),64.5+r*cos(t))}
   if(s<d)return at(-90+s-c,47)
   if(s<e){const t=(s-d)/r;return at(55+r*sin(t),29.5+r*cos(t))}
   if(s<f)return at(55-(s-e),12)
   if(s<h){const t=(s-f)/q;return at(-113-q*sin(t),30-q*cos(t))}
   return at(-131,30+s-h)
  }
 }else if(id===14){
  // Three galleries on a horseshoe overlooking a single freestanding bridge.
  const r=83,lead=100,arc=PI,tail=124
  Object.assign(seg,{r,lead,centre:place(side*r,0,-lead)})
  limit=lead+r*arc+tail;turn=-side*arc
  point=d=>{const t=clamp((d-lead)/r,0,arc)
   return place(side*r*(1-cos(t)),13*ease(24,165,d)-25*ease(225,402,d),-Math.min(d,lead)-r*sin(t)+Math.max(0,d-lead-r*arc))}
 }else{
  const [reach,amp,h,k,dy]=lines[id];limit=reach
  point=d=>{let t=d/reach,u=sin(PI*t),x=amp*(k===1?u*u:sin(TAU*t)*u),y=dy*ease(0,1,t)+h*u*u
   if(id===9||id===2||id===16||id===23||id===38){
    const f=windowed(t,id===9?.32:.18,id===9?.84:.82,.15)
    y=mix(y,-3,f);if(id===9)x*=1-f
    if(id===2)x=mix(x,14,windowed(t,.345,.733,.245))
   }
   // Ease into alternating bends after the rescue. The hall, ship and
   // finish straight retain their staging and the endpoints still join.
   if(id===36||id===37||id===39){
    const count=id===37?2.5:2
    const fade=id===39?1-ease(.48,.78,t):1
    x+=(id===37?15:13)*sin(TAU*count*t)*u*u*fade
   }
   if(id===38)x+=11*sin(TAU*2*t)*u*u*(1-ease(.34,.55,t))
   if(id===12)x*=ease(.8,.44,t)
   if(id===35){x*=ease(.253,.085,t);y=mix(y,8,windowed(t,.258,.758,.146))}
   return place(x,y,-d)
  }
 }
 // Equal-distance table on the horizontal centreline, sampled every metre.
 let p=point(0),l=0,next=0
 for(let i=1;i<=Math.ceil(limit*3);i++){
  const d=Math.min(i/3,limit),q=point(d),step=hypot(q.x-p.x,q.z-p.z)
  if(spec){if(d>=seg.a-start&&seg.A===undefined)seg.A=start+l;if(d>=seg.b-start&&seg.B===undefined)seg.B=start+l}
  while(next<l+step){let f=(next-l)/step;path.push({x:mix(p.x,q.x,f),y:mix(p.y,q.y,f),z:mix(p.z,q.z,f),seg});next++}
  p=q;l+=step
 }
 if(spec){seg.a=seg.A;seg.b=seg.B;side*=-1}
 if(id===14)side*=-1
 Object.assign(seg,{end:path.length,len:path.length-start});stages.push(seg)
 angle+=turn;ox=p.x;oy=p.y;oz=p.z
}
export const end=path.length
path.push({x:ox,y:oy,z:oz,seg:stages.at(-1)})
const get=i=>path[clamp(i,0,end)]
for(let i=0;i<=end;i++){
 const a=get(i-1),b=get(i+1),p=get(i)
 p.yaw=Math.atan2(a.x-b.x,a.z-b.z);p.pitch=atan((b.y-a.y)/hypot(a.x-b.x,a.z-b.z))
}
export const delta=(a,b)=>Math.atan2(sin(a-b),cos(a-b))
for(let i=0;i<=end;i++)path[i].k=delta(get(i-2).yaw,get(i+2).yaw)/4
export function frame(s,x=0,h=0){
 let j=clamp(Math.floor(s),0,end),a=path[j],b=get(j+1),u=clamp(s-j),diff=s-clamp(s,0,end)
 const yaw=a.yaw+delta(b.yaw,a.yaw)*u,seg=a.seg
 const v=(s-seg.start)/seg.len
 const dip=seg.id===1?millBank(s,x):0
 const bank=seg.id===1&&dip?-Math.atan((millBank(s,x+.05)-millBank(s,x-.05))*24):seg.id===33?.43*windowed(v,.262,.47,.089)+.14*windowed(v,.554,.58,.052):0
 return {bank,x:mix(a.x,b.x,u)+x*cos(yaw)-diff*sin(yaw),y:mix(a.y,b.y,u)+h+(seg.id===1?-2.4*dip:Math.tan(bank)*clamp(x,-8,8)),z:mix(a.z,b.z,u)-x*sin(yaw)-diff*cos(yaw),yaw,pitch:mix(a.pitch,b.pitch,u),k:mix(a.k,b.k,u),seg,u:(s-seg.start)/seg.len,s}
}
export const at=(seg,u,x=0,h=0)=>frame(seg.start+u*seg.len,x,h)
export const raft=(id,u)=>id===2&&u>=.37&&u<.71||id===16&&u>=.255&&u<.736
export const spray=(n,u)=>n===4&&u>.573&&u<.621||n===9&&u>.53&&u<.735||n===10&&u>.885&&u<.92||n===25&&u>.28&&u<.34||n===22&&u>.883&&u<.95||n===36&&u>.64&&u<.7
export const rocks=[[.384,-1.75,1.98],[.612,2.05,2.06]]

// The second passenger lifts clear at 56% of the rescue stage.
export function quake({seg:{id},u}){
 if(id===33)return ease(.723,.733,u)*(.59+.41*windowed(u,.737,.835,.081))
 if(id===34)return .59*(1-ease(.505,.63,u))
 return 0
}
