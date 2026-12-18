// North Coast 500, clockwise from Inverness. Each grouping is attached to
// the named stop, so re-spacing the drive also moves its local landmarks.
// The views include side excursions compressed towards the road (e.g.
// Cape Wrath and the sea stacks), not a claim that they're visible by car.
import {group,batch,box,cyl,ball,TAU} from './render.js';
import {frame,point,separation,length} from './track.js';
import * as b from './northscotsbuild.js';
import * as l from './northscotsland.js';
import * as life from './northscotslife.js';
import {bridge,pavement} from './northscotsbridges.js';
const {sin,cos,abs,atan2,sign}=Math;
const water=-4;
export function highlands(root,stops){
 const byName=new Map(stops.filter(p=>p.kind!=='finish').map(p=>[p.name,p]));
 const moves=[],path=[];
 for(let s=0;s<length;s+=3)path.push(point(s));
 // Keep real space between the foundations and the playable road, including
 // the *next* arm of a hairpin. Try a few views before reducing scale.
 function fit(s,x,r,d,angle,scale){
  let best,score=Infinity;
  for(const k of [1,.8,.62,.44])for(const j of [0,9,-11,19,-23,33,-38]){
   const f=frame(s+j),eye=point(s+j-49);
   for(const n of [0,6,13,24,40]){
    const pos=f.at(x+sign(x)*n);
    const view=atan2(eye.x-pos.x,eye.z-pos.z)-f.yaw;
    const a=f.yaw+(angle??Math.max(-1.42,Math.min(1.42,atan2(sin(view),cos(view)))));
    const t=k*scale,u=cos(a),v=sin(a),w=r*t,z=d*t,search=w+z+12;
    let clear=true;
    for(const q of path){
     const dx=q.x-pos.x,dz=q.z-pos.z;
     if(abs(dx)>search||abs(dz)>search)continue;
     if(abs(dx*u-dz*v)<w+9.7&&abs(dx*v+dz*u)<z+9.7){clear=false;break}
    }
    if(!clear)continue;
    const cost=abs(j)*.4+n+(1-k)*60;
    if(cost<score){best={pos,y:f.pos.y,a,t};score=cost}
    if(!score)return best;
    break
   }
   if(best&&score<7)return best
  }
  return best
 }
 function place(name,x,r,d,h,make,opts={}){
  const p=byName.get(name),{ds=0,scale=1,angle,open,base=true,level=false,range=350}=opts;
  const s=p.s+ds,loc=fit(s,x,r,d,angle,scale);
  if(!loc)return;
  const {pos,y,a,t}=loc,g=group(root,pos.x,(level?water:y)+h,pos.z);
  g.name=name;g.scale.setScalar(t);g.rotation.y=a;
  const drop=(g.position.y-water+6)/t;
  if(base)l.knoll(g,r*1.24,d*1.24,drop);
  make(g,drop);
  batch(g);g.range=range;
  if(open)p.open=Math.max(p.open||0,open);
  return g
 }
 function landmark(name,x,w,d,h,make,opt={}){
  return place(name,x,w,d,h,make,{open:Math.max(w,d)+19,...opt})
 }
 function motion(g,name,fn){
  if(!g)return;
  g.moving=true;moves.push([byName.get(name).s,fn])
 }
 for(const p of stops)if(p.kind==='bridge')bridge(root,p);
 for(const name of ['Cape Wrath','Dunnet Head','Strathy Point','Chanonry Point']){
  const p=byName.get(name);p.sea=-1;p.waterFrom=18;
  landmark(name,-30,14,9,1.6,g=>life.light(g,name))
 }
 landmark('Inverness Castle',35,21,13,2.2,b.ness,{ds:58,angle:-.66,open:84});
 landmark('Beauly Priory',30,14,7,.91,b.priory);
 landmark('Rogie Falls',39,21,16,.24,g=>l.waterfall(g,'rogie'));
 landmark('Victoria Falls',38,20,16,.34,g=>l.waterfall(g,'victoria'));
 landmark('Inverewe Garden',-37,17,16,1.29,l.inverewe);
 landmark('Garve',33,19,7,.4,b.garve,{angle:-1.04});
 landmark('Kinlochewe',25,13,8,.6,l.pines);
 landmark('Loch Maree',65,15,11,2,l.pines,{level:true,ds:-26});
 landmark('Ledmore',29,16,7,2.1,l.caves,{ds:13});
 landmark('Corrieshalloch Gorge',-39,21,16,.5,g=>l.waterfall(g,'gorge'));
 landmark('Knockan Crag',35,18,13,1.04,l.knockan);
 landmark('Ardvreck Castle',-29,13,8,2.73,g=>b.ruin(g,'ardvreck'));
 landmark('Clachtoll Broch',-25,10,10,.85,g=>b.broch(g));
 landmark('Balnakeil',-28,11,10,.7,g=>b.kirkyard(g));
 landmark('Smoo Cave',-38,22,16,1.18,l.cave);
 landmark('Reay',29,11,10,.9,g=>b.kirkyard(g,true));
 landmark('Ard Neakie',-30,16,10,1.51,b.neakie);
 landmark('Moine House',25,10,6,1.77,g=>b.ruin(g,'moine'));
 landmark('Castle Varrich',28,9,9,7.21,g=>b.ruin(g,'varrich'));
 landmark('Dounreay',-35,17,13,.85,b.dounreay);
 landmark('Castle of Mey',-37,18,14,1.48,b.mey);
 landmark('John o’ Groats',-36,22,10,1.01,b.inn,{ds:8});
 landmark('John o’ Groats',-17,7.38,1,.27,b.groats,{ds:-13,angle:.39});
 landmark('Castle Sinclair Girnigoe',-35,20,10,4.66,g=>b.ruin(g,'sinclair'));
 landmark('Old Wick Castle',-23,8,7,5.42,g=>b.ruin(g,'wick'));
 landmark('Grey Cairns of Camster',24,10,9,.91,g=>b.broch(g,true));
 landmark('Dunbeath Castle',-36,18,11,3.1,b.dunbeath);
 landmark('Berriedale',-26,10,5,4.41,b.candlesticks);
 landmark('The Emigrants',-18,5,5,.89,b.emigrants,{scale:1.24});
 landmark('Golspie',48,16,14,18,g=>{
  const stone=0x7b6d69;
  box(g,stone,0,4,0,7,8.12,6.8);
  for(const y of [.91,8.1])box(g,0xa29184,0,y,0,7.9,1.21,7.82);
  cyl(g,stone,0,11.73,0,2.46,7.42,1.12,7);
  ball(g,stone,0,16.41,0,.91,1.28,1.11,0,7)
 });
 landmark('Carn Liath',-26,10,10,1.34,g=>b.broch(g));
 landmark('Dunrobin Castle',-46,25,21,1.48,b.dunrobin);
 landmark('Dornoch Cathedral',35,18,13,.86,b.cathedral);
 landmark('Glenmorangie',-32,17,9,1.46,b.malt);
 landmark('Fyrish Monument',31,17,4,5.2,b.fyrish);
 landmark('Tain',28,14,9,.71,b.tain);
 landmark('Alness',29,15,8,.4,b.alness);
 landmark('Handa Island',-17,5,4,.43,life.puffins,{ds:-15,scale:1.23});
 landmark('Unapool',-23,11,8,.34,g=>b.cottage(g,0,0,16,8,5.4,0xefd8be,0x845646,5));
 landmark('Tongue',-27,13,9,1.51,l.pines);
 for(const name of ['Sand Bay','Mellon Udrigle','Gruinard Bay','Achmelvich Beach','Sandwood Bay','Ceannabeinne Beach','Torrisdale Bay','Dunnet Bay','Sinclair’s Bay']){
  byName.get(name).waterFrom=26;
  place(name,-18.5,6,14,-.04,g=>l.dunes(g,name),{angle:0,open:16,base:false})
 }
 for(const name of ['Thurso','Dunnet Bay'])landmark(name,-14,3,2,.2,life.surfing,{ds:-11});

 for(const [name,side,kind,ds=0,scale=1.48] of [
  ['Bealach na Bà',1,'pass',-181],['Bealach na Bà',-1,'torridon',-78],
  ['Torridon',1,'torridon'],['Beinn Eighe',-1,'beinn'],['Stac Pollaidh',-1,'pollaidh'],
  ['Suilven',1,'suilven'],['Ben Hope',1,'hope'],['Ben Loyal',1,'loyal']
 ]){
  place(name,side*102,68,42,-2,g=>{
   const m=group(g);m.scale.set(1,scale,.88);l.mountain(m,kind)
  },{base:false,angle:-side*.64,ds,range:550})
 }
 for(const [name,h,r,kind,ds=0,x=-45] of [
  ['Old Man of Stoer',47,7,'stoer'],['Handa Island',58,15,'handa',-12,-52],
  ['Handa Island',39,8,'handa',-24,-43],['Sandwood Bay',47,8.6,'sandwood'],
  ['Duncansby Stacks',48,8,'stacks',36,-45],['Duncansby Stacks',38,7,'stacks',44,-27]
 ]){
  place(name,x,r*1.55,r*1.7,0,g=>l.stack(g,0,0,h,r,kind),{base:false,level:true,ds,open:30})
 }
 // The steps cut into the cliff above the old herring harbour.
 landmark('Whaligoe Steps',-40,18,11,11.5,(g,drop)=>{
  const h=drop-6;
  for(let row=0;row<4;row++){
   const side=row%2===0?1:-1;
   for(let i=0;i<22;i++){
    const y=-h*(row+i/22)/4,x=(i-10.5)*1.1*side,z=11+row*.84;
    box(g,0xb3a095,x,y,z,1.24,.57,6.31);
    box(g,0x877570,x,y+.35,z+2.83,1.27,.85,.77)
   }
  }
  b.cottage(g,-4,-1,10,6,3.64);
  box(g,0x726861,0,1-h,15,22,3.6,8)
 },{angle:.89,ds:44});
 // Cairn at the high pass and traditional crofters' cottages.
 landmark('Bealach na Bà',17,4.3,4.3,.49,g=>{
  for(let j=0;j<8;j++){
   const w=3.19-j*.34;
   for(let k=0;k<7;k++){
    const a=(k+.5*j)*TAU/7;
    ball(g,[0x7f756a,0x786966,0x948c84][(k+j)%3],w*cos(a),j*.54,w*sin(a),.89,.51,.97,0,6)
   }
  }
  b.saltire(g,0,2.63,0,1)
 });
 for(const [name,side] of [['Muir of Ord',1],['Achanalt',1],['Strathcarron',1],['Applecross',1],['Kenmore',1],['Shieldaig',1],['Poolewe',1],['Dundonnell',1],['Drumbeg',1],['Durness',1],['Bettyhill',1],['Berriedale',1],['Black Isle',-1]]){
  landmark(name,side*28,14,7,.28,g=>{
   b.cottage(g,-5.4,0,13,6,name.length%2?3.88:6.39);
   b.cottage(g,7.19,-2,9.52,5,4.34,0xffedad,name.length%3?0x974230:0x536374);
   if(name.length%2)b.saltire(g,4,0,4.26,1.04)
  },{open:23})
 }
 // Waterside streets follow the road and frame the harbour.
 landmark('Inverness Castle',-35,14,15,.41,g=>b.westFront(g,true),{ds:55,angle:.51});
 landmark('Thurso',39,14,17,1,g=>b.westFront(g,false),{ds:3});
 for(const [name,x,n,ds] of [
  ['Inverness Castle',-24,5,1],['Inverness Castle',24,4,1],
  ['Inverness Castle',-25,4,-46],['Inverness Castle',25,4,-46],
  ['Lochcarron',25,3,0],['Gairloch',24,3,0],['Ullapool',27,6,1],
  ['Lochinver',25,4,1],['Scourie',24,3,1],['Thurso',28,3,-33],
  ['Wick',27,5,0],['Lybster',24,3,2],['Helmsdale',24,4,3],
  ['Brora',24,3,3],['Invergordon',27,5,1]
 ]){
  const side=sign(x),s=byName.get(name).s+ds;
  landmark(name,x,n*4.65,6.23,.12,g=>b.terrace(g,name,n,ds+side*3),{ds,angle:-side*1.43,open:n*5+4});
  if(name!=='Inverness Castle'&&name!=='Thurso')pavement(root,s,Math.min(46,n*9.4),side)
 }
 for(const side of [-1,1])pavement(root,3,156,side,true);
 place('Nigg Bay',-58,24,13,0,life.rig,{level:true,base:false,ds:-19});
 // Harbours and skerries. Keep boat hulls at the global sea surface.
 for(const name of ['Lochcarron','Shieldaig','Gairloch','Ullapool','Lochinver','Scourie','Wick','Helmsdale','Invergordon']){
  place(name,-29,13,5,-1.85,life.quay,{angle:1.5,base:false,ds:6,open:24})
 }
 for(const [i,name] of ['Lochcarron','Kishorn','Applecross','Shieldaig','Gairloch','Aultbea','Loch Broom','Ullapool','Ardmair','Lochinver','Scourie','Rhiconich','Loch Eriboll','Thurso','Wick','Lybster','Helmsdale','Brora','Invergordon','Nigg Bay','Cromarty Bridge','Loch Maree','Beauly Firth'].entries()){
  const ferry=name==='Ullapool',kind=ferry?'ferry':i%3?'sail':'fishing',x=byName.get(name).sea===1?1:-1;
  const g=place(name,x*(ferry?58:41),ferry?23:8,ferry?7:4,.19,
    g=>life.boat(g,kind,[0x267fa7,0xf68231,0xd44033,0x138b79][i%4]),
    {base:false,level:true,angle:-1.21*x,scale:ferry?1.36:1.45,ds:ferry?0:10});
  motion(g,name,t=>{g.rotation.x=.043*sin(t*1.5+i);g.position.y=water+.24+.23*sin(t*1.5+i)})
 }
 for(const [i,name] of ['Contin','Achnasheen','Glen Carron','Tornapress','Fearnmore','Glen Torridon','Little Loch Broom','Destitution Road','Inchnadamph','Clashnessie','Moine House','Coldbackie','Melvich','Freswick','Latheron','Ord of Caithness','Evanton'].entries()){
  const stag=i%3===1;
  place(name,i%3?17:-16,6,4,.15,g=>{
   life.animal(g,stag);
   const calf=group(g,-3.2,0,2.14);calf.scale.setScalar(.81);calf.rotation.y=.51;
   life.animal(calf,stag)
  },{scale:1.52,open:17,ds:name==='Moine House'?21:2})
 }
 for(const name of ['Loch Fleet','Kyle of Durness','Kyle of Tongue Causeway','Dornoch Firth Bridge','Chanonry Point']){
  if(name!=='Chanonry Point')place(name,-29,9,6,0,life.seals,{level:true,base:false,scale:1.42});
  if(name==='Loch Fleet'||name.startsWith('Kyle'))continue;
  for(let j=0;j<3;j++){
   const isle=name==='Chanonry Point';
   const g=place(name,-20-j*4,4,3,1,life.dolphin,{ds:isle?53+j*12:-22-j*12,scale:1.58,base:false,level:true,angle:.97});
   if(!g)continue;
   const x=g.position.x,z=g.position.z,a=g.rotation.y;
   motion(g,name,t=>{
    const u=t*2.6+j*.72,r=sin(u)*5;
    g.position.set(x+r*cos(a),water+4.89*cos(u),z-r*sin(a));
    g.rotation.z=-sin(u)*.91
   })
  }
 }
 for(const name of ['Rogie Falls','Glen Carron','Sand Bay','Torridon','Gruinard Bay','Ullapool','Stac Pollaidh','Loch Assynt','Kylesku Bridge','Handa Island','Sandwood Bay','Smoo Cave','Torrisdale Bay','Dunnet Head','Duncansby Stacks','Whaligoe Steps','Loch Fleet','Kessock Bridge']){
  const p=byName.get(name),eagle=!p.sea;
  const g=place(name,-26,1,1,eagle?19:13,g=>{
   for(let j=0;j<(eagle?1:4);j++){
    const m=group(g,j*2.15,j%2*1.34,j*4.14);
    life.bird(m,eagle);m.rotation.x=.21*cos(j);m.rotation.y=.43*sin(j+1)
   }
  },{base:false,scale:eagle?2:1.4,ds:-12});
  if(!g)continue;
  const x=g.position.x,y=g.position.y,z=g.position.z;
  motion(g,name,t=>{
   const q=t*.54+p.s;
   g.position.set(x+14*sin(q),y+2.83*sin(2*q),z+12*cos(q));g.rotation.y=q+1.57;g.rotation.z=.27*sin(q)
  })
 }
 return (t,q)=>{
  for(const [s,move] of moves)if(abs(separation(q.s,s))<430)move(t)
 }
}
