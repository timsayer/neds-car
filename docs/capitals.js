import {euroCities} from './danube.js';
import {newYork} from './hudson.js';
// Closed demonstration circuits. Survey anchors in WGS84, then a uniform
// local scale on each city. Curves cut the sharp corners of the closed streets.
// The same projection positions the river, road and buildings on both clients.
import {projectPoznan,poznanLine,poznanTraffic} from './poznanroute.js';
export const LONDON=29,PARIS=30,POZNAN=31;
// The two one-way circuits are part of the measured route. Latitude
// increases northwards. Positive angular travel is anticlockwise.
export const LONDON_LAYOUT=3;
export const squareCentre=[51.50074,-.12681],globeCentre=[51.50666,-.09698];
function circuit([lat,lon],r,angle,names){
 return Array.from({length:25},(_,i)=>{
  const a=angle+i*Math.PI/12;
  return [lat+r*Math.sin(a)/(111195*.341),lon+r*Math.cos(a)/(111320*Math.cos(51.50815*Math.PI/180)*.341),names[i]]
 })
}
const london=[
 [51.50815,-.07422,'Tower Bridge'],
 [51.50554,-.07540,'Tower Bridge',292],
 [51.50295,-.07658],[51.50203,-.07749,'Tooley Street'],
 [51.50275,-.07885],[51.50406,-.07924],[51.50464,-.08046,'HMS Belfast'],[51.50477,-.08401],[51.50474,-.08546,'The Shard'],
 [51.50562,-.08785],[51.50614,-.08920],[51.50564,-.09078,'Borough Market'],
 [51.50593,-.09186,'Golden Hinde'],[51.50579,-.09480],[51.50606,-.09561],
 ...circuit(globeCentre,32,0,{0:'The Globe',8:'Globe riverside',16:'New Globe Walk',24:'Globe exit'}),
 [51.50723,-.09548],[51.50761,-.09488],
 [51.50881,-.09431,'Southwark Bridge',230],[51.51038,-.09354],
 [51.51090,-.09718,'Upper Thames Street'],[51.51115,-.10079],[51.51158,-.10370,'Blackfriars'],
 [51.51160,-.10588],[51.51125,-.10931,'Temple'],[51.51089,-.11195,'Victoria Embankment'],
 [51.51052,-.11435,'Somerset House'],[51.51065,-.11583],[51.51110,-.11720],[51.51101,-.11834],
 [51.50854,-.11698,'Waterloo Bridge',372],[51.50640,-.11573],
 [51.50553,-.11519,'National Theatre'],[51.50512,-.11563,'South Bank'],[51.50454,-.11641,'Festival Hall'],[51.50306,-.11752,'London Eye'],
 [51.50098,-.11833],[51.50087,-.11931],[51.50079,-.12191,'Westminster Bridge',264],
 [51.50095,-.12463,'Big Ben'],[51.50145,-.12574],
 ...circuit(squareCentre,30,Math.PI/2,{0:'Parliament Square',6:'Parliament Square west',12:'Westminster Abbey',18:'Churchill',24:'Parliament exit'}),
 [51.50149,-.12803],[51.50125,-.12918,'Birdcage Walk'],
 [51.50115,-.13245,'St James’s Park'],[51.50075,-.13532],[51.50020,-.13805,'Guards Chapel'],
 [51.50039,-.13941,'Changing the Guard'],[51.50122,-.14087,'Buckingham Palace'],[51.50196,-.14133],
 [51.50270,-.14043,'Victoria Memorial'],[51.50289,-.13879],
 [51.50392,-.13615,'The Mall'],[51.50510,-.13345],
 [51.50678,-.12967,'Admiralty Arch'],[51.50719,-.12888,'Whitehall'],
 [51.50753,-.12860,'Trafalgar Square'],
 [51.50798,-.12871],[51.50857,-.12805],[51.50869,-.12652],
 [51.50824,-.12621],[51.50825,-.12474,'Strand'],[51.51053,-.12054,'The Savoy'],
 [51.51202,-.11757],[51.51261,-.11442,'Aldwych'],[51.51309,-.11161,'Royal Courts'],
 [51.51379,-.10922],[51.51418,-.10655,'Fleet Street'],
 [51.51411,-.10450,'St Bride’s'],[51.51413,-.10383],[51.51395,-.10155,'Ludgate Hill'],
 [51.51364,-.09955,'St Paul’s Cathedral'],[51.51349,-.09847],
 [51.51292,-.09634],[51.51284,-.09449,'Cannon Street'],[51.51180,-.09097],
 [51.51089,-.08748,'Monument'],[51.51147,-.08653,'Gracechurch Street'],
 [51.51241,-.08587,'Walkie Talkie'],[51.51322,-.08516,'Leadenhall Market'],
 [51.51363,-.08273],[51.51372,-.08037,'The Gherkin'],[51.51351,-.07930],
 [51.51237,-.07951,'Fenchurch Street'],[51.51103,-.08113],
 [51.51013,-.08124,'Tower Hill'],[51.50864,-.08031],[51.50812,-.07927,'West Gate'],
 [51.50798,-.07822],[51.50822,-.07745,'Tower of London'],[51.50891,-.07727],
 [51.50915,-.07637,'Tower Green'],[51.50904,-.07506],[51.50877,-.07404,'East Gate'],[51.50847,-.07402]
];
const paris=[
 [48.87248,2.29834,'Champs-Élysées'],[48.87156,2.30153],[48.86931,2.30949,'Rond-Point'],
 [48.86771,2.31525,'Grand Palais'],[48.86558,2.32108,'Place de la Concorde'],
 [48.86703,2.32229],[48.86943,2.32431,'La Madeleine'],
 [48.86966,2.32539],[48.87122,2.32970,'Les Capucines'],
 [48.87139,2.33127,'Palais Garnier'],[48.87106,2.33234],
 [48.86709,2.33422,'Avenue de l’Opéra'],[48.86529,2.33513],[48.86333,2.33615,'Palais Royal'],
 [48.86250,2.33566],[48.86135,2.33490,'Le Louvre'],[48.86052,2.33460],
 [48.85983,2.33421],[48.85895,2.33714,'Quai F. Mitterrand'],
 [48.85834,2.34033],[48.85830,2.34254,'Pont Neuf'],[48.85794,2.34562],
 [48.85642,2.35123,'Hôtel de Ville'],[48.85542,2.35049,'Pont d’Arcole',96],
 [48.85428,2.34948],[48.85365,2.34852,'Notre-Dame'],[48.85344,2.34759],
 [48.85283,2.34699,'Petit Pont',54],[48.85222,2.34639],[48.85128,2.34593,'Rue Saint-Jacques'],
 [48.84974,2.34529],[48.84712,2.34438],[48.84635,2.34418,'Panthéon'],
 [48.84699,2.34045,'Jardin du Luxembourg'],[48.84928,2.34194],[48.85181,2.34375],
 [48.85330,2.34437,'Saint-Michel'],[48.85444,2.34123],[48.85612,2.33812,'Quai de Conti'],
 [48.85704,2.33529],[48.85872,2.32958,'Musée d’Orsay'],[48.85923,2.32913],
 [48.86010,2.32988,'Pont Royal',112],[48.86097,2.33063],
 [48.86205,2.32623,'Les Tuileries'],[48.86326,2.32168],[48.86380,2.31843,'Cours la Reine'],
 [48.86488,2.31412],[48.86359,2.31355,'Pont Alexandre III',156],[48.86232,2.31298],
 [48.85917,2.31262,'Les Invalides'],[48.85787,2.31224],[48.85762,2.30943],
 [48.85686,2.30652,'La Tour-Maubourg'],[48.85432,2.30364],[48.85269,2.30183,'École Militaire'],
 [48.85486,2.29704,'Champ de Mars'],[48.85672,2.29331],[48.85778,2.29171,'Tour Eiffel'],
 [48.85899,2.29308],[48.85976,2.29204,'Pont d’Iéna',154],[48.86093,2.29047,'Trocadéro'],
 [48.86237,2.28831],[48.86309,2.28706],[48.86435,2.28805,'Avenue Kléber'],
 [48.87098,2.29397],[48.87302,2.29472,'Arc de Triomphe'],[48.87305,2.29564],[48.87321,2.29605]
];
function build(id,name,slug,feature,line,scale){
 const [lat,lon]=line[0],kx=111320*Math.cos(lat*Math.PI/180)*scale,kn=111195*scale;
 const project=id===POZNAN?projectPoznan:(a,b)=>[(b-lon)*kx,(a-lat)*kn];
 const points=line.map(([a,b])=>project(a,b));
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const path=[points[0]],stops=[],bridges=[];
 function add(p){if(distance(p,path.at(-1))>.08)path.push(p)}
 for(let i=0;i<points.length;i++){
  const a=points.at(i-1),b=points[i],c=points[(i+1)%points.length];
  const [,,title,metres]=line[i],l=distance(a,b),r=distance(b,c);
  const reach=Math.min(52,l*(line[i-1]?.[3] ? .27:.46),r*(line[i+1]?.[3] ? .27:.46));
  const start=mix(b,a,reach/l),end=mix(b,c,reach/r);
  let anchor=b;
  if(i){
   const turn=1-((a[0]-b[0])*(b[0]-c[0])+(a[1]-b[1])*(b[1]-c[1]))/(l*r);
   if(metres||turn<.0006)add(b);
   else {
    for(let j=0;j<=10;j++){
     const t=j/10;
     const p=mix(mix(start,b,t),mix(b,end,t),t);
     if(j===5)anchor=p;
     add(p)
    }
   }
  }
  if(title&&(title!==stops[0]?.name||!i))stops.push({name:title,anchor,...(id===LONDON?{index:path.length-1}:{})});
  if(metres)bridges.push({name:title,anchor,span:metres*scale})
 }
 if(id===LONDON){
  const arc=[0];
  for(let j=1;j<=path.length;j++)arc.push(arc[j-1]+distance(path[j-1],path[j%path.length]));
  for(const stop of stops)stop.fraction=arc[stop.index]/arc.at(-1)
 }
 return {id,name,slug,feature,path,project,scale,bridges,stops,banks:0,city:true}
}
const additions={...euroCities,38:newYork};
export const capitals={
 ...Object.fromEntries(Object.entries(additions).map(([id,c])=>[id,build(+id,c.name,c.slug,c.feature,c.line,c.scale)])),
 29:build(LONDON,'London','london','Globe circuit • Parliament Square • Buckingham Palace • Tower courtyards',london,.341),
 30:build(PARIS,'Paris','paris','Champs-Élysées • Le Louvre • Five Seine crossings',paris,.296),
 31:build(POZNAN,'Poznań','poznan','Stary Rynek • Malta • Stadium • Strzeszyn',poznanLine,.366)
};

// A signed side reserves one half of each junction. Karts approaching on
// the blocked side yield before they reach a vehicle or a crossing.
export function junctions(id){
 return capitals[id]?.junctions||[]
}
export function prepareJunctions(data){
 const itinerary=additions[data.id]?additions[data.id].traffic:data.id===POZNAN?poznanTraffic:data.id===LONDON?[
  ['Tooley Street',18,-1,'Taxi'],['Borough Market',-28,1,'Fruit cart'],['Blackfriars',42,-1,'Bus'],
  ['London Eye',-39,1,'Crossing'],['Whitehall',102,-1,'Police'],['Strand',189,1,'Delivery van'],
  ['St Paul’s Cathedral',77,-1,'Crossing'],['Monument',-118,1,'Taxi']
 ]:[
  ['Rond-Point',64,-1],['La Madeleine',84,1],['Avenue de l’Opéra',29,-1],
  ['Pont Neuf',85,1],['Rue Saint-Jacques',91,1],['Quai de Conti',44,-1],
  ['Les Tuileries',116,1],['Les Invalides',-85,-1],['Champ de Mars',25,1],['Avenue Kléber',164,-1]
 ];
 data.junctions=itinerary.map(([name,offset,side,kind],i)=>({
  s:data.stops.find(t=>t.name===name).s+offset,side,police:kind?kind==='Police':i%3===2,kind
 }));
 if(data.id===LONDON){
  const at=name=>data.stops.find(item=>item.name===name).s;
  data.dock=at('Borough Market');
  data.slowZones=[['The Globe','Globe exit',29],['Parliament Square','Parliament exit',27],['West Gate','East Gate',32]]
   .map(([a,b,speed])=>({start:at(a),end:at(b),speed}))
 }
}
// Brake on approach, even under boost. Normal acceleration resumes on exit.
export function londonLimit(s){
 const distance=Math.abs(s-capitals[LONDON].dock);
 let limit=distance<119?Math.sqrt(40**2+70*Math.max(0,distance-31)):Infinity;
 for(const {start,end,speed} of capitals[LONDON].slowZones){
  const gap=Math.max(0,start-s,s-end);
  if(gap<120)limit=Math.min(limit,Math.sqrt(speed*speed+70*gap))
 }
 return limit
}
export function yieldLane(q,id,oldS,ds){
 if(ds<=0)return;
 for(const {s,side,police} of junctions(id)){
  const d=s-q.s;
  if(d< -8||d>8||side*q.x<1.92)continue;
  q.x=side*1.91;q.side=-side*2.05;q.yaw=-side*.07;
  if(oldS<s-7.99&&q.speed>7){
   q.speed*=.49;q.boost=0;q.drag=.91;q.hit=.24;q.shock=.18;q.jolt=-side;
   return police?'marshal':'yield'
  }
 }
}
