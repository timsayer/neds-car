// A pair of high bridges connect the rooftops on either side of the harbour.
// Distances for the villains are fractions of the closed centreline, in travel order.
export const jesse={
 name:'Jesse’s Web City',feature:'Spidey, Spin & Ghost-Spider • 8 villains • collect blue shields',banks:5.4,
 path:[
  [0,0,0],[0,60,0],[17,107,4],[66,132,12],[121,143,21],[161,176,28],
  [175,230,30],[175,297,23],[175,365,19],[175,431,23],[156,483,33],
  [115,514,43],[99,562,49],[128,609,53],[192,620,51],[255,589,40],
  [315,567,30],[375,583,22],[435,581,14],[481,542,9],[489,488,8],
  [464,439,12],[451,388,18],[451,315,24],[451,245,20],[471,180,12],
  [491,126,8],[480,77,7],[431,50,11],[368,53,21],[309,71,31],
  [259,54,32],[225,4,24],[203,-52,14],[159,-90,6],[91,-101,1],
  [35,-86,0],[7,-49,0]
 ]
};
// The renderer, solo game and online race simulate the same swept path.
export const webX=(h,i,t=0)=>h.x+(h.x===0?1.38:1.03)*Math.sin(t*(1.35+i*.11)+i*2.3);
export const assistX=h=>h.x<0?3:-3;
export const assistLead=62;
export const assistY=t=>1.64+.2*Math.sin(3.25*t);
export const assistBit=i=>1<<(i+8);
export const webHazards=[
 {name:'Black Cat',u:.058,x:2.95,radius:2.15},
 {name:'Green Goblin',u:.16,x:-2.95,radius:2.15},
 {name:'Rhino',u:.32,x:2.95,radius:2.15},
 {name:'Electro',u:.47,x:0,radius:2.15},
 {name:'Lizard',u:.56,x:2.95,radius:2.15},
 {name:'Doc Ock',u:.66,x:-2.95,radius:2.15},
 {name:'Sandman',u:.84,x:2.95,radius:2.15},
 {name:'Zola',u:.94,x:-2.95,radius:2.15}
];
