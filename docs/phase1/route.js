// Metres along a single ordered centreline. Never snap by world coordinates.
export const finish=3600, layout='bellwick-p1.1';
export const rocks=[{s:1098,x:-.6,r:1.75},{s:1228,x:.8,r:1.8}];
export const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(h,x));
export function ease(a,b,s){let t=clamp((s-a)/(b-a));return t*t*(3-2*t)}
export const raft=s=>ease(1018,1035,s)*ease(1302,1285,s);
export const gap=2010+54*Math.PI+36;
export const air=s=>{let t=clamp((s-gap+10)/20);return 4*t*(1-t)*1.32};
export const crossings=[
 [144,180+54*Math.PI+36,'Timber'],
 [1474,1510+54*Math.PI+36,'Stone'],
 [1974,gap,'Vault'],
 [2538,2600+217*Math.PI+62,'Spiral']
];
export const gates=[0,85,144,180,237,293,350,386,481,704,756,926,1030,1098,1170,1228,1290,1474,1510,1567,1623,1680,1716,1850,1974,2010,2067,2123,2180,gap+10,2350,2538,2600,2697,2795,2892,2989,3087,3184,3282,3344,3500,finish];
const bends=[[180,36,270],[1050,-260,12],[1160,260,12],[1510,-36,270],[2010,-36,270],[2600,62,630]];
function height(s){
 return 11*(ease(275,365,s)-ease(407,498,s)+ease(1335,1450,s)-ease(1530,1660,s)
 +ease(2080,2180,s)-ease(2231,2315,s))
 +27*clamp((s-2600)/(217*Math.PI))-27*ease(3360,3560,s);
}
export function frame(s,x=0,h=0){
 let X=0,Z=0,yaw=0,p=0,k=0;
 for(const [a,r,degrees] of bends){
   if(s<=a)break;
   const d=Math.min(s-a,Math.abs(r)*degrees*Math.PI/180),end=yaw-d/r;
   X+=-(a-p)*Math.sin(yaw)+r*(Math.cos(yaw)-Math.cos(end));
   Z+=-(a-p)*Math.cos(yaw)+r*(Math.sin(end)-Math.sin(yaw));
   yaw=end;p=a+d;k=s<=p?1/r:0;
 }
 return {x:X-(s-p)*Math.sin(yaw)+x*Math.cos(yaw),z:Z-(s-p)*Math.cos(yaw)-x*Math.sin(yaw),
  yaw,y:height(s)+h,slope:height(s+.5)-height(s-.5),k};
}
