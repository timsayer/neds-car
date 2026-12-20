// Immersive original quest scenery.  Each chapter has an enclosing volume
// and a playable passage through it.  All physical models stay outside the
// existing kart clearance or above the camera envelope.
import {along,frame,length,openRoad} from './track.js';
import {PI,TAU,ball,batch,box,clamp,cyl,faces,group,ring,rod,shade} from './render.js';
import {stamp,seeded} from './ribbons.js';
import {sign} from './roadsigns.js';
import {sealScene} from './ringsscenes.js';
import {terrainHeight} from './ringsterrain.js';
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const colour=(c,k)=>((Math.round((c>>16)*k)<<16)|(Math.round((c>>8&255)*k)<<8)|Math.round((c&255)*k));
const stone=0x938e82,white=0xe2ddcd,bronze=0xac9862,wood=0x6d4b33;
const outside=(root,ch,s,x,y=0)=>{
 const f=frame(s),g=group(root,...f.at(x,terrainHeight(ch,s,x)+y).toArray());
 g.rotation.y=f.yaw;return g
};
function rock(g,x,y,z,r,h,d,c=0x6e6b70,seed=0,snow=false){
 // Sculpted angular ledge with irregular contours, not a cone primitive.
 const n=7,levels=[0,.19,.53,.78,1],p=[],ix=[],top=[];
 for(let j=0;j<5;j++)for(let i=0;i<n;i++){
  const a=i*TAU/n,rr=(1-j*.18)*(.78+.25*Math.sin(i*2.7+j*1.2+seed));
  p.push([x+Math.cos(a)*r*rr+Math.sin(j*.8+seed)*r*.17,y+h*levels[j]+(j&&j<4?Math.sin(i*1.8-j)*h*.05:0),z+Math.sin(a)*d*rr])
 }
 for(let j=0;j<4;j++)for(let i=0;i<n;i++){
  const a=j*n+i,b=j*n+(i+1)%n;const q=snow&&j>=2?top:ix;
  q.push(a,b,b+n,a,b+n,a+n)
 }
 for(let j=1;j<n-1;j++)top.push(4*n,4*n+j,4*n+j+1);
 faces(g,c,p,ix,.008);faces(g,snow?0xe5eded:colour(c,.86),p,top,.008)
}
function masonry(g,x,y,z,w,h,d,c=stone){
 box(g,colour(c,.78),x,y+h/2,z,w,h,d);
 // Recessed dark mortar and staggered facing stones on every exposed
 // wall; lightweight quads make the long inner ramparts readable.
 const step=2.35,rise=1.65;
 const masonryFace=(n,side)=>{
  const span=n===0?d:w;
  for(let j=0;j<Math.ceil(h/rise);j++){
   const lo=y+j*rise+.08,hi=Math.min(y+h-.04,lo+rise-.16);
   if(hi<=lo)continue;
   for(let u=-span/2-(j%2)*step/2,i=0;u<span/2;u+=step,i++){
    const a=Math.max(-span/2+.03,u+.075),b=Math.min(span/2-.03,u+step-.075);
    if(a>=b)continue;
    const c1=colour(c,.94+.14*((i*7+j*13+n*3)%8)/7);
    let pts;
    if(n===0){const v=x+side*(w/2+.025);pts=[[v,lo,z+a],[v,lo,z+b],[v,hi,z+b],[v,hi,z+a]]}
    else {const v=z+side*(d/2+.025);pts=[[x+a,lo,v],[x+b,lo,v],[x+b,hi,v],[x+a,hi,v]]}
    const reverse=n===0?side>0:side<0;
    faces(g,c1,pts,reverse?[0,2,1,0,3,2]:[0,1,2,0,2,3],.008);
   }
  }
 };
 // Slightly darker core visible between the panels.
 for(const side of [-1,1]){masonryFace(0,side);masonryFace(1,side)}

}
function crenels(g,x,y,z,w,c=stone){
 for(let i=0;i<Math.ceil(w/2.65);i++)box(g,c,x-w/2+1.0+i*2.65,y+.65,z,1.62,1.3,1.1)
}
function arc(g,inner,vertical,depth,c=stone,z=0,thickness=1.1){
 for(const k of [-1,1])masonry(g,k*(inner+thickness*.5),0,z,thickness,vertical,depth,c);
 for(let j=0;j<18;j++){
  const a=(j+.5)*PI/18,rad=inner+thickness*.5;
  const p=box(g,colour(c,.92+.13*Math.sin(j*.89)),rad*Math.cos(a),vertical+rad*Math.sin(a),z,thickness,rad*PI/18-.045,depth);
  p.rotation.z=a
 }
}
function plankRoof(g,x,y,z,w,d,h,c=0x795443){
 const v=[[x-w/2,y,z-d/2],[x,y+h,z-d/2],[x+w/2,y,z-d/2],[x-w/2,y,z+d/2],[x,y+h,z+d/2],[x+w/2,y,z+d/2]];
 faces(g,c,v,[0,1,4,0,4,3,2,5,4,2,4,1,0,2,1,3,4,5],.018);
 // Individual shingle lines add visual scale to close roofs.
 for(let j=0;j<5;j++){
  const u=(j+1)/6,xx=w*.5*u,yy=y+h*(1-u);
  for(const k of [-1,1])rod(g,colour(c,.8),[x+k*xx,yy,z-d/2],[x+k*xx,yy,z+d/2],.038,.01,5)
 }
 rod(g,colour(c,.74),[x,y+h,z-d/2-.17],[x,y+h,z+d/2+.17],.16,.01,7)
}
function light(g,x,y,z,c=0xffca70){
 box(g,0x493b33,x,y,z,.42,.63,.41);
 box(g,c,x,y,z+.20,.30,.43,.045,0,-1);
 box(g,c,x+.21,y,z,.045,.43,.30,0,-1);
 box(g,c,x-.21,y,z,.045,.43,.30,0,-1);
 cyl(g,0x51433a,x,y+.42,z,.32,.22,.09,6)
}
function paved(g,w,d,col=stone){
 // Driveable flat setts, not physical obstacles.
 for(let i=0;i<Math.ceil(d/2.5);i++){
  const z=-d*.5+1.25+i*2.5;
  for(let j=0;j<Math.ceil(w/2.2);j++){
   const x=-w*.5+1.1+j*2.2;
   box(g,colour(col,.91+.12*((i*19+j*7)%9)/8),x,.035,z,2.14,.07,2.44,0,.015)
  }
 }
}
function window(g,x,y,z,w=1.0,h=1.8,c=0xc9ae79){
 box(g,0x4f4e49,x,y,z,w+.16,h+.18,.17);
 box(g,c,x,y,z+.10,w,h,.08,0,-1);
 box(g,0x675743,x,y,z+.16,.08,h,.09);
 box(g,0x675743,x,y,z+.16,w,.08,.09);
}
function woodenHouse(g,{w=9,d=11,h=6,colour:col=0xc8ad8b,tile=0x8b5b42,upper=true}={}){
 box(g,0x817562,0,.29,0,w+.4,.58,d+.4);
 box(g,col,0,h*.5+.3,0,w,h,d);
 for(const k of [-1,1]){
  // timber beams turn the front and street-facing sides into lived-in houses
  for(const x of [-w*.48,0,w*.48])box(g,wood,x,h*.5+.3,k*d*.505,.17,h,.18);
  for(const y of [.7,h*.50,h+.3])box(g,wood,0,y,k*d*.505,w+.09,.22,.18);
  for(const j of [-1,1]){const xx=j*w*.27;window(g,xx,h*.73,k*d*.51,1.22,1.33);window(g,xx,h*.25,k*d*.51,1.22,1.33)}
  for(let j=0;j<3;j++){
   const z=-d*.35+j*d*.35;
   box(g,wood,k*w*.51,h*.5+.3,z,.15,h,.17)
  }
 }
 box(g,wood,0,1.38,d*.525,1.37,2.5,.22);
 if(upper){box(g,wood,0,h+.25,0,w+.8,.32,d+.7);plankRoof(g,0,h+.40,0,w+1.2,d+1.2,3.1,tile)}
 else plankRoof(g,0,h+.3,0,w+1.1,d+1.1,2.4,tile);
 box(g,0x6e6051,w*.26,h+2.8,-d*.23,1.15,2.3,1.2);
 light(g,w*.38,2.35,d*.55)
}
function whiteHouse(g,h=7,w=6,d=10,c=white){
 masonry(g,0,0,0,w,h,d,c);
 for(let i=0;i<Math.ceil(h/3);i++)for(const j of [-1,1]){
  const y=1.75+i*2.8;if(y>h-.4)continue;
  box(g,0x6e777b,j*w*.25,y,d*.5+.07,.66,1.44,.13);box(g,c,j*w*.25,y+.79,d*.5+.13,1.04,.18,.31)
 }
 box(g,0xaea99c,0,h+.25,0,w+.48,.50,d+.48);
 if(h>8)crenels(g,0,h+.5,d*.5,w,c);
 else plankRoof(g,0,h+.35,0,w+.70,d+.7,1.5,0xa7a297)
}
function whiteTree(g,x,z){
 const c=0xd9d7ca;
 rod(g,c,[x,0,z],[x+.26,6.4,z],.45,.018,9);
 for(const k of [-1,1])for(let j=0;j<5;j++){
  const y=2.3+j*.77,xx=x+k*(2.5-j*.25);
  rod(g,c,[x+.12,y,z],[xx,y+2.1,z+Math.sin(j)*.85],.18-j*.020,.012,7);
  for(let h=0;h<3;h++){const u=h/3;rod(g,c,[xx*(u)+x*(1-u),y+2.1*u,z+Math.sin(j)*u*.85],[xx*(u+.18)+x*(.82-u),y+2.1*u+.82,z+(.65-h*.55)],.058,.01,6)}
 }
}
function forestTree(seed,kind){
 const r=seeded(seed),g=group(null),gold=kind==='gold',fang=kind==='fangorn',old=kind==='old',pine=kind==='pine';
 const h=(gold?21:fang?23:old?19:pine?17:15)*(0.90+r()*.23);
 const bark=pick(r,old?[0x544b35,0x604d36,0x64573e]:gold?[0x867850,0x816e43,0x9d875a]:[0x644936,0x5a452e,0x735b3e]);
 const leaf=gold?[0xbda63e,0xceaa3a,0xd9ba50,0xe4cc66,0x9b923b]:old?[0x244f34,0x31583b,0x436943,0x527146,0x37583a]:fang?[0x365039,0x45663c,0x547249,0x647a47,0x345840]:pine?[0x365843,0x476b4b,0x496646]:[0x3e6745,0x4e7850,0x56845a,0x648c53];
 const lean=(r()-.5)*h*.13,rad=h*(old||fang?.070:gold?.055:.047);
 const trunk=[[0,-.4,0],[lean*.20,h*.24,.36],[lean*.6,h*.49,-.25],[lean,h*.78,.40],[lean*.7,h*.94,0]];
 for(let i=0;i<4;i++){
  const a=trunk[i],b=trunk[i+1],t=(1-i*.20);
  rod(g,bark,a,b,rad*t,.008,9)
 }
 for(let i=0;i<7;i++){
  const a=i*TAU/7+r()*.35,xx=Math.cos(a)*rad*(2.3+r()*1.5),zz=Math.sin(a)*rad*(2.3+r()*1.5);
  rod(g,bark,[0,h*.09,0],[xx,.12,zz],rad*.31,.004,6);
  rod(g,colour(bark,.86),[xx,.16,zz],[xx*1.25,.03,zz*1.25],rad*.17,.004,6)
 }
 if(pine){
  for(let j=0;j<5;j++){
   const y=h*(.40+j*.135),x=lean*j/5;
   cyl(g,pick(r,leaf),x,y,0,h*(.29-j*.046),h*.40,.10,9,.006)
  }
 }else{
  const count=old||fang||gold?8:6;
  for(let i=0;i<count;i++){
   const a=i*TAU/count+r()*.32,spread=h*(.22+r()*.17),xx=Math.cos(a)*spread+lean,zz=Math.sin(a)*spread,yy=h*(.72+r()*.21);
   const start=[lean*.5,h*(.38+r()*.20),0],mid=[xx*.48+lean*.2,yy*.87,zz*.54];
   rod(g,bark,start,mid,rad*.34,.009,7);rod(g,bark,mid,[xx,yy,zz],rad*.20,.009,7);
   for(let j=0;j<2;j++){
    const a2=a+(j?-.57:.57),px=xx+Math.cos(a2)*h*.15,pz=zz+Math.sin(a2)*h*.13;
    rod(g,bark,[xx,yy,zz],[px,yy+h*.06,pz],rad*.09,.008,5);
    ball(g,pick(r,leaf),px,yy+h*.08,pz,h*(.17+r()*.05),h*(.13+r()*.05),h*(.17+r()*.04),.006,7)
   }
   ball(g,pick(r,leaf),xx,yy+h*.09,zz,h*.23,h*.18,h*.22,.006,8)
  }
  ball(g,pick(r,leaf),lean,h*.99,0,h*.28,h*.19,h*.26,.006,9);
  if(old){
   // Broken hanging tendrils and moss, giving the Old Forest a distinct silhouette.
   for(let i=0;i<9;i++){
    const a=r()*TAU,rr=h*(.28+r()*.13),xx=Math.cos(a)*rr,zz=Math.sin(a)*rr;
    rod(g,0x49623b,[xx,h*.78,zz],[xx+.3,h*(.59+r()*.08),zz+.28],.070,.004,5)
   }
  }
 }
 return batch(g)
}
const treeKinds=['old','gold','fangorn','pine','green'];
const templates=Object.fromEntries(treeKinds.map((kind,j)=>[kind,Array.from({length:7},(_,i)=>forestTree(38111+j*171+i*311,kind))]));
function fern(g,x,y,z,r){
 const c=pick(r,[0x436b43,0x5b7d43,0x749242,0x3d6441]);
 for(let i=0;i<6;i++){
  const a=i*TAU/6+r()*.15,h=.56+r()*.35,rr=.85+r()*.50,ex=x+Math.cos(a)*rr,ez=z+Math.sin(a)*rr;
  const mid=[x+Math.cos(a)*rr*.51,y+h,z+Math.sin(a)*rr*.51];
  const dx=-Math.sin(a)*.16,dz=Math.cos(a)*.16;
  faces(g,c,[[x,y,z],[mid[0]+dx,mid[1],mid[2]+dz],[ex,y+h*.35,ez],[mid[0]-dx,mid[1],mid[2]-dz]],[0,1,2,0,2,3,2,1,0,3,2,0],.006);
  rod(g,0x64804a,[x,y,z],mid,.025,.004,5)
 }
}
function forest(root,ch,end,r){
 const kind=ch.key==='lorien'?'gold':ch.key==='fangorn'?'fangorn':ch.key==='oldforest'?'old':ch.key==='trolls'?'pine':'green';
 const span=end-ch.s;
 // Four depth layers, irregular tree placement and a continuous overhead
 // canopy.  Data is shared between identical meshes; only transforms vary.
 for(let s=ch.s+5;s<end-3;s+=9.0){
  const u=(s-ch.s)/span;
  for(const k of [-1,1]){
   const near=(v,dist=13)=>Math.abs(u-v)*span<dist;
   const grotto=ch.key==='ithilien'&&u>.17&&u<.72;
   const open=(ch.key==='bombadil'&&u>.09&&u<.47&&k===1)||grotto||
     (ch.key==='oldforest'&&(k===-1?near(.38,18):near(.52,15)))||
     (ch.key==='trolls'&&[.22,.52,.82].some(v=>near(v,16)))||
     (ch.key==='fangorn'&&([0,1,2,3,4].some(i=>k===(i%2?1:-1)&&near(.12+i*.175,17))||(k===-1?near(.46):near(.54))))||
     (ch.key==='lorien'&&(k===-1?near(.48,18):near(.65,16)));
   for(let row=0;row<4;row++){
    if((row===0&&open)||(row===1&&grotto))continue;
    if(row>1&&r()>.83)continue;
    const station=clamp(s+(r()-.5)*(row?11:6),ch.s+2,end-2),f=frame(station);
    let x=k*([12,23,41,68][row]+r()*[3,8,14,20][row]);
    const tree=pick(r,templates[row===3&&kind==='green'?'pine':kind]);
    const size=(row===0?(kind==='old'||kind==='fangorn'?1.05:1.00):row===1?1.15:1.0)*(.90+r()*.22);
    stamp(root,tree,f.at(x,terrainHeight(ch,station,x)),f.yaw+r()*TAU,size,row<2?220:275)
   }
   if(open)continue;
   const g=along(root,s),base=k*(9.0+r()*2.1);
   for(let i=0;i<6;i++){
    const x=base+k*r()*4.8,z=(r()-.5)*9,he=terrainHeight(ch,s,x);
    fern(g,x,he,z,r);
    if(i%3===0){
     ball(g,pick(r,[0x69583e,0x7e7258,0x5a684a]),x,he+.14,z,.60,.36,.76,.009,7);
     const mx=x+.55,mz=z+.25;
     cyl(g,0xd8c7a5,mx,he+.21,mz,.06,.42,.07,6);
     ball(g,pick(r,[0xb58c56,0xc87e49,0xd8b76c]),mx,he+.46,mz,.23,.12,.23,.012,8);
    }
   }
   batch(g).range=145;
  }
 }
}
function woodlandBridge(g,kind){
 const c=kind==='gold'?0xc9b176:0x6b684e,roof=kind==='gold'?0xc0a85a:0x6c6544;
 // Platforms and a high crossing interlace the canopy rather than sitting
 // below it. Open clearance under the bridge: 10.8 metres.
 for(const k of [-1,1]){
  cyl(g,c,k*10.9,5.7,0,.9,11.4,.66,8);
  for(let j=0;j<5;j++)rod(g,c,[k*10.9,5.0,0],[k*(7+j*.63),10.6,(j-2)*.7],.19,.01,7);
  cyl(g,roof,k*11,11.17,0,4.8,.50,4.8,14);
  for(let j=0;j<9;j++){const a=j*TAU/9;rod(g,c,[k*11+4.5*Math.cos(a),11.4,4.5*Math.sin(a)],[k*11+4.5*Math.cos(a),12.6,4.5*Math.sin(a)],.095,.01,6)}
 }
 for(let j=-10;j<=10;j++)box(g,roof,j*.95,11.05+.20*Math.cos(j*.20),0,.92,.30,2.5);
 for(const k of [-1,1]){
  for(let j=-10;j<=10;j++)rod(g,c,[j*.95,11.22,k*1.35],[j*.95,12.35,k*1.35],.07);
  rod(g,c,[-10.1,12.3,k*1.35],[10.1,12.3,k*1.35],.095)
 }
}
function transparentQuad(g,c,v,alpha){
 const q=faces(g,c,v,[0,1,2,0,2,3,2,1,0,3,2,0],-1);q.alpha=[alpha,alpha,alpha,alpha];return q
}
// Real cascading sheets span the road.  The water is transparent, backed by
// rock on the cliff and by clear navigable space under the arch.
function cascade(root,ch,s,actors,{width=18,height=16,back=false}={}){
 const g=along(root,s),water=0x79c7cf;
 for(const k of [-1,1]){
  rock(g,k*(width*.58+3),0,-2,5,height*.86,5,0x6f777a,1+k);
  rock(g,k*(width*.58+8),1,2,7,height*1.20,7,0x637278,9+k)
 }
 if(back){
  // Irregular overhang at the waterfall mouth; centre clear to 10.8m.
  rock(g,0,11.5,-1,12,8.3,6,0x71818a,21);
  box(g,0x516670,0,12.1,-1,19.0,1.7,5.0);
 }else{
  rod(g,0x697f86,[-width*.55,height,0],[width*.55,height,0],1.2,.01,8)
 }
 const sheet=group(g);
 for(let i=0;i<18;i++){
  const x=-width/2+i*width/18,w=width/18*.86,xx=x+.25*Math.sin(i*2);
  const q=group(sheet,0,0,(i%3)*.36-.36);
  transparentQuad(q,pick(seeded(i+11),[0x87cbd2,0xa3e4ea,0xcfefee,0x6baebf]),[[xx,0.05,1.9],[xx+w,0.05,1.9],[x+w,height,-.7],[x,height,-.7]],.31+(i%3)*.07);
 }
 sealScene(sheet,180);sealScene(g,320);g.moving=true;
 // In front of the water sheet, narrow animated strands of white foam
 // descend independently so the waterfall has movement.
 const spray=group(root),f=frame(s);spray.position.copy(f.pos);spray.rotation.y=f.yaw;
 const strands=[];
 for(let i=0;i<20;i++){
  const q=group(spray);transparentQuad(q,0xd1f4f1,[[-.10,-1.2,0],[.10,-1.2,0],[.10,1.2,0],[-.10,1.2,0]],.48);
  sealScene(q,155);strands.push(q)
 }
 spray.moving=true;
 actors.push({s,update(t){
  strands.forEach((q,i)=>{const u=((t*.52+i*.137)%1+1)%1;q.position.set((i/19-.5)*width,height*(1-u),-.7+u*2.6+Math.sin(i)*.27);q.rotation.z=.025*Math.sin(t+i)})
 }});
}
function stream(root,ch,a,b,r,kind='river'){
 // Drive through translucent water, rippled shallows and foam. All surfaces
 // follow the actual banked road, not a horizontal rectangle across hills.
 const n=Math.max(2,Math.ceil((b-a)/3.2)),c=kind==='lava'?0xff632e:kind==='marsh'?0x638f7c:0x6ab0bf;
 for(let i=0;i<n;i++){
  const s=a+(b-a)*(i+.5)/n,g=along(root,s);
  const q=faces(g,c,[[-7.22,.065,-(b-a)/n*.52],[7.22,.065,-(b-a)/n*.52],[7.22,.065,(b-a)/n*.52],[-7.22,.065,(b-a)/n*.52]],[0,1,2,0,2,3],-1);q.alpha=[.42,.42,.42,.42];
  for(let j=0;j<4;j++){
   const x=-7+r()*14,z=(r()-.5)*(b-a)/n;
   const w=.6+r()*2.2;box(g,kind==='marsh'?0xa5bbb0:0xc2ebeb,x,.083,z,w,.018,.09+r()*.12,0,-1)
  }
  sealScene(g,185)
 }
}
function timberBridge(root,ch,a,b){
 const n=Math.ceil((b-a)/2.1),span=(b-a)/n;
 for(let i=0;i<n;i++){
  const s=a+(i+.5)*span,g=along(root,s);
  box(g,[0xa27b50,0xb28958,0x936c46,0xc09561][i%4],0,.055,0,14.55,.105,span+.045);
  for(const k of [-1,1]){
   box(g,0x87633e,k*7.87,.53,0,.17,1.06,.20);
   for(const y of [.35,.98])box(g,0xb28a51,k*7.87,y,0,.21,.13,span+.14)
  }
  batch(g).range=210
 }
}
function cliffFence(root,ch,a,b,c=0xa2a0a0){
 for(let s=a;s<b;s+=5){
  const g=along(root,s);
  for(const k of [-1,1]){box(g,c,k*7.85,.58,0,.38,1.16,.42);box(g,c,k*7.85,.95,0,.30,.22,5.20)}
  batch(g).range=220
 }
}
function cavern(root,ch,a,b,{roof=16,width=18,mode='rock',gap=false}={}){
 const n=Math.ceil((b-a)/8.0),span=(b-a)/n;
 for(let i=0;i<n;i++){
  const s=a+(i+.5)*span,g=along(root,s),half=width+Math.sin(i*.78)*1.4;
  const c=mode==='moria'?0x565362:mode==='dead'?0x555661:mode==='doom'?0x48313c:0x51454e;
  for(const k of [-1,1]){
   const sideX=k*half;
   // Long walls connect without gaps; roofs overlap: no visible open sky.
   box(g,colour(c,.87),sideX,roof*.40,0,4.8,roof*.9,span+1.6);
   rock(g,k*(half-1.7),-.8,0,3.7,roof*.94,span*.66,c,i*2+k);
   if(mode==='moria'||mode==='dead'){
    for(let j=0;j<6;j++){
     const y=1.2+j*roof*.14;
     box(g,colour(c,.94+.12*Math.sin(j+i)),k*(half-2.45),y,-span*.23,.25,roof*.13,span*.46);
     box(g,colour(c,.91+.15*Math.cos(j-i)),k*(half-2.45),y,span*.25,.25,roof*.13,span*.45)
    }
   }
   if(i%3===0){
    const x=k*(half-3.3);
    if(mode==='moria'){
     cyl(g,0x87838a,x,roof*.44,0,1.08,roof*.88,.86,8);
     box(g,0x9c989c,x,.48,0,3,.96,3);box(g,0x9c989c,x,roof*.89,0,2.8,1.1,2.8);
     light(g,x-k*.7,4.2,.25,0xe6b76c)
    }else if(mode==='doom'){
     light(g,k*(half-4.5),2.8,0,0xff7b2e)
    }else if(mode==='dead')light(g,k*(half-4.1),3.0,.2,0x83c9a8)
   }
  }
  // Polygonal vault rises above the camera, dark rock at its edges, no flat
  // artificial ceiling. Every span is a continuous arch of wedges.
  for(let j=0;j<10;j++){
   const a0=j*PI/10,a1=(j+1)*PI/10,x0=Math.cos(a0)*half,x1=Math.cos(a1)*half;
   const y0=roof*.78+Math.sin(a0)*roof*.36,y1=roof*.78+Math.sin(a1)*roof*.36;
   faces(g,colour(c,.85+.10*Math.sin(j*3+i)),[[x0,y0,-span*.64],[x1,y1,-span*.64],[x1,y1,span*.64],[x0,y0,span*.64]],[0,1,2,0,2,3,2,1,0,3,2,0],.006)
  }
  box(g,colour(c,.76),0,roof*1.16,0,half*2+4,2,span+2);
  if(mode==='moria'&&i%3===0)arc(g,Math.min(half-4,12.4),roof*.24,1.85,0x77727b,0,1.05);
  if(mode==='doom'||gap){
   for(const k of [-1,1]){
    const x=k*10.7;
    box(g,mode==='doom'?0xff5326:0x6e3940,x,-.72,0,4.68,.11,span+.12,0,-1);
    for(let j=0;j<4;j++)box(g,mode==='doom'?0xffad37:0xc26938,x+(j-1.5)*.81,-.62,Math.sin(j+i)*2,.56,.04,1.6,0,-1);
   }
  }
  sealScene(g,290)
 }
}
function ancientWeb(g,x,y,z,r){
 for(let i=0;i<12;i++){
  const a=i*TAU/12,b=(i+1)*TAU/12;
  rod(g,0xc8d3cb,[x,y,z],[x+r*Math.cos(a),y+r*Math.sin(a),z],.026,.018,5);
  for(let j=1;j<=5;j++)rod(g,0xb5beb3,[x+j*r/5*Math.cos(a),y+j*r/5*Math.sin(a),z],[x+j*r/5*Math.cos(b),y+j*r/5*Math.sin(b),z],.025,.012,5)
 }
}
export function questPassage(root,ch,end,actors){
 const span=end-ch.s,r=seeded(12901+Math.round(ch.s)*11),s=u=>ch.s+span*u;
 const at=(u,fn,x=0,level=false)=>{
  const station=clamp(s(u),ch.s+2,end-2),g=x?outside(root,ch,station,x):along(root,station);
  if(level){g.rotation.x=0;g.rotation.z=0}
  fn(g);return sealScene(g,330)
 };
 if(['oldforest','bombadil','trolls','fangorn','lorien','ithilien'].includes(ch.key))forest(root,ch,end,r);
 switch(ch.key){
 case 'hobbiton':case 'home':
  // Leafy Hobbiton lane. Garden walls hug the road and doors can be
  // seen close up, with a little brook running underneath a stone bridge.
  for(let u=.09;u<.90;u+=.145)at(u,g=>{
   for(const k of [-1,1]){
    for(let j=0;j<5;j++)box(g,0x99856b,k*8.5,.40,(j-2)*2.0,.62,.80,1.98);
    for(let j=0;j<5;j++)ball(g,0x688d41,k*(9.2+j*.35),.35+j%2*.18,(j-2)*1.5,.74,.64,.74,.006,8);
   }
  });
  timberBridge(root,ch,s(.75),s(.82));
  at(.77,g=>{for(const k of [-1,1]){box(g,0x659eae,k*19,-.56,0,24,.10,10,0,-1);for(let j=0;j<7;j++)box(g,0xc3e0d9,k*(9+j*2.2),-.43,Math.sin(j)*3,1.2,.03,.12,0,-1)}});
  break;
 case 'ferry':
  timberBridge(root,ch,s(.22),s(.70));break;
 case 'oldforest':
  // Overhead twisted branches with narrow shafts of light.
  for(const u of [.16,.37,.59,.80])at(u,g=>{
   for(const k of [-1,1]){
    rod(g,0x59462f,[k*11.4,0,2],[k*10.4,9.2,0],1.0,.008,9);
    rod(g,0x60482d,[k*10.4,8.5,0],[k*3.9,13.2,-1.3],.68,.008,8);
    rod(g,0x6a5238,[k*5.4,12.1,-.7],[k*.25,14.4,-1.6],.35,.008,7);
    for(let i=0;i<5;i++)ball(g,0x33563a,k*(2.6+i*2.2),15.5+Math.sin(i)*.6,-1+Math.sin(i*3)*2,3.4,2.4,3.9,.008,8)
   }
  });
  break;
 case 'bombadil':
  stream(root,ch,s(.54),s(.66),r);break;
 case 'barrows':case 'weathertop':case 'amonhen':
  // The road climbs right into the ruined watchtower / stone circle.
  at(.50,g=>{
   const c=ch.key==='barrows'?0x999489:0xaaa599;
   for(const k of [-1,1]){
    for(let j=0;j<6;j++){
     const a=j*PI/5,x=k*(11+8*Math.sin(a)),z=(j-2.5)*4.4;
     const h=3.0+4.2*Math.abs(Math.sin(j*3.1));
     masonry(g,x,0,z,2.3,h,2.8,c);
     if(j%2===0)box(g,c,x,h+.28,z,3.2,.56,3.7)
    }
   }
   if(ch.key==='weathertop')arc(g,8.1,2.2,2.5,c,8,1.7);
   if(ch.key==='amonhen')arc(g,8.0,3.3,2.0,c,-10,1.2);
  });
  break;
 case 'bree':case 'scouring':
  // Not roadside houses: an actual street of closely spaced Tudor buildings
  // and a timber gateway into the Prancing Pony's courtyard.
  for(let u=.13;u<.94;u+=.11)for(const k of [-1,1])at(u,g=>{
   const w=8.8+r()*2,d=10.2+r()*3;
   g.rotation.y-=k*Math.PI/2;
   woodenHouse(g,{w,d,h:5.5+r()*2.8,colour:pick(r,[0xd5c19e,0xe3d1ab,0xb9ab91,0xd1b998]),tile:pick(r,[0x795345,0x946445,0x6e6860])});
  },k*(14.9+r()*1.1),true);
  at(.49,g=>{
   for(const k of [-1,1]){
    box(g,wood,k*8.9,4.6,0,.85,9.2,.9);
    rod(g,wood,[k*8.9,6.2,0],[k*4.2,9.2,0],.23);
   }
   box(g,wood,0,9.25,0,18.4,.60,.75);
   plankRoof(g,0,9.6,0,19.1,4.5,2.85,0x735345);
   sign(group(g,0,8.65,.45),ch.key==='bree'?'THE PRANCING PONY':'THE SHIRE',8.8,1.24,0x5c4332,0xffedca)
  });
  break;
 case 'trolls':
  for(let u=.17;u<.90;u+=.25)at(u,g=>{
   for(const k of [-1,1])rock(g,k*15,-1,0,5.2,12.5,8,0x7a7b72,r()*30)
  });
  break;
 case 'ford':
  stream(root,ch,s(.26),s(.62),r);break;
 case 'rivendell':case 'returnvalley':
  // River gorge, cascades that cover the race line, and a gallery through
  // Elven halls. Pale columns form a true interior with a high vaulted roof.
  cascade(root,ch,s(.33),actors,{width:17.5,height:16,back:true});
  stream(root,ch,s(.24),s(.44),r);
  timberBridge(root,ch,s(.47),s(.63));
  for(let u=.48;u<.91;u+=.13)at(u,g=>{
   const c=0xe5d6b9;
   for(const k of [-1,1]){
    const x=k*9.8;
    cyl(g,c,x,.55,0,.84,1.10,.68,10);cyl(g,c,x,4.9,0,.43,9,.35,10);
    cyl(g,bronze,x,9.45,0,.72,.62,.52,10);
    rod(g,bronze,[x,9.45,0],[k*4.8,13.1,0],.15,.01,8);
    light(g,k*9.62,5.0,.28,0xe4c588);
   }
   arc(g,8.45,4.2,1.12,c,0,.75);
   // Colonnade roof forms an ornate triangular canopy.
   plankRoof(g,0,13.05,0,20.9,10.0,4.8,0x6196a4);
  });
  break;
 case 'caradhras':
  // Wind along a real high shelf: one flank is a towering cliff, the other
  // falls away to the valley. Snow banks and drift lines hug the cut.
  for(let u=.04;u<.99;u+=.082)at(u,g=>{
   rock(g,16,-1,0,6.5,15+r()*13,7,0x7b8897,r()*30,true);
   rock(g,24,7,4,10.6,22+r()*13,10,0x8395a4,r()*30,true);
   for(const k of [-1,1]){
    for(let j=0;j<6;j++)ball(g,0xe2e9e7,k*(8.55+r()*2.2),.20,(j-2.5)*1.4,.72+r()*.35,.34+r()*.25,1.05,.006,7)
   }
   // Jagged icicles under overhanging ice shelf, away from the driving lane.
   for(let j=0;j<4;j++)cyl(g,0xbae0e9,10.7+j*.42,8.6-r()*2.0,-2+j*1.4,.055,2.1+r()*2,.26,5,.015)
  });
  cliffFence(root,ch,s(.08),s(.91),0x919ea4);
  break;
 case 'westgate':
  stream(root,ch,s(.10),s(.27),r);
  at(.67,g=>{
   for(const k of [-1,1]){
    rock(g,k*14,0,-2,5.1,18,9,0x645f6d,r()*5);
    rod(g,0x9bd8e7,[k*9.8,1,1.8],[k*9.8,8,1.8],.075,-1,8);
    for(let j=0;j<4;j++)rod(g,0xa4dce8,[k*9.8,2+j*1.4,1.8],[k*11.3,3+j*1.4,1.8],.065,-1,8)
   }
   arc(g,8.35,4.1,2.2,0xa7c8d0,0,1.4);
   sign(group(g,0,12.7,1.35),'DOORS OF DURIN',10,1.1,0x354b59,0xd1f0ec)
  });
  cavern(root,ch,s(.71),end,{mode:'moria',roof:19,width:15.5});
  break;
 case 'moria':
  cavern(root,ch,ch.s,end,{mode:'moria',roof:23,width:18});
  break;
 case 'balrog':
  cavern(root,ch,ch.s,end-4,{mode:'moria',roof:22,width:24,gap:true});
  cliffFence(root,ch,s(.10),s(.75),0x807781);break;
 case 'lorien':
  for(const u of [.22,.49,.78])at(u,g=>woodlandBridge(g,'gold'));
  break;
 case 'argonath':
  timberBridge(root,ch,s(.15),s(.76));
  cliffFence(root,ch,s(.15),s(.76),0xb6b4a1);
  break;
 case 'fangorn':
  for(const u of [.18,.41,.66,.87])at(u,g=>{
   for(const k of [-1,1]){rod(g,0x645039,[k*11.7,0,0],[k*10.8,14.5,0],1.30,.005,9);
    rod(g,0x58442e,[k*10.8,11,0],[k*2.6,15.2,-1],.63,.008,8);
    ball(g,0x36583b,k*4.7,17.1,-1,5.4,3.7,5.9,.006,9)}
  });break;
 case 'edoras':
  for(const u of [.10,.25,.38,.91])for(const k of [-1,1])at(u,g=>{
   g.rotation.y-=k*PI/2;woodenHouse(g,{w:9,d:8,h:4.5,colour:0x9e794f,tile:0xb08b46,upper:false})
  },k*15.8,true);
  // A long timber hall over the actual lane, with a gold pitched roof,
  // heraldic wall hangings, lanterns and carved beams.
  for(let u=.50;u<.80;u+=.065)at(u,g=>{
   const d=span*.069+1.0;
   for(const k of [-1,1]){
    const x=k*10.0;
    box(g,0x704c30,x,4.8,0,1.45,9.6,1.5);
    box(g,0xc6a759,x,1.0,0,1.67,.30,1.67);
    box(g,0xd3b16a,x,8.9,0,1.67,.36,1.67);
    rod(g,0x5a402c,[x,7.6,0],[k*5.4,11.0,0],.35,.009,8);
    rod(g,0xd3b16a,[x,7.7,.85],[k*5.4,11.0,.85],.12,.012,7);
    box(g,0x9a7344,k*12.2,3.9,0,.7,7.8,d);
    box(g,0x4d6740,k*11.7,5.7,0,.13,3.4,2.9);
    // Stylised horse device in pale gold on green.
    const bx=k*11.59;
    faces(g,0xf1e0ab,[[bx,5.5,-.9],[bx,6.2,-.45],[bx,6.2,.35],[bx,6.9,.73],[bx,6.6,1.05],[bx,5.6,.64],[bx,4.8,.8],[bx,4.8,.48],[bx,5.45,.3],[bx,5.45,-.5],[bx,4.8,-.7],[bx,4.8,-.95]],[0,1,2,0,2,9,2,3,4,2,4,5,2,5,8,5,6,7,5,7,8,0,9,10,0,10,11],-1);
    light(g,k*9.2,5.1,.7,0xffd491);
   }
   box(g,0x745035,0,10.1,0,22.4,.55,1.1);
   plankRoof(g,0,10.4,0,24.4,d,5.8,0xcfab51);
   if(u<.54)sign(group(g,0,9.2,.85),'MEDUSELD · GOLDEN HALL',12,1.3,0x62452c,0xffe8ac)
  });break;
 case 'helmsdeep':
  // Enter the actual fortress. Continuous inner ramparts on both sides
  // and a second gate ahead form a proper stronghold.
  for(let u=.32;u<.87;u+=.09)at(u,g=>{
   for(const k of [-1,1]){
    masonry(g,k*11.7,0,0,2.7,9.4,span*.092+1,0xb7b5aa);
    for(let j=0;j<4;j++)box(g,0xb6b1a4,k*10.9,10.0,(j-1.5)*3.4,1.2,1.25,1.7);
    light(g,k*10.1,4.2,.4);
    for(let j=0;j<3;j++){
     const z=(j-1)*(span*.025);
     box(g,0x484c4b,k*10.29,6.3,z,.075,1.64,.29);
     box(g,0xd1ccbb,k*10.21,7.15,z,.15,.24,.48);
    }
   }
  });
  at(.53,g=>{
   for(const k of [-1,1]){masonry(g,k*11,0,0,3.8,11.8,4.0,0xbab5a9);box(g,0x465b45,k*9.0,7.3,1.9,.14,4.4,2.4)}
   masonry(g,0,10.65,0,24,2.3,5.5,0xa7a499);crenels(g,0,12.95,2.7,24,0xc1bcad)
  });
  at(.77,g=>{arc(g,8.2,3.4,3.1,0xbcb8a9,0,1.4);box(g,0xa39e94,0,13.5,0,20,1.7,5);crenels(g,0,14.4,2.3,20,0xc2beb1)});
  break;
 case 'isengard':
  stream(root,ch,s(.35),s(.55),r);
  for(const u of [.18,.68])at(u,g=>{
   arc(g,8.65,2.8,2.5,0x68666c,0,1.15);
   for(const k of [-1,1]){masonry(g,k*17,0,0,13,7.8,3.2,0x817d76);crenels(g,k*17,7.8,1.3,13,0x817d76)}
  });
  break;
 case 'marsh':
  stream(root,ch,s(.10),s(.90),r,'marsh');
  for(let u=.05;u<.98;u+=.08)at(u,g=>{
   for(const k of [-1,1]){
    for(let i=0;i<13;i++){
     const xx=k*(8.0+r()*4),z=(r()-.5)*13;
     rod(g,0x7c8851,[xx,-.24,z],[xx+.23,1.3+r()*1.6,z+.09],.052,.009,5);
     if(i%3===0){
      ball(g,0x455747,k*(13+r()*3),-.64,z,1.7,.05,1.24,.008,9);
      ball(g,0x9fae91,k*(13+r()*.45),-.59,z,.34,.045,.49,.015,8);
      box(g,0x83957f,k*9.4,-.10,z,1.14,.04,.09,0,-1)
     }
    }
   }
  });
  break;
 case 'blackgate':
  for(let u=.42;u<.88;u+=.12)at(u,g=>{
    for(const k of [-1,1]){
     masonry(g,k*11.8,0,0,3.0,12,span*.12+1.4,0x574b54);
     for(let j=0;j<3;j++)box(g,0x74676e,k*11.7,12.5,(j-1)*4,1.3,1.5,1.6)
    }
  });
  break;
 case 'ithilien':
  // Henneth Annûn is *behind* the waterfall. Enter it, wind through the
  // hidden grotto beside its falling water, and emerge into the forest.
  cascade(root,ch,s(.27),actors,{width:18.5,height:17,back:true});
  stream(root,ch,s(.18),s(.40),r);
  cavern(root,ch,s(.28),s(.63),{roof:16.5,width:16.5,mode:'rock'});
  cascade(root,ch,s(.64),actors,{width:17.5,height:16,back:true});
  at(.47,g=>{sign(group(g,0,10.6,.8),'HENNETH ANNÛN',9,1.05,0x4c6359,0xe1ecdb);for(const k of [-1,1])light(g,k*9.3,4.2,0,0xf0d48a)});
  break;
 case 'dead':
  cavern(root,ch,s(.05),s(.93),{roof:18,width:17,mode:'dead'});break;
 case 'minas':case 'coronation':
  // Ride through the White City's ascending streets, gatehouses and courts.
  for(let u=.15;u<.93;u+=.15)for(const k of [-1,1])at(u,g=>{
   whiteHouse(g,7+r()*8,6.0+r()*1.7,10.8,white);
   g.rotation.y-=k*PI/2;
  },k*(14.5+r()*1.5),true);
  for(const [i,u] of [.18,.43,.73].entries())at(u,g=>{
   const c=0xddd8c8;
   for(const k of [-1,1]){masonry(g,k*11.1,0,0,5.3,14.6+i*.8,5.5,c);crenels(g,k*11.1,14.6+i*.8,2.6,5.3,c)}
   arc(g,8.25,3.8,2.4,c,0,1.25);box(g,c,0,13.4,0,19.0,1.6,4.2);crenels(g,0,14.2,2.0,19,c);
   sign(group(g,0,11.7,2.18),['THE GREAT GATE','THE UPPER CITY','THE CITADEL'][i],9.2,1.12,0x636969,0xf6f0da)
  });
  at(.89,g=>{whiteTree(g,0,0);for(let i=0;i<8;i++)ball(g,0x78905f,Math.cos(i*TAU/8)*3.1,.35,Math.sin(i*TAU/8)*3.1,.75,.40,.75,.009,8)},-11);
  break;
 case 'osgiliath':
  timberBridge(root,ch,s(.20),s(.64));
  for(let u=.12;u<.89;u+=.20)at(u,g=>{
    for(const k of [-1,1]){
      masonry(g,k*11.8,0,0,3.0,7.6+Math.sin(u*18)*2,8.2,0xaaa598);
      for(let j=0;j<3;j++)rock(g,k*(10.3+j*.55),.05,j*1.8,1.1,1.2,1.4,0x8f8b84,j)
    }
  });
  break;
 case 'pelennor':
  // Massed battle formations and fallen standards frame the charge.
  for(let u=.12;u<.91;u+=.18)at(u,g=>{
   for(const k of [-1,1])for(let i=0;i<9;i++){
    const x=k*(11.6+(i%3)*2.4),z=-7+Math.floor(i/3)*4.3;
    const c=k>0?0x535d4a:0x5b5260;
    box(g,c,x,1.25,z,.65,1.55,.52);ball(g,0x9a9384,x,2.25,z,.31,.33,.31,.01,7);
    rod(g,wood,[x+.42,.12,z],[x+.42,3.15,z+.16],.045);
    cyl(g,0xbfc0b5,x+.42,3.35,z+.16,.093,.43,.012,5);
    const shield=cyl(g,k>0?0x636f4d:0x454b58,x-.40,1.37,z+.04,.48,.16,.48,8);shield.rotation.x=PI/2;
   }
  });
  break;
 case 'morgul':
  for(let u=.47;u<.83;u+=.10)at(u,g=>{
   for(const k of [-1,1]){masonry(g,k*11.9,0,0,2.8,8.7,span*.10+1,0x637b6e);light(g,k*10.3,4.3,.30,0x81fac3)}
  });break;
 case 'shelob':
  cavern(root,ch,s(.16),s(.76),{roof:18,width:16,mode:'rock'});
  for(const u of [.24,.38,.52,.66])at(u,g=>{for(const k of [-1,1])ancientWeb(g,k*13.1,6.2,0,5.1);ancientWeb(g,0,14.3,-2,5.3)});
  break;
 case 'baraddur':
  for(let u=.22;u<.92;u+=.15)at(u,g=>{
   for(const k of [-1,1]){
    rock(g,k*12.8,-1,0,4.8,13.8+r()*5,6.4,0x5b414b,r()*10);
    light(g,k*9.6,1.3,-1,0xff7b24)
   }
  });break;
 case 'doom':
  // A route INTO the mountain: the final ascent hugs lava fissures, plunges
  // under a rugged overhang, then ends in the fiery interior of Sammath Naur.
  for(let u=.04;u<.59;u+=.085)at(u,g=>{
   for(const k of [-1,1]){
    rock(g,k*(13.5+r()*1.5),0,0,4.8,18+r()*8,8,0x49333e,r()*5);
    box(g,0xff5725,k*10.2,-.18,0,3.4,.10,span*.086+1.1,0,-1);
    for(let j=0;j<7;j++)box(g,0xffb03d,k*(9.1+r()*2.2),-.09,(j-3)*2.4,.65,.06,1.9,0,-1)
   }
  });
  const finish=openRoad?length+35:end;
  cavern(root,ch,s(.60),finish,{roof:21,width:19.5,mode:'doom'});
  at(.64,g=>{
   arc(g,8.6,4,3.0,0x79505a,0,1.5);
   sign(group(g,0,13.0,1.8),'SAMMATH NAUR',10.8,1.20,0x4c2b34,0xffd6a6)
  });
  at(.88,g=>{
   for(const k of [-1,1]){
    box(g,0x382631,k*9.2,.38,0,1.00,.76,12);
    for(let j=0;j<8;j++){const xx=k*(10.9+r()*2.9),z=(j-3.5)*1.54;rock(g,xx,-.8,z,.8,2+r()*2,1.2,0xe45b2b,j)}
   }
  });break;
 case 'havens':
  for(let u=.12;u<.90;u+=.125)at(u,g=>{
   for(const k of [-1,1]){
    cyl(g,white,k*8.6,3.65,0,.40,7.3,.32,9);cyl(g,white,k*8.6,7.43,0,.75,.43,.48,9);
   }
   if(r()>.38)arc(g,8.1,2.4,1.3,white,0,.78);
  });break;
 }
}
