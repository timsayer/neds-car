// Distances and grades compressed for arcade play. Each numbered waypoint
// gets its own level section of road. Bearings describe the bends between them.
// https://www.visitcalifornia.com/road-trips/highway-one-los-angeles-to-bay-area/
// https://www.visitcalifornia.com/now/road-trip-highway-1-santa-cruz-to-big-sur/
// https://www.visitcalifornia.com/experience/bixby-bridge/
// https://www.nzta.govt.nz/assets/projects/sh94-milford-road/docs/queenstown-to-milford-travel-time.pdf
// https://www.fiordland.org.nz/visit/milford-road/
// https://www.doc.govt.nz/milfordroad/
// https://thekingstonflyer.nz/contact-and-visit-info/
export const pacificRoutes=[
 [39,'Pacific Coast Highway','pacific-coast','San Francisco to Santa Monica • Big Sur • 3 min',7200,
  [0,-9,-15,-13,-10,14,-3,8,-10,-13,-14,-15,0,-14,-11,-14,-16],
  [0,9,-13,13,-20,7,-16,20,-9,15,-12,13,-17,6,-14,8,0],[
   [0,'San Francisco','coast'],
   [1/16,'Pigeon Point','coast'],
   [2/16,'Santa Cruz','city'],
   [3/16,'Monterey','city'],
   [4/16,'Carmel','coast'],
   [5/16,'Bixby Creek Bridge','coast'],
   [6/16,'Big Sur','forest'],
   [7/16,'McWay Falls','coast'],
   [8/16,'Piedras Blancas','coast'],
   [9/16,'San Simeon','coast'],
   [10/16,'Morro Bay','coast'],
   [11/16,'Pismo Beach','city'],
   [12/16,'Santa Ynez Valley','farm'],
   [13/16,'Santa Barbara','city'],
   [14/16,'Ventura','coast'],
   [15/16,'Malibu','coast'],
   [1,'Santa Monica','city']
 ]],
 [40,'South Island','south-island','Queenstown to Milford Sound • Fiordland • 3 min',7360,
  [0,23,0,9,4,13,2,7,21,23,31,37,54,80,46,15,-8],
  [0,14,-12,19,6,-16,11,-15,18,-6,18,-17,15,-10,18,-16,0],[
   [0,'Queenstown','city'],
   [1/16,'Devil’s Staircase','coast'],
   [2/16,'Kingston','coast'],
   [3/16,'Garston','farm'],
   [4/16,'Five Rivers','farm'],
   [5/16,'Mossburn','farm'],
   [6/16,'Te Anau','city'],
   [7/16,'Te Anau Downs','coast'],
   [8/16,'Eglinton Valley','farm'],
   [9/16,'Mirror Lakes','forest'],
   [10/16,'Knobs Flat','forest'],
   [11/16,'Lake Gunn','forest'],
   [12/16,'The Divide','forest'],
   [13/16,'Homer Tunnel','snow'],
   [14/16,'Cleddau Valley','forest'],
   [15/16,'The Chasm','forest'],
   [1,'Milford Sound','coast']
 ]]
];
