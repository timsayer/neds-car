// Wildlife on the verge is scenery. Animation is local to each animal and
// never writes a kart position, steering input or collision volume.
import {T, PI, TAU, group, mesh, ball, rod, quad, shade, batch} from './render.js';
import {frame} from './track.js';
import {seeded} from './ribbons.js';

const {cos,sin,abs,max,min}=Math, sides=[-1,1];
const charcoal=0x25222a,ivory=0xfff5dc,eye=0x140f17;
const coats=[
 [0xcf773f,0x9e4c29,0xffdfab,0x5f3727],
 [0xb47d59,0x875638,0xf7dfbe,0x4b332b],
 [0xe19a58,0xb86936,0xffebc4,0x774537]
];
const greys=[
 [0x859099,0x596576,0xbfc7c7],[0x968f8c,0x655f63,0xd7d1c6],
 [0xa9aeb0,0x757980,0xeee6da]
];
function spot(g,c,x,y,z,w,h,d,a=0,n=8){
 const b=ball(g,c,x,y,z,w,h,d,.013,n);
 b.rotation.x=a;
 return b
}
function tint(c,k){
 return min(255,Math.round((c>>16)*k))<<16 |
        min(255,Math.round((c>>8&255)*k))<<8 | min(255,Math.round((c&255)*k))
}
// Skin a tapered limb, tail or branch along a curve in its sagittal plane.
// Sections carry lateral and dorsoventral radii and optional changes of coat.
function sweep(g,c,rows,n=9){
 const v=[],idx=[],colors=[];
 rows.forEach(([x,y,z,w,d=w,color=c],i)=>{
  const a=rows[max(0,i-1)],b=rows[min(i+1,rows.length-1)];
  const angle=Math.atan2(b[2]-a[2],b[1]-a[1]);
  for(let j=0;j<n;j++){
   const u=j*TAU/n,k=sin(u)*d;
   v.push(x+w*cos(u),y-k*sin(angle),z+k*cos(angle));
   colors.push(tint(color,.97+.05*sin(j*1.17+2*i)));
   if(i){
    const l=i*n+j,m=i*n+(j+1)%n;
    idx.push(l-n,l,m,m,m-n,l-n)
   }
  }
 });
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3));
 geo.setIndex(idx);geo.computeVertexNormals();
 return mesh(g,geo,colors,0,0,0,.02)
}
function bead(g,x,y,z,r,k){
 spot(g,eye,x,y,z,r*.9,r,r,.0,9).gloss=.39;
 spot(g,0xfff8ea,x+.39*k*r,y+.38*r,z+.78*r,r*.24,r*.24,r*.24).gloss=-1
}
function rooHead(g,[coat,russet,bib,brown]){
 // Narrowing cheek and muzzle, pale tear stripes and dark, cupped ear tips.
 sweep(g,coat,[[0,0,-.3,.01],[0,.04,-.22,.2,.21],[0,.03,-.04,.285,.277],
  [0,.024,.15,.262,.221],[0,-.025,.28,.201,.164],[0,-.069,.45,.153,.131],
  [0,-.078,.5,.072,.074,brown]],12);
 spot(g,bib,0,-.172,.234,.177,.091,.235,.08);
 spot(g,charcoal,0,-.046,.48,.157,.096,.103);
 for(const k of sides){
  spot(g,eye,k*.112,-.042,.548,.038,.031,.028);
  spot(g,bib,k*.205,-.064,.2,.059,.048,.182,.22);
  spot(g,brown,k*.21,.043,.169,.068,.082,.1);
  bead(g,k*.243,.057,.172,.061,k);
  const e=group(g,k*.106,.143,-.095);
  e.rotation.set(-.3,-k*.23,-k*.26);
  sweep(e,coat,[[0,0,0,.07],[0,.17,0,.11,.084],[0,.38,0,.126,.081],
    [0,.565,0,.072,.057,brown],[0,.645,.016,.003,.003,brown]]);
  spot(e,bib,0,.339,.053,.097,.223,.046);
  spot(e,russet,0,.307,.068,.064,.175,.043)
 }
}
function rooTorso(g,c,pouch){
 const [coat,russet,bib,brown]=c;
 sweep(g,coat,[[0,.77,-.26,.16,.16],[0,.94,-.22,.377,.47],[0,1.2,-.12,.436,.548],
  [0,1.55,.04,.371,.484],[0,1.87,.181,.308,.357],[0,2.11,.249,.212,.23],
  [0,2.31,.273,.185,.172],[0,2.53,.329,.188,.19]],13);
 spot(g,bib,0,1.507,.325,.29,.681,.228,.417,11);
 spot(g,bib,0,2.153,.409,.172,.381,.123,.21);
 for(const k of sides){
  sweep(g,coat,[[k*.19,2.01,.23,.061],[k*.289,1.866,.274,.144],
   [k*.339,1.619,.241,.106],[k*.325,1.54,.315,.084],
   [k*.271,1.411,.553,.073],[k*.236,1.341,.626,.066,.065,brown],
   [k*.243,1.239,.623,.061,.07,brown],[k*.268,1.178,.576,.013,.013,brown]]);
 }
 if(pouch){
  spot(g,coat,0,1.149,.41,.315,.344,.227,.35);
  spot(g,russet,0,1.379,.467,.284,.156,.163,.18);
  const baby=group(g,0,1.535,.631);
  baby.scale.setScalar(.584);baby.rotation.y=.53;
  rooHead(baby,coats[2]);
  for(const k of sides)spot(g,bib,k*.154,1.36,.655,.058,.071,.049)
 }
}
function rooLegs(g,[coat,russet,bib,brown]){
 for(const k of sides){
  const leg=group(g,k*.313,0,k*.053);
  spot(leg,coat,0,-.081,.106,.257,.535,.321,-.74,11);
  sweep(leg,russet,[[0,-.274,.296,.174],[0,-.45,.318,.141],[0,-.559,.226,.116],
   [0,-.781,-.136,.093],[0,-.892,-.216,.074],[0,-.979,-.192,.075],
   [0,-1.034,.043,.085,.056,brown],[0,-1.051,.469,.102,.067,brown],
   [0,-1.063,.602,.09,.054,charcoal],[0,-1.087,.728,.006,.005,charcoal]]);
  spot(leg,tint(coat,1.09),k*.228,-.139,.068,.024,.165,.089,-.66)
 }
}
function rooTail(g,[coat,russet,bib,brown]){
 sweep(g,coat,[[0,.016,.051,.229],[0,-.06,-.26,.251],[0,-.264,-.54,.203],
  [0,-.525,-.818,.158],[0,-.788,-1.13,.128],[0,-.93,-1.47,.096,.098,russet],
  [.03,-.99,-1.91,.068,.067,russet],[.174,-1.01,-2.347,.052,.049,brown],
  [.31,-1.04,-2.596,.006,.006,brown]],10)
}
function koalaHead(g,[coat,dark,frost],sleep){
 // Broad, flattened nose, almond eyes, white chin and contrasting ear ruffs.
 spot(g,coat,0,0,0,.636,.492,.478,0,14);
 spot(g,ivory,0,-.233,.229,.464,.238,.273,0,11);
 for(const k of sides){
  const ear=group(g,k*.546,.218,-.075);
  ear.rotation.y=-k*.22;
  spot(ear,dark,0,0,0,.315,.342,.184,0,11);
  spot(ear,ivory,k*.023,.016,.046,.282,.303,.156,0,10);
  spot(ear,0xaa8980,k*.029,-.016,.095,.193,.209,.13);
  spot(ear,0x7a6263,k*.035,-.047,.126,.131,.166,.118);
  for(let i=0;i<13;i++){
   const a=i*.278-.99,r=.301+.028*sin(i*4);
   const tuft=spot(ear,i%3?frost:ivory,k*r*cos(a),r*sin(a),.06,.081,.041,.071,0,5);
   tuft.rotation.z=k*a
  }
  spot(g,frost,k*.346,-.131,.293,.219,.139,.096).rotation.z=k*.38;
  spot(g,sleep?coat:dark,k*.295,.024,.37,.109,.098,.061);
  if(sleep)spot(g,eye,k*.291,.008,.426,.091,.014,.025);
  else bead(g,k*.291,.026,.416,.07,k);
  spot(g,frost,k*.318,.152,.351,.107,.039,.046).rotation.z=-k*.21
 }
 spot(g,charcoal,0,-.034,.456,.139,.215,.126,-.177,12).gloss=.18;
 for(const k of sides)spot(g,eye,k*.086,-.131,.536,.043,.064,.033,-.3);
 spot(g,0x544441,0,-.277,.505,.091,.014,.019)
}
function koalaBody(g,[coat,dark,frost]){
 spot(g,coat,0,0,0,.509,.719,.478,.143,12);
 spot(g,ivory,0,.084,.254,.416,.576,.313,.141,11);
 for(const k of sides){
  spot(g,coat,k*.367,-.308,.188,.235,.307,.319,-.77,10);
  spot(g,dark,k*.295,-.521,.413,.136,.122,.175,.39);
  // Forearms curl forward to clasp the fork in the gum.
  sweep(g,coat,[[k*.289,.434,.166,.093],[k*.419,.305,.247,.146],
   [k*.447,.14,.386,.135],[k*.351,.07,.516,.117],
   [k*.213,.036,.679,.098,.097,dark],[k*.148,.01,.711,.064,.069,dark]]);
  for(let j=-1;j<=1;j++){
   spot(g,charcoal,k*(.166+j*.045),-.033,.761,.022,.066,.029,.28,5);
   spot(g,charcoal,k*(.292+j*.057),-.557,.551,.031,.067,.043,-.44,5)
  }
  for(let j=0;j<3;j++)spot(g,frost,k*.493,-.113+j*.091,-.062,.026,.049,.078,.22,5)
 }
}

function gum(g,h,r,childSide){
 const bark=0xbda384,grey=0x8d7766;
 // Eucalypt trunk with pale streaks of peeling bark and a lower fork.
 sweep(g,bark,[[0,-2,-.7,.39],[0,.3,-.68,.309],[0,h-.36,-.51,.236],
  [0,h+.37,-.6,.19],[.42,h+1.91,-.74,.161],[.24,h+3,-.43,.11]],10);
 rod(g,grey,[.13,-1,-.43],[.132,h-.37,-.321],.048,0,5);
 rod(g,0xe9d7b1,[-.076,.26,-.427],[-.076,h-.8,-.194],.077,0,5);
 rod(g,grey,[0,h-1.02,-.51],[0,h-.689,.5],.145);
 rod(g,bark,[0,h-.7,.459],[0,h+.14,.593],.133);
 if(childSide){
  rod(g,grey,[0,h-.92,-.413],[childSide*.667,h-.399,.349],.106);
  rod(g,bark,[childSide*.667,h-.399,.349],[childSide*.482,h+.07,.605],.081)
 }
 const leaves=[0x386b55,0x608550,0x779a59,0x789774,0x477c67];
 for(let j=0;j<5;j++){
  const a=j*2.4+r()*.3,x=(1.24+r()*.729)*cos(a),y=h+2.17+r()*1.36,z=sin(a)*1.54-.3;
  rod(g,j%2?bark:grey,[.18,h+1.09,-.65],[x,y,z],.085,0,6);
  spot(g,leaves[j],x,y+.38,z,1.38,.58,.936,.17,7);
  // Narrow hanging leaves, each with a folded central vein.
  for(let k=0;k<17;k++){
   const u=2.43*k,f=.59+r()*.56,l=.43+r()*.639;
   const px=x+cos(u)*f,py=y+.33+r()*.27,pz=z+sin(u)*f;
   const c=leaves[(k+j)%5],d=tint(c,.83);
   const top=[px,py,pz],tip=[px+cos(u)*.571,py-l,pz+sin(u)*.58];
   const leaf=w=>[px+cos(u)*.362+w*sin(u),py-l*.47,pz+sin(u)*.38-w*cos(u)];
   quad(g,c,top,leaf(.111),tip,leaf(0)).gloss=0;quad(g,d,tip,leaf(-.111),top,leaf(0)).gloss=0
  }
 }
 batch(g).range=182
}
// Anchor to the same level strip as the terrain ribbon. Its shoulder runs
// east/west even when the road azimuth swings around a headland.
function verge(root,s,side,step){
 const f=frame(s),p=f.at(8*side);
 const g=group(root,p.x+step*side,p.y-(side<0?.15:.08),p.z);
 g.rotation.y=f.yaw;return g
}

// Wind-blown tussocks and flowering heath grow in clumps. Keep them low
// between the rail and the animals. Taller banksias sit under the cutting.
function margins(root,r){
 const grasses=[0x49643c,0x8c993d,0xa6b35a,0xb99954];
 const gums=[0x245247,0x376452,0x497d64,0x699970];
 for(const [start,end] of [[410,509],[1443,1502],[1959,2068]]){
  const forest=start>1900;
  for(let a=start;a<end;a+=42){
   const tile=group(root);
   for(const k of sides)for(let s=a;s<min(a+42,end);s+=.95+4.7*r()){
    const base=verge(tile,s,k,1.49+r()*1.82);
    base.position.y-=.14;
    const scale=.35+1.02*r(),petals=r()>.49?0xffd355:0xfff9dc;
    for(let i=0;i<19;i++){
     const t=i*2.41,stretch=scale*(.27+.51*r());
     const x=cos(t)*stretch,z=sin(t)*stretch,h=scale*(.46+r()*.54);
     const c=(forest?gums:grasses)[i%4];
     const w=.093;
     quad(base,c,[x*.13,0,z*.13],[x*.53+w*sin(t),h*.73,z*.49-w*cos(t)],[x,h*.82,z],
      [x*.49-w*sin(t),h*.51,z*.51+w*cos(t)]).gloss=0;
     if(i<4&&r()<.39)spot(base,petals,x,h*.79,z,.069,.097,.079,0,5)
    }
    if(k>0&&r()<.66){
     const bush=verge(tile,s,1,5.5+r()*.88);
     for(let j=0;j<5;j++){
      const w=.7+r()*.86;
      spot(bush,gums[(j+1)%4],.49*sin(j*2.4),-.16+j*.25,cos(j*2.4)*1.29,w,.81,w*.88,.21,6).gloss=0
     }
    }
   }
   batch(tile).range=108
  }
 }
 // A second, taller storey above the low forks in the Otways. Leave the
 // gaps in front of the joeys open in both directions.
 for(const [at,side] of [[1964,1],[1976,-1],[1986,1],[1998,-1],[2014,1],
                        [2028,-1],[2043,1],[2060,1],[2063,-1]]){
  const g=verge(root,at,side,side===1?5.34:4.69);
  const h=13+r()*7,bark=0x91795f,light=0xcdba96;
  sweep(g,bark,[[0,-2,0,.58],[0,1,.12,.473],[0,h*.53,.7,.361,.387,light],
    [-side*.92,h*.78,.533,.268],[0,h,-.46,.094]]);
  rod(g,light,[.21*side,-1,.447],[.17*side,h*.44,.902],.066,0,5);
  for(let j=0;j<6;j++){
   const a=j*2.49;
   const x=-side*(1.94+.72*j)+sin(a)*2,z=cos(a)*4.33,y=h+r()*3.05;
   rod(g,bark,[-side*.64,h*.691,.588],[x,y,z],.136,0,6);
   for(let i=0;i<4;i++){
    const w=1.61+r()*1.59,leaf=gums[(i+j)%4];
    spot(g,leaf,x+sin(2.4*i),y+sin(a+i),z+cos(i)*1.57,w,1.63,w*.94,.143,7).gloss=0
   }
  }
  batch(g).range=220
 }
}

// Alternate Australian routes share the same mob models, with independent
// animation state and their own shoulder profile and turnaround distance.
export {spot,sweep,bead};
export function coastCast(root,r,place,mirror){
 const live=[],parts=new Map();
 // Detailed rigid pieces are reused across the mobs. Each animal has
 // independent hinges for movement without re-uploading its geometry.
 function part(g,fn,palette,index,x,y,z,extra=false){
  const id=fn.name+index+Number(extra);
  if(!parts.has(id)){
   const p=group(null);fn(p,palette[index],extra);parts.set(id,batch(p).data)
  }
  const p=group(g,x,y,z);p.data=parts.get(id);p.range=135;return p
 }
 function roo(s,k,turn,scale,c,mode,step){
  const base=place(root,s,k,step),pose=group(base);
  pose.rotation.y=turn;pose.scale.setScalar(scale);
  const phase=r()*TAU,rate=1.47+.59*r();
  const shadow=group(pose);shade(shadow,0,.038,-.39,.913,1.47,.48,.34);
  batch(shadow).range=85;
  const hip=group(pose,0,1.114,0),torso=group(hip);
  part(torso,rooTorso,coats,c,0,-1.114,0,mode==='mum');
  const tail=part(hip,rooTail,coats,c,0,0,-.178);
  const feet=part(hip,rooLegs,coats,c,0,0,0);
  const head=part(torso,rooHead,coats,c,0,1.457,.391);
  const face=sin(turn)*k<0?-.37*k*cos(turn):0;
  if(mode==='hop'){
   // Three bounding strides parallel to the rail, then a pause. Trigger
   // on approach so each pass sees motion, without hopping in place.
   const end=place(null,s+(cos(turn)>0?-12:12),k,step);
   const home=base.position.clone(),frameYaw=base.rotation.y;
   let start=null;
   live.push([s,(t,d)=>{
    if(d>136||start>t)start=null;
    if(d<65&&start===null)start=t;
    const elapsed=start===null?0:min(1,(t-start)/1.89);
    const f=(elapsed*3)%1,hop=4*f*(1-f),run=min(1,elapsed*14,(1-elapsed)*14);
    base.position.lerpVectors(home,end.position,elapsed);
    base.rotation.y=frameYaw+(end.rotation.y-frameYaw)*elapsed;
    hip.position.y=1.114+hop*.917;
    torso.rotation.x=run*.42+hop*.385;
    tail.rotation.x=.03+hop*.242;
    feet.rotation.x=sin(f*TAU)*.496;
    head.rotation.x=-.59*torso.rotation.x;
    head.rotation.y=face+.11*sin(t*rate+phase);
    shadow.scale.setScalar(1-.29*hop)
   }]);
  }else{
   live.push([s,t=>{
    const breath=sin(rate*t+phase);
    const nibble=mode==='graze'?1.418+.08*breath:0;
    torso.rotation.x=nibble+.032*breath;
    tail.rotation.y=.11*breath;
    head.rotation.y=face+.28*sin(t*1.28+phase);
    head.rotation.x=.103*sin(t*2.09+phase)-.24*nibble
   }])
  }
 }
 function tree(s,k,turn,scale,index,h,child=false,sleep=false){
  // The shoulder narrows across the steep entry to the Otway cutting.
  const base=place(root,s,k,s===1974?5.32:k>0?3.6:3.08);
  const stem=group(base);stem.rotation.y=turn;stem.scale.setScalar(scale);
  const side=sin(turn*2)>0?1:-1;
  gum(group(stem),h,r,child?side:0);
  const phase=r()*TAU;
  function bear(x,y,z,size,c,angle,baby){
   const body=group(stem,x,y,z);
   body.scale.setScalar(size);body.rotation.y=angle;
   part(body,koalaBody,greys,c,0,0,0);
   const head=part(body,koalaHead,greys,c,0,.694,.093,sleep&&!baby);
   live.push([s,t=>{
    const wave=t*(baby?2.4:1.61)+phase+x;
    head.rotation.y=.28*sin(wave)+.115*cos(wave*.6);
    head.rotation.z=(sleep?.297:.14)*cos(wave*.874);
    head.rotation.x=(sleep?.349:.02)+.094*sin(2.03*wave);
    head.position.y=.707+.026*cos(wave)
   }])
  }
  bear(0,h,0,1,index,0,false);
  if(child){
   bear(side*.611,h-.036,.26,.541,2,-side*.393,true)
  }
 }
 function update(t,q){
  const s=q&&Number.isFinite(q.s)?min(q.s,mirror-q.s):null;
  for(const [at,animate] of live){
   const d=s===null?0:abs(at-s);
   if(d<145)animate(t,d)
  }
 }
 return {roo,tree,update}
}
export function coastFauna(root){
 const r=seeded(4658),{roo,tree,update}=coastCast(root,r,verge,5824);
 // A lookout, a doe with a joey, grazing animals, and two bounding juveniles.
 roo(419,1,-1.14,1.38,0,'mum',3.88);
 roo(425,1,-.74,.97,2,'graze',4.14);
 roo(436,-1,1.16,1.14,1,'look',3.62);
 roo(450,1,-1.98,1.32,2,'look',4.1);
 roo(456,1,-1.16,1.19,1,'mum',4.34);
 roo(463,-1,3.06,1.26,0,'hop',3.27);
 roo(471,1,-.86,.976,2,'graze',3.56);
 roo(479,1,-1.48,1.37,0,'look',3.31);
 roo(488,-1,1.95,1.169,1,'mum',2.91);
 roo(502,1,-.062,1.318,2,'hop',3.21);

 tree(1454,1,-.784,1.63,0,1.76,true);
 tree(1473,-1,2.213,1.48,1,2.15);
 tree(1494,1,-2.17,1.44,0,1.39,false,true);
 tree(1974,1,-.983,1.65,1,1.51);
 tree(1989,-1,1.221,1.51,0,2.35,true);
 tree(2003,1,-2.141,1.32,1,1.76,false,true);
 tree(2018,-1,.88,1.69,0,1.64);
 tree(2034,1,-.983,1.645,0,1.9,true);
 tree(2052,-1,2.34,1.476,1,1.77);
 margins(root,r);
 return update
}
