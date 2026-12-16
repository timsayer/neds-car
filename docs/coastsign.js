// Narrow highway capitals. Each stroke is a strip of joined triangles so
// signs stay crisp on approach without a texture atlas or browser fonts.
import {group,faces,batch} from './render.js';

const round=[6.9,2.6,6.5,1.4,5.6,.5,4.3,0,2.7,0,1.4,.5,.5,1.5,0,3,0,7,.5,8.5,1.4,9.5,2.7,10,4.3,10,5.6,9.5,6.5,8.5,7,7];
const bowl=[0,0,4.5,0,5.8,.3,6.6,1.2,6.8,2.5,6.5,3.8,5.6,4.7,4.5,5,0,5];
const letters={
 A:[[0,10.6,3.3,0,4.2,0,7.5,10.6],[1.2,7,6.3,7]],
 B:[[0,10.96,0,-.96],bowl,bowl.map((v,i)=>i%2?v+5:v*1.03)],
 C:[round],D:[[0,0,4,0,5.6,.45,6.6,1.6,7,3.4,7,6.6,6.6,8.4,5.6,9.55,4,10,0,10,0,0]],
 E:[[6.4,0,0,0,0,10,6.4,10],[0,4.9,5.4,4.9]],
 F:[[6.4,0,0,0,0,10.9],[0,5,5.5,5]],
 G:[[...round,7,5.6,3.5,5.6],[7,5.6,7,10.7]],
 H:[[0,-.9,0,10.9],[7,-.9,7,10.9],[0,4.9,7,4.9]],
 I:[[0,-.9,0,10.9]],J:[[6,-.9,6,7,5.5,8.7,4.5,9.65,3,10,1.5,9.65,.5,8.7,0,7.2]],
 K:[[0,-.9,0,10.9],[7,-.48,0,6.5],[3,3.5,7,10.5]],
 L:[[0,-.9,0,10,6.3,10]],M:[[0,10.9,0,0,.5,0,4.6,7.8,8.7,0,9.2,0,9.2,10.9]],
 N:[[0,10.9,0,0,.5,0,6.6,10,7.1,10,7.1,-.9]],
 O:[[7,3,...round.slice(2),7,3]],P:[[0,10.9,...bowl]],
 Q:[[7,3,...round.slice(2),7,3],[4.1,7.3,7.5,10.7]],
 R:[[0,10.9,...bowl],[3.85,5,7,10.5]],
 S:[[6.8,2.25,6.35,1.2,5.4,.35,4,0,2.6,0,1.28,.4,.4,1.2,.15,2.3,.43,3.44,1.25,4.1,5.7,5.8,6.66,6.65,6.9,7.8,6.43,8.95,5.5,9.66,4,10,2.65,10,1.3,9.6,.35,8.7,0,7.6]],
 T:[[-.65,0,7.65,0],[3.5,0,3.5,10.9]],
 U:[[0,-.9,0,6.8,...round.slice(18),7,-.9]],
 V:[[0,-.5,3.25,10,4.25,10,7.5,-.5]],
 W:[[0,-.55,2.2,10,3,10,5.25,2.6,7.5,10,8.3,10,10.5,-.55]],
 X:[[0,-.5,7,10.5],[7,-.5,0,10.5]],Y:[[0,-.55,3.65,5.6,7.3,-.55],[3.65,5.6,3.65,10.9]],
 Z:[[0,0,6.6,0,6.6,.5,0,9.5,0,10,6.6,10]],
 '1':[[0,2,2.85,0,3.3,0,3.3,10.9]],
 '2':[[0,2.8,.45,1.2,1.5,.3,3,0,4.3,0,5.8,.6,6.6,1.6,6.6,3,6,4.2,.1,9.5,.1,10,7,10]],
 '!':[[0,-.9,0,7],[0,8.7,0,10.9]]
};
const widths={A:7.5,E:6.4,F:6.4,I:0,J:6,L:6.3,M:9.2,V:7.5,W:10.5,'1':3.3,'!':0};
const advance=c=>c===' '?4.4:(widths[c]??7)+4;
function stroke(path,verts,idx,x,y,sx,sy){
 const last=path.length-2,closed=path[0]===path[last]&&path[1]===path[last+1];
 function normal(i){
  const a=path[i+2]-path[i],b=path[i+3]-path[i+1],d=Math.hypot(a,b);
  return [-b/d,a/d]
 }
 let [ax,ay]=normal(closed?last-2:0);
 for(let i=0;i<=last;i+=2){
  const [bx,by]=i<last?normal(i):closed?normal(0):[ax,ay];
  // Limit the mitre on acute diagonals such as M and W.
  const scale=.96/Math.max(.48,1+ax*bx+ay*by);
  const dx=(ax+bx)*scale,dy=(ay+by)*scale,n=verts.length;
  for(const k of [-1,1])verts.push([x+sx*(path[i]+k*dx),y-sy*(path[i+1]+k*dy),.082]);
  if(i)idx.push(n-2,n-1,n,n,n-1,n+1);
  ax=bx;ay=by
 }
}
export function sign(parent,text,w,h,bg=0x0c5c54,ink=0xfff9e5){
 const g=group(parent),verts=[],idx=[];
 // Rolled corners and a narrow inset reflective keyline.
 const edge=Math.min(w,h)*.038;
 function panel(inset,z,colour){
  const v=[[0,0,z]],ix=[],radius=edge*3-inset;
  for(let j=0;j<4;j++){
   const x=(j===0||j===3?1:-1)*(w/2-edge*3),y=(j<2?1:-1)*(h/2-edge*3);
   for(let i=0;i<=3;i++){
    const a=(j*3+i)*Math.PI/6;
    v.push([x+radius*Math.cos(a),y+radius*Math.sin(a),z])
   }
  }
  for(let j=1;j<v.length;j++)ix.push(0,j,j===v.length-1?1:j+1);
  faces(g,colour,v,ix)
 }
 panel(0,0,bg);
 panel(edge,.024,ink);
 panel(edge*1.85,.047,bg);
 const lines=text.toUpperCase().split('\n');
 const sy=h*(lines.length===1?.057:.028);
 lines.forEach((line,i)=>{
  const width=[...line].reduce((n,c)=>n+advance(c),-2);
  const sx=Math.min(w*.905/width,sy*1.08);
  const y=(lines.length-1-2*i)*h*.208+sy*5;
  let x=(1-width*.5)*sx;
  for(const c of line){
   for(const path of letters[c]||[])stroke(path,verts,idx,x,y,sx,sy);
   x+=advance(c)*sx
  }
 });
 if(idx.length)faces(g,ink,verts,idx);
 return batch(g)
}
