// Original spline controls in plan view (east, north, relief). The simulation
// rescales each circuit to the race distance. These follow the GP circuit
// and Goodwood Motor Circuit in racing order, with slightly eased chicanes.
export const silverstonePath=[
 // Hamilton Straight, Abbey, Farm
 [0,0,0],[152,-31,0],[264,-55,1],[314,-71,1],[350,-103,2],[363,-147,2],
 [377,-202,2],[418,-266,1],[471,-314,0],[555,-374,0],
 // Village, the Loop, Aintree
 [599,-403,-1],[639,-434,-1],[642,-458,-1],[619,-478,-1],[552,-494,-1],
 [461,-512,-2],[428,-521,-2],[420,-544,-2],[436,-563,-2],[510,-570,-2],
 [578,-584,-1],[637,-583,-1],[685,-563,0],[797,-496,0],
 // Wellington, Brooklands, Luffield, Woodcote
 [1044,-339,1],[1183,-253,2],[1240,-214,2],[1255,-189,2],[1249,-162,2],
 [1190,-83,3],[1166,-41,3],[1165,-12,3],[1185,7,3],[1220,8,3],[1258,-10,3],
 [1303,-50,2],[1342,-108,2],[1368,-164,1],[1401,-283,0],
 // National pit straight, Copse
 [1469,-529,-1],[1501,-638,-1],[1504,-685,-1],[1486,-719,-1],[1451,-735,-1],[1377,-741,-1],
 // Maggotts, Becketts, Chapel
 [1127,-753,0],[994,-760,1],[927,-770,1],[869,-770,1],[817,-750,2],
 [765,-729,2],[711,-730,2],[658,-748,2],[614,-781,2],[575,-796,2],
 [533,-778,1],[507,-741,1],[479,-690,0],[449,-660,0],[398,-637,-1],
 // Hangar Straight, Stowe
 [143,-525,-2],[-112,-413,-2],[-241,-355,-1],[-283,-329,0],[-307,-291,0],
 [-310,-250,0],[-290,-207,1],[-253,-176,1],[-190,-135,1],
 // Vale and Club
 [-155,-107,0],[-139,-88,0],[-142,-65,0],[-168,-39,0],[-174,-19,0],
 [-160,3,0],[-124,16,0],[-78,14,0]
];

export const goodwoodPath=[
 // Start line on the north side of the grass airfield, Madgwick double right
 [0,0,0],[122,23,0],[244,46,1],[319,58,1],[396,51,1],[455,20,2],
 [497,-27,2],[522,-93,2],[562,-188,3],
 // Fordwater, St Mary's and the run down to Lavant
 [617,-295,3],[670,-379,2],[699,-449,1],[702,-511,0],[692,-593,-1],
 [665,-638,-1],[617,-674,-2],[577,-709,-2],[560,-750,-2],[552,-810,-2],
 [531,-863,-2],[487,-928,-2],[459,-976,-2],[431,-1030,-2],[393,-1075,-2],
 // Lavant double right, long sweeping Lavant Straight
 [341,-1101,-2],[293,-1100,-2],[255,-1072,-2],[221,-1029,-2],
 [181,-991,-2],[122,-940,-1],[-16,-825,-1],[-150,-718,0],[-286,-608,0],
 [-394,-502,0],[-494,-388,1],[-565,-303,1],
 // Woodcote, chicane
 [-606,-236,1],[-609,-188,1],[-590,-141,1],[-550,-111,1],[-477,-85,1],
 [-403,-65,0],[-302,-47,0],[-243,-33,0],[-221,-34,0],[-201,-47,0],
 [-178,-48,0],[-145,-32,0],[-108,-21,0]
];

export const SILVERSTONE=10,GOODWOOD=11;
export const ukCourses={
 [SILVERSTONE]:{name:'Silverstone',feature:'British Grand Prix • Maggotts and Becketts • Hangar Straight',path:silverstonePath,banks:4.2,length:5891,theme:'silverstone'},
 [GOODWOOD]:{name:'Goodwood',feature:'Goodwood House • Lavant • fast historic airfield circuit',path:goodwoodPath,banks:3.2,length:3800,theme:'goodwood'}
};
