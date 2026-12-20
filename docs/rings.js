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
export const ringsCurves={
 [RINGS]:curve([...outbound,...homeward],true),
 [RINGS_JOURNEY]:curve(outbound,false)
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
 ['Hobbiton · The Shire','shire','hobbiton',0,'Bag End, gardens and hobbit-holes'],
 ['Brandywine River','river','ferry',.036,'Bucklebury Ferry · riders on the far bank'],
 ['The Old Forest','forest','oldforest',.071,'Old Man Willow and the enchanted woods'],
 ['Tom Bombadil’s house','forest','bombadil',.104,'Tom and Goldberry beside the Withywindle'],
 ['Barrow-downs','barrow','barrows',.136,'Ancient burial mounds and misty standing stones'],
 ['Bree · The Prancing Pony','bree','bree',.164,'The inn, village gate and Strider'],
 ['Weathertop','barrow','weathertop',.196,'Ruined watchtower · Ringwraiths approach'],
 ['Trollshaws','forest','trolls',.229,'Three stone trolls below the rocky hill'],
 ['Ford of Bruinen','river','ford',.258,'The pursuit ends at the flooded ford'],
 ['Rivendell','elven','rivendell',.290,'Elven halls, waterfalls and the Council'],
 ['Caradhras','snow','caradhras',.323,'The Fellowship turns back from the snowy pass'],
 ['Doors of Durin','mine','westgate',.355,'Moonlit riddle and the Watcher in the Water'],
 ['Moria · Dwarrowdelf','mine','moria',.384,'Great stone pillars and Balin’s tomb'],
 ['Bridge of Khazad-dûm','mine','balrog',.416,'Gandalf confronts the fiery shadow'],
 ['Lothlórien','goldwood','lorien',.450,'Golden mallorn trees and Galadriel'],
 ['Anduin · Argonath','river','argonath',.484,'The great stone kings guard the river'],
 ['Amon Hen','barrow','amonhen',.516,'Boromir makes his last stand · the Fellowship breaks'],
 ['Emyn Muil','barrow','emyn',.532,'Frodo and Sam descend the crags with Gollum'],
 ['Fangorn Forest','forest','fangorn',.547,'Merry and Pippin meet the walking trees'],
 ['Rohan · Edoras','plains','edoras',.580,'The Golden Hall and the riders of Rohan'],
 ['Helm’s Deep','battle','helmsdeep',.612,'The fortress, causeway and deeping wall'],
 ['Isengard','battle','isengard',.643,'Orthanc, the Ents and floodwater'],
 ['Dead Marshes','marsh','marsh',.675,'Gollum leads the Ring-bearers'],
 ['The Black Gate','ash','blackgate',.704,'The Morannon · guarded by orcs'],
 ['Ithilien','forest','ithilien',.736,'A hidden waterfall refuge and Faramir'],
 ['Paths of the Dead','mine','dead',.767,'Aragorn calls the oathbreakers'],
 ['Minas Tirith','city','minas',.798,'Seven white terraces and the White Tree'],
 ['Osgiliath','battle','osgiliath',.815,'Ruined river city and the last defence of Gondor'],
 ['Pelennor Fields','battle','pelennor',.837,'Rohirrim charge · Éowyn faces the Witch-king'],
 ['Minas Morgul','ash','morgul',.860,'The haunted valley and the Witch-king’s host'],
 ['Cirith Ungol','ash','shelob',.882,'Shelob’s lair and the steep stair'],
 ['Gorgoroth · Barad-dûr','ash','baraddur',.918,'The Dark Tower above the ash plain'],
 ['Mount Doom','doom','doom',.955,'The fiery mountain and the final struggle']
];
const after=[
 ['The Eagles','ash','eagles',.025,'Rescue above the smoking mountain'],
 ['The King returns','city','coronation',.19,'The White City celebrates'],
 ['Rivendell revisited','elven','returnvalley',.36,'A last journey through the elven valley'],
 ['The Scouring of the Shire','bree','scouring',.55,'The hobbits reclaim their home'],
 ['The Grey Havens','river','havens',.75,'White ships on the western shore'],
 ['Hobbiton · Home','shire','home',.90,'The green hills restored']
];
const title='Lord of the Rings';
const distance=id=>ringsCurves[id].getLength();
const outboundLength=distance(RINGS_JOURNEY);
function gameplayStops(id){
 const stops=places.map(([name,u,realm])=>({name,realm,s:u*outboundLength}));
 if(id===RINGS)stops.push({name:'The road home',realm:'return',s:outboundLength+95});
 return stops;
}
// Preserve v24 boost placement exactly; scenery and roadbook density are independent.
export function ringsStops(id){return gameplayStops(id)}
export function ringsChapters(id){
 const end=distance(id);
 const make=(list,offset,span)=>list.map(([name,realm,key,u,detail])=>({name,realm,key,s:offset+u*span,detail}));
 let stops=make(chapters,0,outboundLength);
 if(id===RINGS)stops=stops.concat(make(after,outboundLength,end-outboundLength));
 return stops;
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
