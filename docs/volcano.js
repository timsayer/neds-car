// Lava Mountain.  Metres east, north and above the start line.
export const LAVA=32;
export const lava={
 name:'Lava Mountain',slug:'lava',feature:'Dodge the lava and give escaping runners room.',banks:6.4,
 path:[
 [0,0,0],[0,94,1],[-14,173,10],[20,260,31],[125,330,43],
 [243,318,30],[331,229,6],[414,184,-6],[503,228,4],
 [516,359,28],[455,428,42],[361,451,47],[323,539,66],
 [380,616,87],[484,641,78],[514,747,51],[433,823,40],
 [327,840,59],[251,778,83],[197,724,104],[107,764,134],
 [32,843,143],[-69,869,129],[-172,803,94],[-262,793,76],
 [-317,847,72],[-337,966,86],[-417,1015,90],[-538,922,56],
 [-511,800,29],[-434,697,7],[-480,575,-6],[-581,470,16],
 [-573,358,40],[-473,334,63],[-391,411,83],[-279,384,65],
 [-253,297,45],[-295,201,27],[-274,70,40],[-325,-21,49],
 [-289,-126,33],[-191,-181,16],[-69,-160,4],[-6,-86,0]
 ].map(point=>point.map(x=>Math.round(x*.84)))
};
// The drills use a single clock shared by the server, local simulation and
// renderer. Station increases towards the finish, so each group runs from
// the far gate to the near one. Both gates are outside the racing line.
export const escapes=[
 [124,207,1],[758,850,-1],[1558,1663,1],[2220,2314,-1],
 [2992,3093,-1],[3580,3671,1]
];
export const vents=[
 [282,-1],[580,1],[948,-1],[1252,1],[1461,-1],[1760,-1],
 [2029,1],[2424,1],[2733,-1],[3219,1],[3476,-1],[3861,1],[4026,-1]
];
const clamp=x=>Math.max(0,Math.min(1,x));
function smooth(x){x=clamp(x);return x*x*(3-2*x)}
export function runnerAt(i,k,time){
 const [a,b,side]=escapes[i],span=b-a;
 const distance=((time*4.63+k*span*.5+i*13.3+16)%span+span)%span;
 const s=b-distance;
 const verge=1-smooth(Math.min(s-a,b-s)/16);
 const x=side*((k?4.75:2.66)+.44*Math.sin(distance*.19+i)+verge*(k?6.8:8.9));
 return {s,x,side,verge}
}
// Distance from the centre to the near edge of a tongue of lava. The
// animated lip surges and recedes but leaves one lane clear at all times.
export function lavaEdge(i,time,d){
 const tide=.5+.5*Math.sin(1.67*time+i*7);
 const edge=(i%4===2?1.1:2.38)-1.93*tide;
 return edge+(8.6-edge)*(1-Math.sqrt(Math.max(0,1-(d/7.8)**2)))
}
export function lavaPads(){
 return [[73,0],[138,-3.5],[308,3.5],[516,-3.7],[782,3.7],[971,3.4],
  [1140,0],[1275,-3.6],[1482,3.8],[1620,-3.7],[1783,3.8],[1970,-3.7],
  [2260,3.8],[2447,-3.6],[2749,3.8],[2891,0],[3048,3.5],[3238,-3.7],
  [3496,3.6],[3603,-3.8],[3883,-3.7],[4042,3.8]].map(([s,x])=>
   ({s,x,lanes:2,span:3.15,type:'boost'}))
}
export function lavaAhead(q,look=90){
 let ahead;
 function consider(d,side,type){
  if(d<look){ahead={d,side,type};look=d}
 }
 for(const [a,b,side] of escapes)if(q.s>=a-look&&q.s<b-4)consider(a-q.s,side,'Runners');
 for(const [s,side] of vents)if(q.s>=s-look&&q.s<s+8)consider(s-q.s,side,'Lava');
 return ahead
}
export function lavaWarning(q){
 const a=lavaAhead(q);
 return a?a.type+' · Keep '+(a.side===1?'left':'right'):''
}
export function lavaLane(q,lane,slot=0){
 const a=lavaAhead(q,Math.max(65,q.speed*2.23));
 if(!a)return lane;
 const margin=2.38+1.46*(slot%3);
 return a.side===1?Math.min(lane,-margin):Math.max(lane,margin)
}
export function lavaStep(q,h){
 q.railTime+=h;
 q.railHit=Math.max(0,q.railHit-h);
 if(q.railHit||q.speed<0)return '';
 function evade(side,rescue){
  q.boost=q.charge=0;
  q.side=-side*(rescue?5.7:3.6);
  q.bounce=rescue?.47:.29;
  q.shock=rescue?.43:.26;
  q.hit=.34;
  q.speed=rescue?-6.7:.42*q.speed;
  q.drag=rescue?.82:.64;
  q.railHit=rescue?2.6:1.42;
  return rescue?'rescue':'magma'
 }
 for(let i=0;i<escapes.length;i++){
  const [a,b]=escapes[i];
  if(q.s<a-10||q.s>b)continue;
  for(let k=0;k<2;k++){
   const {s,x,side}=runnerAt(i,k,q.railTime),d=s-q.s;
   // Brake *before* contact and recoil into the empty half of the road.
   if(d>=1&&d<7.3&&Math.abs(q.x-x)<1.72)return evade(side,true)
  }
 }
 for(let i=0;i<vents.length;i++){
  const [s,side]=vents[i],d=q.s-s;
  if(Math.abs(d)<7.8&&side*q.x+.87>=lavaEdge(i,q.railTime,d))return evade(side,false)
 }
 return ''
}
