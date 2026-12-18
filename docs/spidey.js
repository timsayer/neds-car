// Team Spidey. The supplied poster is the model sheet. Surface seams follow
// the three-dimensional suits and the eyes curve back around the masks.
// All instances share their rigid parts, down to the gloves and boot soles.
import {V,PI,TAU,group,faces,batch,ball,cyl,rod,clamp} from './render.js';
import {stamp} from './ribbons.js';

const {sin,cos,abs}=Math;
const red=0xff173d, blue=0x1649be, navy=0x0d1131, ink=0x130f2a;
const rose=0xef267f, aqua=0x20e8dc, white=0xfffcff, frost=0xe1eeff;
const both=[-1,1],kits=new Map();
export const names=['Spidey','Spin','Ghost-Spider','TRACE-E'];
const mix=(a,b,f)=>[16,8,0].reduce((c,n)=>c|Math.round((a>>n&255)*(1-f)+(b>>n&255)*f)<<n,0);
const Y=V(0,1,0);
function shape(code,draw){
 if(!kits.has(code)){const p=group();draw(p);kits.set(code,batch(p))}
 return kits.get(code)
}
function piece(parent,key,draw,x=0,y=0,z=0){
 const q=stamp(parent,shape(key,draw),V(x,y,z),0,1,153);
 q.name=key;return q
}
// An indexed parametric surface. A continuous set of vertex normals keeps
// the highlight running around a mask, even across the last longitude.
function patch(p,m,n,pos,tint,gloss=.06,closed=false){
 const v=[],col=[],tri=[],w=closed?m:m+1;
 for(let j=0;j<=n;j++)for(let i=0;i<w;i++){
  v.push(pos(i/m,j/n));col.push(typeof tint==='number'?tint:tint(i/m,j/n));
  if(i<m&&j<n){
   const a=j*w+i,b=j*w+(i+1)%w;
   tri.push(a,b,b+w,a,b+w,a+w)
  }
 }
 return faces(p,col,v,tri,gloss)
}
// A tapered cross section through a garment or limb. All arm and leg
// meshes run along +Y so the elbow and knee axes stay joined in any pose.
function loft(p,sections,tint,n=14){
 patch(p,n,sections.length-1,(u,v)=>{
  const [y,x,z=x,offset=0]=sections[Math.round(v*(sections.length-1))];
  return [x*sin(TAU*u),y,offset+z*cos(TAU*u)]
 },tint,.085,true)
}
function line(p,c,list,r=.015,g=-1,n=5){
 for(let i=1;i<list.length;i++)rod(p,c,list[i-1],list[i],r,g,n)
}
function smoothLoop(points,n,u){
 const k=u*points.length,j=Math.floor(k),f=k-j;
 const [a,b,c,d]=[-1,0,1,2].map(i=>points[(i+j+points.length)%points.length]);
 return [0,1].map(i=>b[i]+.5*f*(c[i]-a[i]+f*(2*a[i]-5*b[i]+4*c[i]-d[i]+f*(3*(b[i]-c[i])+d[i]-a[i]))))
}
// The large eye surrounds sit on the curved mask, not on a flat visor.
// Each lens has an inset rim, an icy lower reflection and a small catchlight.
function goggles(p,id,project){
 const frame=[ink,red,0xe3147a][id];
 const eye=[[.077,-.32],[.111,-.075],[.256,.184],[.491,.453],[.801,.622],
  [1.009,.564],[1.113,.337],[1.081,.057],[.922,-.229],[.681,-.467],[.403,-.567],[.166,-.523]];
 for(const k of both){
  const scale=id===2?.92:1;
  const aperture=(u,r,depth)=>{
   const [a,h]=smoothLoop(eye,12,u);
   const x=.55+(a-.55)*r*scale,y=.015+(h-.015)*r*scale;
   return project(k*sin(x)*cos(y),sin(y),cos(x)*cos(y),depth)
  };
  const rims=[[1,.052,ink],[.976,.080,frame],[.845,.084,frame],[.812,.065,id===0?0x443a66:ink]];
  patch(p,32,3,(u,v)=>aperture(u,...rims[Math.round(v*3)].slice(0,2)),(u,v)=>rims[Math.round(v*3)][2],.09,true);
  patch(p,32,7,(u,v)=>aperture(u,.809*(1-v),.068+.07*(2*v-v*v)),(u,v)=>{
   const h=smoothLoop(eye,12,u)[1]*(1-v);
   return mix(0xcaedff,0xffffff,clamp((h+.45)*2.15+v*.35))
  },-1,true);
  const hit=project(k*.49,.31,.817,.134);
  ball(p,white,...hit,.086,.077,.06,-1,9)
 }
}
function mask(p,id){
 const colour=[red,0x182044,white][id],hood=id===2,web=id===0;
 const sphere=(x,y,z,w=0)=>[x*(.951+.043*y+w),y*(1.023+w),z*(.91+w)];
 patch(p,34,23,(u,v)=>{
  const h=(v-.5)*PI;return sphere(sin(u*TAU)*cos(h),sin(h),cos(u*TAU)*cos(h))
 },colour,.065,true);
 if(web){
  // Fan the spokes out of the bridge of the nose, around the skull.
  const round=(a,h)=>sphere(sin(a)*sin(h),cos(a)*sin(h),cos(h),.012);
  const spokes=12;
  for(let i=0;i<spokes;i++){
   const a=i*TAU/spokes;
   line(p,ink,Array.from({length:15},(_,j)=>round(a,.021+3.1*j/14)),.0135,-1,4);
   for(const d of [.206,.44,.716,.998,1.35,1.81,2.35,2.87]){
    line(p,ink,Array.from({length:5},(_,j)=>round(a+TAU*j/(spokes*4),d-.095*sin(d)*sin(j*PI/4))),.012,-1,4)
   }
  }
  ball(p,ink,0,0,.92,.042,.046,.02,-1,7)
 }else if(hood){
  // Two contoured layers form the white hood and the berry-coloured,
  // turquoise-stitched lining. The rear point falls behind the neck.
  const shell=(a,d,z=0)=>{
   const width=1.138+z-.074*cos(a),height=1.24+z;
   return [width*sin(a)*sin(d),.14+height*cos(a)*sin(d),1.27*cos(d)-.338]
  };
  const edge=a=>1.026+.175*cos(a)+.108*cos(2*a);
  patch(p,36,14,(u,v)=>shell(TAU*u,edge(TAU*u)+(PI-edge(TAU*u))*v),
   (u,v)=>v===0?0xc5dafc:white,.07,true);
  const liner=(a,v)=>{
   const [x,y,z]=shell(a,edge(a));
   return [x*(1-.196*v),y*(1-.15*v),z-.15*v]
  };
  patch(p,36,4,(u,v)=>liner(TAU*u,v),rose,.03,true);
  for(let i=0;i<24;i++){
   const a=TAU*i/24;
   line(p,aqua,[liner(a,.08),liner(a+.052,.96)],.012);
   line(p,aqua,[liner(a,.61),liner(a+PI/24,.35),liner(a+TAU/24,.61)],.011)
  }
  line(p,white,Array.from({length:55},(_,j)=>shell(j*TAU/54,edge(j*TAU/54))),.056,.11,7)
 }else{
  // Keep the dark mask of Spin glossy but clean, like the reference.
  for(const k of both)line(p,0x323770,Array.from({length:10},(_,i)=>{
   const h=-.8+i*.2;return sphere(k*cos(h)*.999,sin(h),.018,.003)
  }),.012,.06)
 }
 goggles(p,id,sphere)
}
export function crest(p,c,scale=1){
 const g=group(p);g.scale.setScalar(scale);
 ball(g,c,0,-.046,0,.066,.112,.031,-1,10);
 ball(g,c,0,.058,0,.047,.05,.024,-1,9);
 for(const k of both)for(const [y,u,v,d,e] of [
  [.045,.109,.105,.151,.218],[.013,.163,.066,.237,.153],
  [-.021,.159,-.013,.25,-.108],[-.048,.128,-.09,.178,-.225]
 ])line(g,c,[[0,y,0],[k*u,v,-.017],[k*d,e,-.04]],.016,-1);
 return g
}
function suit(p,id){
 const ghost=id===2,spin=id===1,c=[blue,navy,ink][id];
 loft(p,[[-.22,.08,.08],[-.163,.223,.177],[-.034,.353,.278],[.21,.317,.241],[.54,.352,.277],
  [.78,.435,.33],[.935,.445,.301],[1.054,.278,.215],[1.171,.223,.176]],c,20);
 if(ghost){
  patch(p,24,5,(u,v)=>{
   const a=u*TAU,y=.492+.328*(1-abs(cos(a)))+.64*v;
   return [(y<.7?.445:.48)*sin(a),y,.365*cos(a)]
  },white,.079,true);
  ball(p,white,0,1.069,.006,.415,.154,.37,.14)
 }else if(spin){
  crest(p,red,1.34).position.set(0,.731,.342);
  for(const k of both){
   line(p,red,[[k*.17,.78,.34],[k*.328,.94,.226],[k*.47,1,.092]],.047);
   line(p,red,[[k*.20,.71,.34],[k*.405,.785,.176],[k*.451,.831,.043]],.034);
   line(p,red,[[k*.17,.67,.335],[k*.309,.435,.14],[k*.291,.067,.087]],.026)
  }
 }else{
  loft(p,[[.072,.35,.263],[.21,.336,.271],[.37,.219,.258],[.49,.281,.286],
   [.732,.449,.341],[.971,.467,.32],[1.09,.263,.223],[1.19,.234,.19]],red,20);
  for(let i=-2;i<=2;i++)line(p,ink,[[i*.086,.174,.275-abs(i)*.018],[i*.081,.43,.283-abs(i)*.018],
   [i*.162,.748,.35-abs(i)*.053],[i*.132,1.019,.309-abs(i)*.026]],.008);
  for(let i=0;i<3;i++)line(p,ink,[[-.258,.58+i*.182,.265],[0,.53+i*.182,.36],[.258,.58+i*.182,.265]],.008);
  crest(p,ink,1.03).position.set(0,.727,.38)
 }
}
function upper(p,id,leg){
 const c=leg?[blue,navy,ink][id]:[red,navy,white][id];
 const r=leg?.201:.176;
 loft(p,[[-.121,.04],[-.089,.129],[.016,r],[.177,r*1.04],[.394,r*.923],[.637,r*.8],[.734,.085],[.764,.03]],c);
 if(id===0&&!leg){
  for(let i=0;i<3;i++)cyl(p,ink,0,.13+i*.206,0,r*(1.055-i*.05),.012,undefined,12,-1);
  for(let i=0;i<5;i++){
   const a=i*TAU/5;
   line(p,ink,[[sin(a)*r,.028,cos(a)*r],[sin(a)*r*.84,.63,cos(a)*r*.84]],.009)
  }
 }else if(id===2&&!leg){
  loft(p,[[.355,.17],[.458,.17],[.668,.149]],rose);
  for(let i=0;i<2;i++)cyl(p,aqua,0,.42+i*.132,0,.175-i*.013,.018,undefined,12,-1)
 }
}
function lower(p,id,leg){
 const c=leg?[red,navy,ink][id]:[red,red,white][id];
 loft(p,[[-.112,.054],[0,.145],[.146,leg?.175:.157],[.38,.142],[.578,.117],[.686,.081]],c,14);
 if(!id){
  for(const y of [.102,.284,.462])cyl(p,ink,0,y,0,(leg?.19:.179)-y*.083,.018,undefined,12,-1);
  for(let i=0;i<6;i++){
   const a=i*TAU/6;
   line(p,ink,[[sin(a)*.158,.019,cos(a)*.158],[sin(a)*.174,.155,cos(a)*.174],[sin(a)*.118,.58,cos(a)*.118]],.007)
  }
 }else if(id===1){
  if(leg)loft(p,[[.268,.158],[.374,.155],[.573,.129],[.633,.11]],red);
  else loft(p,[[-.112,.054],[0,.162],[.153,.167],[.344,.155]],navy)
 }
 if(!leg){
  cyl(p,id===2?aqua:navy,0,.527,0,.147,.089,.15,12);
  cyl(p,white,0,.556,0,.154,.026,.156,12,-1)
 }
}
function glove(p,id,open,k){
 const col=id===2?white:red;
 ball(p,col,0,.084,0,.148,.175,.123,.09,12);
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.072,y=.195-abs(x)*.12;
  if(open&&(i===0||i===3)){
   const b=[x*1.46,y+.111,.009],d=[x*1.88,y+.21,-.007];
   line(p,col,[[x,y,0],b,d],.043,.09,7);
   ball(p,col,...d,.041,.043,.043,.08,8)
  }else ball(p,col,x,y,.078,.05,.072,.078,.1,8)
 }
 line(p,col,[[.097*k,.076,.041],[.179*k,.144,.097],[(open?.232:.119)*k,.187,.127]],.061,.1,6);
 ball(p,col,(open?.232:.119)*k,.187,.127,.056,.058,.065,.1,8)
}
function boot(p,id){
 const c=[red,red,aqua][id];
 ball(p,c,0,.031,.076,.154,.163,.244,.11,12);
 ball(p,c,0,.085,.212,.172,.127,.202,.104,12);
 ball(p,id===2?white:navy,0,.153,.156,.171,.071,.267,.084,12)
}
function limb(g,a,b,len){
 const v=b.clone().sub(a);g.position.copy(a);g.scale.y=v.length()/len;
 g.quaternion.setFromUnitVectors(Y,v.normalize())
}
function unit(start,x,y,z,l){return start.clone().addScaledVector(V(x,y,z).normalize(),l)}
export function hero(parent,id,side=1){
 const g=group(parent);g.name=names[id];g.moving=true;
 const head=piece(g,'mask'+id,p=>mask(p,id),0,1.996,.002);
 piece(g,'suit'+id,p=>suit(p,id));
 const hands={},legs=[];
 for(const k of both){
  const a=piece(g,'arm'+id,p=>upper(p,id,false)),b=piece(g,'wrist'+id,p=>lower(p,id,false));
  const open=k!==side;
  const hand=piece(g,'glove'+id+open+k,p=>glove(p,id,open,k));
  const leg=piece(g,'leg'+id,p=>upper(p,id,true)),shin=piece(g,'shin'+id,p=>lower(p,id,true));
  const foot=piece(g,'boot'+id,p=>boot(p,id));
  hands[k]=hand;legs.push({k,a,b,hand,leg,shin,foot})
 }
 function pose(t,reach=0,swing=0,tuck=0){
  const wave=sin(3.84*t+id*2.7),kick=sin(4.6*t+id*.87);
  head.rotation.set(-.013+.057*wave,-side*(.127+.141*sin(t*2.5+id)),side*(.092+.069*wave),'YXZ');
  for(const {k,a,b,hand,leg,shin,foot} of legs){
   const high=k===side,start=V(.398*k,.905,0);
   const elbow=high?unit(start,k*.737,.41+.147*swing,.106,.707):
    unit(start,k*(.75-.32*reach),.042+.15*wave,.459+.353*reach,.684);
   const wrist=high?unit(elbow,k*(.267+.23*kick),1,.137*wave,.631):
    unit(elbow,k*(.443-.49*reach),.095+.34*wave,.72,.613);
   limb(a,start,elbow,.66);limb(b,elbow,wrist,.606);
   hand.position.copy(wrist);
   hand.rotation.set(high?.141:.06+.09*kick,-k*.519,-k*(high?.21+.20*kick:.37+.15*wave),'YXZ');
   const hip=V(.179*k,.006,0),fold=k===side;
   const knee=fold?unit(hip,k*.74,-.115+.368*kick,.776,.662):unit(hip,k*.524,-.765+.691*tuck,.106+.202*wave+.567*tuck,.662);
   const heel=fold?unit(knee,-k*.323,-.692,-.685+.311*wave,.605):unit(knee,k*.42-.38*k*tuck,-.634+.204*kick,-.678-.25*tuck,.624);
   limb(leg,hip,knee,.665);limb(shin,knee,heel,.61);
   foot.position.copy(heel);foot.rotation.set(fold?.14+.37*kick:-.441+.126*wave,k*(fold?.498:.35),k*.421,'YXZ')
  }
 }
 pose(0);return {g,pose,grip:hands[side],cast:hands[-side]}
}

// TRACE-E's tiny hydraulic legs scissor in two alternating sets of four.
export function trace(parent){
 const g=group(parent);g.moving=true;g.name=names[3];
 const shell=piece(g,'trace',p=>{
  ball(p,navy,0,-.075,-.19,.491,.298,.663,.26,16);
  ball(p,red,0,.066,-.298,.538,.343,.619,.36,16);
  for(const k of both){
   ball(p,blue,k*.47,.168,-.344,.068,.134,.29,.16,10);
   ball(p,white,k*.511,.176,-.274,.043,.062,.111,-1,8)
  }
  ball(p,navy,0,-.035,.375,.568,.41,.424,.28,16);
  ball(p,red,0,.081,.476,.544,.404,.367,.28,16);
  for(const k of both){
   const a=group(p,k*.211,.05,.788);a.rotation.set(.18,k*.284,-k*.446,'YXZ');
   ball(a,navy,0,0,0,.187,.255,.077,.15,12);
   ball(a,white,0,.008,.027,.158,.21,.074,.14,12)
  }
 });
 const legs=[];
 for(const k of both)for(let i=0;i<4;i++){
  const a=group(g,k*.35,-.06,.248-i*.22);
  const p=piece(a,'hydraulic',q=>{
   rod(q,navy,[0,0,0],[.5,.416,0],.073,.15,7);
   rod(q,frost,[.17,.145,0],[.414,.35,0],.081,.23,7);
   ball(q,navy,.49,.416,0,.125,.12,.12,.2,8);
   ball(q,red,.49,.416,0,.146,.11,.135,.23,8)
  });
  const b=piece(p,'paddle',q=>{
   rod(q,navy,[0,0,0],[.33,-.73,0],.064,.2,7);
   ball(q,red,.227,-.476,0,.118,.268,.104,.2,9).rotation.z=.441;
   ball(q,navy,.33,-.744,0,.088,.114,.076,.23,8)
  },.49,.416,0);
  a.rotation.y=(k===1?0:PI)+k*(i-1.5)*.698;
  legs.push({i,k,p,b})
 }
 return {g,pose(t){
  shell.rotation.set(.088*sin(t*8),.172*sin(t*3.7),.083*cos(t*5));
  for(const {i,k,p,b} of legs){
   const cycle=t*10+PI*i+k*1.57;
   p.rotation.z=.24*sin(cycle);
   p.rotation.y=.204*cos(cycle);
   b.rotation.z=.228*cos(cycle)-.225
  }
 }}
}

// Reuse the masks on the three rooftop relay emblems.
export function relayMask(parent,id){
 return piece(parent,'mask'+id,p=>mask(p,id))
}
