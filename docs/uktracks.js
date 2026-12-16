// Hand-built centreline approximations based on the published circuit layouts.
// The road and scenery are original game geometry.
export const silverstonePath=[
 [0,0,0],[75,20,0],[160,72,1],[235,145,2],[260,225,2],[220,285,2],
 [125,315,1],[30,300,1],[-30,250,1],[-40,175,1],[-5,110,0],[80,78,0],
 [190,92,1],[305,150,2],[410,205,3],[520,212,4],[620,180,4],[695,115,3],
 [720,25,2],[690,-55,1],[630,-120,0],[548,-150,0],[465,-128,0],[410,-70,0],
 [385,10,0],[415,92,1],[500,145,2],[600,154,3],[700,115,3],[770,45,2],
 [805,-45,1],[790,-140,0],[740,-215,-1],[660,-260,-1],[570,-260,-1],[485,-225,0],
 [430,-165,0],[400,-90,0],[370,-18,0],[305,18,0],[225,3,0],[150,-35,0],[75,-28,0]
];

export const goodwoodPath=[
 [0,0,0],[85,5,0],[165,42,1],[235,105,2],[260,180,3],[230,245,3],
 [160,285,2],[75,278,1],[8,235,1],[-28,170,0],[-12,105,0],[45,65,0],
 [120,70,1],[184,115,2],[210,180,2],[188,245,2],[130,285,2],[58,300,1],
 [-20,275,0],[-88,230,0],[-128,170,0],[-120,102,0],[-70,55,0],[-8,38,0],
 [55,52,0],[105,28,0],[122,-32,0],[105,-94,-1],[48,-130,-1],[-20,-116,0],
 [-55,-70,0],[-45,-12,0]
];

export const SILVERSTONE=10,GOODWOOD=11;
export const ukCourses={
 [SILVERSTONE]:{name:'Silverstone',feature:'British Grand Prix • Maggotts and Becketts • Hangar Straight',path:silverstonePath,banks:4.2,length:5891,theme:'silverstone'},
 [GOODWOOD]:{name:'Goodwood',feature:'Goodwood House • Lavant • fast historic airfield circuit',path:goodwoodPath,banks:3.2,length:3800,theme:'goodwood'}
};
