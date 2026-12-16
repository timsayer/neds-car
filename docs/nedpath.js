// Lift the two edges of the loop apart so there is room to enter and exit.
// Both approaches to the X stay level for a real four-way junction.
const loop=Array.from({length:65},(_,i)=>{
 const u=i/64,a=u*Math.PI*2;
 return [1140+30*(u-Math.sin(a)/(2*Math.PI)),470+37*Math.sin(a),37*(1-Math.cos(a))]
});
export const ned={
 name:'Ned’s Yeti Peak',feature:'Ice lake leap • Yeti ambush • 360° loop • Figure eight',banks:9,
 path:[
  [0,0],[0,52],[0,92,9],[0,160,54],[0,246,121],[0,301,147],[0,336,150],
  [0,369,140],[0,443,71],[0,508,15],[0,532,10],[0,548,10],[0,570,16],
  [0,594,16],[0,660,16],[0,766,16],[0,846,18],[0,903,36],
  [28,981,66],[86,1012,79],[152,1002,68],[220,931,43],[252,842,14],
  [300,780,0],[404,676,0],[470,610,0],[540,540,0],[610,470,0],
  [690,390,0],[788,292,0],[880,200,28],[960,135,39],[1044,113,28],
  [1111,146,11],[1140,224],[1140,322],[1140,433],[1140,461],
  ...loop,[1170,479],[1170,520],[1170,561,7],[1170,628,51],[1170,731,93],
  [1156,839,121],[1110,941,141],[1048,982,148],[984,986,138],
  [915,931,88],[851,852,28],[780,780,4],[695,695,0],[610,610,0],
  [540,540,0],[470,470,0],[399,399,0],[300,300,9],[214,214,50],
  [165,157,65],[164,80,53],[185,8,31],[163,-64,10],[101,-98,0],
  [35,-91],[0,-53],[0,-23]
 ]
};
export const lakeGap=86;
// Project design landmarks onto the same sampled arc used by physics.
export function nedMarkers(path,length){
 function at(x,n,y=0){
  let best=Infinity,k=0;
  path.forEach((p,i)=>{
   const d=(p.x-x)**2+(p.z+n)**2+(p.y-y)**2;
   if(d<best){best=d;k=i}
  });
  return k*length/path.length
 }
 const cross=[at(470,610)+70*Math.SQRT2,at(610,610)+70*Math.SQRT2];
 return {cross,loopIn:at(1140,470),loopOut:at(1170,470),
  jumps:[at(0,570,16),at(610,470)+12],
  hands:[{s:at(0,846,18)-26,side:-1},{s:at(1140,322),side:1},{s:at(399,399),side:-1}],
  ridge:at(1170,520),summit:at(1048,982,148),last:at(300,300,9)}
}
