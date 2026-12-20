import {CatmullRomCurve3,Vector3} from './three.js';

export const RINGS=49,RINGS_JOURNEY=50;
export const ringsFormat=id=>id===RINGS||id===RINGS_JOURNEY;
const outbound=[
 [0,0,0],[0,180,0],[-90,410,6],[-40,680,13],[210,900,22],
 [270,1160,31],[70,1420,49],[140,1690,77],[430,1840,104],
 [730,1750,124],[1040,1850,155],[1220,2120,169],[1530,2230,146],
 [1850,2110,105],[2030,1850,72],[1900,1570,55],[2080,1320,62],
 [2090,1080,82],[1830,870,96],[1550,910,112],[1330,740,135],
 [1400,480,161],[1540,230,186],[1510,30,205]
];
const homeward=[
 [1400,-210,178],[1180,-380,127],[900,-365,77],[680,-495,36],
 [420,-544,12],[185,-412,2],[30,-220,0],[0,-105,0]
];
const curve=(coords,closed)=>{
 const line=new CatmullRomCurve3(coords.map(([x,n,h])=>new Vector3(x,h,-n)),closed);
 line.arcLengthDivisions=8192;
 return line
};
const places=[
 ['The Shire',0,'shire'],
 ['The Old Forest',.105,'forest'],
 ['Rivendell',.218,'valley'],
 ['The Mines of Moria',.318,'mine'],
 ['Rohan',.438,'plains'],
 ['Minas Tirith',.551,'city'],
 ['The Black Gate',.670,'gate'],
 ['The Plains of Mordor',.784,'ash'],
 ['Mount Doom',.896,'doom']
];
// A compressed literary itinerary. The parallel adventures of the Fellowship
// and the Ring-bearers are interleaved as a single scenic race, not a literal map.
const chapters=[
 ['Hobbiton · The Shire','shire','hobbiton',0,'Bilbo’s birthday party · lanterns, dragon fireworks and Bag End'],
 ['Brandywine River','river','ferry',.036,'Cross Bucklebury Ferry · riders on the far bank'],
 ['The Old Forest','forest','oldforest',.071,'Old Man Willow and the enchanted woods'],
 ['Tom Bombadil’s house','forest','bombadil',.104,'Tom and Goldberry beside the Withywindle'],
 ['Barrow-downs','barrow','barrows',.136,'Enter a barrow beneath the burial mounds'],
 ['Bree · The Prancing Pony','bree','bree',.164,'The Prancing Pony courtyard and Strider'],
 ['Weathertop','barrow','weathertop',.196,'Ruined watchtower · Ringwraiths approach'],
 ['Trollshaws','forest','trolls',.229,'Three stone trolls below the rocky hill'],
 ['Ford of Bruinen','river','ford',.258,'The pursuit ends at the flooded ford'],
 ['Rivendell','elven','rivendell',.290,'Ride through the waterfall and under the Elven galleries'],
 ['Caradhras','snow','caradhras',.323,'Climb the high snow-covered pass above the valley'],
 ['Doors of Durin','mine','westgate',.355,'Moonlit riddle and the Watcher in the Water'],
 ['Moria · Dwarrowdelf','mine','moria',.384,'Cross the Chamber of Mazarbul and Balin’s tomb'],
 ['Bridge of Khazad-dûm','mine','balrog',.416,'Gandalf confronts the fiery shadow'],
 ['Lothlórien','goldwood','lorien',.450,'Golden mallorn trees and Galadriel'],
 ['Anduin · Argonath','river','argonath',.484,'The great stone kings guard the river'],
 ['Amon Hen','barrow','amonhen',.516,'Boromir makes his last stand · the Fellowship breaks'],
 ['Emyn Muil','barrow','emyn',.532,'Frodo and Sam descend the crags with Gollum'],
 ['Fangorn Forest','forest','fangorn',.547,'Merry and Pippin meet the walking trees'],
 ['Rohan · Edoras','plains','edoras',.580,'The Golden Hall and the riders of Rohan'],
 ['Helm’s Deep','battle','helmsdeep',.612,'Night siege · storm the Hornburg and escape through the Glittering Caves'],
 ['Isengard','battle','isengard',.643,'Circle Orthanc as the Ents attack the flooded works'],
 ['Dead Marshes','marsh','marsh',.675,'Gollum leads the Ring-bearers'],
 ['The Black Gate','ash','blackgate',.704,'The Morannon · guarded by orcs'],
 ['Ithilien','forest','ithilien',.736,'Enter Henneth Annûn behind the waterfall and meet Faramir'],
 ['Paths of the Dead','mine','dead',.767,'Aragorn calls the oathbreakers'],
 ['Minas Tirith','city','minas',.798,'Climb through seven city gates to the Citadel'],
 ['Osgiliath','battle','osgiliath',.815,'Ruined river city and the last defence of Gondor'],
 ['Pelennor Fields','battle','pelennor',.837,'Rohirrim charge · Éowyn faces the Witch-king'],
 ['Minas Morgul','ash','morgul',.860,'The haunted valley and the Witch-king’s host'],
 ['Cirith Ungol','ash','shelob',.882,'Shelob’s lair and the steep stair'],
 ['Gorgoroth · Barad-dûr','ash','baraddur',.918,'Leave the Dark Tower by the iron bridge'],
 ['Mount Doom','doom','doom',.955,'Into Sammath Naur and the Crack of Doom']
];
const after=[
 ['The Eagles','ash','eagles',.025,'Rescue above the smoking mountain'],
 ['The King returns','city','coronation',.19,'The White City celebrates'],
 ['Rivendell revisited','elven','returnvalley',.36,'A last journey through the elven valley'],
 ['The Scouring of the Shire','bree','scouring',.55,'The hobbits reclaim their home'],
 ['The Grey Havens','river','havens',.75,'White ships on the western shore'],
 ['Hobbiton · Home','shire','home',.90,'The green hills restored']
];
// The race line is now itself part of the quest.  Shape each chapter into
// broad flowing bends and climbs while keeping its literary order.  These
// deterministic curves are shared with the authoritative multiplayer server.
export const RINGS_LAYOUT=4;
const baseOut=curve(outbound,false),baseLoop=curve([...outbound,...homeward],true);
const legacyDistance=baseOut.getLength(),returnDistance=baseLoop.getLength()-legacyDistance;
const shapes={
 hobbiton:[15,7],ferry:[-6,0],oldforest:[24,5],bombadil:[-17,-4],barrows:[21,14],
 bree:[-17,5],weathertop:[23,23],trolls:[-20,9],ford:[-9,-9],rivendell:[20,-13],
 caradhras:[-32,32],westgate:[19,-14],moria:[-15,-14],balrog:[12,-9],
 lorien:[-20,7],argonath:[11,-5],amonhen:[9,12],emyn:[-10,7],fangorn:[29,5],
 edoras:[-23,14],helmsdeep:[18,8],isengard:[-20,-6],marsh:[16,-8],blackgate:[-19,0],
 ithilien:[23,11],dead:[-20,-12],minas:[9,12],osgiliath:[-12,-5],pelennor:[11,1],
 morgul:[-14,12],shelob:[28,25],baraddur:[-25,8],doom:[31,9],
 eagles:[-35,10],coronation:[26,6],returnvalley:[-27,11],scouring:[20,5],
 havens:[-20,-5],home:[7,1]
};
// Chapter-specific S-bends. Use smooth derivatives at the chapter seams
// and bound the side offset by the squared available length, so a short
// scene never creates a pinched hairpin or a discontinuous bank.
const weave={
 hobbiton:21,oldforest:36,bombadil:-19,barrows:21,bree:-29,weathertop:25,trolls:-25,ford:11,
 rivendell:23,caradhras:-28,westgate:17,moria:-23,balrog:10,lorien:29,argonath:-11,
 amonhen:12,emyn:-9,fangorn:34,edoras:-22,helmsdeep:19,isengard:-23,marsh:27,
 blackgate:-12,ithilien:30,dead:-24,minas:15,osgiliath:-14,pelennor:18,morgul:-16,
 shelob:30,baraddur:-24,doom:31,eagles:-25,coronation:24,returnvalley:-32,scouring:30,havens:-18,home:13
};
const smooth=t=>t*t*(3-2*t);
// Hand-blocked landmark circuits. Two sweeping Shire loops round the
// party lanes, a broad orbit of Orthanc, and the White City's upper streets.
// Coordinates are original race-scale plans, not geographic/film sets.
const theatrePlans={
 hobbiton:[[0,-25],[33,-52],[76,-52],[105,-83],[94,-115],[61,-137],[5,-124],[-47,-119],[-91,-146],[-94,-181],[-61,-206],[-20,-198],[-7,-209],[-10,-225]],
 isengard:[[1964,-1707],[1929,-1690],[1886,-1699],[1853,-1670],[1849,-1632],[1867,-1591],[1891,-1577]],
 minas:[[1841,-874],[1833,-853],[1835,-824],[1810,-801],[1784,-811],[1770,-835],[1778,-857],[1769,-868]]
};
function theatrePlan(key,base,a,b){
 const mid=theatrePlans[key];if(!mid)return null;
 const start=base.getPointAt(a/base.getLength()),end=base.getPointAt(b/base.getLength());
 const path=new CatmullRomCurve3([new Vector3(start.x,0,start.z),...mid.map(([x,z])=>new Vector3(x,0,z)),new Vector3(end.x,0,end.z)],false,'centripetal');
 path.arcLengthDivisions=2400;path.updateArcLengths();return path
}

function series(base,span,offset,list,{returning=false}={}){
 const points=[],anchors=[];
 // The homeward section begins with the last part of the volcano before
 // entering the Eagles' rescue vignette. A separate anchor avoids a seam.
 const entries=returning?[['','ash','transition',0,''],...list]:list;
 for(let i=0;i<entries.length;i++){
  const item=entries[i],u=item[3],next=entries[i+1]?.[3]??1,key=item[2],len=(next-u)*span;
  anchors.push({key,index:points.length,legacy:offset+u*span});
  const plan=returning?null:theatrePlan(key,base,offset+u*span,offset+next*span);
  const steps=Math.max(5,Math.ceil((plan?.getLength()??len)/8)),[lateral,elev]=shapes[key]??[0,0];
  for(let j=0;j<steps;j++){
   const t=j/steps,progress=u+(next-u)*t,s=offset+progress*span;
   const v=s/base.getLength(),pos=base.getPointAt(Math.min(1,v)),tangent=base.getTangentAt(Math.min(1,v));
   const normal=new Vector3(-tangent.z,0,tangent.x).normalize();
   const arch=Math.sin(Math.PI*t)**2;
   // Limit curvature in the shorter chapters; the road must remain raceable.
   const side=weave[key]??0,wiggle=Math.sign(side)*Math.min(Math.abs(side),len*len*.00072)*Math.sin(2*Math.PI*t)*arch;
   if(plan){const p=plan.getPointAt(t);pos.x=p.x;pos.z=p.z}else pos.addScaledVector(normal,Math.sign(lateral)*Math.min(Math.abs(lateral),len*len*.0007)*arch+wiggle);
   pos.y+=Math.sign(elev)*Math.min(Math.abs(elev),len*.15)*arch;
   if(key==='doom')pos.y+=40*smooth(t);
   if(key==='minas')pos.y+=24*smooth(t);
   if(key==='osgiliath')pos.y+=24*(1-smooth(t));
   if(returning)pos.y+=40*(1-smooth(Math.min(1,progress/.22)));
   points.push(pos)
  }
 }
 if(!returning){const pos=base.getPointAt(1);pos.y+=40;points.push(pos)}
 return {points,anchors}
}
const out=series(baseOut,legacyDistance,0,chapters);
const back=series(baseLoop,returnDistance,legacyDistance,after,{returning:true});
// Closed loop shares every outbound control point with the one-way route.
// Eliminate the tiny old-loop endpoint discrepancy at the join.
const homePoints=back.points.slice(1);
const makeLine=(pts,closed)=>{const c=new CatmullRomCurve3(pts,closed,'centripetal');c.arcLengthDivisions=24000;c.updateArcLengths();return c};
export const ringsCurves={
 [RINGS]:makeLine([...out.points,...homePoints],true),
 [RINGS_JOURNEY]:makeLine(out.points,false)
};
const title='Lord of the Rings';
const distance=id=>ringsCurves[id].getLength();
function station(id,index){
 const c=ringsCurves[id],d=c.getLengths(),n=c.closed?c.points.length:c.points.length-1;
 const f=index/n*(d.length-1),i=Math.floor(f),u=f-i;
 return d[i]+((d[i+1]??d[i])-d[i])*u
}
function anchors(id){
 const list=out.anchors.map(a=>({...a,s:station(id,a.index)}));
 if(id===RINGS){
  for(const a of back.anchors.slice(1))list.push({...a,index:out.points.length+a.index-1,s:station(id,out.points.length+a.index-1)})
 }
 return list
}
const mapped=Object.fromEntries([RINGS,RINGS_JOURNEY].map(id=>[id,anchors(id)]));
function oldToNew(id,metres){
 const list=[...mapped[id],{legacy:id===RINGS?legacyDistance+returnDistance:legacyDistance,s:distance(id)}];
 const i=Math.max(0,list.findLastIndex(a=>a.legacy<=metres)),a=list[i],b=list[Math.min(list.length-1,i+1)];
 return a.s+(b.s-a.s)*(b.legacy===a.legacy?0:(metres-a.legacy)/(b.legacy-a.legacy))
}
export function ringsStops(id){
 const stops=places.map(([name,u,realm])=>({name,realm,s:oldToNew(id,u*legacyDistance)}));
 if(id===RINGS)stops.push({name:'The road home',realm:'return',s:oldToNew(id,legacyDistance+95)});
 return stops
}
export function ringsChapters(id){
 const list=id===RINGS?[...chapters,...after]:chapters;
 return list.map(([name,realm,key,,detail],i)=>({name,realm,key,s:mapped[id][i].s,detail}))
}
function route(id,journey){
 const length=distance(id);
 const stops=ringsChapters(id);
 stops.push({name:journey?'Mount Doom finish':'The Shire finish',s:length+14});
 return {id,name:title,slug:journey?'lord-of-the-rings-one-way':'lord-of-the-rings',journey,
  length,banks:9,stops,feature:journey?'One way · The Shire to Mount Doom':'Loop · The Shire, Mount Doom and back'};
}
export const ringsRoutes={
 [RINGS]:route(RINGS,false),
 [RINGS_JOURNEY]:route(RINGS_JOURNEY,true)
};
