// Coordinates are [east, north, altitude]. A flat start leads into each climb.
export const tours=[
 {name:'Alpine Blue',feature:'Marina • ridge climb • banked descent',accent:0x08cfc3,banks:4.6,
 path:[[0,0],[0,44],[18,83,2],[64,110,7],[102,93,12],[125,49,19],[172,42,25],[197,82,31],[239,102,33],[280,71,28],[277,16,18],[234,-14,15],[186,-19,11],[154,-59,6],[112,-90,3],[56,-88],[10,-64],[0,-32]]},
 {name:'Copper Canyon',feature:'Rock arches • switchbacks • high viaduct',accent:0xff5c28,banks:6.8,
 path:[[0,0],[0,51],[-27,98,6],[-11,142,11],[49,151,15],[81,115,21],[62,67,25],[88,24,30],[145,33,29],[166,91,24],[209,119,16],[258,92,10],[247,43,5],[201,0,3],[212,-58,1],[160,-89,3],[100,-49,6],[51,-68,4],[9,-58],[0,-28]]},
 {name:'Tidal Run',feature:'Surf • rainforest • ford shallower on the left',accent:0xff9e18,banks:3.1,ford:.562,
 path:[[0,0],[0,56],[32,86,2],[78,75,7],[109,112,10],[160,130,9],[192,104,4],[183,59,2],[221,29],[252,-8],[226,-53],[168,-56],[119,-86,3],[87,-51,6],[44,-52,3],[6,-40],[0,-22]]},
 {name:'Sakura Heights',feature:'Lanterns • temple gates • blossom groves',accent:0xe93973,banks:5,
 path:[[0,0],[0,53],[39,88,5],[98,83,12],[141,126,18],[198,142,23],[227,93,25],[188,57,19],[126,59,14],[107,19,10],[154,-4,7],[216,-13,4],[242,-64,2],[204,-99,4],[126,-82,7],[68,-104,6],[12,-73,1],[0,-33]]},
 {name:'Polar Pass',feature:'Ice spires • glacial hairpin • meltwater on the left',accent:0x588aff,banks:6,ford:.84,
 path:[[0,0],[0,48],[-29,93,8],[-11,147,16],[52,165,26],[113,125,34],[165,155,39],[226,134,35],[224,78,28],[171,41,23],[193,-10,16],[153,-49,10],[120,-13,7],[92,37,3],[53,18],[65,-37],[36,-77],[-1,-55],[0,-25]]}
];
export const classics=[{name:'Sunny',feature:'Meadows and windmills'},{name:'Halloween',feature:'Storms, monsters and graveyards'}];
export const courses=tours.concat(classics);
export const trackId=(track,night)=>Number.isInteger(track)&&courses[track]?track:night?6:5;
export const lapsAllowed=[1,3,5,10];
export const points=[12,9,7,5,4,3,2,1];
export const nick=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9_-]/g,'').slice(0,12);
export const features=[
 ['Driver','Leo','Pip','Gigi','Mochi','Koa','Blaze','Luna','Sky','Rocket','Otto','Bramble','Poppy','Tusk','Dune','Ava','Remy','Kai','Nova','Arlo','Zoe'],
 ['Body','Sprint','Rally','Arrow'],['Paint','Chilli','Ocean','Mint','Sun','Orchid','Rose','Ice','Midnight','Gold','Plasma'],
 ['Stripe','Vanilla','Carbon','Cyan','Lemon','Cherry'],['Wheels','Six spoke','Star','Turbine'],
 ['Rims','Chrome','Ink','Gold','Neon'],['Tyres','Slick','Whitewall','Trail'],['Wing','Sport','Double','Low'],
 ['Lamps','Warm','Cool','Pink'],['Suit','Navy','Red','Jade','Pink','Grape'],['Scarf','Scarlet','Sky','Gold','Off'],
 ['Number',...Array.from({length:10},(_,i)=>String(i))]
];
export const paint=[0xf32822,0x1779ef,0x00c39b,0xffad06,0x8241f6,0xff3882,0xe8f8ff,0x19243f,0xffbd32,0x41ffea];
export const standard=[0,0,0,0,0,0,0,0,0,0,0,8];
export const trimDesign=d=>features.map((f,i)=>Number.isInteger(d?.[i])&&d[i]>=0&&d[i]<f.length-1?d[i]:standard[i]);
