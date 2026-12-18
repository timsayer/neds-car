// The two passes through the origin are separate stations, at the same height.
// Symmetry puts the apexes exactly a quarter of a lap either side of the X.
export const EIGHT=45;
export const eight={
 id:EIGHT,slug:'crash-eight',name:'Crash Eight',banks:0,
 feature:'Watch the crossing! Boost into and out of the turns.',
 path:Array.from({length:96},(_,i)=>{
  const t=(i-9)*Math.PI/48;
  return [180*Math.sin(t),63*Math.sin(2*t)]
 })
};
export function indexEight(path,length){
 const i=path.slice(0,path.length/2).reduce((a,b,j)=>path[a].lengthSq()<b.lengthSq()?a:j,0);
 const x=i*length/path.length;
 eight.cross=[x,x+length*.5];
 eight.boosts=eight.cross.flatMap(c=>[-1,1].map(k=>(c+.25*length+k*94)%length));
}
export function atCross(a,b,radius){
 return eight.cross.some((s,i)=>Math.abs(a.s-s)<radius&&Math.abs(b.s-eight.cross[1-i])<radius)
}
