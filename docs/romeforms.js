// Masonry details in original metres. The street-facing elevation is +Z.
import {PI,TAU,group,cyl,rod,box,ball,faces} from './render.js';
const {sin,cos}=Math;
export const stone=0xdab791,trim=0xffefcb,plinth=0xb29476,bronze=0x38695d,ink=0x33283a,glass=0x355375,cream=0xf7dcae,
 gold=0xffc238,tile=0xb64a30,slate=0x52607c,sides=[-1,1];
export function turn(p,a,x=0,y=0,z=0){const q=group(p,x,y,z);q.rotation.y=a;return q}
export const slab=(p,c,x,y,z,w,h)=>faces(p,c,[[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]],[0,1,2,0,2,3],.03);
export const bead=(p,c,x,y,z,r,h=r,d=r)=>ball(p,c,x,y,z,r,h,d,.06,7);
export function arch(p,c,x,y,z,w,h,point=0){
 const r=w/2,v=[[x-r,y,z],[x+r,y,z]],ix=[],t=y+h-r*(1+point);
 for(let j=0;j<=8;j++){
  const a=PI*j/8;
  v.push([x+r*cos(a),t+r*(sin(a)+point*(1-Math.abs(cos(a)))),z]);
  ix.push(0,j+1,j+2)
 }
 faces(p,c,v,ix,.06)
}
export function crown(p,c,x,y,z,w,h){
 faces(p,c,[[x-w/2,y,z],[x+w/2,y,z],[x,y+h,z]],[0,1,2],.02)
}
export function pediment(p,x,y,z,w,h){
 box(p,trim,x,y,z,w+1,1.35,2);
 crown(p,stone,x,y+.3,z,w,h);
 crown(p,plinth,x,y+1.2,z+.08,w*.74,h*.72);
 for(const k of sides)box(p,trim,x+w*k*.25,y+h*.5+.34,z+.22,Math.hypot(w*.51,h),.89,1.63).rotation.z=-k*Math.atan2(2*h,w)
}
export function pillar(p,x,y,z,r,h,c=cream){
 cyl(p,c,x,y+h/2,z,r,h,r*.85,8);
 for(const u of [y+.43,y+h-.43])box(p,trim,x,u,z,r*2.68,.86,r*2.68)
}
export function figure(p,x,y,z,h,c=trim,angel=false){
 const g=group(p,x,y,z);g.scale.setScalar(h);
 cyl(g,c,0,.34,0,.195,.68,.112,6);
 bead(g,c,0,.71,0,.164,.156,.14);
 bead(g,c,0,.922,0,.111,.135,.11);
 for(const k of sides){
  rod(g,c,[k*.09,.72,0],[k*.31,.63+k*.18,.09],.066,.04,5);
  if(angel)bead(g,c,k*.225,.85,-.13,.118,.43,.093).rotation.z=-k*.58
 }
}
export function drum(p,x,y,z,r,c=slate,style=cream){
 const a=group(p,x,y,z);a.scale.setScalar(r);
 cyl(a,style,0,.43,0,1,.86,1,24);
 for(const u of [.04,.84])cyl(a,trim,0,u,0,1.08,.109,1.08,24);
 for(let j=0;j<16;j++){
  const f=turn(a,j*TAU/16);
  arch(f,glass,0,.14,1.007,.185,.57);
  box(f,trim,.188,.42,.981,.056,.76,.079)
 }
 ball(a,c,0,.865,0,1,1.13,1,.12,24);
 for(let j=0;j<16;j++){
  const f=turn(a,j*TAU/16);
  const v=t=>[0,.865+1.13*sin(t*PI/14),1.006*cos(t*PI/14)];
  for(let i=0;i<7;i++)rod(f,style,v(i),v(i+1),.016,.08,4)
 }
 cyl(a,trim,0,2.098,0,.164,.28,.164,12);
 cyl(a,c,0,2.325,0,.205,.22,.026,12);
 bead(a,gold,0,2.44,0,.061);
 box(a,gold,0,2.58,0,.023,.235,.023);box(a,gold,0,2.62,0,.14,.022,.022)
}
export function palace(p,w,h,d,c,columns,floors,roof=tile){
 box(p,c,0,h/2,0,w,h,d);
 box(p,plinth,0,.6,0,w+.48,1.22,d+.48);
 box(p,trim,0,h,0,w+.95,.87,d+.95);
 box(p,roof,0,h+.86,0,w+.75,.92,d+.75);
 const dx=w/columns,dy=h/floors;
 // The approach is often parallel to the façade. Continue the stonework
 // and deep shadowed window reveals around both short elevations.
 const rows=Math.max(1,Math.floor(d/4.6));
 for(const k of sides){
  const end=turn(p,k*PI/2,k*w/2,0,0);
  for(let i=0;i<floors;i++)for(let j=0;j<rows;j++){
   const x=((j+.5)/rows-.5)*d,y=i*dy+.55,u=d/rows;
   slab(end,trim,x,y,.045,u*.56,dy*.72);
   slab(end,i%2?glass:0x493847,x,y+.22,.087,u*.45,dy*.61)
  }
  for(const j of sides)box(end,cream,j*(d/2-.41),h/2,.063,.86,h,.25)
 }
 for(const k of sides){
  const f=turn(p,k>0?0:PI,0,0,d*k*.5);
  for(let i=0;i<floors;i++){
   const b=i*dy;
   for(let j=0;j<columns;j++){
    const x=(j-(columns-1)*.5)*dx;
    if(!i){
     arch(f,plinth,x,.32,.04,dx*.73,dy*.83);
     arch(f,ink,x,.32,.09,dx*.58,dy*.75)
    }else{
     slab(f,trim,x,b+.55,.035,dx*.54,dy*.7);
     slab(f,glass,x,b+.87,.085,dx*.37,dy*.62);
     if(i===1)crown(f,cream,x,b+dy*.76,.085,dx*.68,dy*.17)
    }
   }
   if(i)box(f,cream,0,b,.13,w,.4,.42)
  }
 }
}
