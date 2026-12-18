// Compact vector road lettering. Stroke runs are joined horizontally so a
// whole motorway sign, border and all, only takes one draw call per face.
import {group,batch,quad,faces} from './render.js';
const alphabet={
 A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',
 F:'1f10101e101010',G:'0f10101311110f',H:'1111111f111111',I:'0e04040404040e',J:'0702020212120c',
 K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191515131111',O:'0e11111111110e',
 P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',
 U:'1111111111110e',V:'11111111110a04',W:'1111111515150a',X:'11110a040a1111',Y:'11110a04040404',
 Z:'1f01020408101f',0:'0e11131519110e',1:'040c040404040e',2:'0e11010204081f',3:'1e01010e01011e',
 4:'02060a121f0202',5:'1f10101e01011e',6:'0e10101e11110e',7:'1f010204080808',8:'0e11110e11110e',
 9:'0e11110f01010e','-':'0000001f000000','.':'00000000000c0c',"'":'04040800000000','/':'01010204081010',
 '&':'0c120c0d12120d','!':'04040404040004','>':'00080402040800','<':'00020408040200',
 '+':'0004041f040400',':':'00040000040000','?':'0e110102040004'
};
const letters=Object.fromEntries(Object.entries(alphabet).map(([c,v])=>[c,v.match(/../g).map(n=>parseInt(n,16))]));
export function sign(parent,text,w,h,bg=0x0c5c54,ink=0xfff9e5){
 const g=group(parent);
 const rect=(col,x,y,d,e,z)=>quad(g,col,[x,y,z],[d,y,z],[d,e,z],[x,e,z]);
 rect(bg,-w/2,-h/2,w/2,h/2,0);
 const inset=Math.min(h*.046,w*.022);
 const a=w/2-inset,b=h/2-inset;
 for(const j of [-1,1]){
  rect(ink,-a,j*b,a,j*(b-inset),.069);
  rect(ink,j*a,-b,j*(a-inset),b,.069)
 }
 const lines=String(text).toUpperCase().replace(/Ø/g,'O').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'").split('\n');
 const verts=[],idx=[];
 lines.forEach((line,j)=>{
  const x=Math.min(w*.91/(line.length*6-1),h*.113/lines.length),y=Math.min(h*.1/lines.length,x*1.43);
  const base=(lines.length-1-2*j)*h*.404/lines.length;
  [...line].forEach((c,i)=>{
   if(!(c in letters))return;
   for(let row=0;row<7;row++){
    const bits=letters[c][row];
    for(let a=0;a<5;a++){
     if(!(bits&(16>>a)))continue;
     let b=a;while(b<4&&bits&(16>>(b+1)))b++;
     const left=(i*6+a-(line.length*6-1)*.5)*x,right=left+(b-a+1.035)*x;
     const top=base+(3.5-row)*y,bottom=top-1.04*y,n=verts.length;
     verts.push([left,top,.107],[right,top,.107],[right,bottom,.107],[left,bottom,.107]);
     idx.push(n,n+1,n+2,n,n+2,n+3);a=b
    }
   }
  })
 });
 if(idx.length)faces(g,ink,verts,idx);
 return batch(g)
}
