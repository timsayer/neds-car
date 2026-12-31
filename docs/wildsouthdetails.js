// Distinctive roadside details, principally on the two Kerry peninsulas.
// https://www.discoverireland.ie/kerry/blennerville-windmill
// https://www.discoverireland.ie/kerry/gallarus-oratory
// https://www.discoverireland.ie/kerry/cahergall-stone-fort
// https://www.discoverireland.ie/cork/allihies-copper-mine-museum
// https://www.discoverireland.ie/cork/garinish-island
import {group,box,cyl,ball,rod,faces,PI,TAU} from './render.js';
import {seeded} from './ribbons.js';
import {cottage,reef} from './wildsouthcoast.js';
import {keep} from './wildsouthvillages.js';
const both=[-1,1],wall=0xa89986,ash=0x736765,white=0xfff9e8,cream=0xf7db98,iron=0x233349,
 red=0xb83033,slate=0x49495d,blue=0x2467a1,gold=0xfbbb28,moss=0x7f9938;
const {sin,cos}=Math;
export function burren(g){
 const rng=seeded(855);
 for(let i=-2;i<4;i++)for(let j=-4;j<=4;j++){
  const x=3.1*i,z=j*3.3;
  const c=[0xb4b0ac,0xa7a4a1,0xa6a2ac,0x8d8a94][rng()*4|0],y=-.54+.19*i+rng()*.24;
  box(g,c,x,y,z,2.74+rng()*.3,2,2.92+rng()*.32).rotation.z=.04;
  if(rng()<.1)for(let k of both)ball(g,k===1?0xd17b9c:0x7b9d4f,x-1.52,1.02+y,z,.36,.24,.56,0,6)
 }
}
export function blennerville(g){
 cyl(g,white,0,7.6,0,6.5,18.6,3.9,16);
 ball(g,iron,0,17.6,0,4.53,3.44,4.73,0,12);
 box(g,iron,0,1.41,6.41,2.38,3.02,.31);
 for(const k of both)for(let i=0;i<4;i++)box(g,iron,k*1.5,4.36+i*3.15,5.45-i*.44,1.13,1.81,.51);
 cottage(g,-9.27,-2,white);
 cottage(g,8.31,-3,white)
}
export function sails(g){
 for(let i=0;i<4;i++){
  const q=group(g);q.rotation.z=i*PI/2+.21;
  box(q,0x5c3d2b,0,6,0,.37,12,.48);
  box(q,white,-1.39,7.97,0,2.41,7.87,.15);
  for(let j=0;j<8;j++)box(q,wall,-1,4.23+j*1.06,.09,3.11,.13,.12)
 }
 ball(g,iron,0,0,0,.89,.89,.89,0,9)
}
export function oratory(g){
 // Gallarus has a continuous upturned boat profile and lintelled entrance.
 for(let i=0;i<14;i++){
  const w=4.65*(1-(i/14)**1.34)+.17;
  for(const k of both)box(g,i%2?wall:ash,k*w,.26+i*.48,0,.8,.51,12.98);
  for(const k of both)box(g,i%2?ash:wall,0,.26+i*.48,k*6.26,2*w,.51,.54)
 }
 box(g,0x282526,0,1.82,6.62,1.96,3.69,.36);
 box(g,slate,0,3.79,6.71,3.53,.39,.43);
 box(g,ash,0,6.87,0,2,.52,13.31)
}
export function stoneCircle(g){
 for(let j=0;j<13;j++){
  const a=TAU*j/13;
  box(g,j%2?wall:ash,6*cos(a),.63,6*sin(a),1.51,3.24-.91*cos(j*3.22),1.91).rotation.y=-a
 }
 box(g,ash,0,.58,0,3.13,1.93,1.94).rotation.y=.71
}
export function cahergall(g){
 for(let j=0;j<5;j++)for(let i=1;i<22;i++){
  const a=TAU*(i+.12*(j%2))/22;
  box(g,[0x8a8276,0x817862,0x999077][(i+j)%3],9*sin(a),j*1.07+.21,9*cos(a),2.94,1.11,1.9).rotation.y=a
 }
 cyl(g,moss,0,-5,0,10.36,10.05,10.36,23);
 box(g,ash,0,5,8.94,5.64,.84,2)
}
export function mine(g){
 keep(g,0,0,0,9,3.1,0x846254,true);
 box(g,iron,0,5.4,3.14,3.17,6.18,.17);
 cyl(g,ash,4.37,9.1,-2,2.1,19,1.25,12);
 cyl(g,red,4.37,17,-2,1.53,2.66,1.42,12);
 box(g,0xa3886b,0,-1.24,0,22,2.47,16)
}
export function martello(g){
 cyl(g,0x9d9078,0,4.33,0,7.71,11,6.42,14);
 cyl(g,ash,0,9.86,0,6.86,1.17,6.86,14);
 box(g,iron,0,5.1,7.04,1.79,2.85,.47);
 for(let k of both)box(g,iron,k*3.86,6.6,5.77,.58,1.71,.36)
}
export function italian(g){
 // Garinish's classical garden loggia and its long reflecting pool.
 box(g,wall,0,.42,0,22,1.12,12);
 box(g,0x4ea4a9,0,.99,2,17,.28,4);
 for(let i=-3;i<=3;i++)cyl(g,cream,2*i,3.45,-2,.36,5,.26,9);
 box(g,0xb9886c,0,6,-2,14.69,1.18,3.16);
 for(let k of both){
  ball(g,0x3f793e,9.03*k,4.52,-.63,1.92,6.63,1.64,0,7);
  for(let n=0;n<6;n++)ball(g,n%2?0xc74772:0xf7bbc7,5.5*k+n*.67*k,1.42,4.63,.77,.71,.91,0,5)
 }
}
export function hawser(g){
 for(let i=0;i<5;i++)for(const k of both){
  const x=(i-2)*2.31;
  rod(g,ash,[x-.91,0,k*1.34],[x+.91,0,k*1.34],.23,.05,5);
  box(g,cream,x,.03,0,2,.13,3)
 }
}
export function cliffs(g){
 // A perspective view of the layered faces, retreating at successive inlets.
 for(let i=0;i<4;i++){
  const y=[24,21,16,14][i],x=i*17,z=i%2?-11:0;
  reef(g,x,y,z,14,y+34,13,0x90b54a,undefined,i+1)
 }
 reef(g,-7,10,22,4.7,46,4.7,0x867c63)
}
export function grove(g,n=12){
 const r=seeded(n*120);
 for(let i=0;i<n;i++){
  const x=(r()-.5)*17,z=(r()-.5)*17,h=3.3+r()*4.4;
  cyl(g,0x624335,x,h/2,z,.24,h,.14,5);
  ball(g,[0x2c6645,0x6e943f,0x477739][i%3],x,h,z,2.21,2.56,1.93,0,7)
 }
}
export function henge(g){
 // The surviving wall of Fitzmaurice Castle at Ballybunion.
 box(g,0x806f63,0,3.1,0,10,8.3,2);
 box(g,0x6e6457,0,7.21,.21,5.52,3.48,1.62);
 box(g,0x6e6457,-2.41,9.31,.21,2.53,1.31,1.62);
 box(g,iron,0,5.21,1.08,1.44,1.71,.22);
 box(g,ash,0,.73,1.12,5.76,1.64,.47)
}
export function green(g){
 // A coastal putting green and a raised triangular pin flag.
 cyl(g,0x86c350,0,.23,0,8,.24,8,22);
 cyl(g,0x83ab43,0,-5.41,0,11,11.15,11,22);
 cyl(g,white,-2,2.99,0,.089,5.54,.09,6);
 faces(g,0xff453e,[[-2,5.64,0],[1.14,5.12,0],[-2,4.58,0]],[0,1,2])
}
export function castle(g){keep(g,0,0,0,12.2,3.24,ash,true)}
export function bunratty(g){
 box(g,wall,0,7.2,0,17.7,17.3,11.2);
 for(let k of both)for(let u of both)keep(g,k*7.43,0,u*5.25,18.4,2.45,ash);
 for(let j=0;j<3;j++)for(let k of [-1,0,1])box(g,iron,k*3.69,5.23+j*3.64,5.69,.94,2.01,.37)
}
export function bunting(g){
 const c=[0xf34f44,0xffcd44,blue,0x2ba879,white];
 for(let i=0;i<15;i++){
  const x=-9.8+i*1.4,h=3+(x/10)**2*1.14;
  rod(g,iron,[x,h,0],[x+1.4,3+((x+1.4)/10)**2*1.14,0],.04,-1,4);
  faces(g,c[i%5],[[x,h,0],[x+1.33,h,0],[x+.58,h-1.19,0]],[0,1,2])
 }
 for(let k of both)box(g,iron,k*10.36,1.83,0,.19,5.52,.19)
}

// Level the immediate site on steep ground. The footing follows the
// footprint at ground level, excluding eaves, flags and overhanging roofs.
export function footing(model,urban){
 let x0=1e4,x1=-1e4,z0=1e4,z1=-1e4;
 const v=model.data.v;
 for(let i=0;i<v.length;i+=11)if(v[i+1]<1.44){
  x0=Math.min(x0,v[i]);x1=Math.max(x1,v[i]);
  z0=Math.min(z0,v[i+2]);z1=Math.max(z1,v[i+2])
 }
 const g=group(),w=x1-x0+.88,d=z1-z0+.8,x=(x0+x1)/2,z=(z0+z1)/2;
 if(w>0&&d>0){
  box(g,0x79695a,x,-8.21,z,w,16,d);
  box(g,urban?0xaea597:0x7da03d,x,-.26,z,w+.18,.43,d+.26)
 }
 return g
}

// Lines of breaking waves. Leave gaps at the headlands to let the water
// show through the outer line, even in the lightweight software renderer.
export function breakers(g,x,z,w,d){
 for(let i=0;i<36;i++){
  if(i%9===2)continue;
  const a=TAU*i/36,b=a+.177,r=.91+.11*sin(i*2.83);
  const p=(t,f)=>[x+w*cos(t)*f,.12,z+d*sin(t)*f];
  faces(g,i%3===1?0xb9efdf:0xe9fbef,[p(a,.74),p(a,r),p(b,r-.05),p(b,.74)],[0,2,1,0,3,2],-1.34);
  if(i%3===0)faces(g,white,[p(a,1.04),p(b,1.11),p(b,1.05)],[0,1,2])
 }
}
export function gannet(g){
 // Black tips, white plumage, ochre head and a pointed, tapering bill.
 ball(g,white,0,0,0,.24,.21,1,.03,6);
 ball(g,0xfcd77d,0,.09,.78,.23,.22,.32,.03,6);
 faces(g,0x424556,[[0,.07,1.5],[-.14,.15,.92],[.14,.13,.92],[0,-.08,.96]],[0,1,2,0,3,1,0,2,3]);
 for(const k of both){
  const v=[[0,0,-.41],[0,.1,.63],[1.8*k,.36,.12],[1.86*k,.32,-.38],[2.97*k,.21,-.78]];
  faces(g,white,v,[0,1,2,0,2,3]);faces(g,iron,v,[2,3,4])
 }
}
