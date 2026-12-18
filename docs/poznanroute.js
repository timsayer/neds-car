// A closed kart course. The centre and neighbourhood have more room for
// corners and houses. Compress the much longer connecting avenues instead.
// Apply the same invertible projection to the scenery and the driver's line.
function axis(origin,k,segments){
 let distance=0,prev=0;
 const stops=segments.map(([end,scale])=>{
  const start=prev,base=distance;distance+=(end-start)*k*scale;prev=end;
  return {start,end,base,scale:k*scale,distance}
 });
 const abs=v=>{const p=stops.find(s=>v<=s.end)||stops.at(-1);return p.base+(v-p.start)*p.scale};
 const centre=abs(origin);
 return {to:v=>abs(v)-centre,from:x=>{
  const d=x+centre,p=stops.find(s=>d<=s.distance)||stops.at(-1);
  return p.start+(d-p.base)/p.scale
 }}
}
// Keep the original sequence of survey points. Give the Old Market Square,
// river crossings and the two local blocks space for their detailed models.
// Shorten the long approaches to Malta, the brewery and stadium the most.
const lat=axis(52.40803,111195,[
 [52.396,.066],[52.406,.132],[52.4118,.372],[52.451,.083],
 [52.4535,.285],[52.4566,.58],[52.458,.411],[53,.1]
]);
const lon=axis(16.9275,111320*Math.cos(52.41*Math.PI/180),[
 [16.862,.083],[16.86336,.242],[16.8667,.57],[16.869,.334],
 [16.907,.064],[16.9305,.183],[16.953,.366],[18,.079]
]);
export const projectPoznan=(a,b)=>[lon.to(b),lat.to(a)];
export const geographic=p=>[lat.from(-p.z),lon.from(p.x)];
export const poznanLine=[
 [52.40803,16.9275,'Plac Wolności'],[52.40797,16.92937],[52.40761,16.93115,'Paderewskiego'],
 [52.40737,16.93238],[52.40735,16.93327,'Stary Rynek'],[52.40740,16.93489],
 [52.40890,16.93482,'Ratusz'],[52.40898,16.93606],[52.40892,16.93851,'Wielka'],
 [52.40982,16.93855],[52.41136,16.93898,'Garbary'],[52.41127,16.94114],
 [52.41106,16.94353,'Most Bolesława Chrobrego',123],[52.41094,16.94605],
 [52.41087,16.94779,'Ostrów Tumski'],[52.41069,16.94994],
 [52.41049,16.95119,'Most Mieszka I',72],[52.41018,16.95376],[52.40974,16.9549,'Śródka'],
 [52.40894,16.95476],[52.40801,16.9542],[52.40733,16.95588,'Maltanka'],
 [52.40677,16.95836],[52.40661,16.96456],[52.40644,16.97138,'Jezioro Maltańskie'],
 [52.40617,16.97982],[52.40592,16.98574],[52.40534,16.98946,'Tor regatowy'],
 [52.40352,16.9919],[52.40182,16.99109],[52.39982,16.98909,'Malta Ski'],
 [52.39644,16.98634],[52.3937,16.98653,'Chartowo'],[52.38973,16.98885],
 [52.38659,16.99055],[52.38472,16.9919,'Browar Lech'],[52.38257,16.99304],
 [52.38155,16.99135],[52.38259,16.98527],[52.38554,16.97603,'Żegrze'],
 [52.3884,16.97097],[52.391,16.96528],[52.39384,16.95755,'Bolesława Krzywoustego'],
 [52.39553,16.9529],[52.39631,16.95007,'Rondo Rataje'],[52.39693,16.94792],
 [52.39761,16.94356],[52.39810,16.94058,'Most Królowej Jadwigi',153],
 [52.39861,16.93755],[52.39928,16.93363,'Królowej Jadwigi'],[52.39997,16.92995],
 [52.40003,16.9276,'Stary Browar'],[52.40025,16.92379],[52.40024,16.92079],
 [52.40088,16.92000],[52.40357,16.92006,'Aleje Niepodległości'],[52.4061,16.91999],
 [52.40744,16.92004,'Zamek Cesarski'],[52.40729,16.9172],[52.40708,16.91519],
 [52.40697,16.91276,'Most Uniwersytecki'],[52.40680,16.91025,'Bałtyk'],[52.40615,16.9099],
 [52.40483,16.9100,'Targi Poznańskie'],[52.40302,16.91033],[52.40176,16.91063],
 [52.40132,16.90908,'Most Dworcowy'],[52.40123,16.90430],[52.40285,16.90385],
 [52.40469,16.90346,'Śniadeckich'],[52.40379,16.89917],[52.40221,16.89194,'Grunwaldzka'],
 [52.40049,16.88373],[52.39959,16.87942,'Rondo Jeziorańskiego'],[52.39709,16.86919],
 [52.39404,16.86268],[52.39434,16.86124],[52.39529,16.86087],
 [52.39754,16.86157,'Stadion Poznań'],[52.40117,16.86196],[52.40535,16.86266,'Bułgarska'],
 [52.40863,16.86335],[52.41196,16.86498,'Marcelin'],[52.41672,16.86665,'Polska'],
 [52.41895,16.86716],[52.42007,16.86617],[52.42126,16.86349,'Ogrody'],
 [52.42295,16.86121],[52.42460,16.86239],[52.42784,16.86453,'Wola'],
 [52.43058,16.86646],[52.43326,16.86931,'Las Golęciński'],[52.43579,16.87377],
 [52.43856,16.87355],[52.44068,16.87189,'Koszalińska'],[52.44328,16.87192],
 [52.44565,16.87312,'Św. Ojca Pio'],[52.44712,16.87139],[52.44983,16.86816,'Strzeszyn'],
 [52.45150,16.86655],[52.45309,16.86493,'Literacka'],[52.45410,16.86336],
 [52.45488,16.86461,'Nowy Strzeszyn'],[52.45555,16.86573],[52.45610,16.86661,'Plac Bystrzyckiego'],
 [52.45512,16.86822],[52.45475,16.86883,'Jastruna'],[52.45333,16.86923,'Park Alberta Camusa'],
 [52.45208,16.87013],[52.45053,16.87222],[52.44923,16.87554,'Podolany'],
 [52.44612,16.87917],[52.44322,16.88221],[52.44085,16.88506,'Strzeszyńska'],
 [52.43779,16.88538],[52.43537,16.88544],[52.43339,16.88417,'Golęcin'],
 [52.43128,16.88297],[52.42829,16.88359],[52.42567,16.88525,'Rusałka'],
 [52.42224,16.88802],[52.41929,16.89036,'Sołacz'],[52.41623,16.89312],
 [52.41479,16.89439,'Jeżyce'],[52.4141,16.90068],[52.41362,16.90481,'Poznańska'],
 [52.41303,16.90918],[52.41233,16.91286,'Most Teatralny'],[52.41183,16.91478],
 [52.41115,16.91510],[52.40926,16.91505],[52.40887,16.91636,'Teatr Wielki'],
 [52.40886,16.91883],[52.40873,16.92005],[52.40869,16.92233,'Fredry'],
 [52.40844,16.92467],[52.40813,16.92552]
];
export const poznanTraffic=[
 ['Garbary',-34,1],['Śródka',81,-1],['Tor regatowy',-41,1],
 ['Browar Lech',-96,-1],['Żegrze',3,1],['Rondo Rataje',-38,-1],
 ['Stary Browar',-41,1],['Most Uniwersytecki',-28,-1],['Śniadeckich',72,1],
 ['Rondo Jeziorańskiego',10,-1],['Bułgarska',67,1],['Polska',41,-1],
 ['Koszalińska',-42,1],['Podolany',40,-1],['Jeżyce',-16,1],['Most Teatralny',20,-1]
];
