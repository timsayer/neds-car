// Bespoke buildings and moving landmarks, positioned in the tangent frame
// of each stop. Only the nearby animation callbacks advance each frame.
import {group,batch,box,cyl,quad,faces,ball,PI,TAU,V,rod} from './render.js';
import {frame} from './track.js';
import {stamp,seeded} from './ribbons.js';
import {crag,lodge} from './andesland.js';
import {sign} from './roadsigns.js';
export {andesSide} from './andesland.js';

const navy=0x122b41,steel=0x415366,glass=0x236087,white=0xfffbef,red=0xed3027,gold=0xffb916,both=[-1,1];
function flag(g,x,y,z,country){
 cyl(g,steel,x,y+5.66,z,.112,11.6,.085,7);
 ball(g,gold,x,y+11.59,z,.23,.23,.23,0,7);
 const p=group(g,x,y+10,z),arg=country==='ar',cl=country==='cl';
 box(p,arg?0x6bc7fd:red,2.38,0,0,4.76,2.97,.11,0,-1);
 if(arg||cl){
  box(p,white,2.38,cl?.74:0,0,4.76,cl?1.48:1,.15,0,-1);
  if(cl)box(p,0x154996,.76,.73,0,1.52,1.48,.17,0,-1);
  if(cl){
   const point=(j,r)=>[.76+r*Math.sin(j*PI/5),.73+r*Math.cos(j*PI/5),.11];
   for(let j=0;j<10;j+=2)quad(p,white,point(j-1,.22),point(j,.55),point(j+1,.22),point(0,0))
  }else ball(p,gold,2.4,0,0,.34,.34,.18,-1,8)
 }else{
  for(const [j,c] of [[.79,white],[.41,0x142757]]){
   box(p,c,1.58,0,0,j,2.98,c===white?.13:.19,0,-1);
   box(p,c,2.38,0,0,4.78,j,c===white?.14:.18,0,-1)
  }
 }
}
function seabird(p,condor){
 const bird=group(p);bird.moving=true;
 const skin=condor?0x271d32:white;
 ball(bird,skin,0,0,0,.25,.2,.72,.02,7);
 ball(bird,condor?white:skin,0,.09,.5,.216,.22,.24,0,7);
 ball(bird,gold,0,.04,.73,.12,.06,.17,0,6);
 const wings=both.map(k=>{
  const g=group(bird);
  quad(g,skin,[0,.1,.4],[k*1.08,.32,.47],[k*1.32,.3,-.32],[0,.1,-.39]);
  quad(g,condor?white:0xb8ccd4,[k*1.08,.32,.47],[k*2.14,.16,.14],[k*2.23,.18,-.18],[k*1.32,.3,-.32]);
  faces(g,navy,[[k*2.1,.16,.14],[k*2.23,.18,-.18],[k*2.65,.012,-.3]],[0,1,2]);
  return batch(g)
 });
 if(condor)bird.scale.setScalar(1.8);
 return t=>{
  const phase=t*(condor?.23:.38);
  bird.position.set(Math.cos(phase)*18,Math.sin(phase*2)*1.7,Math.sin(phase)*12);
  bird.rotation.set(0,-phase,.17);
  wings.forEach((wing,j)=>wing.rotation.z=both[j]*(condor?.12:.32)*Math.sin(t*(condor?2.1:6)))
 }
}
function chairlift(p,redCar){
 // Cable and vehicles use the very same inclined span.
 const moving=group(p);moving.moving=true;
 const fixed=group(p);
 for(let j of both){
  const x=j*37,h=24+j*10;
  box(fixed,steel,x,h/2-4,0,1.4,h+8,1.4);
  box(fixed,navy,x,h,0,2,1.2,7.8);
  for(const side of both)rod(fixed,steel,[x,h-4,0],[x,h,side*3.61],.27)
 }
 for(const side of both)rod(fixed,navy,[-37,14,side*3],[37,34,side*3],.13);
 batch(fixed).range=328;
 const cars=Array.from({length:redCar?2:6},(_,j)=>{
  const c=group(moving);
  box(c,navy,0,-1.08,0,.21,2.33,.2);
  box(c,redCar?red:gold,0,-3.95,0,3.68,1.09,2.97,.17);
  box(c,glass,0,-2.91,0,3.57,1.26,2.86,.19,.48);
  box(c,white,0,-2.15,0,3.8,.29,2.98,.08);
  for(const k of both)box(c,navy,k*.84,-2.9,0,.14,1.41,2.94);
  return batch(c)
 });
 return t=>cars.forEach((c,j)=>{
  const u=(t*.032+j/cars.length)%1;
  c.position.set(37-148*Math.abs(u-.5),34-40*Math.abs(u-.5),u>.5?3:-3)
 })
}
export function andes(root,id,stops){
 const live=[];
 function at(s,x=0,h=0,yaw=0){
  const f=frame(s),g=group(root,...f.at(x).toArray());
  g.position.y=f.pos.y+h;g.rotation.y=f.yaw+yaw;
  return g
 }
 function fix(s,x,h,yaw,build){
  const p=at(s,x,h,yaw);build(p);batch(p).range=350;return p
 }
 function move(s,run){live.push({s,run})}
 if(id===41)norway(at,fix,move,stops);
 else argentina(at,fix,move,stops);
 return (t,q)=>{for(const o of live)if(Math.abs(o.s-q.s)<510)o.run(t)}
}
// The Atlantic Road crosses open sea on low skerries before the high span at
// Storseisundet. Eldhusøya has a raised path, Myrbærholm fishing platforms.
// https://www.nasjonaleturistveger.no/en/routes/atlanterhavsvegen/eldhusoya/
function norway(at,fix,move,stops){
 const rng=seeded(418),sea=-4;
 function rock(s,x,y,w,h,d,kind='island',v=2){
  const p=at(s,x);p.position.y=y;
  stamp(p,crag(kind,v),V(),.12,1,425).scale.set(w,h,d)
 }
 function buoy(p){
  cyl(p,0x404455,0,1,0,4.7,3.5,3.5,10);
  for(let j=0;j<4;j++)cyl(p,j===2?red:white,0,5.01+j*4.51,0,3.38-.29*j,4.53,3.09-.29*j,12);
  for(let j=0;j<3;j++)box(p,navy,0,5.3+j*4.51,3.23-.29*j,.87,1.45,.22);
  cyl(p,navy,0,20.94,0,3.51,.55,3.51,14);
  cyl(p,0xffef92,0,22.3,0,1.85,2.8,1.85,12,-1);
  for(let i=0;i<12;i++){
   const a=i*TAU/12;
   cyl(p,navy,Math.cos(a)*1.86,22.3,Math.sin(a)*1.86,.103,2.95,.11,5);
   rod(p,navy,[3.38*Math.cos(a),22.2,3.38*Math.sin(a)],[3.38*Math.cos(a+TAU/12),22.2,3.38*Math.sin(a+TAU/12)],.071);
   cyl(p,navy,3.38*Math.cos(a),21.55,3.38*Math.sin(a),.074,1.4,.074,5)
  }
  cyl(p,red,0,24.66,0,2.58,2,.16,12)
 }
 for(const [s,x,size] of [[113,29,.93],[707,34,.54],[1870,-34,.86],[2570,34,.7],[3352,43,.68],[4240,47,.77]]){
  rock(s,x,-5.5,15,6,16);
  const p=fix(s,x,0,0,buoy);p.position.y=-.92;p.scale.setScalar(size)
 }
 for(const s of [60,864,1605,2890,3752,4580,5615,6860,7470]){
  const k=s===6860||s===3752?-1:1;
  fix(s,k*10,0,0,p=>flag(p,k<0?-4:0,0,0,'no'))
 }
 // Sundbåt harbour ferries and small fishing vessels, with a bobbing hull.
 for(const [s,x,size] of [[64,24,1.26],[568,34,.71],[966,-25,1],[1460,30,.92],[1732,31,1.13],[2180,23,.73],[2360,-28,.89],[2750,26,.67],[3390,29,.91],[3680,32,.94],[4320,-31,.92],[4630,35,1.1],[5080,29,.75],[5420,35,1.2]]){
  const p=fix(s,x,0,.92,p=>{
   cyl(p,red,0,.19,0,2.6,1.39,3.2,12).scale.z=2.79;
   cyl(p,navy,0,1.47,0,3.17,1.32,3.4,12).scale.z=2.79;
   cyl(p,white,0,2.2,0,3.47,.21,3.5,12).scale.z=2.79;
   box(p,white,0,3.4,-.7,5.2,2.5,10.55);
   for(let j=0;j<7;j++)box(p,glass,0,3.63,j*1.37-5.23,5.38,1.24,1.08);
   box(p,white,0,5.51,1.1,4.7,1.97,5.41);
   box(p,navy,0,5.72,1.1,4.89,1.04,5.6);
   box(p,red,0,6.65,1.1,5.56,.4,5.98);
   cyl(p,steel,0,9,1.5,.12,5,.09,6);
   cyl(p,red,0,5.6,-4.12,.91,2.98,.88,10)
  });
  p.position.y=sea;p.scale.setScalar(size);p.moving=true;
  move(s,t=>{const u=t*1.85+s;p.rotation.z=.068*Math.sin(u);p.position.y=sea+.24*Math.cos(u)})
 }
 // Håholmen-style fishermen's cabins set on an offshore jetty.
 for(const s of [327,793,2468,3276,3510,4982]){
  const jetty=fix(s,28,0,-.95,p=>{
   box(p,0x684333,0,3,0,38,.8,13);
   for(let j=-3;j<=3;j++)for(let k of both)box(p,0x493e36,j*5.8,1,5.8*k,.68,5,.7);
  });jetty.position.y=sea;
  const row=at(s,28,0,-.95);row.position.y=-.58;
  for(let j=-1;j<=1;j++)stamp(row,lodge('timber',j===0?1:0),V(j*11,0,0),0,1.04)
 }
 // Raised loop around the bare rock at Eldhusøya.
 rock(1225,32,-4.8,19,9,28);
 const deck=fix(1225,34,0,0,p=>{
  for(let j=0;j<28;j++){
   const a=j*TAU/28,b=(j+1)*TAU/28;
   const path=(u,h,w=0)=>[(19+w)*Math.cos(u),6+1.4*Math.sin(2*u)+h,(28+w)*Math.sin(u)];
   quad(p,0xa99d91,path(a,0,-1.78),path(a,0,1.78),path(b,0,1.78),path(b,0,-1.78));
   rod(p,steel,path(a,-7),path(a,0),.21);
   for(const k of both){
    rod(p,steel,path(a,0,k*1.78),path(a,1.28,k*1.78),.09);
    rod(p,white,path(a,1.28,k*1.78),path(b,1.28,k*1.78),.09)
   }
  }
 });deck.position.y=-.5;
 for(const k of both)fix(2124,k*10.6,0,0,p=>{
  box(p,steel,0,.02,0,4.2,.58,140);
  box(p,white,k*1.9,1.72,0,.18,.19,140);
  for(let z=-68;z<69;z+=5)box(p,steel,k*1.9,1,z,.18,1.65,.18);
  for(let j=0;j<3;j++){
   const z=54-33*j;
   // Fishermen in oilskins with arched lines.
   cyl(p,j%2?gold:red,0,1.14,z,.52,1.64,.45,7);
   ball(p,0xf8bc89,0,2.22,z,.39,.42,.39,0,8);
   cyl(p,navy,0,2.53,z,.52,.31,.38,8);
   rod(p,navy,[0,1,z],[4*k,5.25,z-2],.061);
   rod(p,navy,[4*k,5.25,z-2],[5*k,-6,z-2],.024)
  }
 });
 // Askevågen lookout with bronze glass on three sides, a breakwater below.
 fix(2942,24,0,0,p=>{
  box(p,0x5e5343,0,-3,0,25,5,11);
  box(p,0xcc813c,0,-.04,0,26,.56,10);
  for(const k of both)for(let i=0;i<6;i++)box(p,i%2?0xd68b4d:0xf4ad5d,11-i*4,1.13,k*4.57,3.8,2.24,.22)
 });
 // Molde's sail-shaped waterfront hotel. Taper each glazed floor back
 // towards the spire, and join the bright forward edge to its neighbour.
 fix(3786,29,0,-.57,p=>{
  box(p,0x505866,0,-1,0,25,7,26);
  for(let j=0;j<14;j++){
   const w=20-.081*j*j,y=3.05+j*2.67;
   box(p,glass,w/2-10,y,0,w,2.7,16,0,.36);
   box(p,white,w/2-10,y-1,0,w+.16,.26,16.54);
   box(p,white,w-10,y,0,.64,2.84,16.37)
  }
  for(let j=0;j<3;j++)box(p,white,-10+j*2.1,21,0,.45,38,16.6);
  cyl(p,white,-10,34,0,.18,38,.08,7)
 });
 // Continuous drivable ferry deck from Sølsnes to Åfarnes.
 for(const s of [4615,4853])fix(s,0,0,0,p=>{
  for(const k of both){
   box(p,white,k*11.6,4.4,0,4.3,11,13.6);
   box(p,red,k*11.6,2,0,4.42,1.13,13.73);
   for(let z=-4;z<=4;z+=2)box(p,glass,k*11.6,7,z,4.42,1.39,1.41)
  }
  box(p,white,0,11,0,28.3,2.8,11.8);
  box(p,navy,0,13.44,0,24,2.91,10.45);
  for(let j=-6;j<=6;j++)box(p,white,1.87*j,13.56,5.26,.19,2.9,.17);
  box(p,white,0,15.1,0,25,.43,11.2);
  cyl(p,steel,0,18,0,.22,7,.21,8);
  box(p,white,0,20,0,6,.42,1);
  for(const j of both)cyl(p,red,9*j,16.46,0,1.48,4,1.48,9)
 });
 sign(at(4608.9,0,11),'SØLSNES - ÅFARNES',19,2.17,navy,white);
 sign(at(4846.9,0,11),'ÅFARNES',12,2.17,navy,white);
 // Åndalsnes cable car and mountain centre.
 const lift=stops[13].s+55;
 move(lift,chairlift(at(lift,0,0,-.42),true));
 fix(5434,24,0,-.71,p=>{
  box(p,0x81604d,0,3,0,19,17,18);
  box(p,glass,0,8.1,0,19.2,4,18.1);
  for(let j=0;j<12;j++){
   const h=16+7.5*Math.sin(j*.39);
   box(p,j%2?0xaf703e:0x93562e,j*1.55-8.52,h/2,8,1.42,h,4);
   box(p,0x61564d,j*1.55-8.52,h-.2,0,1.63,.49,20)
  }
 });
 for(const s of [155,810,1390,1800,2670,3940,4180,4500,5050,5800,6740]){
  for(let i=0;i<3;i++)move(s,seabird(at(s+8*i,rng()*9,rng()*10+10),false))
 }
 // The little troll warning at the foot of the climb. A local silhouette
 // is drawn on the sign, with the traffic chevrons reserved for actual turns.
 fix(6408,12,0,-.21,p=>{
  box(p,steel,0,1.7,-.18,.21,4.21,.22);
  faces(p,red,[[-3,2,0],[3,2,0],[0,7.22,0]],[0,1,2]);
  faces(p,white,[[-2.38,2.35,.07],[2.38,2.35,.07],[0,6.56,.07]],[0,1,2]);
  ball(p,navy,0,3.56,.13,.71,.89,.11,-1,7);
  ball(p,navy,.14,4.63,.14,.54,.53,.11,-1,8);
  ball(p,navy,.58,4.57,.18,.36,.14,.11,-1,7);
  for(const k of both){
   rod(p,navy,[k*.17,3.15,.13],[k*.54,2.6,.13],.19);
   rod(p,navy,[k*.53,3.89,.13],[k*.99,3.18,.13],.15);
   faces(p,navy,[[k*.37,4.7,.14],[k*.43,5.48,.14],[0,4.9,.14]],[0,1,2])
  }
  rod(p,navy,[-.34,3.29,.17],[-1.4,2.93,.17],.08);
  ball(p,navy,-1.47,2.87,.16,.18,.23,.15,0,6)
 });
 for(const [s,k] of [[6482,1],[6558,-1],[6656,1],[6755,-1],[7060,-1],[7212,1]]){
  for(let i=0;i<3;i++){
   const p=at(s+11*i,10.25*k,0,-.21*k);
   sign(p,k===1?'<':'>',1.89,2.54,navy,0xffdc34).position.y=2.47;
   const post=group(p);box(post,steel,0,.91,0,.17,2,.17);batch(post)
  }
 }
 // Direct the water over the cut, then under the Stigfossen road bridge.
 const waterfall=stops[16].s+22;
 rock(waterfall,-64,frame(waterfall).pos.y-16,46,124,59,'granite');
 const foam=at(waterfall,-21,-4,.61);foam.moving=true;
 fix(waterfall,-21,-4,.61,p=>{
  for(let j=0;j<16;j++){
   const x=j*1.06-8,z=rng()*2;
   const c=[0xc4f8ff,0x8dd7ee,0xedffff,0x5ebbdb][j%4];
   quad(p,c,[x,0,z],[x+1.24,0,z],[x+1.24,45,z-14],[x,45,z-14]);
   quad(p,c,[x,45,z-14],[x+1.24,45,z-14],[x+1.24,80,z-35],[x,80,z-35]);
   ball(p,j%2?0x72d7f0:white,x,1,z,1.8,2+rng()*3,2.26,0,7)
  }
 });
 for(let j=0;j<16;j++){
  const mist=group(foam,(j%8-4)*2.1,0,0);
  ball(mist,white,0,0,0,.38,1.9,.39,0,6);batch(mist);
  move(waterfall,t=>{const u=(t*.91+j*.136)%1;mist.position.y=(1-u*u)*40;mist.position.z=3-mist.position.y*.311})
 }
 // The angular cantilever at the top of Trollstigen.
 fix(7476,24,0,-.49,p=>{
  box(p,0x954a23,0,4,0,31,1,9.4);
  for(const k of both){
   box(p,steel,0,4.94,k*4.5,31,.71,.21);
   box(p,0xc9873e,0,5.86,k*4.5,31,.18,.26);
   rod(p,steel,[-11,-2,k*3.7],[15,3.9,k*3.7],.76)
  }
  for(let i=0;i<14;i++)box(p,0x946446,-14+i,1.28+i*.24,0,1.2,.57,8.46)
 });
}
// Ruta 7 up the Río Mendoza, then 60-CH down to Los Andes. The crossing
// uses the modern tunnel. The old pass and the rail line appear alongside.
// https://turismolasheras.gob.ar/las-cuevas/
// https://www.argentina.gob.ar/jefatura/turismo/best-tourism-villages-argentina/uspallata-mendoza
function argentina(at,fix,move,stops){
 const r=seeded(98002);
 const marker=(s,x,caption,w=9,col=navy,ink=white,y=4.18)=>{
  const g=at(s,x,0,x>0?-.27:.27);
  sign(g,caption,w,2.62,col,ink).position.y=y;
  const posts=group(g);
  for(const k of both)box(posts,steel,w*k*.38,y*.45,-.21,.27,y+.45,.24);
  batch(posts)
 };
 function roof(p,x,y,z,w,d,h,c){
  for(const k of both){
   quad(p,c,[x-w,y,z+k*d],[x+w,y,z+k*d],[x+w,y+h,z],[x-w,y+h,z]);
   faces(p,c,[[x+k*w,y,z-d],[x+k*w,y,z+d],[x+k*w,y+h,z]],[0,1,2])
  }
 }
 // Arcaded winery façades, barrel stacks, and an irrigation fountain in
 // the shaded squares at the foot of each cordillera.
 for(const s of [61,7452]){
  fix(s,18,0,-.18,p=>{
   cyl(p,0xd9965c,0,.31,0,6,.91,6.2,14);
   cyl(p,0x40bed5,0,.87,0,5.78,.26,5.89,14);
   cyl(p,white,0,2.08,0,1.32,3.71,.81,9);
   cyl(p,0xeaaf73,0,3.68,0,2,.88,3.13,12);
   cyl(p,0x42cace,0,4.22,0,2.92,.21,2.98,12);
   for(let j=0;j<8;j++){
    const a=j*TAU/8;
    for(let i=0;i<4;i++){
     const jet=u=>[u*4.4*Math.sin(a),4.4+u*3.2-u*u*6.66,u*4.4*Math.cos(a)];
     rod(p,0xb3f9ff,jet(i*.25),jet(i*.25+.25),.12,0,5)
    }
   }
   for(const k of both){
    cyl(p,steel,k*7,2.4,0,.19,5,.14,7);
    ball(p,0xffedab,k*7,4.97,0,.61,.61,.61,-1,8)
   }
  });
 }
 for(const s of [58,497,1681,2151,3005,4259,4501,4928,5365,6143,7107,7492]){
  const x=s===58||s===4259||s===7492?-15:10.8;
  fix(s,x,0,0,p=>flag(p,0,0,0,s<4600?'ar':'cl'))
 }
 for(const s of [476,7191]){
  const k=s<1000?-1:1;
  fix(s,k*34,0,-k*1.1,p=>{
   box(p,0xe4a060,0,2.83,0,36,9,11);
   box(p,0xce7836,0,6,4,37,.92,7);
   for(const j of both){
    box(p,0xebc592,j*13,5,0,7,14,12);
    roof(p,j*13,12,0,4.5,7,3,0xab4628);
    box(p,navy,j*13,10,6,.89,2,.4)
   }
   roof(p,0,7.22,0,19,7,2,0xbb4921);
   for(let j=-3;j<=3;j++){
    box(p,0x53291c,j*5,2.06,5.58,3.2,5.41,.31);
    box(p,white,j*5+2.2,2.63,7,.66,6,.75)
   }
  });
  const brand=at(s,k*26,7.44,-k*1.1);
  sign(brand,s<1000?'BODEGA':'VIÑEDOS',15,2.23,0x77262e,white);
  for(let j=0;j<2;j++)fix(s+15+j*6,k*11,0,0,p=>{
   for(const [x,y] of [[-1,1],[1,1],[0,2.61]]){
    cyl(p,0xae6532,x,y,0,.93,2,.93,10).rotation.x=PI/2;
    for(const k of both)cyl(p,steel,x,y,k*.73,.96,.14,.96,10).rotation.x=PI/2
   }
  })
 }
 marker(192,14,'RUTA 7',7,0x21682a);
 // Triangular wind-filled sails against the blue-green Potrerillos reservoir.
 for(const [s,x,col] of [[792,32,red],[853,48,gold],[930,30,0x01848b]]){
  const boat=fix(s,x,0,-.68,p=>{
   cyl(p,navy,0,.78,0,1.3,1.72,2.16,9).scale.x=3.08;
   cyl(p,white,0,1.64,0,2.21,.31,2.22,9).scale.x=3.08;
   cyl(p,steel,0,9,0,.13,17.4,.1,6);
   for(const k of both)for(let j=0;j<4;j++){
    const sail=(h,w)=>[k*(.24+w*(1-h)),2.74+14*h,1.42*Math.sin(PI*h)];
    const u=j*.25;
    quad(p,j%2?white:col,sail(u,0),sail(u,5.78),sail(u+.25,5.78),sail(u+.25,0))
   }
  });boat.moving=true;
  move(s,t=>{boat.position.y=11+.35*Math.cos(t*2+s);boat.rotation.z=.076*Math.sin(t*1.9+s)})
 }
 // Uspallata's adobe vaults and the abandoned trans-Andean line.
 fix(1742,-34,0,.74,p=>{
  box(p,0xfae3be,0,1,0,26,8,13);
  for(let i=-1;i<=1;i++){
   ball(p,0xfae3be,i*8,5,0,5.92,4.1,5.99,0,10);
   box(p,0x543c2d,i*8,1.63,6.6,2.97,4.65,.33)
  }
 });
 for(const s of [2134,2534,4290])fix(s,-15,0,0,p=>{
  box(p,0x74625b,0,-1,0,6,1.98,134);
  for(const k of both)box(p,steel,k*1.18,.19,0,.18,.28,132);
  for(let i=-22;i<23;i++)box(p,0x493527,0,.08,i*3,3.87,.11,.41);
  for(let i=0;i<3;i++){
   const z=i*13-20;
   box(p,0x4b3534,0,1,z,3.6,1.1,12);
   box(p,i===1?0xaf5934:0x914025,0,2.96,z,3.68,3.44,11.98);
   roof(p,0,4.68,z,2.1,6.15,.64,0x6d3f31);
   for(let j=-4;j<=4;j++)box(p,0x603a2d,1.88,3,z+j*1.19,.24,3.66,.14);
   for(const k of both)cyl(p,navy,0,.88,z+k*4,.74,3.11,.74,9).rotation.z=PI/2
  }
 });
 for(const s of [3061,5192])move(s,chairlift(at(s,0,0,.31),false));
 // Puente del Inca: ochre mineral crust across the Las Cuevas river,
 // icicle-like accretions below its arch and the old chapel behind.
 const inca=stops[8].s+25;
 fix(inca,-27,0,.08,p=>{
  const crust=[0x83442d,0xc4702e,0xed9a2a,0xffbe2c,0xffda67,0xf7c260];
  for(let j=0;j<26;j++){
   const a=j*PI/26,b=(j+1)*PI/26;
   const v=(u,h,z)=>{
    const n=Math.sin(4*u)+.48*Math.sin(11*u)+.33*Math.sin(22*u);
    const cut=(Math.max(0,Math.sin(u))**.71)*(11+h-.58*Math.cos(4*u)+n*.51);
    return [Math.cos(u)*(11+h*.81),-6+cut*(1-.1*Math.sin(3*u))-.42*h, z+n*.82-.09*h]
   };
   for(let h=0;h<6;h++)quad(p,crust[h],v(a,h,6),v(a,h+1,6),v(b,h+1,6),v(b,h,6));
   quad(p,0xa46731,v(a,0,-6),v(b,0,-6),v(b,0,6),v(a,0,6));
   quad(p,0xdf9337,v(a,6,-6),v(b,6,-6),v(b,6,6),v(a,6,6));
   const [x,y,z]=v(a,1.4,6);
   const [u,w,brow]=v(a,5.45,6);
   if(j>4&&j<21){
    ball(p,crust[3+j%3],u,w-.21,brow-.21,1.25+r(),.73+r()*.82,1.09+r(),-1,6);
    if(j%3===1)ball(p,crust[j%3],x,y+.8,z,.91,1.58,1.31,-1,6)
   }
   cyl(p,j%2?0xe59e2c:0xffc74c,x,y-.41,z,.09,1.64+r()*3.27,.65,6)
  }
  for(let j=0;j<8;j++){
   const rock=ball(p,crust[j%4],-15-j,-3,6+Math.sin(j),3+r()*2,9.1+r()*1.9,5.9,-1,7);
   rock.rotation.z=(r()-.5)*.4
  }
  box(p,0xd38c41,-19,-3,0,12,17,18);
  box(p,0xf2d69a,-19,8,0,10,6.37,11);
  box(p,0x784535,-19,8,5.63,2.24,5.61,.27);
  roof(p,-19,11,0,5.5,6,3.35,0xab4422);
  box(p,0xc37e43,-22,11,5,3.2,10,3.9);
  cyl(p,0x733d30,-22,17.5,5,3,4,.04,4);
  box(p,steel,-22,20.3,5,.24,3,.22);
  box(p,steel,-22,20.7,5,1.61,.24,.22)
 });
 // Frame the high snowfield above the Aconcagua park entrance.
 const massif=at(3938,108,-23,-.49);
 for(const [x,z,h,v] of [[-33,-53,195,1],[24,15,121,2],[-28,17,88,3]]){
  const p=group(massif,x,0,z);
  const q=crag('summit',v);p.data=q.data;p.scale.set(67,h,68)
 }
 marker(3913,17,'ACONCAGUA\n6961 M',13,0x124729);
 fix(3920,22,0,-.56,p=>{
  for(let j=0;j<5;j++)cyl(p,0x806348,0,j*.91,0,4-j*.62,1.41,3.36-j*.61,7);
  for(let j=0;j<5;j++){
   const pole=group(p,0,4.88,0);pole.rotation.y=j*TAU/5;
   rod(pole,steel,[0,0,0],[8,-3,0],.074);
   for(let n=0;n<7;n++)box(pole,[gold,red,white,0x2481ee][(n+j)%4],n+1,-.91-n*.375,0,.89,1.15,.13)
  }
 });
 // Portal fully spans the road. Both mouths continue into exposed rock.
 for(const s of [4552,4880]){
  const p=at(s);
  for(const k of both){
   const ridge=group(p,35*k,-5,0);
   ridge.data=crag('summit',k+2).data;ridge.scale.set(24,45,41)
  }
  fix(s,0,0,0,p=>{
   for(const k of both){
    box(p,0x777172,k*16,6,0,15.6,19,8);
    for(let j=0;j<5;j++)box(p,j%2?navy:gold,k*8.83,.77+j*1.44,0,1.05,1.47,8.35);
    box(p,steel,k*10,7,4,.68,14,.55)
   }
   box(p,0x645a54,0,14,0,49,7.59,8.11);
   box(p,0xd1b89e,0,17,0,50,1,9.12);
   for(const k of both)box(p,0x44e899,k*4,11.34,4.36,1.82,.61,.24,0,-1)
  });
  sign(at(s-4.48,0,14),'CRISTO REDENTOR',18,2.4,0x12513f)
 }
 // Portillo's yellow hotel on the shore of Laguna del Inca.
 const hotel=stops[12].s+26;
 fix(hotel,31,0,-.83,p=>{
  box(p,0x74625a,0,-3,0,39,12,17);
  box(p,0xf7aa0e,0,10,0,37,17,16);
  for(let j=-6;j<=6;j++)for(let i=0;i<5;i++){
   box(p,0xffe67a,j*2.61,4.48+i*2.98,8.06,2.11,2.2,.27);
   box(p,0x194269,j*2.61,4.48+i*2.98,8.29,1.7,1.92,.18)
  }
  roof(p,0,18,0,19.76,9.61,4.31,0x693837);
  for(const k of both){
   box(p,0xe9821b,k*16.55,10,9.13,4.85,18.5,3.9);
   for(let j=0;j<4;j++)box(p,navy,k*16.55,5+j*3.41,11.21,2.31,1.78,.26)
  }
 });
 sign(at(hotel-7,23,13,-.83),'PORTILLO',14.5,2.93,0x8c1e16);
 // The Chilean descent is lined with black-and-yellow chevrons, numbered
 // curves and three open-sided galleries against avalanches.
 for(const [s,k,n] of [[5586,1,28],[5710,-1,23],[5803,-1,18],[5938,1,10],[5992,1,1]]){
  marker(s,k*13,'CURVA '+n,7,gold,navy,3.33);
  for(let j=1;j<4;j++){
   const spot=at(s+14*j,k*10.5,0,-.19*k);
   sign(spot,k===1?'<':'>' ,2.03,2.63,gold,navy).position.y=2.4;
   const post=group(spot);box(post,steel,0,.91,0,.21,2,.21);batch(post)
  }
 }
 for(const s of [6154,6370,6614]){
  for(let j=-3;j<=3;j++)fix(s+j*7,0,0,0,p=>{
   for(const k of both)box(p,0xad9981,k*9.3,4.05,0,1.53,9.5,1.55);
   box(p,0x847974,0,8.82,0,23,1.78,11.5);
   box(p,0xecd2a3,0,7.87,0,21,.31,2.26)
  })
 }
 marker(6720,-14,'RUTA 60-CH',8,0x0f704e);
 for(const s of [675,1090,1912,2310,3260,3660,3826,4190,5050,5480,5950,6342,6800]){
  move(s,seabird(at(s,0,13+r()*7),true))
 }
 // Clock tower over the central square at Los Andes.
 fix(7518,27,0,-.44,p=>{
  box(p,0xf2c592,0,6,0,28,13,16);
  roof(p,0,12,0,15,9,3,0xb84e21);
  box(p,white,0,11,5,9,23,7);
  cyl(p,0x693726,0,25.6,5,7.2,8,.06,4).rotation.y=PI/4;
  cyl(p,navy,0,18,8.7,3.48,.44,3.48,16).rotation.x=PI/2;
  cyl(p,white,0,18,9,3.09,.14,3.09,16).rotation.x=PI/2;
  box(p,navy,0,19,9.19,.21,2.3,.17);
  box(p,navy,.81,18.13,9.19,1.84,.22,.17);
  for(let j=-3;j<4;j++)box(p,0xbc6b37,j*4,5,8.81,2.52,8,.45)
 })
}
