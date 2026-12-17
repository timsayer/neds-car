// Great Ocean Road • coastal communities, headland walks and surf patrol.
import {group,box,ball,cyl,ring,rod,quad,shade,batch,faces,PI,TAU} from './render.js';
import {frame} from './track.js';
import {seeded} from './ribbons.js';
import {sign} from './roadsigns.js';
const {sin,cos}=Math, sides=[-1,1];
const chalk=0xfff8e5,steel=0xb4c9cc,red=0xeb392a,yellow=0xffcd26,glass=0x225369,
      timber=0x94664a,plank=0xd1a176,bark=0x62412f,ink=0x193044,teal=0x00796e;

function shoulder(root,s,x){
 const f=frame(s),p=f.at(x),g=group(root,p.x,f.at(Math.sign(x)*8).y,p.z);
 g.rotation.y=f.yaw;
 return g
}

// Cut the vector artwork into vertical gores. The same fold reaches the
// stars and field on each side of the cloth, even in the software renderer.
function cloth(patrol){
 const white=0xffffff,blue=0x01246e,scarlet=0xeb1235;
 const vertices=[],colours=[],indices=[];
 const clip=(polygon,distance)=>{
  const result=[];
  polygon.forEach((a,i)=>{
   const b=polygon[(i+1)%polygon.length],u=distance(...a),v=distance(...b);
   if(u>=0)result.push(a);
   if(u*v<0)result.push(a.map((p,j)=>p+(b[j]-p)*u/(u-v)))
  });
  return result
 };
 function panel(col,points,z=0){
  for(let i=0;i<16;i++){
   const strip=clip(clip(points,x=>x-i/8),x=>(i+1)/8-x);
   if(strip.length<3)continue;
   const base=vertices.length;
   strip.forEach(([x,y],j)=>{
    vertices.push([x,-y,z]);colours.push(col);
    if(j>1)indices.push(base,base+j-1,base+j)
   })
  }
 }
 const rect=(col,x,y,w,h)=>panel(col,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
 function star(x,y,r,n=7){
  const points=Array.from({length:2*n},(_,j)=>{
   const t=j*PI/n,d=j%2?r*4/9:r;
   return [x+d*sin(t),y-d*cos(t)]
  });
  for(const d of sides)points.forEach((p,i)=>panel(white,[[x,y],p,points[(i+1)%points.length]],.006*d))
 }
 if(patrol){
  rect(red,0,0,1.5,.5);rect(yellow,0,.5,1.5,.5)
 }else{
  // One hoist unit. Star centres and sizes follow Flags Act 1953, Schedule 1.
  rect(blue,1,0,1,1);rect(blue,0,.5,1,.5);
  star(.5,.75,.15);star(1.5,5/6,1/14);star(1.25,7/16,1/14);
  star(1.5,1/6,1/14);star(1.5+2/9,7/16-1/15,1/14);star(1.6,13/24,1/24,5);
  // Each quarter has a counterchanged saltire and a white-edged cross.
  rect(scarlet,.45,0,.1,.5);
  for(const a of sides){
   rect(scarlet,a<0?0:.55,.2,.45,.1);
   for(const b of sides){
    const x=a<0?0:7/12,y=b<0?0:1/3;
    rect(white,a<0?5/12:.55,b<0?0:.3,1/30,.2);
    rect(white,x,b<0?1/6:.3,5/12,1/30);
    const corner=[[0,0],[5/12,0],[5/12,1/6],[0,1/6]];
    const stripe=(col,min,max)=>{
     const region=clip(clip(corner,(u,v)=>v-.5*u-min),(u,v)=>max-v+.5*u);
     panel(col,region.map(([u,v])=>[a<0?u:1-u,b<0?v:.5-v]))
    };
    const w=Math.sqrt(5)/40,d=w*2/3;
    stripe(blue,-1,-w);stripe(blue,w,1);
    stripe(white,-w,a*b>0?0:-d);stripe(white,a*b>0?d:0,w);
    stripe(scarlet,a*b>0?0:-d,a*b>0?d:0)
   }
  }
 }
 const model=group(null);
 faces(model,colours,vertices,indices);
 const source=batch(model).data;
 // Share the same small set of immutable GPU buffers between all masts.
 return Array.from({length:24},(_,i)=>{
  const v=source.v.slice(),phase=TAU*i/24;
  for(let j=0;j<v.length;j+=11){
   const x=v[j],a=x*5.5-phase,fold=sin(a)*.12+.033*sin(a*2);
   v[j+1]+=x*(.024*sin(a)-.044);
   v[j+2]+=x*.64*fold;
   for(let c=6;c<=8;c++)v[j+c]*=.91+.09*cos(a)
  }
  return {...source,v}
 })
}
let national,patrol;
export function flags(){
 const list=[];
 function mast(root,x,y,z,height,scale,yaw,lifesaving=false){
  const pole=group(root,x,y,z);
  cyl(pole,chalk,0,height/2-1,0,.145,height+2,.073,8);
  cyl(pole,steel,0,.34,0,.23,1,.18,8);
  ball(pole,yellow,0,height+.12,0,.16,.16,.16,.18,8);
  rod(pole,steel,[.18,1,0],[.08,height,0],.023,0,4);
  batch(pole).range=285;
  const flag=group(pole,0,height-.12,0);
  flag.scale.setScalar(scale);flag.range=285;
  const frames=lifesaving?(patrol??=cloth(true)):(national??=cloth(false));
  flag.data=frames[0];
  list.push({flag,yaw,frames,delay:list.length*7})
 }
 function update(t=0){
  for(const {flag,yaw,frames,delay} of list){
   flag.data=frames[(Math.floor(t*26)+delay)%frames.length];
   flag.rotation.y=yaw+.104*sin(t*1.7+delay)
  }
 }
 return {mast,update}
}

// Cedar boardwalk with capped, braced piles and wire balustrades.
function deck(g,w,d,h,drop){
 box(g,bark,0,h-.33,0,w,.48,d);
 for(let i=0;i<d*2;i++)box(g,i%3?plank:0xc59872,0,h-.064,i*.5-d/2+.25,w+.18,.128,.488);
 for(const k of sides){
  for(const j of sides){
   const x=k*(w/2-.53),z=j*(d/2-.53);
   cyl(g,timber,x,h-drop/2,z,.28,drop,.28,7);
   rod(g,bark,[x,h-3.24,z],[x-k*2.84,h-.52,z],.166,0,6)
  }
  for(let i=0;i<=4;i++)box(g,timber,k*w/2,h+.48,d*(i/4-.5),.18,1.36,.18);
  for(let i=1;i<4;i++)box(g,timber,w*(i/4-.5),h+.48,k*d/2,.18,1.36,.18);
  for(const y of [.35,.74,1.14]){
   const top=y>1,c=top?plank:steel,t=top?.19:.038;
   box(g,c,k*w/2,h+y,0,t,t,d);
   box(g,c,0,h+y,k*d/2,w,t,t)
  }
 }
}
function board(g,x,y,z,colour,angle){
 const b=group(g,x,y,z);
 b.rotation.z=angle;
 ball(b,colour,0,0,0,.48,2.02,.145,.27,12);
 ball(b,chalk,0,0,.032,.08,1.94,.164,.1,8);
 for(const k of sides)ball(b,chalk,k*.31,.12,.045,.038,1.29,.122,.12,7);
 quad(b,ink,[.06,-1.12,-.08],[.06,-1.39,-.42],[.06,-1.68,-.49],[.06,-1.56,-.06])
}
function rescue(root,mast){
 const g=shoulder(root,623,-14.2);
 deck(g,9,8,.46,17);
 box(g,chalk,0,1.6,0,5.53,2.39,4.8);
 box(g,red,0,1.04,0,5.65,1.04,4.92);
 box(g,yellow,0,2.6,0,5.85,.56,5.25);
 box(g,glass,0,3.83,0,5.45,1.95,4.75);
 for(const j of sides){
  for(let i=-2;i<=2;i++){
   box(g,chalk,2.74*j,3.87,i*1.19,.124,2,.134);
   box(g,chalk,i*1.37,3.87,2.38*j,.124,2,.134)
  }
  box(g,red,1.698*j,5.65,0,3.74,.29,6.44).rotation.z=-j*.379;
  for(let k=-3;k<=3;k++)box(g,0xeb6246,j*1.69,5.79,k,3.71,.058,.077).rotation.z=-j*.379;
  quad(g,chalk,[-3,4.97,j*2.4],[3,4.97,j*2.4],[0,6.21,j*2.4],[0,6.21,j*2.4]);
  const buoy=ring(g,red,4.62,1.43,j*1.73,.61,.158,.03,16);
  buoy.rotation.y=PI/2;
  for(const k of sides){
   box(g,chalk,4.62,1.43+k*.61,j*1.73,.328,.31,.25);
   box(g,chalk,4.62,1.43,j*1.73+k*.61,.328,.25,.31)
  }
  const stand=group(g,0,0,3.03*j);
  if(j<0)stand.rotation.y=PI;
  for(let i=0;i<3;i++)board(stand,i*1.18-.98,2.37,0,[yellow,red,0x1bb9bf][i],.19-i*.14)
 }
 box(g,chalk,0,4.83,0,6.9,.28,6);
 box(g,red,0,4.66,0,6.64,.12,5.94);
 cyl(g,steel,-1.08,6.84,0,.046,3.41,.03,6);
 for(let i=0;i<3;i++)box(g,ink,-1.08,8.38-i*.26,0,.55+i*.32,.05,.05);
 shade(g,0,.48,0,4.66,4,.44,.69);
 batch(g).range=270;
 for(const k of sides){
  const label=sign(g,'SURF PATROL',6.52,1.18,red,chalk);
  label.position.set(0,4.87,k*3.28);label.rotation.y=k<0?PI:0
 }
 const side=sign(g,'LORNE',4.52,1.39,red,chalk);
 side.position.set(2.85,1.68,0);side.rotation.y=PI/2;
 mast(g,3.68,.46,3.33,7,1.68,.12,true);
 mast(g,-3.66,.46,-3.38,9.26,2.46,.13)
}

function lookout(root,s){
 const g=shoulder(root,s,-14.2);
 deck(g,9,12,.7,60);
 for(const k of sides){
  const telescope=group(g,-2.75,.7,k*3.56);
  telescope.rotation.y=PI/2-k*.4;
  cyl(telescope,steel,0,.12,0,.48,.24,.34,10);
  cyl(telescope,ink,0,.88,0,.178,1.4,.138,8);
  box(telescope,steel,0,1.65,0,.65,.56,.37);
  for(const j of sides){
   rod(telescope,ink,[j*.25,1.94,.32],[j*.25,1.91,-.51],.23,.3,9);
   rod(telescope,steel,[j*.25,1.94,.12],[j*.25,1.925,-.32],.248,.21,9);
   box(g,bark,1.44,.99,k*3.3+j*1.34,.53,.71,.14)
  }
  box(g,plank,1.44,1.38,k*3.3,.86,.18,3.58);
  box(g,timber,1.88,1.78,k*3.3,.16,.66,3.58).rotation.z=-.15;
  shade(g,1.44,.735,k*3.3,1.33,2.5,.52)
 }
 // A gull-wing sunshade over the interpretation board.
 for(const k of sides){
  box(g,bark,1.65,2.42,1.6*k,.24,3.57,.24);
  box(g,teal,1.65,4.23,k*1.12,2.75,.18,2.3).rotation.x=-.18*k
 }
 box(g,timber,1.66,2.52,0,.3,2.34,3.88);
 box(g,chalk,1.86,2.48,0,.14,2,3.53);
 for(let j=0;j<5;j++)box(g,teal,1.946,2.08+j*.18,.71,.056,.091,1.55-j%2*.3);
 for(let j=0;j<7;j++)box(g,j%2?0x88b596:0x36aed2,1.95,2.41,-1.5+j*.21,.06,1.04+.28*sin(j),.208);
 batch(g).range=220;
 const text=sign(g,'LOOKOUT',3.9,.8,teal,chalk);
 text.position.set(1.94,3.4,0);text.rotation.y=PI/2
}


// Both headland reserves have a loop path around the existing eucalypt.
// The buildings are on the narrow end, clear of each fork and the shrubs.
function reserve(root,home){
 const anchor=frame(home?0:2752).pos,g=group(root,anchor.x,anchor.y-1.49,anchor.z);
 g.rotation.y=home?PI:0;
 const park=group(g);
 const point=(a,w)=>[(26+w)*sin(a),.045,-80+(25+w)*cos(a)];
 for(let j=0;j<40;j++){
  const a=j*TAU/40,b=(j+1)*TAU/40;
  quad(park,0xd4bc91,point(a,-1.72),point(a,1.72),point(b,1.72),point(b,-1.72));
  if(j<4||j>35||Math.abs(j-20)<2)continue;
  const p=point(a,2.03),q=point(b,2.03);
  box(park,timber,p[0],.65,p[2],.23,1.51,.23).rotation.y=a;
  for(const y of [.46,1.11])rod(park,plank,[p[0],y,p[2]],[q[0],y,q[2]],.088,0,5)
 }
 // Two sheltered picnic tables, each with integrated benches and an esky.
 for(const k of sides){
  const table=group(park,k*13,0,-104);
  table.rotation.y=k*.59;
  for(const j of sides){
   for(const i of sides)box(table,bark,i*1.36,.6,j*.43,.18,1.6,.19).rotation.x=-j*.73;
   box(table,bark,1.36*j,.53,0,.21,.16,3.62);
   box(table,plank,0,.69,1.5*j,4.28,.18,.62)
  }
  box(table,plank,0,1.26,0,4.28,.23,1.84);
  box(table,teal,.37,1.78,.07,1.31,.88,.87);
  box(table,chalk,.37,2.2,.07,1.4,.18,.93);
  shade(table,0,.048,0,3.9,2.78,.36);
  cyl(table,chalk,-.5,2,0,.07,4,.07,7);
  for(let i=0;i<12;i++){
   const rim=j=>[3.46*cos(j*TAU/12)-.5,3.41,3.46*sin(j*TAU/12)];
   const col=i%2?chalk:k<0?red:teal;
   quad(table,col,rim(i),rim(i+1),[-.5,4.78,0],[-.5,4.78,0]);
   quad(table,col,rim(i),rim(i+1),rim(i+1).map((n,m)=>m===1?n-.24:n),rim(i).map((n,m)=>m===1?n-.24:n))
  }
 }
 batch(park).range=235;
 return g
}

function visitors(root,mast){
 const park=reserve(root,false),g=group(park,0,0,-55);
 box(g,0xa48c72,0,.12,0,15.7,.45,10);
 box(g,bark,0,2.63,-1.43,11.94,4.84,6.67);
 box(g,glass,0,2.67,-1.44,12,3.89,6.86);
 for(const k of sides){
  box(g,teal,0,5.8,k*2.72,16,.43,5.87).rotation.x=k*.335;
  box(g,chalk,0,4.92,k*5.47,16.07,.25,.19);
  for(const j of sides){
   box(g,plank,k*7,2.55,4.5*j,.38,4.94,.38);
   rod(g,timber,[k*7,3,j*4.48],[k*5.1,4.91,j*4.48],.19,0,6)
  }
  for(let i=0;i<5;i++)box(g,timber,k*6.03,2.64,-4.77+i*1.68,.19,4.5,.14);
  quad(g,plank,[k*7,4.92,5.45],[k*7,4.92,-5.45],[k*7,6.63,0],[k*7,6.63,0]);
  for(let j=0;j<9;j++)box(g,0xbf8a5b,k*(3.27+j*.34),2.56,2.06,.19,4.62,.28);
  box(g,teal,k*4.39,2.54,2.28,2.82,2.7,.21);
  box(g,chalk,k*4.39,2.54,2.4,2.52,2.41,.16);
  for(let j=0;j<6;j++)box(g,j?teal:0xd4844b,k*4.39,3.39-j*.31,2.5,1.92-j%3*.29,.149,.05)
 }
 for(let i=-2;i<=2;i++)box(g,plank,i*1.39,2.62,2.03,.15,4.84,.2);
 shade(g,0,.367,0,9,6,.37,.72);
 batch(g).range=278;
 const header=sign(g,'TWELVE APOSTLES',14.1,1.96,teal,chalk);
 header.position.set(0,4.99,5.71);
 const plaque=sign(g,'VISITOR CENTRE',6.85,1,ink,chalk);
 plaque.position.set(0,3.38,2.25);
 mast(park,-9.45,0,-54,10.55,2.62,.23);
 mast(park,6.11,0,-103,10.55,2.62,-1.12)
}

function surfCamp(root,mast){
 const park=reserve(root,true),g=group(park,0,0,-52);
 const van=group(g,-2.23,0,0);
 van.rotation.y=.42;
 // Two-tone surf wagon with a split windscreen, roof rack and longboards.
 box(van,0x13bab7,0,1.45,0,6.96,2.05,3.14,.28);
 box(van,chalk,0,3,0,6.89,1.67,3.04,.26);
 box(van,chalk,0,3.88,0,7.14,.25,3.29,.11);
 for(const k of sides){
  for(let i=-1;i<=1;i++)box(van,glass,i*2.09,3.06,k*1.52,1.89,1.09,.061,.024,.4);
  box(van,steel,0,2.28,k*1.56,6.48,.092,.11);
  for(const j of sides){
   const x=2.28*j;
   rod(van,ink,[x,.71,k*1.27],[x,.71,k*1.59],.721,.03,16);
   rod(van,chalk,[x,.71,k*1.593],[x,.71,k*1.64],.52,.16,14);
   rod(van,steel,[x,.71,k*1.65],[x,.71,k*1.69],.36,.35,12);
   box(van,glass,3.443*k,3.04,j*.68,.056,1.1,1.24,.025,.44);
   ball(van,k<0?0xffedaa:red,3.49*k,1.49,j, .093,.263,.263,.17,8);
   box(van,steel,1.59*k,4.13,1.21*j,.159,.41,.16)
  }
  box(van,chalk,3.49*k,.78,0,.31,.25,3.33,.052);
  box(van,ink,1.59*k,4.37,0,.159,.12,3.11);
  const rack=group(van,0,4.59,k*.67);
  rack.rotation.z=PI/2;rack.rotation.y=PI/2;rack.rotation.order='ZYX';
  rack.scale.set(1.24,1.51,1);
  board(rack,0,0,0,k<0?yellow:red,0)
 }
 shade(van,0,.047,0,5.29,2.62,.57,.66);
 const shack=group(g,4.24,0,.73);
 for(const k of sides)box(shack,plank,k*2.91,2.37,0,.32,5,.32);
 for(let j=0;j<5;j++)board(shack,1.05*(j-2),2.03,.02,[red,chalk,teal,yellow,0xf57143][j],(2-j)*.09);
 box(shack,bark,0,1.24,.34,6.46,.21,.26);
 for(let i=-4;i<=4;i++)box(shack,i%2?teal:chalk,i*.81,5,.32,.81,.15,3.52).rotation.x=.21;
 shade(shack,0,.047,0,4.21,1.48,.42);
 batch(g).range=239;
 const boardName=sign(g,'SURF HIRE',7.22,1.31,ink,chalk);
 boardName.position.set(4.24,4.35,2.86);
 mast(park,-8.94,0,-52,9.51,2.49,-.17)
}

// Wind-pruned coastal scrub. Thin, salt-bleached leaves and the orange
// spikes of banksias break the skyline without hiding the chevron boards.
function headlands(root,home){
 const r=seeded(home?8193:137),s0=home?5824:2752,base=frame(s0).pos;
 const brush=group(root,base.x,base.y-1.49,base.z);
 const plant=(x,z,h,flower)=>{
  const col=[0x809657,0x768d43,0x526e42,0x778e65,0x536d41],c=col[Math.floor(r()*col.length)];
  ball(brush,c,x,h*.42,z,h*1.43,h*.77,h,0,5);
  ball(brush,0x819b5b,x+h*.95,h*.35,z+h*.48,h*.89,h*.73,h*.73,0,5);
  for(let k=0;k<12;k++){
   const a=k*2.4,d=h*(.58+.71*r()),u=x+d*cos(a),v=z+d*sin(a);
   const w=d*.161,l=h*(.93+r()*.52);
   quad(brush,k%3===0?0xa3b66c:0x94a964,[x,h*.72,z],[u-w*sin(a),h*.9,v+w*cos(a)],
    [u,l,v],[u+w*sin(a),h*.77,v-w*cos(a)]).gloss=0;
   if(flower&&k%4===0){
    const stem=[(x+u)*.5,1.04*h,(z+v)*.5],tip=[x*.21+u*.79,l+.56,v*.79+z*.21];
    rod(brush,k===4?0xffb84c:0xf28532,stem,tip,.123,0,5)
   }
  }
 };
 // Short runs of low, weathered fence follow the edge above the sea.
 for(let j=0;j<25;j++){
  const fence=d=>-64-8*sin(.045*d),z=12+6*j,k=home?1:-1;
  box(brush,timber,fence(z),.74,k*z,.24,1.72,.24);
  if(j<24)for(const h of [.67,1.45])rod(brush,plank,[fence(z),h,z*k],[fence(z+6),h,(z+6)*k],.11,.01,5)
 }
 for(let i=0;i<39;i++){
  const s=s0+13+i*7.67+r()*2,edge=frame(s);
  if(Math.abs(s-s0-160)<11)continue;
  const p=edge.at(-14.45-r()*5.4);
  const x=p.x-base.x,z=p.z-base.z;
  if(x< -62-8*sin(.045*Math.abs(z)))continue;
  plant(x,z,1.56+r()*1.18,i%3===1);
  if(i%3)plant(x+2.33,z-1.87,.95+r(),false);
  if(i%4===2){
   const rock=ball(brush,0xcda37c,x-1.51,.49,z+1.94,2.43,1.29,1.53,-1.32,6);
   rock.rotation.z=r()*.64-.32
  }
 }
 for(let i=0;i<16;i++){
  const x=r()*110-46,z=(home?1:-1)*(149+r()*21);
  plant(x,z,1.72+r()*2,false)
 }
 batch(brush).range=290
}

export function ausScenery(root){
 const {mast,update}=flags();
 mast(shoulder(root,16,-11.76),0,0,0,6.92,2.28,.14);
 mast(shoulder(root,16,10.8),0,0,0,6.92,2.28,.14);
 rescue(root,mast);
 headlands(root,false);
 headlands(root,true);
 visitors(root,mast);
 surfCamp(root,mast);
 lookout(root,849);
 lookout(root,2450);
 return update
}
