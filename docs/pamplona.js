// The outward run follows the city's encierro order and grade, widened for
// racing. The way back through Plaza del Castillo is a fictional race link.
// https://www.pamplona.es/en/turismo/recorridodelencierro
export const PAMPLONA=46;
export const pamplona={
 id:PAMPLONA,name:'Pamplona',slug:'pamplona',banks:3,
 feature:'Run with the herd. Dodge the bulls that turn to charge!',
 path:[
  [0,0,0],[0,-63,3],[14,-137,9],[60,-205,16],[125,-243,20], // Santo Domingo
  [174,-244,21],[211,-227,21],[260,-204,21], // Ayuntamiento, Mercaderes
  [299,-212,21],[321,-245,21],[321,-302,22],[296,-438,24],[273,-566,26], // Estafeta
  [283,-608,26],[317,-641,25],[365,-655,24], // Telefónica, Callejón
  [453,-681,24],[541,-707,24],[576,-732,24],[578,-780,24],
  [535,-820,24],[439,-829,24],[296,-812,24],[187,-784,24],
  [106,-704,24],[104,-587,24],[127,-467,23],[107,-395,22],
  [43,-360,21],[-42,-355,20],[-106,-327,18],[-142,-248,12],
  [-138,-140,7],[-103,-45,2],[-87,19,0],[-54,52,0],[-16,44,0]
 ].map(([x,n,h])=>[x*.75,n*.75,h])
};

// Static arc length from the 2,000 sample Catmull-Rom race line. The
// simulation is also imported on the server, without a renderer or track.
const circuit=2134.8483594070804;
export const streetSigns=[[66,'Santo Domingo'],[268,'Plaza Consistorial'],[352,'Mercaderes'],[399,'Estafeta'],[543,'Bajada de Javier'],[659,'Telefónica'],[713,'Callejón'],[1280,'Paseo Sarasate'],[1374,'Plaza del Castillo'],[1656,'San Saturnino'],[1994,'Santo Domingo']];
export const encierro={
 name:pamplona.name,length:circuit,
 stops:[[0,'Corrales'],...streetSigns,[767,'Plaza de Toros'],[circuit+14,'Finish line']]
  .sort(([a],[b])=>a-b).map(([s,name])=>({s,name}))
};
const delta=(s,from)=>s-from-Math.round((s-from)/circuit)*circuit;
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
// A herd on the move, with gaps to overtake. The last six strays run
// in the middle lanes. Each turns visibly, paws the ground, then charges.
const herd=[
 [27,-4.55],[30,3.97],[40,0],[169,4.4],[178,-4.51],
 [295,-.24],[307,4.52],[461,-4.45],[474,4.45],[489,.15],
 [635,4.56],[640,-4.39],[797,-4.55],[810,0],[978,4.51],[1004,-4.6],
 [1204,.01],[1217,-4.61],[1412,4.5],[1422,-4.59],[1431,.08],
 [1645,4.32],[1651,-4.44],[1810,-4.48],[1821,.01],[1994,4.5]
];
const strays=[[102,1,5],[427,-1,9],[683,1,11],[1060,-1,1],[1395,1,5],[1780,-1,7]];
export const bullCount=herd.length+strays.length;
export function bullAt(i,t,q){
 let s,x,turn=0,charge=false,speed=10.2,wind=0;
 if(i<herd.length){
  const [a,lane]=herd[i];
  s=(a+t*speed)%circuit;
  x=lane+.54*Math.sin(i*6.92+t*1.12)+.26*Math.sin(i*3.6+t*1.78)
  // Leave enough room for a straying bull's horns, including when it
  // wheels broadside. Ease apart over 20 m rather than changing lanes.
  for(const [start,side] of strays){
   if(s<start-20||s>start+119)continue;
   const spread=smooth(Math.min(s-start+20,start+119-s)/18);
   if(Math.abs(lane)<1)x+=(-side*1.05-x)*spread;
   else if(lane*side>0)x+=(side*5.42-x)*spread
  }
 }else{
  const [a,side,phase]=strays[i-herd.length],u=(t+phase)%17;
  turn=smooth((u-9)/.95)-smooth((u-16)/.99);
  charge=u>=10.7&&u<=16;
  wind=smooth((u-9)/.85)-smooth((u-10.7)/.45);
  const f=Math.min(u/9,1),r=clamp((u-10.7)/5.3);
  // Ease off into each turn without reversing before the horns come round.
  const run=z=>z-Math.sin(z*Math.PI*2)*.075;
  s=a+99*(run(f)-run(r));
  speed=u<9?11*(1-.47*Math.cos(f*Math.PI*2)):charge?-18.68*(1-.47*Math.cos(r*Math.PI*2)):0;
  x=side*(1.98+.64*Math.sin((s-a)*.06+i)+.42*Math.sin(turn*Math.PI));
  turn*=side
 }
 // A contact is a short local impulse, never integrated back into the
 // clock. It cannot cause the server and client to diverge on later laps.
 const kick=q?.bullId===i&&q.railHit>0?q.bullKick:0;
 if(kick){
  const u=1-q.railHit/(Math.abs(kick)>1?2.08:1.20);
  x+=kick*smooth(u*6)*(1-smooth((u-.19)/.81))
 }
 return {s,x,turn,charge,speed,wind}
}
export function bullStep(q,h){
 q.railTime+=h;
 q.railHit=Math.max(0,q.railHit-h);
 if(q.railHit||q.spin||q.speed<0)return;
 for(let i=0;i<bullCount;i++){
  const b=bullAt(i,q.railTime),d=delta(b.s,q.s),dx=q.x-b.x;
  if(Math.abs(d)>2.68||Math.abs(dx)>1.59||(!b.charge&&d<0&&b.speed<q.speed))continue;
  const side=Math.sign(dx)||Math.sign(-b.x)||1;
  q.bullId=i;q.bullKick=-side*(b.charge?1.61:.99);
  q.railHit=b.charge?2.08:1.20;q.boost=q.charge=0;
  q.hit=.31;q.shock=b.charge?.42:.23;q.jolt=side;
  q.side=side*(b.charge?5.26:3.74);q.bounce=b.charge?.5:.25;
  if(b.charge){
   q.spin=1.12;q.spinLock=2.23;q.speed*=.46;
   return 'charge'
  }
  q.speed*=.73;
  return 'bull'
 }
}
export function bullWarning(q){
 for(let i=herd.length;i<bullCount;i++){
  const b=bullAt(i,q.railTime),d=delta(b.s,q.s);
  if((b.charge||b.wind>.1)&&d>=1&&d<109)return 'Charge! Keep '+(b.x>0?'left':'right')
 }
 return ''
}
export function bullLane(q,lane,slot=0){
 let soon=1.66,aim=lane;
 for(let i=0;i<bullCount;i++){
  const b=bullAt(i,q.railTime),d=delta(b.s,q.s);
  if(d<0||d>98)continue;
  const time=d/Math.max(1,q.speed-b.speed);
  if(time>soon||Math.abs(lane-b.x)>2.24)continue;
  const side=Math.abs(b.x)>1?-Math.sign(b.x):slot%2?1:-1;
  aim=b.x+side*(2.45+(slot%3)*.24);
  soon=time
 }
 return aim
}
