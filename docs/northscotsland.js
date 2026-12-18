// Assynt's isolated sandstone peaks and stacks, the Torridon terraces,
// limestone, ancient fault lines and the north coast's water-cut rock.
// https://www.walkhighlands.co.uk/sutherland/ben-loyal.shtml
// https://www.northcoast500.com/listing/beinn-eighe-national-nature-reserve/
// https://www.northcoast500.com/listing/smoo-cave/
// https://forestryandland.gov.scot/visit/destinations/rogie-falls
// https://www.northcoast500.com/listing/corrieshalloch-gorge-national-nature-reserve
import {box,cyl,ball,rod,TAU,PI,quad,faces} from './render.js';
import {seeded} from './ribbons.js';
import {cottage} from './northscotsbuild.js';
const both=[-1,1],slate=0x54515c,peat=0x6f6259,iron=0x2c3a41,foam=0xecfff8;
export function knoll(g,r,d,h,c=0x7f9643){
 const rng=seeded(Math.round(r*d)),n=16;
 let last;
 for(let j=0;j<5;j++){
  const row=[];
  for(let i=0;i<n;i++){
   const t=TAU*i/n,step=[1,1.07,1.08,1.03,.9][j],radius=step*(.93+rng()*.13);
   row.push([Math.sin(t)*r*radius,j===4?0:-(j===0?h:[0,.37,.186,.08][j]*h)*(1+rng()*.5),Math.cos(t)*d*radius])
  }
  for(let i=0;i<n;i++){
   const k=(i+1)%n;
   if(last)quad(g,j===4?c:[0x76675f,0x645956,0x897b70,0x696363][Math.floor(rng()*4)],row[i],row[k],last[k],last[i]);
   if(j===4)faces(g,c,[row[i],row[k],[0,0,0]],[0,1,2])
  }
  last=row
 }
}
// A transverse crest profile gives each hill a recognisable silhouette.
// The fore and rear aprons are connected by a broken ridge of exposed rock.
export function mountain(g,kind){
 const profile={
  beinn:[.21,.48,.61,.74,.8,.77,.88,.99,.88,.81,.74,.8,.85,.71,.61,.35,.08],
  hope:[.21,.34,.49,.69,.92,1,.96,.84,.76,.69,.51,.33,.17],
  loyal:[.12,.4,.62,.89,.93,.74,.64,.93,1,.78,.64,.65,.91,.85,.49,.87,.79,.47,.26,.1],
  suilven:[.12,.19,.36,.41,.84,.96,1,.99,.95,.78,.74,.69,.61,.8,.73,.64,.37,.3,.27,.2,.05],
  pollaidh:[.12,.25,.37,.47,.81,.82,.78,.71,.67,.63,.65,.61,.83,.8,.73,.91,.85,.82,.87,.95,.83,.44,.24,.1],
  torridon:[.21,.39,.46,.63,.78,.82,.83,.75,.72,.92,.99,.96,.94,.84,.9,.66,.59,.43,.13],
  pass:[.17,.48,.72,.91,.88,.8,.82,.7,.58,.55,.61,.78,.85,.93,1,.99,.61,.42,.16]
 }[kind];
 const quartzite=kind==='beinn',rng=seeded(profile.length*22),n=profile.length;
 const colors=[0x526a34,0x6a763d,0x749355,0x777740,0x7e7158,0x6d6665,0x8e8580,0x5e575d,0x958482];
 const stratum=(j,index)=>j>5&&quartzite?[0xc4bdb2,0xcccac0,0xe3e2d6][index%3]:colors[Math.min(8,j+index%3)];
 const angles=profile.map((v,i)=>[(i*2/(n-1)-1)*54,(rng()-.5)*6,v*49]);
 for(const k of both){
  let last;
  for(let j=0;j<=9;j++){
   const q=j/9,level=q===1?1:q*.88;
   const row=angles.map(([x,z,h],i)=>{
    const zig=j===9?0:(rng()-.5)*(1-q)*6;
    return [x*(1+(1-q)*.28)+zig,h*level-12*(1-level)+zig*.46,z+k*((1-q)**1.56*40+(j%2)*(1-q)*1.48+zig)]
   });
   if(last)for(let i=1;i<n;i++){
    const v=[last[i-1],row[i-1],row[i],last[i]];
    faces(g,stratum(j-1,Math.floor(rng()*3)),v,[0,1,2]);
    faces(g,stratum(j-1,Math.floor(rng()*3)),v,[0,2,3])
   }
   last=row
  }
 }
}
export function stack(g,x,z,h,r,type){
 const rng=seeded(Math.round(h*143)),n=11,red=type==='stoer',flat=type==='handa',mild=type==='sandwood';
 const col=red?[0xa55739,0x8f533d,0x98573f,0xae6850,0x754237]:[0x62585b,0x887874,0x565361,0x787379,0x6d625e,0x81716b];
 let last;
 const base=Array.from({length:n},()=>.8+rng()*.41);
 for(let j=0;j<=15;j++){
  const y=j/15,w=flat?1-.16*y:red?(.91-.37*y):mild?1-y*.89:(1-y*.97)**.74;
  const row=[];
  for(let i=0;i<n;i++){
   const t=TAU*i/n,radius=(w*(1+.09*(j%3===1?1:-1)*rng()))*base[i]*r;
   row.push([x+radius*Math.sin(t)+r*(red?.36:flat?0:-.52)*y,-2+h*y*(1+Math.sin(t)*.044)+(rng()-.5)*.35,z+radius*Math.cos(t)*(flat?1.67:.79)])
  }
  for(let i=0;i<n;i++){
   const k=(i+1)%n;
   if(last)quad(g,col[(j+Math.floor(rng()*2))%col.length],row[i],row[k],last[k],last[i]);
   if(j===15)faces(g,flat||red?0x83983d:slate,[row[i],row[k],[x,h-2,z]],[0,1,2])
  }
  last=row
 }
 for(let j=0;j<10;j++){
  const t=TAU*j/10;
  ball(g,foam,x+r*1.12*Math.cos(t),.39,z+r*(flat?1.63:1)*Math.sin(t),r*.49,.46,r*.36,-1,6)
 }
}
export function cave(p){
 // An irregular roof open into a shadowed chamber. A section of the
 // wooden walkway, the waterfall and the turquoise pool can be seen inside.
 const r=seeded(708);
 function v(i,j){
  const a=i*PI/19;
  const x=Math.cos(a),y=Math.sin(a)**.64;
  const w=[10.6,13.1,16,18,19,21][j],h=[7,10.6,14.2,16.6,20.3,23][j];
  return [x*w,Math.max(0,y)*h-1.51+(r()-.5)*1.46,[-9,-5,-1,4,3,0][j]+Math.sin(a*7)*1.22]
 }
 let last;
 for(let j=0;j<6;j++){
  const row=Array.from({length:20},(_,i)=>v(i,j));
  for(let i=0;i<19;i++){
   const skin=j<3?[0x1d2431,0x2f303a,0x474453][j]:j===5?0x7f953b:[0x847e78,0x9a9186,0x656468][Math.floor(r()*3)];
   if(last)quad(p,skin,last[i],last[i+1],row[i+1],row[i]);
   else faces(p,0x161626,[row[i],row[i+1],[0,-1.9,-16]],[0,1,2]);
   if(j===5)quad(p,peat,row[i],row[i+1],[row[i+1][0],-12,-19],[row[i][0],-12,-19])
  }
  last=row
 }
 for(const side of both)for(let j=0;j<7;j++)box(p,j%2?0x837768:0x928674,18*side,1.5*j-2,0,5+j*.35,3.32,15-j*.57).rotation.z=-side*.15;
 cyl(p,0x187f82,0,-.76,-2,15,1.6,16,14).scale.z=.82;
 for(let j=0;j<12;j++){
  const x=-4+j*.39;
  rod(p,j%3?0xc8f9ff:0x91cee0,[x,12,-4.62],[x+.26,.1,-2.44],.21,-1,5);
  ball(p,foam,x,.42,-2.64,.53,r()*.7+.3,.72,0,6)
 }
 box(p,0x9a6d47,7,1.24,5.32,17,.36,2.5);
 for(let j=0;j<=10;j++){
  const x=1.57*j-.74;
  box(p,wood,x,1.09,6.5,.17,3.49,.21)
 }
 for(const y of [1.84,2.61])box(p,wood,7,y,6.48,17,.149,.21)
}
const wood=0x654333;
export function waterfall(p,kind){
 const r=seeded(5913),deep=kind==='gorge',h=deep?30:kind==='rogie'?9:17;
 // Water-cut, layered walls. Break each shelf at different depths,
 // leaving a clean channel for the suspended bridge and the falls.
 for(const k of both){
  const band=[0x61595b,0x665e5d,0x70675e,0x595757,0x74665b];
  for(let j=0;j<7;j++){
   const y=-3+(h+3)*j/7;
   const ledge=k*(11+j*.17);
   ball(p,band[j%5],ledge,y,-4.4,11.9-j*.23,3.6+h*.031,10.6,.01,7);
   for(let m=0;m<5;m++){
    const x=k*(6.58+3.03*m),z=5.8-Math.abs(m-2)*.56+r()*1.23-j*.41;
    ball(p,band[Math.floor(r()*5)],x,y+.48,z,2.73+r()*1.41,2.31+r()*1.64,2.46+r()*1.68,.04,6).rotation.z=k*r()*.82;
    if(j===6||r()<.2)ball(p,m%2?0x57713a:0x6e8539,x,y+2.43,z+.44,2.93,1.26,2.82,.01,7)
   }
  }
  for(let i=0;i<7;i++){
   const x=k*(8+r()*11),z=-7+r()*10,y=h-1-3*r(),top=6+r()*7;
   cyl(p,wood,x,y+top*.5,z,.33,top,.19,6);
   for(let j=0;j<3;j++)cyl(p,j%2?0x2c5b3d:0x3f6740,x,y+top-j*2.25,z,1.91+.62*j,5.24,.03,7)
  }
 }
 for(let i=0;i<17;i++){
  const x=i*.48-3.86,offset=r()-.5;
  const v=(t,dx)=>[x+dx+offset*t,h*(1-t),-1+(deep?5:12)*t*(2-t)+offset+Math.cos(7*t)*.47];
  for(let j=0;j<6;j++)quad(p,[0x8dcde0,0xbfe1e2,0xf3fff8,0x76b3cf][Math.floor(r()*4)],v(j/6,0),v((j+1)/6,0),v((j+1)/6,.52),v(j/6,.52));
  const [xx,y,z]=v(1,0);
  ball(p,foam,xx,y+.66,z,.91,.57+r()*.6,1.61,-1,6)
 }
 cyl(p,0x387791,0,-1.01,deep?5.33:10.6,12,2.36,10.66,14).scale.z=.57;
 if(kind==='victoria')return;
 const z=deep?6:13,y=deep?24:3.58;
 for(const k of both){
  for(const side of both){
   box(p,iron,k*13,y+2.53,z+side*1.17,.42,8,.42);
   rod(p,iron,[k*13,y+6.47,z+side*1.17],[k*19,y-.15,z+side*1.17],.117)
  }
  for(let j=-13;j<=13;j++){
   const a=j=>[j,y+2.05+.026*j*j,z+k*1.17];
   rod(p,iron,a(j),[j,y,z+k*1.17],.056,0,5);
   if(j<13)rod(p,iron,a(j),a(j+1),.128,0,6)
  }
 }
 box(p,wood,0,y,z,32,.52,2.65)
}
export function inverewe(p){
 cottage(p,-1,-5,22,8,7.56,0xfff1db,0x474152,7);
 const r=seeded(1563);
 for(let j=0;j<33;j++){
  const x=r()*26-13,z=1+r()*11;
  ball(p,0x397041,x,.49,z,2.1,1.76,1.81,0,7);
  for(let a=0;a<4;a++)ball(p,[0xbc5374,0xe68a8f,0xf9e469,0xce76be][j%4],x+r()*2-1,1.98+r()*.31,z+r(),.54,.47,.57,0,5)
 }
 for(let j=0;j<8;j++){
  const x=(j%2?-1:1)*(12+r()*3),z=r()*18-9,h=8.7+r()*8;
  cyl(p,0x915638,x,h/2,z,.56,h,.29,7);
  for(let k=0;k<4;k++)cyl(p,k%2?0x376743:0x2e593e,x,h-.7-k*1.66,z,1.46+.41*k,6,.03,7)
 }
 for(let j=-3;j<=3;j++)if(j){
  const x=4*j;
  cyl(p,wood,x,2.8,9,.32,5.68,.17,6);
  for(let i=0;i<11;i++){
   const a=i*2.4,w=3.2*Math.cos(a),d=3.2*Math.sin(a);
   faces(p,i%2?0x649838:0x447436,[[x,5.63,9],[x+w*.5+.42,6.88,9+d*.5],[x+w,4.72,9+d],[x+w*.5-.44,6.88,9+d*.5]],[0,1,2,0,2,3])
  }
 }
}
export function knockan(p){
 for(let j=0;j<8;j++)box(p,[0x6f5f59,0xba7959,0x9e9985,0x586778][Math.floor(j/2)],0,j*1.5-.24,-3,34-j*.85,2.12,8.17).rotation.z=.11;
 ball(p,slate,0,4.92,9,4.63,4.63,4.63,0,9);
 for(let j=0;j<20;j++){
  const y=-4.22+j*.456,r=Math.sqrt(4.61**2-y*y);
  cyl(p,j%2?0x6e655e:0x897972,0,4.92+y,9,r,.41,r,14)
 }
}
// Caledonian pine islands on Loch Maree and the woods above Kinlochewe.
// https://www.nature.scot/enjoying-outdoors/visit-our-nature-reserves/beinn-eighe-and-loch-maree-islands-national-nature-reserve
export function pines(g){
 const r=seeded(424);
 for(let j=0;j<13;j++){
  const x=r()*20-10,z=r()*12-6,h=5+r()*11;
  cyl(g,0x804730,x,h*.5,z,.51,h,.24,6);
  for(let i=0;i<3;i++){
   const xx=x+(i-1)*2.04,zz=z+r()*2-1,yy=h-r()*2;
   rod(g,0x915339,[x,h*.54,z],[xx,yy,zz],.19,0,5);
   ball(g,[0x265338,0x365f3f,0x50763b][(j+i)%3],xx,yy,zz,2.48,r()*2+1,2.51,0,6)
  }
 }
}
export function caves(g){
 // Limestone and the four dark entrances along the Bone Caves shelf.
 for(let i=0;i<7;i++){
  const w=30+i*.32;
  box(g,[0x9e9384,0x787978,0x646568][i%3],0,2*i,-1,w,2.72,10+Math.sin(i*2.43)).rotation.z=.04;
  if(i===6)ball(g,0x7c954c,0,13.68,-1,16.8,2.89,7.5,0,10)
 }
 for(const x of [-10,-3.5,1,9]){
  const r=1.76+x*.032;
  cyl(g,0x222233,x,5,4.77,r,.5,r,7).rotation.x=PI/2;
  box(g,0x222233,x,4.25,4.77,2*r,1.51,.61)
 }
}
export function dunes(g,beach){
 const r=seeded(beach.length*1143);
 const c=beach==='Achmelvich Beach'?0xfff5dc:beach==='Sandwood Bay'?0xf0b482:0xefd49f;
 for(let k=0;k<7;k++){
  const x=(k%2)*2-1,z=(k-3)*4.3;
  ball(g,c,x,-.91,z,4+r()*2,1.82+r()*.84,6,0,8);
  for(let j=0;j<6;j++){
   const s=x+(r()-.5)*4,t=z+(r()-.5)*4;
   for(let m=-1;m<=1;m++)rod(g,m===0?0xa8944e:0x969038,[s,.51,t],[s+m*.42,2+r()*.44,t+r()*.47],.056,0,4)
  }
 }
 for(let j=0;j<6;j++){
  const x=-6+r()*12,z=r()*23-11.5;
  ball(g,0x8d7766,x,.01,z,r()*1.33,.62+r(),r()+.21,0,6)
 }
 if(beach==='Achmelvich Beach'){
  // Compact geometric Hermit's Castle above the beach.
  box(g,0xbeb6aa,-2,2,8,3.72,5.39,2.16);
  box(g,0x9a9080,-3.3,2.51,8,.84,6.58,2.19);
  box(g,0x2f353c,-1.2,2.3,9.16,.81,2.42,.12)
 }
}
