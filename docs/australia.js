// Compact, hand-built Great Ocean Road adaptation. The first half runs west
// along the coast; the second half returns on the opposite carriageway.
export const GREAT_OCEAN=12;
export const greatOceanPath=[
 [0,0,0],[110,-20,0],[230,-75,1],[350,-155,2],[465,-270,3],[560,-390,3],
 [635,-515,4],[720,-650,5],[805,-790,6],[900,-925,7],[1015,-1010,8],
 [1135,-1040,8],[1250,-1010,7],[1365,-930,6],[1470,-820,5],[1555,-690,4],
 [1615,-550,3],[1650,-400,2],[1630,-245,1],[1570,-125,1],[1490,-60,0],
 [1400,-20,0],[1300,8,0],[1200,35,0],
 // Roundabout/checkpoint at the far end.
 [1110,50,0],[1020,25,0],[960,-25,0],[950,-95,0],[990,-150,0],
 // Return leg, offset beside the outward route: opposing traffic is visible.
 [1070,-175,0],[1180,-145,0],[1300,-110,0],[1420,-105,0],[1535,-155,1],
 [1635,-245,2],[1705,-365,3],[1735,-500,4],[1710,-645,5],[1645,-790,6],
 [1550,-915,7],[1435,-1010,8],[1310,-1070,9],[1180,-1085,9],[1050,-1050,8],
 [930,-980,7],[820,-875,6],[730,-760,5],[645,-635,4],[570,-505,3],
 [510,-370,2],[470,-235,1],[430,-125,0],[345,-60,0],[230,-30,0],[110,-15,0]
];
export const greatOcean={name:'Great Ocean Road',feature:'Australia • Twelve Apostles coast • out-and-back checkpoint • glass-road crossing',path:greatOceanPath,length:7800,banks:4.8,theme:'greatOcean',glass:[3900,3970]};
