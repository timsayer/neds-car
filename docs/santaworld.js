// Christmas Eve. A loop from the toy workshop, out over a frozen inlet
// to the high station, through the ice caves and back down to the village.
import {T,V,PI,TAU,group,box,ball,cyl,rod,ring,faces,quad,clamp,batch} from './render.js';
import {frame,point,length,along,wrap} from './track.js';
import {seeded,stamp,ribbonBatch} from './ribbons.js';
import {sign} from './roadsigns.js';
import {tunnels,bridges} from './santa.js';
import {holidayExpress} from './santatrain.js';
import {santaFlight,star,present} from './santaflight.js';
const navy=0x193357,green=0x026454,red=0xe4213a,brown=0x53263a,
 white=0xfffdf4,snow=0xebf6ff,shade=0xb6d3f2,gold=0xffbd31,glow=0xffed91,
 lamps=[0xff5960,0xffe76c,0x41ffda,0xffffff,0xff79c1];
const both=[-1,1];
function bead(g,c,x,y,z,r,h=r,d=r,l=.06){return ball(g,c,x,y,z,r,h,d,l,8)}
function panel(g,c,x,y,z,w,h,d=.1){return box(g,c,x,y,z,w,h,d,0,-1)}
function inside(spans,s,pad=0){return spans.findIndex(([a,b])=>s>=a-pad&&s<b+pad)}
function village(s){return s<200||s>2752||s>883&&s<1017||s>1414&&s<1610||s>2170&&s<2380}
function road(root){
 let a=frame(0),strip;
 for(let s=0;s<length;s+=2){
  if(s%100===0)strip=ribbonBatch(root,460);
  const b=frame(Math.min(s+2,length)),band=strip.between(a,b);
  const tube=inside(tunnels,s),ice=tube===1,bridge=inside(bridges,s),check=s===14,wood=tube===0;
  const road=tube===0?0x3c3243:ice?0x2c4972:bridge===1?0x50516e:0x54648a;
  band(-8,8,0,0,road,-1.23);
  for(let k of both){
   const side=(x,y,u,v,c)=>band(x*k,y*k,u,v,c);
   // Candy stripe kerb with a pinstripe of gold, broken centreline.
   side(7.1,7.32,.015,.016,white);side(7.44,7.53,.018,.018,gold);
   side(8,9,0,.086,s%4?white:red);
   side(9,9,.086,.42,bridge<0&&tube<0?shade:navy);
   side(9,9.56,.42,.49,white);
   if(bridge>=0){
    side(9,9,1.34,1.49,bridge?glow:white);
    side(9.08,9.08,.47,.64,bridge?gold:red);
    side(9.5,9.5,.49,-1.89,navy);
    side(9.5,0,-1.89,-1.89,0x355283);
    if(s%4===0){
     const p=a.at(9.15*k,.47),q=a.at(9.15*k,1.54);
     strip.face(p,q,q.clone().lerp(b.at(9.15*k,1.54),.21),p.clone().lerp(b.at(9.15*k,.47),.21),navy)
    }
   }else if(tube>=0){
    const rib=s%12===0,warm=rib?0xffc26c:0x4d3651,cold=rib?0x88f2ff:0x235881;
    side(9.55,9.55,.37,5.1,wood?rib?brown:0x784230:rib?0x3696bc:0x3f749e);
    side(9.5,9.5,.55,.79,wood?gold:0x26f7ff);
    side(9.5,9.5,4.1,4.4,wood?glow:0xb9fffb);
    side(9.55,6.72,5.1,8.6,wood?warm:cold);
    side(6.72,3.35,8.6,9.49,wood?rib?0xffefcc:0x563b49:rib?0xeaedff:0x3c86c1);
    side(3.35,0,9.49,9.49,wood?warm:cold);
    side(9.64,13,8,10,snow);side(13,0,10,10.8,snow);
    side(13,25,10,.1,shade);side(9.5,36,.18,-.5,snow)
   }else{
    side(9.51,14.3,.4,.12,0xd8edff);
    side(14.3,27,.12,-.15,snow);side(27,41,-.15,-1.95,shade);
    side(41,44,-1.95,-29,0x8fabdb);
    if(s%6===0){
     const p=a.at(k*9.46,.25),q=a.at(k*9.46,1);
     strip.face(p,q,q.clone().lerp(b.at(k*9.46,1),.18),p.clone().lerp(b.at(k*9.46,.25),.18),s%12?red:green)
    }
   }
  }
  if(!check&&s%10<4)band(-.1,.1,.018,.018,0xd3ebff);
  if(check)for(let k=-8;k<8;k++)for(let j=0;j<2;j++){
   const u=frame(s+j),v=frame(s+j+1);
   strip.face(u.at(k,.022),v.at(k,.022),v.at(k+1,.022),u.at(k+1,.022),(j+k)%2?navy:white)
  }
  a=b;if((s+2)%100===0||s+2>=length)strip.finish()
 }
}
function portals(root){
 tunnels.forEach(([a,b],i)=>{
  const ice=i===1,wood=ice?0x4789ba:0x723341;
  for(const s of [a,b]){
   const g=along(root,s);
   if(s===b)g.rotateY(PI);
   for(const k of both){
    box(g,wood,k*12.63,4,0,6,8,1.6);
    box(g,ice?0x6cbbed:red,k*10.1,2.45,.93,.95,5,.35);
    for(let n=0;n<4;n++)box(g,white,k*10.1,1.2*n+.6,1.06,.95,.51,.17);
    box(g,wood,k*9.235,6.95,0,2.45,5.78,1.58).rotation.z=k*.67;
    rod(g,ice?0xacffff:gold,[k*9.49,5,1.22],[k*6.72,8.54,1.22],.196,-1,7);
    bead(g,snow,k*16,1,0,6,3.8,7);
    bead(g,snow,k*14,6,0,3.9,3,4)
   }
   box(g,wood,0,9.81,0,24,1.93,1.61);
   box(g,snow,0,10.94,0,24.5,.53,1.92);
   for(let n=-11;n<=11;n++){
    if(ice)cyl(g,n%2?snow:shade,n,8.52,1,.01,1.04+Math.cos(41*n)*.56,.41,6);
    else bead(g,lamps[(n+11)%5],n,8.94,1,.216,.216,.216,-1)
   }
   batch(g).range=230;
   if(s===a)sign(g,ice?'CRYSTAL CAVE':'NORTH POLE PASS',15,1.97,ice?0x1e498b:green).position.set(0,9.88,1.11)
  }
  for(let s=a+6;s<b;s+=12){
   const g=along(root,s);
   for(const k of both){
    if(ice){
     for(let j=0;j<4;j++){
      const h=2.5+2.9*(.5+.5*Math.sin(s+j*3));
      cyl(g,j%2?0x96eaff:0x6aafff,k*9,h/2,j*2,.76,h,.02,5).rotation.z=k*.16
     }
    }else{
     box(g,brown,k*9.28,2.54,0,.38,5.15,.61);
     rod(g,brown,[k*9.2,4.85,0],[k*6.38,8.31,0],.28);
     box(g,gold,k*8.85,3.18,0,.34,1.43,.66);
     panel(g,glow,k*8.52,3.2,0,.529,1.01,.57)
    }
   }
   if(!ice)box(g,brown,0,8.43,0,13.3,.43,.66);
   batch(g).range=125
  }
 })
}
function bridgesOverIce(root){
 bridges.forEach(([a,b],i)=>{
  const colour=i?0x207792:red;
  for(let s=a+14;s<=b;s+=28){
   const g=along(root,s);
   for(let k of both){
    box(g,0x56779b,7*k,-15,0,3,29,3);
    box(g,colour,9.88*k,4.48,0,1.13,10,1.21);
    box(g,gold,9.88*k,9.51,0,1.44,.23,1.52);
    cyl(g,snow,9.88*k,10.43,0,1.31,1.72,.08,6);
    bead(g,glow,9.88*k,11.36,0,.31,.31,.31,-1);
    const p=frame(s-14),q=frame(s+14);
    for(let side of [p,q]){
     let v=[9.84*k,9.34,0];
     g.updateWorldMatrix(true,false);
     for(let n=1;n<=6;n++){
      const y=2.56+6.78*(1-n/6)**2,u=n/6;
      const end=g.worldToLocal(side.at(9.98*k,0)).multiplyScalar(u);
      const next=[end.x+(1-u)*9.84*k,end.y+y,end.z];
      rod(g,colour,v,next,.129,.08,6);
      rod(g,white,next,[next[0],end.y+.4,end.z],.064,.08,5);
      bead(g,i?0xffe66c:0xfffdce,...next,.222,.222,.222,-1);v=next
     }
    }
   }
   batch(g).range=272
  }
 })
}
function pine(festive){
 const g=group();
 cyl(g,brown,0,1,0,.34,3,.24,6);
 for(let j=0;j<4;j++){
  const y=1+1.78*j,r=3-j*.54,d=4-j*.32;
  cyl(g,j%2?0x056354:0x164863,0,y+d/2,0,r,d,.024,7);
  cyl(g,festive?0x06846a:snow,0,y+d*.68,0,.825*r,d*.84,.01,7);
  if(festive)for(let k=0;k<10;k++){
   const a=k*TAU/10+.31*j;
   bead(g,lamps[(k+j)%5],r*.89*Math.sin(a),y+.72+.25*Math.sin(3*a),r*.89*Math.cos(a),.146,.146,.146,-1)
  }
 }
 if(festive){
  star(g,0,10.36,0,.912);
  present(g,-1.29,0,2,1.51,red);present(g,1.34,.02,1.99,1,0x247ecc)
 }
 return batch(g)
}
function chalet(paint,roof,timber){
 const g=group(),e=timber?9.4:7.21;
 box(g,paint,0,e*.5-1,0,11,e+2,9);
 for(let k of both){
  faces(g,paint,[[-5.5,e-.05,k*4.5],[5.5,e-.05,k*4.5],[0,e+4.06,k*4.5]],[0,1,2]);
  box(g,brown,k*5.43,e*.48,4.52,.37,e*1.04,.26);
  box(g,roof,k*3.04,e+1.843,0,7.71,.42,10.98).rotation.z=-k*.623;
  box(g,snow,k*3.04,e+2.217,0,7.71,.42,11.04).rotation.z=-k*.623;
  box(g,brown,k*2.69,e+1.893,4.57,6.85,.32,.28).rotation.z=-k*.62;
  for(let n=0;n<7;n++){
   const x=.81*n+.41,y=e+3.91-x*.718;
   panel(g,lamps[(n+1)%5],k*x,y,5.59,.235,.239,.216)
  }
  for(let j of [-2.45,.24,2.89]){
   panel(g,0xffca69,5.54*k,e-1.91,j,.12,2,1.42);
   panel(g,0xffb861,5.54*k,1.9,j,.12,2,1.42);
  }
 }
 for(let j=0;j<(timber?3:2);j++){
  box(g,brown,0,3.13*j+.42,4.58,11,.26,.24);
  for(let i=-1;i<=1;i++){
   const x=3.48*i,y=3.14*j+1.98,door=!i&&!j;
   box(g,brown,x,y,4.62,2.05,2.51,.25);
   panel(g,door?green:j?0xffda84:glow,x,y,4.769,1.62,2.13);
   if(!door){
    box(g,brown,x,y,4.86,.105,2.31,.13);
    box(g,brown,x,y+.29,4.86,1.81,.105,.13);
    box(g,white,x,y-1.08,4.94,2.16,.19,.43)
   }else{
    ring(g,green,x,y+.16,4.92,.52,.171,.06,11);
    bead(g,red,x,y-.31,5,.189)
   }
  }
 }
 box(g,green,0,e-3.32,5.1,11,.52,.86);
 box(g,snow,0,e-3.04,5.1,11,.145,.96);
 box(g,brown,3.68,e+2.1,-2,1.27,5,1.27);
 box(g,snow,3.68,e+4.61,-2,1.56,.51,1.56);
 return batch(g)
}
function lantern(){
 const g=group();
 cyl(g,navy,0,2.425,0,.141,4.85,.098,6);
 cyl(g,gold,0,.57,0,.266,1,.185,6);
 cyl(g,navy,0,4.66,0,.42,.22,.426,6);
 cyl(g,glow,0,5.17,0,.36,.852,.45,6,-1);
 cyl(g,navy,0,5.88,0,.61,.595,.08,6);
 cyl(g,white,0,6.02,0,.49,.52,.02,6);
 ring(g,green,0,3.84,.224,.581,.242,.03,11);
 for(let k of both)bead(g,red,.203*k,3.23,.475,.231,.158,.18);
 return batch(g)
}
function snowman(){
 const g=group();
 bead(g,snow,0,1.06,0,1.14);bead(g,white,0,2.32,0,.87);bead(g,snow,0,3.5,0,.707);
 cyl(g,red,0,2.979,0,.72,.345,.722,10);
 box(g,red,.4,2.62,.77,.345,.97,.126).rotation.z=.23;
 cyl(g,navy,0,4.076,0,.78,.18,.782,10);
 cyl(g,navy,0,4.48,0,.499,.7,.477,10);
 cyl(g,red,0,4.22,0,.516,.16,.51,10);
 for(let k of both){
  bead(g,navy,k*.305,3.67,.613,.107);
  rod(g,brown,[k*.6,2.07,0],[k*1.62,2.633,.076],.089);
 }
 for(let j=0;j<3;j++)bead(g,navy,0,2.61-.316*j,.874,.101);
 cyl(g,0xff851d,0,3.41,.94,.188,.814,.004,7).rotation.x=PI/2;
 return batch(g)
}
function skyline(root,rng){
 // Fractured, snow-capped ridges. The snow line varies on every face.
 function peak(x,z,h,r){
  const g=group(root,x,-11,z),n=9;
  const cap=[r*(rng()-.5)*.5,h,r*(rng()-.5)*.6],edge=[],foot=[];
  for(let j=0;j<n;j++){
   const a=TAU*j/n,d=r*(.68+.49*rng()),u=d*Math.sin(a),v=d*Math.cos(a),f=.31+.37*rng();
   edge.push([u*f+cap[0]*(1-f),h*(1-f),v*f+cap[2]*(1-f)]);foot.push([u,0,v])
  }
  for(let j=0;j<n;j++){
   const k=(j+1)%n;
   faces(g,[0xc4d9fd,0xfffbf2,0xa4b5db,0xe3eaff][j%4],[edge[j],edge[k],cap],[0,1,2]);
   quad(g,[0x576eaa,0x7085bc,0x385783][j%3],foot[j],foot[k],edge[k],edge[j])
  }
  batch(g).range=650
 }
 for(let i=0;i<46;i++){
  const a=i*TAU/46,r=678+67*rng();
  peak(380+r*Math.cos(a),-222+r*Math.sin(a),130+152*rng(),95+64*rng())
 }
 for(const [x,z,h,r] of [[-104,-202,89,87],[32,-438,173,117],[379,-837,183,112],[730,-777,151,144],
  [403,-161,97,74],[212,5,64,61],[418,-315,126,64],[742,-162,132,85],[497,237,163,111]])
  peak(x,z,h,r);
 const water=group(root);
 quad(water,0x72b3df,[-950,-5,-1260],[1560,-5,-1260],[1560,-5,860],[-950,-5,860]);
 for(let i=0;i<460;i++){
  const x=-92+941*rng(),z=-776+1020*rng(),w=2+19*rng(),h=1+6*rng();
  quad(water,i%3?0x92cdf6:0xcbebff,[x,-4.96,z],[x+w,-4.96,z+1],[x+w*.84,-4.96,z+h],[x-2,-4.96,z+h*.7])
 }
 batch(water)
}
function tower(g,p){
 box(g,p,0,8,0,7,18,7);
 for(let j=1;j<=3;j++){
  box(g,brown,0,j*4,0,7.51,.41,7.51);
  for(let i of both)panel(g,glow,i*1.64,j*4-2.1,3.55,.766,1.99)
 }
 box(g,snow,0,17.64,0,8.51,.51,8.51);
 cyl(g,red,0,22,0,6.25,8.6,.26,4).rotation.y=PI*.25;
 cyl(g,snow,0,24,0,4.94,6.32,.016,4).rotation.y=PI*.25;
 bead(g,gold,0,27.45,0,.6);
 for(let k=0;k<4;k++){
  const clock=group(g);clock.rotation.y=PI*.5*k;
  ring(clock,gold,0,14.86,3.76,1.97,.22,.24,20);
  cyl(clock,glow,0,14.86,3.73,1.95,.16,1.95,22,-1).rotation.x=PI*.5;
  rod(clock,navy,[0,14.86,3.94],[-.49,16.34,3.94],.111);
  rod(clock,navy,[0,14.86,3.94],[0,15.86,3.94],.165);
  for(let j=0;j<12;j++)panel(clock,brown,1.587*Math.cos(j*PI/6),14.86+1.587*Math.sin(j*PI/6),3.96,.138,.15)
 }
 batch(g).range=365
}
function lights(root){
 const blink=[];
 for(const s of [14,94,897,1004,1438,1546,2220,2322,2812,2914]){
  for(const k of both){
   const g=along(root,s,k*10.42,.17),start=s===14;
   const h=start?10:8;
   for(let i=0;i<Math.floor(h);i++)cyl(g,i%2?white:red,0,i+.5,0,start?.61:.27,1,start?.61:.27,10);
   if(start){
    for(let j=0;j<7;j++)for(let x=0;x<3;x++)
     panel(g,(j+x)%2?navy:white,k*(x+.77),3.8+j,.63,1,1,.2);
    present(g,k*1.61,0,1.12,2.8,green);
    present(g,-.13,0,1.72,1.41,red);
    present(g,k*3.8,0,.86,1.68,0x5b51bf,0x4afce7)
   }
   bead(g,gold,0,h+.12,0,.482);
   star(g,0,h+1.63,0,1.42);
   // Garlands face inwards on each side and leave the flight corridor open.
   for(let n=0;n<12;n++){
    const y=x=>h-1.22-1.48*Math.sin(PI*x/12);
    rod(g,green,[k*n,y(n),0],[k*(n+1),y(n+1),0],.128,.04,6);
    bead(g,lamps[n%5],k*n,y(n)-.24,0,.21,.21,.21,-1)
   }
   batch(g).range=185;
   for(let j=0;j<2;j++){
    const glow=group(g);
    for(let n=j;n<12;n+=2){
     const x=k*n,y=h-1.46-1.48*Math.sin(PI*n/12);
     star(glow,x,y,.235,.332,white)
    }
    batch(glow).range=105;
    blink.push([glow,j+s])
   }
  }
 }
 return t=>{for(let [g,j] of blink)g.visible=Math.cos(t*4.4+j*PI)>.16}
}
function toyMarket(root){
 const booths=['TOY SHOP','COCOA','GIFT WRAP','SWEETS','BELLS','ELF POST'];
 for(let j=0;j<booths.length;j++){
  const k=j%2?1:-1,s=1437+j*28;
  const g=along(root,s,k*15.52,.28);g.rotateY(-k*1.01);
  const paint=j%2?green:red;
  box(g,brown,0,2.22,-1.64,7.53,4.53,.44);
  box(g,paint,0,.924,1.37,7.5,1.81,.83);
  box(g,white,0,1.81,1.37,7.73,.174,1.11);
  for(let i of both){
   box(g,brown,i*3.57,2.55,0,.321,5.05,3.52);
   present(g,i*2.71,1.93,1.42,.91,i===k?0xee4860:0x3e95e6);
   star(g,i*3.39,4.15,2.53,.428)
  }
  // Striped awning with scallops, decorated counter and a toy elf.
  for(let n=-4;n<=4;n++){
   const c=n%2?white:paint;
   box(g,c,n*.916,5.61,0,.925,.25,5.581).rotation.x=.23;
   bead(g,c,n*.916,4.85,2.622,.452,.36,.23);
   bead(g,lamps[(4+n)%5],n*.916,1.5,1.91,.151,.151,.151,-1)
  }
  bead(g,green,0,2.33,.4,.781,.793,.605);
  bead(g,0xffbd92,0,3.169,.62,.67,.662,.644);
  for(let i of both){
   bead(g,navy,i*.233,3.197,1.22,.089,.115,.089);
   bead(g,0xff7369,i*.336,3.02,1.161,.151,.086,.084)
  }
  cyl(g,red,0,3.934,.539,.815,1.014,.037,10).rotation.z=-.27;
  cyl(g,green,0,3.516,.609,.78,.23,.78,10);
  bead(g,gold,.174,4.422,.543,.18);
  batch(g).range=132;
  sign(g,booths[j],6.34,1.34,paint).position.set(0,.846,1.926)
 }
}
function scenery(root,rng){
 const rail=(s,k)=>k<0&&s>2062&&s<2714;
 const trees=[pine(false),pine(true)],lamp=lantern(),man=snowman(),
  houses=[chalet(0xdf5250,brown,true),chalet(0xffdea4,red,false),chalet(0x397d89,brown,false),chalet(0x9d4455,green,true)];
 for(const k of both){
  for(let s=2;s<length;s+=6.8){
   if(inside(bridges,s,5)>=0)continue;
   const f=frame(s),near=village(s),tunnel=inside(tunnels,s,10)>=0;
   for(let j=0;j<(near?1:3);j++){
    if(j===0&&!near&&(tunnel||rng()<.38))continue;
    if(rail(s,k)&&(j===0||near||s<2114||s>2660))continue;
    const x=near?32+5*rng():14+j*9+5*rng();
    stamp(root,trees[0],f.at(k*x,(j===2?-2:-.7)),rng()*6,(.74+.9*rng())*(1+j*.225),202)
   }
  }
  for(let s=10;s<length;s+=23){
   if(inside(bridges,s,10)>=0||inside(tunnels,s,10)>=0||s<20)continue;
   const f=frame(s);
   stamp(root,lamp,f.at(k*10.28,.32),f.yaw-.28*k,1,119)
  }
  let n=0;
  for(let s=k>0?13:22;s<length;s+=18){
   if(!village(s))continue;
   const f=frame(s),yaw=f.yaw-k*(1.26+.22*rng());
   if(s>=1412&&s<1610){
    stamp(root,houses[n++%4],f.at(k*26,.086),yaw,1.17,184);
    continue
   }
   if(rail(s,k)){stamp(root,houses[n++%4],f.at(k*28,.1),yaw,1.17,201);continue}
   if(n%7===4)tower(along(root,s,k*22.74,0),0xe0ab89);
   else stamp(root,houses[Math.floor(4*rng())],f.at(k*20,.088),yaw,.91+.21*rng(),191);
   if(n%3===1)stamp(root,man,f.at(k*12.53,.24),f.yaw-k*.51,1.14,108);
   else if(n%2===0)stamp(root,trees[1],frame(s-6).at(k*14.37,.1),f.yaw-k*.45,1.06,147);
   n++
  }
 }
}
function snowfall(root,rng){
 const snowfield=group(root);
 // A repeating volume surrounding the camera, split into three veils. Flakes
 // are tetrahedra so they don't disappear in side views through the bends.
 const layers=[];
 for(let i=0;i<3;i++){
  const proto=group();
  for(let j=0;j<126;j++){
   const x=rng()*32,y=rng()*24,z=rng()*32,r=.017+.033*rng();
   faces(proto,j%3?white:0x9beaff,[[x,y+r,z],[x-r,y-r,z-r],[x+r,y-r,z-r],[x,y-r,z+r]],[0,1,2,0,1,3,0,2,3,1,2,3])
  }
  batch(proto);
  for(let j=0;j<8;j++)layers.push({g:stamp(snowfield,proto,V()),i,j})
 }
 return (t,q)=>{
  const s=q.s;
  snowfield.visible=inside(tunnels,wrap(s-4),-4)<0;
  if(!snowfield.visible)return;
  const p=point(s);
  for(let {g,i,j} of layers){
   function tile(a,b,w,d){return Math.floor((a-d)/w-.5)*w+b*w+d}
   g.position.set(tile(p.x,j%2,32,1.4*t+i*14),tile(p.y,j>>2,24,-t*(2.2+.73*i)),tile(p.z,(j>>1)%2,32,.7*t))
  }
 }
}
export function santaWorld(root){
 const rng=seeded(4771);
 road(root);skyline(root,rng);bridgesOverIce(root);portals(root);scenery(root,rng);toyMarket(root);
 // Pass the lead pair, then draw level with Santa and pull back to the kart.
 const orbit=new T.CatmullRomCurve3([[7.65,6.4,-42],[8.24,6.27,-37],[8.12,6.59,-30],[7.33,6.75,-23],[5.81,6.76,-18],[3.46,5.72,-11]].map(v=>V(...v)));
 const aim=new T.CatmullRomCurve3([[2.65,6.72,-33.5],[1.32,6.56,-31],[.79,6.47,-27],[.54,6.85,-23],[.17,6.96,-22],[0,6.22,-21]].map(v=>V(...v)));
 let reveal;
 const train=holidayExpress(root),fly=santaFlight(root),sparkle=lights(root),snow=snowfall(root,rng);
 return {
  backdrop:{tour:true,sky:[[13,12,61],[35,47,128],[137,157,228],[247,183,208]],night:.52},
  intro(camera,elapsed,practice){
   const u=practice?.64+clamp(elapsed/1.1)*.36:clamp(elapsed/2.08);
   const f=clamp((elapsed-(practice?.36:1.52))/(practice?.73:.785)),out=f*f*(3-2*f);
   if(out>=1)return false;
   reveal={u,out};
   const eye=camera.position.clone(),q=camera.quaternion.clone();
   camera.position.copy(orbit.getPoint(u));
   camera.lookAt(aim.getPoint(u));
   camera.position.lerp(eye,out);camera.quaternion.slerp(q,out);
   const angle=clamp(82/camera.aspect,49,69);
   camera.fov=angle+(camera.fov-angle)*out;
   return true
  },
  update(t,q,home,cockpit,driving,fx,run){
   fly(t,home?{s:22}:run?.santa,reveal,q.s,run?.sceneTime||0);reveal=null;
   sparkle(t);snow(t,q);train(t)
  }
 }
}
