import {streetSigns} from './pamplona.js';
import {group,box,cyl,ball,rod,quad,batch,PI,TAU} from './render.js';
import {frame,length,gantry,bend,separation} from './track.js';
import {ribbonBatch,stamp,seeded} from './ribbons.js';
import {sign} from './roadsigns.js';
import {bullRunners} from './pamplonabulls.js';

const {sin,cos,abs}=Math,sides=[-1,1];
const wine=0x901933,red=0xe71e30,ivory=0xfff6de,cream=0xffe6a9,gold=0xffb62d;
const stone=0xcd9f77,tile=0xad4531,wood=0x894825,oak=0xbc7540,iron=0x273340,glass=0x264653,sea=0x146557;
const sand=0xe9b469,ringAt=813;
function site(root,s,x,tilt=0,height=0){
 const f=frame(s),p=group(root,...f.at(x,height).toArray());
 p.rotation.y=f.yaw+tilt;return p
}
function strip(root){
 let m;
 const n=Math.ceil(length/1.72),step=length/n;
 let a=frame(0);
 for(let i=0;i<n;i++){
  if(i%26===0)m=ribbonBatch(root,300);
  const s=i*step,b=frame(s+step),r=m.between(a,b),ring=abs(s-ringAt)<62;
  const green=s>1810||s<68;
  r(-7.37,7.37,0,0,ring?sand:0x827974,ring?-1:-1.23);
  for(const side of sides){
   const band=(x,X,y,Y,c,spec)=>r(side*x,side*X,y,Y,c,spec);
   band(7.37,7.6,0,0,ivory);
   band(7.6,8.53,0,.076,ring?wine:i%4<2?red:ivory);
   band(8.53,8.53,.076,.195,ring?sand:stone);
   band(8.53,16,.195,.155,ring?sand:0xc8b296,ring?-1:-.88);
   band(16,32,.155,ring?.01:-2.7,ring?sand:green?0x7fbb58:0xbda380);
   if(ring)continue;
   // Stout timber boards and posts along the encierro.
   for(let j=0;j<3;j++){
    const h=.31+j*.479;
    band(8.42,8.42,h,h+.277,j===2?oak:wood);
    band(8.42,8.57,h+.277,h+.277,0xd89c65)
   }
  }
  a=b;
  if(i%26===25||i===n-1)m.finish()
 }
 const post=group();
 box(post,wood,0,.875,0,.31,1.75,.31);
 box(post,oak,0,1.731,0,.322,.056,.322);
 for(let j=0;j<3;j++)box(post,iron,0,.447+.479*j,0,.396,.093,.095);
 batch(post);
 for(let s=0;s<length;s+=3.49){
  if(abs(s-ringAt)<62)continue;
  const f=frame(s);
  for(const k of sides)stamp(root,post,f.at(k*8.368),f.yaw,1,114)
 }
 const land=group(root,154,-.6,310);
 box(land,0x8dbc57,0,-.65,0,2250,1,2180);batch(land);
 gantry(root,false)
}
function runner(g,x,y,z,i,far=false,wave=false){
 const skin=[0xf3a775,0x9f5d42,0xffce9d,0xce815d][i%4];
 const hair=[0x44242c,0x311e2b,0x905434,0x262033,0xd37c34][i%5];
 const p=group(g,x,y,z);
 const top=i%7===4?red:ivory;
 if(far){
  box(p,top,0,1.06,0,.65,.94,.4);
  box(p,skin,0,1.739,0,.473,.484,.445);
  box(p,hair,0,1.963,0,.505,.173,.476);
  box(p,red,0,1.48,.019,.684,.17,.459);return
 }
 for(const k of sides){
  box(p,iron,k*.152,.292,.052,.222,.521,.34);
  box(p,ivory,k*.15,.568,0,.274,.744,.295);
  if(wave&&k===1)continue;
  const up=i%3===1||k===(i%2?1:-1),r=up?.53:1.96;
  const tip=[k*(.28+sin(r)*.74),1.39+cos(r)*.74,up?.21:.49];
  rod(p,skin,[k*.29,1.38,0],tip,.097,.01,5);
  ball(p,skin,...tip,.117,.132,.111,.01,6);
  if(up&&i%3===1)box(p,red,tip[0],tip[1]+.22,tip[2],.18,.652,.11).rotation.z=-k*.59
 }
 cyl(p,top,0,1.149,0,.334,.703,.394,7);
 cyl(p,red,0,.9,0,.37,.15,.37,7);
 ball(p,skin,0,1.769,0,.281,.323,.28,.02,7);
 ball(p,hair,0,1.939,-.038,.29,.214,.269,.01,7);
 for(const k of sides)box(p,iron,.105*k,1.793,.251,.059,.069,.034);
 box(p,ivory,0,1.657,.274,.167,.042,.027);
 cyl(p,red,0,1.486,.023,.33,.105,.293,7);
 box(p,red,.102,1.36,.361,.139,.336,.071).rotation.z=.416;
 if(i%3===2)cyl(p,red,0,2.041,0,.343,.147,.283,9)
}
// Ironwork, shutters and long festival cloths are grouped with the
// façades so the streets can vary without thousands of draw calls.
function balcony(p,x,y,z,w,cloth){
 box(p,stone,x,y,z,w,.206,1.23);
 for(const h of [.22,.98])box(p,iron,x,y+h,z+.55,w,.069,.063);
 for(let a=.12;a<w;a+=.374)box(p,iron,x-w/2+a,y+.56,z+.548,.036,.878,.041);
 if(cloth){
  box(p,red,x,y+.314,z+.595,w*.618,1.378,.042);
  box(p,gold,x,y-.284,z+.639,w*.618,.071,.032)
 }
}
function facade(i){
 const g=group(),c=[0xe8b96f,0xdbc6ab,0xe67f55,0x668d8b,0xf9e0b4,0xec9c90,0xbc5947,0xeac787,0x93b6bd][i%9];
 const floors=2+i%4,h=4.35+floors*3.66;
 const trim=[sea,iron,wine,wood][i%4],w=13.91;
 box(g,c,0,h*.5-1.54,-5,w,h+3.08,10);
 box(g,stone,0,1.32,.02,w,5.42,.152);
 box(g,cream,0,4.08,.056,w+.15,.29,.41);
 box(g,wood,0,h,.128,w+.36,.34,1.06);
 for(const k of sides)box(g,tile,0,h+1.15,-5+k*2.79,w+.121,.34,5.92).rotation.x=k*.348;
 box(g,stone,3,h+1.35,-4,1.15,3.65,1.105);
 for(let k=-1;k<2;k++){
  const x=k*4.245;
  box(g,trim,x,1.397,.18,3.09,3.776,.146);
  box(g,glass,x,1.697,.271,2.655,2.804,.132);
  box(g,oak,x,1.588,.34,.114,2.985,.095);
  for(let j=0;j<floors;j++){
   const y=4.55+j*3.64;
   box(g,ivory,x,y+1.37,.043,1.953,2.944,.206);
   box(g,(j+k+i)%6?glass:cream,x,y+1.36,.143,1.61,2.61,.095);
   box(g,ivory,x,y+1.34,.205,.103,2.603,.091);
   for(const a of sides)box(g,trim,x+a*1.204,y+1.254,.099,.554,2.816,.158);
   if((j+i)%3===2)continue;
   balcony(g,x,y,.528,3.196,(j+k+i)%3===0);
   if((k+i+j)%3===0)runner(g,x,y+.08,.632,i+j+4,true)
  }
 }
 if(i%4===0){
  for(let n=0;n<20;n++)box(g,n%2?cream:trim,-6.412+n*.67,3.598,.983,.684,.16,2.141).rotation.x=.419
 }
 return batch(g)
}
function trees(i){
 const g=group(),h=4+i*.65;
 cyl(g,wood,0,h/2,0,.39,h,.211,7);
 for(let k=0;k<5;k++){
  const x=sin(k*5)*2.37,z=cos(k*5)*2.31;
  rod(g,wood,[0,h*.56,0],[x,h+1,z],.168,0,6);
  ball(g,[0x51852f,0x659d2b,0x77b73d,0xa2bd34][(k+i)%4],x,h+1+.488*(k%3),z,2.647,2.762,2.61,0,8)
 }
 return batch(g)
}
function arch(g,x,y,z,r,h,c){
 box(g,c,x,y+h/2,z,2*r,h,.238);
 cyl(g,c,x,y+h,z,r,.239,r,16).rotation.x=PI/2
}
function street(root){
 const waves=[];
 const rand=seeded(724),home=Array.from({length:12},(_,i)=>facade(i));
 const tree=[0,1,2,3].map(trees);
 const people=Array.from({length:7},(_,i)=>{
  const p=group();
  let z;
  for(let j=0;j<5;j++){
   const depth=rand()*.34;
   if(j===2)z=depth;
   runner(p,-2.7+j*1.35,.021,depth,i+j,false,j===2)
  }
  const arm=group(),skin=[0xf3a775,0x9f5d42,0xffce9d,0xce815d][(i+2)%4];
  rod(arm,skin,[0,0,0],[0,.708,.21],.104,.01,6);
  ball(arm,skin,0,.722,.207,.124,.132,.113,.01,7);
  box(arm,red,.17,.905,.23,.188,.748,.111).rotation.z=-.61;
  quad(arm,red,[.249,1.234,.266],[.417,1.172,.225],[.734,.831,.234],[.624,1.322,.297]);
  return {body:batch(p),arm:batch(arm),z}
 });
 const lamp=group();
 cyl(lamp,iron,0,2.41,0,.108,4.826,.071,7);
 cyl(lamp,iron,0,.513,0,.253,1.131,.16,8);
 cyl(lamp,cream,0,5.12,0,.264,.724,.418,6,-1);
 cyl(lamp,iron,0,5.663,0,.512,.382,.049,6);batch(lamp);
 for(const k of sides){
  for(let s=3;s<length;s+=12.65){
   if(abs(s-ringAt)<94)continue;
   const f=frame(s),yaw=f.yaw-k*PI/2;
   const plaza=s>189&&s<333||s>633&&s<715||s>1336&&s<1580;
   const garden=s<59||s>1830||(s>1029&&s<1198&&k===1);
   const landmark=(s>292&&s<381&&k<0)||(s>1366&&s<1507&&k>0)||(s>1670&&s<1780&&k<0);
   const wall=s>1010&&s<1260&&k===-1;
   if(garden||wall)stamp(root,tree[Math.floor(rand()*4)],f.at(k*(15+rand()*6)),yaw,.79+rand()*.44,182);
   if(!garden&&!wall&&!landmark){
    const dist=plaza?26.67:13.51;
    const house=stamp(root,home[Math.floor(rand()*home.length)],f.at(k*dist),yaw,1,210);
    house.scale.x=Math.max(.81,1-bend(s)*k*dist)
   }
   if(s>1805||plaza||rand()>.24){
    const person=people[Math.floor(rand()*7)];
    const body=stamp(root,person.body,f.at(k*9.56,.207),yaw,.98,83);
    const arm=stamp(body,person.arm,{x:.29,y:1.401,z:person.z},0,1,82);
    arm.moving=true;waves.push({arm,s,phase:s*.51+1.568*k})
   }
   if(rand()>.57)stamp(root,lamp,f.at(k*11.36,.06),yaw,1,130)
  }
 }
 return (t,q)=>{
  for(const {arm,s,phase} of waves){
   if(abs(separation(q.s,s))<109)arm.rotation.z=-.54+.758*cos(t*(6.1+.9*sin(phase))+phase)
  }
 }
}
export function pamplonaWorld(root){
 const run=bullRunners(root);
 strip(root);
 const wave=street(root),paper=confetti(root);
 fiesta(root);arena(root);town(root);centre(root);outskirts(root);
 return {update(t,q){run(t,q);wave(t,q);paper(t)},backdrop:{tour:true,city:true,sky:[[34,103,214],[89,190,244],[252,227,177],[255,218,177]]}}
}

function pennants(g,pole=10.5){
 for(const k of sides){
  cyl(g,iron,pole*k,5.218,0,.091,10.5,.084,7);
  ball(g,gold,pole*k,10.55,0,.175,.199,.181,.03,7)
 }
 for(let j=0;j<20;j++){
  const x=(j/10-1)*pole,z=((j+1)/10-1)*pole;
  const y=7.58+2.66*(x/pole)**2,h=7.58+2.66*(z/pole)**2;
  rod(g,iron,[x,y,0],[z,h,0],.027,.03,4);
  quad(g,j%2?red:ivory,[x,y,0],[z,h,0],[(x+z)/2,(h+y)/2-1.248,.15],[(x+z)/2-.027,(h+y)/2-1.244,.15])
 }
}
function fiesta(root){
 const flags=group();
 pennants(flags);batch(flags);
 for(const s of [43,77,110,149,194,273,368,402,430,459,491,524,562,603,648,711,904,976,1027,1126,1238,1300,1348,1507,1595,1658,1774,1822,1962,2050,2100]){
  const f=frame(s);stamp(root,flags,f.pos,f.yaw,1,180)
 }
 for(const [s,name] of streetSigns){
  const k=bend(s)>0?-1:1;
  const g=site(root,s,10.214*k,-k*.628);
  const p=group(g);box(p,iron,0,2.201,0,.197,4.403,.247);batch(p).range=101;
  sign(g,name,Math.max(4.864,name.length*.454),1.32,sea,ivory).position.set(0,4.05,.142)
 }
 for(const [s,name] of [[41,'Viva San Fermín!'],[490,'Pamplona / Iruña'],[1119,'San Fermín'],[1881,'Viva San Fermín!']]){
  const g=site(root,s,0),p=group(g);
  for(const k of sides){
   cyl(p,oak,k*9.35,4.14,0,.189,8.32,.171,7);
   box(p,wine,k*8.11,6.72,.035,2.73,1.802,.189);
   box(p,gold,k*8.11,6.129,.147,2.715,.108,.083)
  }
  batch(p).range=174;
  sign(g,name,14.108,2.321,red,ivory).position.set(0,6.852,.211)
 }
}
function arena(root){
 const g=site(root,ringAt,0);
 const floor=group(g);
 cyl(floor,sand,0,-2.417,0,61,1.6,61,56);

 batch(floor);
 // Two portals on the diameter. Sightlines open to steep curved terraces
 // and a second gallery of arcades built above the timber barrier.
 const stand=group();
 box(stand,0xead5b0,0,5,-4,9.44,10,8.311);
 box(stand,red,0,.892,17.66,6.564,2.28,.429);
 box(stand,ivory,0,1.384,17.924,6.594,.314,.16);
 for(let j=0;j<6;j++){
  const y=1.24+j*1.117;
  box(stand,j%2?0xe4c5a0:stone,0,y*.5,16.41-j*2.41,6.728+j*.378,y,2.717);
  for(let x=-2;x<=2;x++){
   const p=group(stand,x*(1.114+j*.063),y-.01,16.282-j*2.41);
   p.scale.setScalar(.817);
   runner(p,0,0,0,j+3+x,true)
  }
 }
 box(stand,red,0,7.47,2.719,8.813,1.399,.24);
 box(stand,gold,0,6.888,2.911,8.813,.124,.088);
 box(stand,cream,0,7.38,1.026,8.93,1.73,3.404);
 for(let i=-3;i<=3;i++)runner(stand,i*1.138,8.191,1.417,i+4,true);
 for(let i=-1;i<=1;i++){
  arch(stand,i*2.963,10.16,.336,1.136,2.241,wine);
  box(stand,stone,i*2.963,10.117,-3,3.031,7.396,6.481);
  box(stand,ivory,i*2.963-1.381,12.123,.45,.326,4.056,.341);
  arch(stand,i*2.963,1.029,-8.209,1.14,3.664,wine);
  arch(stand,i*2.963,6.411,-8.209,.956,1.73,glass)
 }
 box(stand,wood,0,14.172,-1.844,9.598,.42,10.52);
 box(stand,tile,0,15.308,-1.87,9.722,.574,10.808).rotation.x=.183;
 batch(stand);
 for(let j=0;j<44;j++){
  if(j%22<2||j%22>20)continue;
  const a=j*TAU/44;
  stamp(g,stand,{x:-sin(a)*62,y:0,z:-cos(a)*62},a,1,263)
 }
 for(const k of sides){
  const gate=group(g,0,0,62*k);
  if(k>0)gate.rotation.y=PI;
  const portal=group(gate);
  box(portal,0xf1d6ab,0,10.523,0,27.221,6.62,9.827);
  box(portal,stone,0,13.888,0,28.531,.513,10.411);
  box(portal,tile,0,14.66,0,28.698,1.148,10.624);
  for(let j=-3;j<=3;j++)arch(portal,j*3.569,9.963,4.981,.873,1.93,wine);
  for(const side of sides){
   box(portal,cream,side*11.456,3.414,0,4.394,8.284,9.97);
   box(portal,stone,side*9.461,6.682,0,3.91,1.412,9.821).rotation.z=-side*.851;
   box(portal,red,side*10.933,1.221,0,3.897,2.16,10.061);
   cyl(portal,iron,side*10.911,16.827,0,.068,4.711,.074,7);
   box(portal,red,side*10.911+1.704,18.049,0,3.454,1.95,.109);
   box(portal,gold,side*10.911+1.704,18.049,.07,3.454,.769,.067)
  }
  batch(portal);
  for(const side of sides){
   const p=sign(gate,k<0?'Pamplona':'Plaza de Toros',16.25,2.31,red,ivory);
   p.position.set(0,8.8,side*5.16);p.rotation.y=side<0?PI:0
  }
 }
}
function town(root){
 const hall=site(root,340,-24.38,.81);
 const g=group(hall);
 box(g,0xe7c8a2,0,8.131,-6.5,33.61,18.948,13);
 for(let j=0;j<3;j++){
  const y=j*5.37;
  box(g,stone,0,y+5.69,.193,34.631,.72,1.471);
  box(g,cream,0,y+5.97,.323,34.671,.246,1.619);
  for(let i=-3;i<=3;i++){
   arch(g,i*4.462,y+.93,.032,1.374,2.389,j?glass:wood);
   if(j)box(g,cream,i*4.462,y+2.479,.198,.161,3.404,.126);
   if(i%2!==0)continue;
   for(const k of sides){
    const x=i*4.462+k*2.036;
    cyl(g,stone,x,y+3,.518,.338,4.958,.294,8);
    cyl(g,cream,x,y+5.167,.521,.457,.508,.517,8)
   }
  }
  if(j){
   balcony(g,0,y+.712,1.219,13.382,true);
   for(const k of sides)balcony(g,k*11.247,y+.712,1.259,6.337,false);
   for(let i=-4;i<=4;i++)runner(g,i*1.344,y+.738,1.091,i+6,true)
  }
 }
 for(let j=-4;j<=4;j++){
  box(g,stone,j*3.81,17.421,.221,.89,1.721,1.11);
  ball(g,cream,j*3.81,18.529,.224,.504,.642,.518,.02,7)
 }
 for(let i=-1;i<=1;i++){
  const p=group(g,i*3.621,7.145,1.928);p.rotation.x=.713;
  cyl(p,iron,0,2.691,0,.065,5.982,.063,6);
  box(p,[red,red,0x224a9e][i+1],1.09,4.68,0,2.18,1.494,.088);
  if(!i)box(p,gold,1.09,4.68,.078,2.19,.654,.041)
 }
 box(g,stone,0,19.284,-1,8.242,5.27,3.34);
 for(const k of sides)box(g,stone,k*5.688,18.858,-1,6.028,1.141,2.76).rotation.z=-k*.619;
 cyl(g,stone,0,20.129,-.834,3.44,3.433,3.44,21).rotation.x=PI/2;
 for(const [z,r,c] of [[.982,2.62,gold],[1.103,2.331,iron],[1.237,2.072,ivory]])
  cyl(g,c,0,20.129,z,r,.178,r,24).rotation.x=PI/2;
 for(let j=0;j<12;j++)box(g,iron,1.758*sin(j*PI/6),20.129+1.758*cos(j*PI/6),1.339,.147,.374,.082).rotation.z=-j*PI/6;
 box(g,iron,0,20.92,1.389,.169,1.617,.137);
 box(g,iron,-.469,19.855,1.393,1.198,.192,.139).rotation.z=.533;
 batch(g).range=260
}
function centre(root){
 // The stone octagon in the Plaza del Castillo.
 const band=site(root,1442,23.8),stage=group(band);
 for(let j=0;j<5;j++)cyl(stage,stone,0,.086+j*.33,0,10.5-j*.41,.48,10.5-j*.41,8);
 cyl(stage,cream,0,1.64,0,8.94,.422,8.94,8);
 for(let j=0;j<8;j++){
  const a=j*PI/4,p=group(stage,sin(a)*8.32,0,cos(a)*8.32);
  cyl(p,ivory,0,5.213,0,.343,7.012,.21,9);
  for(const y of [2.106,8.077])cyl(p,stone,0,y,0,.533,.47,.51,9);
  cyl(p,iron,0,8.767,0,.382,.392,.62,8);
  if(j%2===1)runner(stage,sin(a)*6.816,1.77,cos(a)*6.816,j)
 }
 cyl(stage,ivory,0,9.031,0,10.678,.661,10.678,8);
 cyl(stage,iron,0,10.267,0,10.993,2.074,3.874,8);
 cyl(stage,sea,0,11.817,0,4.323,1.402,1.485,8);
 cyl(stage,gold,0,13.249,0,.661,2.342,.065,8);
 batch(stage);
 const piazza=group(band);box(piazza,0xceb792,10,-.687,0,46,.9,147);batch(piazza);
 for(let i=-5;i<=5;i++)if(abs(i)>1){
  const p=group(band,-6.83,.14,i*10.941);
  cyl(p,iron,0,1.611,0,.086,3.351,.083,6);
  cyl(p,i%2?red:cream,0,3.7,0,3.394,.913,.19,10);
  cyl(p,ivory,0,.925,0,1.087,.163,1.087,10);
  for(const k of sides)runner(p,k*1.337,0,.169,8+i+k);
  batch(p).range=126
 }
 // Twin stone towers of San Saturnino, one with the weathercock.
 const church=site(root,1725,-24.75,1.172),body=group(church);
 box(body,stone,0,8.34,-6.34,30.643,20.9,13.519);
 arch(body,0,.21,.702,6.98,6.886,cream);
 arch(body,0,.22,.883,5.974,6.5,wood);
 arch(body,0,.27,1.035,4.884,6.05,iron);
 for(let i=0;i<12;i++){
  const p=group(body,0,14.565,1.123);p.rotation.z=TAU*i/12;
  ball(p,glass,0,1.461,0,.384,1.508,.36,.03,7)
 }
 cyl(body,cream,0,14.565,1.495,.984,.312,.984,11).rotation.x=PI/2;
 for(const k of sides){
  const p=group(body,k*11.63,0,0);
  box(p,0xd2aa7b,0,13.132,0,7.503,31.789,7.534);
  for(let j=0;j<5;j++){
   box(p,cream,0,8.921+j*4.77,0,7.869,.278,7.921);
   if(j<4)for(const a of sides)arch(p,a*1.31,9.78+j*4.77,3.816,.82,2.51,glass)
  }
  box(p,wood,0,29.031,0,8.231,.536,8.26);
  cyl(p,0x3d5364,0,34.261,0,6.214,10.755,.307,4).rotation.y=.785;
  ball(p,gold,0,39.427,0,.624,.621,.624,.14,8)
 }
 batch(body)
}
function outskirts(root){
 const rampart=group();
 box(rampart,0xb69878,0,2.41,-1.26,11.347,12.409,3.704);
 for(let j=0;j<3;j++){
  box(rampart,0xb69878,j*3.14-3.14,9.333,-1.26,1.621,1.788,3.71);
  box(rampart,iron,j*3.14-3.14,6.606,.641,.32,1.145,.112)
 }
 box(rampart,0xdab693,0,8.131,-1.221,11.711,.469,4.191);batch(rampart);
 const cypress=group();
 cyl(cypress,wood,0,1.24,0,.221,2.682,.134,6);
 ball(cypress,0x417c34,0,6.227,0,1.403,5.476,1.39,0,8);
 batch(cypress);
 for(let s=1012;s<1259;s+=10.46){
  const f=frame(s);
  stamp(root,rampart,f.at(-22),f.yaw+PI/2,1,245);
  if(s<1220)stamp(root,cypress,f.at(-14.87),f.yaw,1.19,178)
 }
 // Rampart gate with an inset niche at the foot of the climb.
 const niche=site(root,50,-13.62,1.212);
 box(niche,0xbfa882,0,2.088,-1.449,12,9.52,2.961);
 arch(niche,0,.983,.118,1.721,3.438,cream);
 arch(niche,0,1.196,.312,1.471,3.245,wine);
 cyl(niche,ivory,0,2.367,.585,.729,2.126,.458,7);
 cyl(niche,red,0,2.703,.61,.758,1.535,.563,7);
 ball(niche,0xeca978,0,3.786,.752,.473,.586,.442,.021,8);
 cyl(niche,gold,0,4.659,.644,.595,.998,.085,4);
 for(const k of sides)for(let j=0;j<6;j++)ball(niche,j%2?red:ivory,k*(1.69+j*.589),1.478+.256*sin(j*3.48),.682,.477,.413,.437,.022,6);
 batch(niche);
 // An additional belt of houses and wooded foothills around open squares.
 const rand=seeded(458),fronts=[2,4,5,8].map(facade);
 for(let s=0;s<length;s+=14.1){
  for(const k of sides){
   const fill=s<61||s>1822||(s>1016&&s<1249&&k>0)||(s>1338&&s<1561&&k>0)||(s>621&&s<711);
   if(!fill)continue;
   const f=frame(s);
   if(k*bend(s)>.008)continue;
   const dist=(s>1338&&s<1561?53:35)+3*rand(),high=stamp(root,fronts[Math.floor(rand()*4)],f.at(k*dist,-2.1),f.yaw-k*PI/2,1,170);
   high.scale.x=1.26-bend(s)*k*dist;high.scale.y=1.11+rand()*.372
  }
 }
 for(const [s,k,d] of [[274,-1,43],[291,-1,52],[305,-1,55],[318,-1,57],[337,-1,58],[351,-1,60],[369,-1,48],[383,-1,40],[1524,1,56],[1538,1,54],[1552,1,52],[1590,1,48],[1687,-1,43],[1705,-1,48],[1734,-1,49],[1752,-1,46],[1767,-1,36]]){
  const f=frame(s);
  const p=stamp(root,fronts[Math.floor(rand()*4)],f.at(k*d,-2.3),f.yaw-k*PI/2,1,228);
  p.scale.set(1.79,1.48,1)
 }
 for(let j=0;j<22;j++){
  const a=j*TAU/22;
  const head=group(root,132+cos(a)*693,-41,291+sin(a)*712);
  ball(head,[0x557967,0x6d8e63,0x7e956d][j%3],0,0,0,178,104+rand()*85,211,.01,10);batch(head)
 }
}
// Light paper streamers float down from the crowded balconies. Animate
// four batched layers at different speeds, recycling above the rooftops.
function confetti(root){
 const rand=seeded(49),layers=[];
 for(let n=0;n<4;n++){
  const paper=group();
  for(let i=0;i<42;i++){
   const x=rand()*18-9,y=rand()*10,z=rand()*23-11;
   const col=[red,gold,ivory,red][i%4];
   box(paper,col,x,y,z,.078,.258,.011,0,-1).rotation.set(rand()*PI,rand()*PI,rand()*PI)
  }
  batch(paper);
  for(const s of [29,316,506,809,1163,1417,1870]){
   const f=frame(s),p=stamp(root,paper,f.pos,f.yaw,1,95);
   p.moving=true;
   layers.push({p,base:f.pos,phase:n*4.38+s*.063,speed:1.49+n*.12})
  }
 }
 return t=>{
  for(const {p,base,phase,speed} of layers){
   p.position.x=base.x+.91*sin(t*1.47+phase);
   p.position.y=base.y+10-(t*speed+phase)%21;
   p.rotation.x=.07*sin(t*1.93+phase)
  }
 }
}
