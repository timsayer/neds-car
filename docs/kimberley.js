// A fictional racing shelf through the mine. Coordinates are shared with the
// multiplayer simulation. The whole descent replaces only the middle Karoo leg.
const ease=t=>t*t*(3-2*t);
export const RIM=74,LAKE=26,ARC=194,ANGLE=1.995;
export function minePath(s,stops){
 const karoo=stops[1],mine=stops[2],city=stops[3],d=s-mine.s,u=Math.abs(d);
 if(s<=karoo.s+85||s>=city.s-85)return;
 const end=d<0?karoo:city,dir=Math.sign(d);
 const run=Math.abs(end.s-mine.s)-85;
 const rise=RIM+(end.height-RIM)*ease(Math.max(0,(u-253)/(run-253)));
 const y=rise-(RIM-LAKE-1.85)*(.5+.5*Math.cos(Math.PI*Math.min(1,u/221)));
 const h=u<ARC?ANGLE*d/ARC:
   dir*ANGLE+(end.heading*Math.PI/180-dir*ANGLE)*ease(Math.min(1,(u-ARC)/(run-ARC)));
 return {h,y}
}
