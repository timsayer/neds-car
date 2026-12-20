// London riverside and City landmarks. As in london.js, the geometry is
// in local metres before the shared London map projection is applied.
import {group,box,rod,quad,faces,ball,cyl,PI,batch} from './render.js';
import {lettering} from './londonstreet.js';
import {frame} from './track.js';
import {stamp} from './ribbons.js';
const cream=0xfff7de,pale=0xe3ded0,iron=0x18324a,white=0xfdf9ef,stone=0xd3c4ab,
 glass=0x32789c,blue=0x4ca8c3,red=0xd72737,gold=0xffbc28,both=[-1,1];
function panel(g,c,x,y,z,w,h){
 quad(g,c,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z])
}
function facade(p,x,z,yaw=0){
 const g=group(p,x,0,z);g.rotation.y=yaw;return g
}
// HMS Belfast. The banks are raised in the game, so stretch the hull
// down to (-8m) water while preserving a view of the deck from the quays.
function belfast(p){
 const hull=0x789095,green=0x417977,steel=0xa7bac5,deck=0xc5a585;
 const stations=[[-93,6],[-82,9],[-61,10.65],[-37,10.96],[-18,11],[2,11],[21,11],[38,10.8],[61,9.82],[79,6],[94,.21]];
 for(let i=1;i<stations.length;i++){
  const [a,r]=stations[i-1],[b,R]=stations[i];
  quad(p,deck,[-r,3,a],[r,3,a],[R,3,b],[-R,3,b]);
  for(const k of both){
   quad(p,[steel,hull,green,steel,hull][i%5],[r*k,3,a],[R*k,3,b],[R*k*.85,-25,b],[r*k*.85,-25,a]);
   rod(p,pale,[r*k,4.22,a],[R*k,4.22,b],.12,.01,4);
   rod(p,iron,[r*k,3,a],[R*k,3,b],.26,.01,4);
   box(p,iron,r*k,3.6,a,.21,1.31,.21);
   if(i%2)for(let j=0;j<4;j++)ball(p,iron,r*k,1,a+j*2.2,.25,.48,.48,.02,5)
  }
 }
 box(p,hull,0,6,0,17.62,6,92);
 for(const s of both){
  const z=21*s;
  for(let y of [9,13,17,22]){
   if(y>16&&s<0)continue;
   box(p,y===13?green:steel,0,y,z,15,4,20);
   box(p,iron,0,y+1.34,z,15.32,.97,20.3);
   box(p,pale,0,y+2,z,16.42,.52,21.23)
  }
  // Superfiring pairs of triple turrets at bow and stern.
  for(let j=0;j<2;j++){
   const g=facade(p,0,(48+j*16)*s,s<0?PI:0),y=j===0?10:4;
   cyl(g,hull,0,y*.5+1,0,6.24,y,6.2,9);
   box(g,steel,0,y+2.84,0,10.64,5.74,11.9);
   box(g,green,0,y+5.72,0,10.88,.73,12.19);
   for(let k=-1;k<=1;k++)rod(g,iron,[k*3.67,y+3,4],[k*3.67,y+5.1,18.7],.57,.08,7)
  }
  cyl(p,hull,0,16,8*s,4.25,16,4.44,10);
  cyl(p,iron,0,24,8*s,4.53,3,4.63,10);
  for(let k of both){
   ball(p,pale,8.65*k,10,8*s,2.72,1.98,6.22,.06,7);
   box(p,red,8.65*k,10.52,8*s,5.56,.84,9.15);
   const z=33*s;
   for(let j=0;j<7;j++){
    const w=4.5-j*.49,h=12+j*4.7;
    rod(p,steel,[k*w,h,z],[k*(w-.49),h+4.7,z],.49,.03,4);
    rod(p,iron,[k*w,h,z],[-k*(w-.49),h+4.7,z],.29,.02,4)
   }
   box(p,steel,0,42,z,10,.7,5.77);
   box(p,iron,0,45,z,8.4,3.91,1.24);
   rod(p,iron,[0,42,z],[0,13,84*s],.15,.01,4)
  }
 }
 rod(p,iron,[0,42,-33],[0,42,33],.13,.02,4);
 for(let j=-9;j<=9;j++){
  const z=j*3.52;
  faces(p,[red,white,blue,gold][(j+9)%4],[[0,42,z],[0,42,z+3],[0,38,z+1.5]],[0,1,2])
 }
 for(let s of both){
  const g=facade(p,8.91*s,0,s*PI/2);
  lettering(g,'HMS BELFAST',0,6,.21,33.44,5.51,iron,cream)
 }
 p.scale.y*=1.36
}
function national(g){
 const concrete=0xc8bbaa,shadow=0x93867b;
 box(g,concrete,0,14,-10,92,30,38);
 box(g,concrete,-9,33,-12,41,18,36);
 box(g,concrete,27,31,-11,24,15,38);
 for(let i=0;i<3;i++){
  const y=8+i*8,z=22-i*3;
  box(g,iron,0,y-4,z-8,95,8,16);
  for(let j=-9;j<=9;j++){
   panel(g,i%2?glass:blue,j*4.76,y-7,z+.24,4.32,3.92);
   if(j%3===0)box(g,concrete,j*4.76,y-4,z+1,1.86,8,1.94)
  }
  box(g,shadow,0,y-.55,z,101,1.14,9);
  box(g,concrete,0,y+.53,z+.11,101,1.66,9)
 }
 // A stepped brutalist silhouette, towers with ribbed board-marked walls.
 for(let j=-13;j<=13;j++){
  box(g,shadow,-9+j*1.44,33,6.31,.31,17.88,.72)
 }
 lettering(g,'NATIONAL',-9,36,6.92,39,7,iron,white);
 lettering(g,'THEATRE',-9,29.5,6.92,39,6.71,iron,white);
 for(let side of both)for(let j=0;j<3;j++){
  const p=facade(g,47*side,0,side*PI/2);
  box(p,concrete,0,8*j+8,0,48,1.5,7.67);
  panel(p,glass,0,8*j+1,.4,28,5.88)
 }
}
function festival(g){
 const yellow=0xffcd16;
 box(g,pale,0,17,-3,80,35,32);
 box(g,white,0,32,-8,58,15,25);
 for(let s of both){
  const q=facade(g,0,0,s<0?PI:0);
  const wing=facade(g,40.34*s,0,s*PI/2);
  for(let i=-2;i<=2;i++){
   panel(wing,glass,i*6,1,.1,5.66,23);
   box(wing,cream,i*6-2.95,13,.36,.55,25,.68)
  }
  for(const y of [8,16,24])box(wing,pale,0,y,.68,33,.82,1.47);
  box(q,iron,0,14,15,80,27,2);
  for(let i=-8;i<=8;i++)for(let j=0;j<4;j++){
   panel(q,[blue,glass,0x75bace][(j+8+i)%3],i*4.65,1+j*6.37,16.19,4.39,5.8);
   if(!j)box(q,pale,i*4.65,12.36,16.91,.42,24.84,1.46)
  }
  for(const y of [8,24,27])box(q,white,0,y,17.8,84,1.68,4.76);
  for(const k of both)box(q,pale,k*39,14,18,4,29,6.2);
  lettering(q,'ROYAL FESTIVAL HALL',0,32,14.2,58,6.84,cream,iron);
  lettering(q,'SOUTHBANK CENTRE',0,9.84,21.2,66,7.86,yellow,iron);
  for(let i=-3;i<=3;i++)box(q,[red,yellow,0x2094b1][(i+3)%3],i*6.7,4.83,21.4,6.73,1.22,6.9)
 }
}
function leadenhall(g){
 wings(group(g,0,0,-12),30,13,3,8.49,iron);
 const ox=0x903532,green=0x216d60,tan=0xffdf98;
 box(g,0xb65839,0,13.5,-12,60,29,26);
 for(let k of both){
  const f=group(g,20*k,0,1.1);
  box(f,ox,0,13,0,21.48,27,3.5);
  for(let y of [1,8,17,25.65]){
   box(f,tan,0,y,1.97,22,.96,1.16);
   box(f,green,0,y+.91,1.86,22,1.17,1.22)
  }
  for(let j=-1;j<=1;j++)for(let y of [2,10,19]){
   panel(f,gold,j*6.84,y,2.6,5,5.33);
   panel(f,glass,j*6.84,y+.19,2.76,4.59,5.02);
   panel(f,tan,j*6.84,y+.19,2.91,.23,5.11)
  }
  box(f,ox,-10*k,15,2.71,2.52,31,3);
  cyl(f,green,-10*k,34,2.71,2.84,6,.1,7);
  ball(f,gold,-10*k,37,2.71,.77,.87,.77,.25,7);
  box(g,green,k*8.25,10,3.89,1.65,20,1.12);
  box(g,gold,k*8.25,10,4.71,.45,20,.41)
 }
 panel(g,iron,0,0,2,18,26);
 for(let i=0;i<12;i++){
  const a=PI*i/12,b=a+PI/12,v=t=>[9.51*Math.cos(t),18+9.51*Math.sin(t),4.91];
  rod(g,ox,v(a),v(b),1.15,.1,6);rod(g,tan,v(a),[0,18,4.91],.21,.06,4)
 }
 lettering(g,'LEADENHALL MARKET',0,17,5.88,23,4.66,ox,tan);
 cyl(g,gold,0,21.4,5.26,2.46,1,2.46,16).rotation.x=PI/2;
 cyl(g,white,0,21.4,5.88,2.03,.36,2.03,16).rotation.x=PI/2;
 for(let s of both)rod(g,iron,[0,21.4,6.13],[s*1.21,22.43,6.13],.21,.01,4)
}
export function riverLondon(city){
 city.landmark('HMS Belfast',51.50578,-.08130,284,92,belfast);
 city.landmark('National Theatre',51.50696,-.11407,303,46,national);
 city.landmark('Royal Festival Hall',51.50531,-.11688,126,40,festival);
 city.landmark('Leadenhall Market',51.51276,-.08453,313,29,leadenhall);
 city.landmark('Somerset House',51.51148,-.11462,181,79,somerset);
 city.landmark('Middle Temple Hall',51.51199,-.11051,169,48,temple);
 city.landmark('The Savoy',51.51006,-.12094,323,41,savoy);
 city.landmark('St Bride’s',51.51365,-.10592,359,23,bride);
 city.landmark('Leadenhall Building',51.51463,-.08318,178,28,wedge);
 city.landmark('One Blackfriars',51.50784,-.10461,0,34,blackfriars);
 city.landmark('South Bank Carousel',51.50403,-.11808,0,18,p=>carousel(city,p));
 // The mapped district grid is needed before laying out the beds.
 // The nearest road to 20 Fenchurch Street is actually on the return.
 // Open a second sightline from Monument for a full view of its silhouette.
 const tower=city.sights.find(t=>t.name==='20 Fenchurch Street');
 tower.s=city.data.stops.find(o=>o.name==='Walkie Talkie').s
}

// The Embankment is lined with the Inns of Court and Somerset House.
// Both can be seen again from the Strand on the other side of the block.
function wings(g,x,d,floors,h,colour){
 for(const s of both){
  const f=facade(g,s*x,0,s*PI/2);
  for(let i=-2;i<=2;i++)for(let j=0;j<floors;j++){
   const dx=i*d*.37,y=j*h+2,w=d*.21;
   panel(f,cream,dx,y,.18,w+.54,h*.76);
   panel(f,colour,dx,y+.31,.31,w,h*.67);
   panel(f,pale,dx,y+.3,.42,.23,h*.68)
  }
 }
}
function somerset(g){
 wings(g,82,26,3,9.43,iron);
 const limestone=0xe9dbc5;
 box(g,stone,0,15,0,164,31,52);
 for(let side of both){
  const q=facade(g,0,26*side,side<0?PI:0);
  for(let j=-13;j<=13;j++){
   const x=j*5.86;
   for(let y of [2,12,21]){
    panel(q,cream,x,y,.23,3.58,6.72);panel(q,iron,x,y+.35,.41,2.98,6.12);
    panel(q,pale,x,y,.57,.23,6.5);panel(q,pale,x,y+3.1,.59,3,.27)
   }
   if(Math.abs(x)<27||Math.abs(x)>60){
    let a=x+2.76;
    cyl(q,cream,a,20,1.6,.96,19,.76,7);
    for(let y of [11,28.8])box(q,cream,a,y,1.6,2.47,.91,2.43)
   }
  }
  for(let y of [1,10,29,31])box(q,y<10?stone:cream,0,y,1.6,165,1,3.8);
  for(let j=-2;j<=2;j++){
   panel(q,iron,j*7.65,0,3,6.48,6.31);
   cyl(q,iron,j*7.65,6.34,3,3.25,.38,3.25,14).rotation.x=PI/2
  }
  for(let k of [-1,0,1]){
   const x=k*68,w=k?28:55;
   faces(q,cream,[[x-w/2,31,3.8],[x+w/2,31,3.8],[x,39,3.8]],[0,1,2]);
   for(let k of both)rod(q,stone,[x+k*w/2,31,4],[x,39,4],.86,.06,5)
  }
 }
 box(g,iron,0,31,0,158,1.79,46);
 cyl(g,cream,0,38,0,12.7,16,12.7,14);
 for(let i=0;i<14;i++){
  const q=facade(g,0,0,i*PI/7);
  panel(q,glass,0,36,12.61,3.74,8)
 }
 ball(g,0x577f7b,0,45.7,0,13.76,10.87,13.76,.28,14);
 cyl(g,cream,0,57,0,2.76,6,2.43,8);cyl(g,gold,0,62.4,0,3,5,.18,9)
}
function temple(g){
 wings(g,52,12.5,3,6.72,glass);
 const brick=0x95432f;
 box(g,brick,0,11,0,104,23,25);
 for(let s of both){
  const q=facade(g,0,12.6*s,s<0?PI:0);
  box(q,iron,0,27,-6.31,106,.7,16.7).rotation.x=.66;
  for(let j=-7;j<=7;j++){
   let x=j*6.83;
   if(j%3===0)box(q,brick,x,27,-9,2.35,15,3.31);
   panel(q,stone,x,3,.1,4.86,15);
   for(let a=-1;a<=1;a++)panel(q,glass,x+1.39*a,3.6,.2,1.09,13.79);
   for(let y of [6,12,15])panel(q,cream,x,y,.32,4.86,.34)
  }
  for(let j of [-7,-3,3,7]){
   const x=j*6.83;
   box(q,brick,x,13,1.8,7.42,26,5.71);
   for(let y of [5,14])panel(q,glass,x,y,4.88,5.32,6.64);
   faces(q,brick,[[x-4.27,26,4.71],[x+4.27,26,4.71],[x,34,4.71]],[0,1,2]);
   for(let s of both)rod(q,pale,[x+s*4.27,26,4.81],[x,34,4.81],.46,.03,4)
  }
  box(q,brick,0,13,1,22,26,6);
  for(let j of both){
   cyl(q,brick,j*10,14,2.9,3.62,28,3.62,7);
   cyl(q,iron,j*10,34,2.9,4.22,13,.1,7);
   ball(q,gold,j*10,40.48,2.9,.84,.84,.84,.1,5)
  }
  panel(q,iron,0,0,4.18,9,11);
  lettering(q,'MIDDLE TEMPLE',0,14.3,4.31,16.64,3.62,iron,cream)
 }
}
function savoy(g){
 wings(g,39.5,16,6,6.72,glass);
 const emerald=0x156556;
 box(g,stone,0,22,0,79,45,32);
 for(let s of both){
  const q=facade(g,0,s*16,s<0?PI:0);
  for(let j=-7;j<=7;j++){
   const x=j*5.29;
   for(let y=3;y<40;y+=6.62){
    panel(q,pale,x,y,.16,3.85,5.17);
    panel(q,(j*7+Math.floor(y))%9?glass:gold,x,y+.33,.32,3.12,4.33)
   }
   if(j%3===0)box(q,cream,x+2.57,25,.53,.71,38,1.53)
  }
  for(let y of [1,8,35,42])box(q,cream,0,y,.55,80,1,2.23);
  box(q,emerald,0,12,2,21.7,24,4);
  for(let y of [2,8,13,18])box(q,gold,0,y,4,20,.45,.53);
  box(q,emerald,0,10,6.77,36,3,11.34);
  lettering(q,'THE SAVOY',0,10.22,12.62,34,5.77,emerald,gold);
  for(let k of both)for(let j=0;j<3;j++){
   cyl(q,gold,k*(10+j*1.04),10,10,.41,24-j*4,.37,6);
   ball(q,white,k*(10+j*1.04),22-j*2,10,1.26,1.48,1.26,.13,7)
  }
 }
}
function bride(g){
 box(g,stone,0,11,0,43,23,23);
 box(g,iron,0,22,0,45,1.51,25);
 for(let k of both){
  const q=facade(g,0,k*11.6,k<0?PI:0);
  for(let j=-3;j<=3;j++){
   panel(q,cream,j*6,3,.14,4.51,14);
   panel(q,glass,j*6,3.52,.28,3.81,13);
   panel(q,cream,j*6,3.52,.41,.33,13);
   panel(q,cream,j*6,10,.44,4,.31)
  }
 }
 const tower=group(g,-18,0,0);tower.scale.setScalar(1.25);
 box(tower,cream,0,15,0,12,31,12);
 for(let j=0;j<4;j++){
  const q=facade(tower,0,0,j*PI/2);
  panel(q,iron,0,20,6.16,5.52,8)
 }
 for(let j=0;j<4;j++){
  const y=31+j*7.91,r=6-j;
  cyl(tower,iron,0,y+4,0,r*.73,8,r*.73,8);
  cyl(tower,pale,0,y,0,r*1.29,1.6,r*1.23,8);
  for(let i=0;i<8;i++)cyl(tower,white,Math.sin(i*PI/4)*r*.84,y+4,Math.cos(i*PI/4)*r*.84,.61,8,.53,6)
 }
 cyl(tower,cream,0,68,0,3.7,13,.5,8);
 ball(tower,gold,0,75,0,1.03,1.35,1.03,.29,8);cyl(tower,gold,0,77,0,.27,4,.19,5)
}
function wedge(g){
 // 122 Leadenhall Street. Cross-braced glass leans away from St Paul's.
 const at=(x,t)=>[x,222*t,25-44*t];
 for(let j=0;j<7;j++){
  let a=j/7,b=(j+1)/7;
  quad(g,j%2?0x629ab5:0x75bace,at(-25,a),at(25,a),at(25,b),at(-25,b));
  for(let k of both){
   quad(g,j%2?glass:0x557c98,[k*25,a*222,-25],at(k*25,a),at(k*25,b),[k*25,b*222,-25]);
   rod(g,pale,at(k*25,a),at(-k*25,b),.89,.23,6);
   rod(g,stone,at(k*25,a),[k*25,b*222,-25],.74,.2,5)
  }
  rod(g,iron,at(-25,a),at(25,a),1,.19,5);
  for(let i=-2;i<=2;i++)rod(g,iron,at(i*8.3,a),at(i*8.3,b),.26,.2,5)
 }
 box(g,iron,0,111,-25,50,222,1);
 for(let i=-3;i<=3;i++)box(g,i%2?0xb2c9d0:glass,i*6.89,111,-26,4.75,222,2)
}

function blackfriars(g){
 // The asymmetrical curved glass vase of One Blackfriars.
 function at(i,j){
  const t=j/19,a=i*PI/10,w=19+14*Math.sin(2.31*t);
  return [w*Math.sin(a)+9*Math.sin(2*t),164*t,(w-5)*Math.cos(a)]
 }
 for(let j=0;j<19;j++)for(let i=0;i<20;i++){
  quad(g,[0x457893,0x629bb6,0x81b9cd,0x6cacc1][i%4],at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)).gloss=.23;
  quad(g,iron,at(i,j),at(i+1,j),at(i+1,j+.12),at(i,j+.12))
 }
 ball(g,0xb4e0e5,8,164,0,29,2.11,24,.19,18)
}
function carousel(city,g){
 const ring=group(g),n=14;
 cyl(ring,red,0,1.74,0,16,3.5,16,28);
 cyl(ring,gold,0,3.66,0,16.34,.66,16.34,28);
 cyl(ring,0x2f9589,0,10,0,6.3,14,6.3,14);
 cyl(ring,red,0,17,0,16.43,4,16.43,28);
 for(let y of [15,19])cyl(ring,gold,0,y,0,16.65,.48,16.65,28);
 for(let j=0;j<n;j++){
  const a=j*PI*2/n,b=(j+1)*PI*2/n,q=facade(ring,0,0,a);
  faces(ring,j%2?red:cream,[[16.8*Math.sin(a),19,16.8*Math.cos(a)],[16.8*Math.sin(b),19,16.8*Math.cos(b)],[0,26,0]],[0,1,2]);
  ball(q,cream,0,17,16.42,1.44,1.44,.47,.09,6);
  cyl(q,gold,0,9.5,12,.21,13,.21,6);
  const body=group(q,0,7+j%3,12);
  const paint=[cream,0xff9246,0xe8cfa7,white][j%4];
  ball(body,paint,0,0,0,2,.9,.77,.03,6);
  box(body,blue,0,.54,0,1.59,.53,1.53);
  rod(body,paint,[1.26,0,0],[1.56,1.45,0],.68,.02,5);
  ball(body,paint,2.14,1.46,0,1.11,.65,.64,.03,6);
  for(let k of both)rod(body,paint,[1.22*k,0,0],[1.95*k,-1.71,0],.38,.04,5)
 }
 cyl(ring,gold,0,27.5,0,.16,5,.16,5);
 faces(ring,red,[[0,30,0],[4.47,28.55,0],[0,27.34,0]],[0,1,2]);
 batch(ring);ring.moving=true;
 city.animate(g,t=>{ring.rotation.y=t*.716})
}
// Low planted borders, trees in square beds and striped river railings.
// Keep the cones of sight to the glass towers and theatre clear at eye level.
export function promenades(city){
 const marks=Object.fromEntries(city.data.stops.map(o=>[o.name,o.s]));
 const bed=group(null);
 box(bed,stone,0,-.06,0,8,.26,15.77);
 box(bed,0x8ca94a,0,.081,0,7.33,.11,15.18);
 box(bed,0x48713d,0,.47,4.64,7.25,.93,2);
 for(let i=0;i<9;i++)ball(bed,i%2?gold:red,i*.78-3.12,1.1,4.64,.57,.39,.62,.02,5);
 batch(bed);
 const tree=group(null);
 cyl(tree,0x5f3827,0,1.51,0,.28,3.41,.19,6);
 ball(tree,0x447541,0,3.42,0,2,2.11,1.97,.03,7);
 ball(tree,0x80ad45,0,5,0,1.66,1.65,1.67,.03,7);batch(tree);
 for(const [start,end] of [['Tooley Street','The Globe'],['Upper Thames Street','Waterloo Bridge'],['National Theatre','Big Ben'],['Trafalgar Square','Royal Courts'],['St Bride’s','Tower of London']]){
  for(let i=0,s=marks[start];s<marks[end];i++,s+=17.41){
   if(city.bridgeAt(s,15))continue;
   const f=frame(s);
   for(let k of both){
    const pos=f.at(22*k);
    if(!city.free(pos,8)||city.wet(pos,9)||city.mappedScenery?.occupies(pos,8))continue;
    stamp(city.root,bed,pos,f.yaw,1,207);
    if(i%4===1)stamp(city.root,tree,pos,0,1,195)
   }
  }
 }
}
