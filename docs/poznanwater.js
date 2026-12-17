// Western bank, eastern bank, upstream to downstream. The crossings
// use each actual road frame so the channel meets both abutments.
import {V,group,batch,rod,PI,cyl,ball,box} from './render.js';
import {ribbonBatch} from './ribbons.js';
import {frame} from './track.js';
import {polygon} from './quays.js';
const warta=[
 [52.375,16.930,16.939],[52.386,16.931,16.936],[52.393,16.9356,16.9381],
 [52.396,16.9378,16.9399],'Most Królowej Jadwigi',
 [52.4001,16.94210,16.94411],[52.4023,16.9442,16.9464],
 [52.4044,16.94492,16.94668],[52.4069,16.94421,16.94603],
 [52.40870,16.94334,16.94511],'Most Bolesława Chrobrego',
 [52.4130,16.94230,16.94385],[52.4156,16.94166,16.94347],
 [52.4196,16.93847,16.94136],[52.4270,16.94092,16.94465],
 [52.4410,16.95232,16.95649]
];
const cybina=[
 [52.4059,16.94841,16.94892],[52.40684,16.94932,16.9504],[52.40912,16.95056,16.95171],
 'Most Mieszka I',[52.41184,16.95081,16.95166],[52.41345,16.95032,16.95156],
 [52.41622,16.94962,16.9510],[52.42187,16.94741,16.94938],[52.424,16.94488,16.94659]
];
// The kart passes the northern regatta bank and wraps around the finish.
const malta=[[52.40498,16.95616],[52.40548,16.95954],[52.40554,16.96811],
 [52.40531,16.98007],[52.40444,16.98727],[52.40228,16.98752],
 [52.40088,16.9823],[52.40088,16.97746],[52.40134,16.96572],
 [52.40148,16.95949],[52.40271,16.95743],[52.40412,16.95687]];
const rusalka=[[52.4307,16.86996],[52.43113,16.87281],[52.4296,16.87782],
 [52.42828,16.87982],[52.42626,16.88126],[52.42450,16.88340],
 [52.42371,16.88294],[52.42393,16.88009],[52.42523,16.87686],
 [52.42697,16.87461],[52.42860,16.87056]];
function regatta(city){
 const {root,project,sea}=city,scene=group(root),start=project(52.40441,16.96042),end=project(52.40400,16.98587);
 function mark(u,l){return start.clone().lerp(end,u).add(V(0,sea+.24,l))}
 for(let i=0;i<=5;i++){
  for(let j=0;j<=34;j++){
   const p=mark(j/34,9.5*i);
   ball(scene,j<4||j>30?0xf14727:0xffdf32,p.x,p.y,p.z,.38,.33,.37,.05,6)
  }
 }
 const target=mark(.99,0);
 for(let i=0;i<6;i++){
  box(scene,0xf2f7e8,target.x,.45+sea,target.z+9.5*i,11,.91,1.68);
  box(scene,0x0d5eb2,target.x-4,1.24+sea,target.z+9.5*i,1.86,1.23,1.65)
 }
 batch(scene);scene.range=550;
 for(let i=0;i<5;i++){
  const shell=group(root),oars=[],boat=group(shell),paint=[0xe63a36,0x187c81,0xf9a622,0x225ad4,0xc12244][i];
  box(boat,0xf7f2db,0,.31,0,10,.48,1.1,.13);
  box(boat,paint,0,.5,0,10.03,.22,1.18);
  for(const k of [-1,1])cyl(boat,0xf5f3ef,k*5.53,.29,0,.47,1.6,.03,7).rotation.z=-k*PI/2;
  for(let j=0;j<4;j++){
   const x=j*1.93-2.88;
   box(boat,paint,x,1,0,.55,.86,.53);
   ball(boat,0xc68657,x,1.7,0,.29,.34,.29,.02,7);
   ball(boat,0xffeee0,x,1.91,0,.33,.15,.33,0,7);
   const k=j%2?1:-1,g=group(shell,x+.11,.94,0);
   rod(g,0x26344a,[0,0,0],[0,-.57,k*2.95],.074,0,5);
   box(g,paint,0,-.61,k*3.24,.35,.13,.96);batch(g);g.moving=true;oars.push(g)
  }
  for(const k of [-1,1])box(boat,0xa1e3ec,-8,.023,k*1.23,7,.03,.26,0,-1).rotation.y=.18*k;
  batch(boat);shell.moving=true;
  city.events.push(t=>{
   const u=(t*(.014+i*.00065)+.31+i*.055)%1;
   shell.position.copy(mark(u,4.75+i*9.5));
   shell.position.y=sea+.086*Math.sin(t*4+i);
   shell.visible=u>.04&&u<.94;
   for(const oar of oars){
    const phase=t*3.6+i;
    oar.rotation.y=Math.cos(phase)*.72;
    oar.rotation.x=.096*Math.sin(phase)
   }
  })
 }
}
function roch(city){
 const a=city.project(52.4027,16.94425),b=city.project(52.4017,16.94648);
 const p=group(city.root,(a.x+b.x)/2,0,(a.z+b.z)/2);
 p.rotation.y=Math.atan2(a.z-b.z,b.x-a.x);
 const L=a.distanceTo(b)+8;
 box(p,0xadb8bf,0,.5,0,L,1.6,10);
 for(const k of [-1,1]){
  const arc=j=>[L*(j/22-.5),1+11*Math.sin(PI*j/22),k*4];
  for(let i=0;i<22;i++){
   const pt=arc(i);rod(p,0x6689a5,pt,arc(i+1),.51);
   if(i%2)rod(p,0xb6c9d5,pt,[pt[0],.5,pt[2]],.095,0,5)
  }
 }
 batch(p);p.range=462
}
export function poznanWater(city){
 const {root,data,project}=city;
 city.sea=-4.1;
 function river(pairs){
  const banks=pairs.map(row=>{
   if(typeof row!=='string')return [project(row[0],row[1]),project(row[0],row[2])];
   const b=data.bridges.find(t=>t.name===row);
   const ends=[-1,1].map(k=>frame(b.s+k*b.span*.466).pos);
   return ends.sort((a,b)=>a.x-b.x)
  });
  return [...banks.map(b=>b[0]),...banks.reverse().map(b=>b[1])]
 }
 const wet=[river(warta),river(cybina),...[malta,rusalka].map(a=>a.map(p=>project(...p)))];
 data.mapWater=wet.map(poly=>poly.map(p=>({x:p.x,y:p.z})));
 const boundary=[V(-6500,0,-6000),V(6500,0,-6000),V(6500,0,6000),V(-6500,0,6000)];
 polygon(root,boundary,wet,-.29,0x8cac58,-.95);
 // Clip the paving to the west bank, under the old city, leaving the
 // grassy towpath visible. Street furniture uses this same ground level.
 const town=[[52.391,16.885],[52.391,16.9306],[52.395,16.93545],[52.397,16.93672],
 [52.401,16.94001],[52.404,16.94295],[52.408,16.94148],[52.414,16.94048],
 [52.420,16.93609],[52.420,16.885]].map(p=>project(...p));
 polygon(root,town,[],-.26,0xc9b9a2,-.88);
 for(const [idx,poly] of wet.entries()){
  const rim=ribbonBatch(root,5000);
  polygon(root,poly,[],city.sea,idx<2?0x337f95:0x238495,-1.42);
  for(let j=0;j<poly.length;j++){
   const a=poly[j],b=poly[(j+1)%poly.length];
   const p=(v,y)=>V(v.x,y,v.z);
   for(const [low,high,c] of [[city.sea-.3,-3.2,0x415d57],[-3.2,-.28,idx<2?0x749147:0xb0a17c]])
    rim.face(p(a,low),p(b,low),p(b,high),p(a,high),c)
  }
  rim.finish()
 }
 function test(p){
  return wet.some(poly=>{
   let inWater=false;
   for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const a=poly[i],b=poly[j];
    if((a.z>p.z)!==(b.z>p.z)&&p.x<(b.x-a.x)*(p.z-a.z)/(b.z-a.z)+a.x)inWater=!inWater
   }
   return inWater
  })
 }
 city.wet=(p,r=0)=>test(p)||!!r&&[[1,0],[-1,0],[0,1],[0,-1],[.71,.71],[-.71,.71],[.71,-.71],[-.71,-.71]].some(([x,z])=>test({x:p.x+r*x,z:p.z+r*z}));
 regatta(city);roch(city)
}
