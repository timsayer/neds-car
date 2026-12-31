// The eight northern Signature Discovery Points and their local silhouettes.
// https://www.discoverireland.ie/wild-atlantic-way/incredible-places-to-experience-the-wild-atlantic-way
// https://www.greatlighthouses.com/lighthouses/fanad-head/
// https://www.discoverireland.ie/mayo/downpatrick-head
// https://www.discoverireland.ie/mayo/keem-beach-achill-island
// https://www.discoverireland.ie/galway/killary-fjord-shellfish
// https://www.discoverireland.ie/galway/derrigimlagh
import {PI,TAU,group,batch,box,cyl,ball,rod,faces,quad,clamp} from './render.js';
import {seeded} from './ribbons.js';
import {frame} from './track.js';
import {both,white,red,gold,navy,glass,iron,slate,stone,ash,cream,grass,moss,child,pane,sash,roof,cottage,tower,island,ledge} from './wildnorthart.js';

// Individual stones spell the wartime aerial identifiers, following the slope.
function marker(p,label){
 const r=seeded(+label.slice(4)+1);
 box(p,grass,0,-1.63,0,18.91,3.31,6.04);
 for(const [i,c] of [...label].entries()){
  if(c===' ')continue;
  const col={E:[7,4,7,4,7],I:[7,2,2,2,7],R:[6,5,6,5,5],0:[7,5,5,5,7],8:[7,5,7,5,7],6:[7,4,7,5,7],4:[5,5,7,1,1]}[c];
  if(!col)continue;
  for(let row=0;row<5;row++)for(let k=0;k<3;k++)if(col[row]&(4>>k))
   box(p,white,(i*4+k-13)*.63,.07,(row-2)*1.02,.65,.18,1.02,0,-1).rotation.y=.12*r()
 }
}
// A broken, sloping quartzite skyline. The gullies at Sliabh Liag run
// vertically from the grassy upper slopes right down to the Atlantic.
export function massif(p,ridge,d,seed,meadow=false){
 const r=seeded(seed),layers=[0,.14,.32,.51,.72,.91,1];
 // Cut gullies into the existing skyline with intermediate ledges.
 ridge=ridge.flatMap(([x,y],i)=>{
  if(!i)return [[x,y]];
  const [a,b]=ridge[i-1];
  return [.2,.38,.6,.81,1].map(t=>[a+(x-a)*t,b+(y-b)*t+(t===1?0:(r()-.47)*2.7)])
 });
 const tones=[0x423f4d,0x6d5954,0x72645d,0x75685f,0x8c7c68,0xb5a485,0xbeb995];
 const rows=layers.map((u,k)=>ridge.map(([x,h],i)=>{
  const jagged=meadow?.98+.04*r():.946+.109*r();
  return [x*(1-.22*u),h*u+(k?0:-9),d*(.79-u*.9)*jagged+((i%2)*d*(meadow?.012:.042))]
 }));
 for(let i=1;i<ridge.length;i++){
  for(let j=1;j<rows.length;j++){
   const tone=j===6||meadow&&j<4?[0x6d923f,0x88a445,0x9aa54c][i%3]:tones[(i*3+j)%tones.length];
   const a=rows[j-1][i-1],b=rows[j-1][i],c=rows[j][i],e=rows[j][i-1];
   faces(p,tone,[a,b,c],[0,1,2],meadow?-1.065:j===6?-.95:-1.04);
   faces(p,j===6?grass:meadow&&j<4?0x7c8831:tones[(j+i*5+1)%7],[a,c,e],[0,1,2],meadow?-1.065:j===6?-.95:-1.04)
  }
  const a=rows.at(-1)[i-1],b=rows.at(-1)[i];
  quad(p,meadow?moss:stone,a,b,[1.16*b[0],-6,-d],[1.16*a[0],-6,-d]).gloss=meadow?-1.065:-1.04
 }
 for(const e of [0,ridge.length-1]){
  for(let j=0;j+1<layers.length;j++)faces(p,0x535058,[rows[j][e],rows[j+1][e],[ridge[e][0],-7,-d]],[0,1,2])
 }
}
export function lighthouse(p,striped=false){
 const shaft=striped?0x292c35:white;
 cyl(p,ash,0,.29,0,4,.86,3.66,18);
 for(let i=0;i<3;i++){
  const a=3.24-.22*i;
  cyl(p,i===1?white:shaft,0,3.38+i*5.62,0,a,5.64,a-.22,18);
  for(const k of [0,PI/2,PI*1.5]){
   const w=child(p,0,3.12+i*5.62,0,k);
   pane(w,0,0,a+.022,1.1,2.11,iron);
   pane(w,0,0,a+.046,.84,1.8,0x8fbdd0);
   pane(w,0,0,a+.07,.92,.17,iron)
  }
 }
 cyl(p,white,0,17.41,0,2.52,.67,3.41,20);
 cyl(p,navy,0,17.85,0,3.64,.28,3.64,20);
 cyl(p,white,0,18.58,0,2.09,1.42,2.09,14);
 cyl(p,0xffea9a,0,20.49,0,1.97,2.68,1.97,14,-1);
 for(let j=0;j<16;j++){
  const pt=(i,y,r)=>[r*Math.sin(i*TAU/16),y,r*Math.cos(i*TAU/16)];
  rod(p,iron,pt(j,19.14,1.99),pt(j,21.88,1.99),.074,0,5);
  rod(p,red,pt(j,17.96,3.43),pt(j,19.51,3.43),.06,0,5);
  for(const y of [18.71,19.51])rod(p,red,pt(j,y,3.43),pt(j+1,y,3.43),.074,0,5)
 }
 cyl(p,iron,0,21.97,0,2.33,.36,2.31,16);
 ball(p,navy,0,22.06,0,2.15,1.68,2.15,.08,14);
 cyl(p,iron,0,24.73,0,.12,2.62,.08,7);
 ball(p,gold,0,23.86,0,.27,.35,.27,0,6)
}
function classiebawn(p){
 // Sandstone main block, stepped gables, steep blue hipped roofs,
 // Jacobean chimneys and the little conical turret at the top of the keep.
 island(p,18,12,32,grass);
 const honey=0xb69d78;
 for(const j of [-1,0,1]){
  const g=child(p,j*8,0,j===0?-2:0);
  box(g,honey,0,4.65,0,8.6,9.3,9.4);
  roof(g,9.3,8.66,9.45,4.1,iron,honey);
  for(const h of [2.3,6.18])for(const i of [-1,0,1])sash(g,i*2.42,h,4.75,1.16,2.16,0xe9cc9e);
  for(const s of both){
   box(g,honey,s*2.73,12.62,-1.94,1.24,5.12,1.48);
   box(g,ash,s*2.73,15.08,-1.94,1.48,.35,1.72)
  }
 }
 tower(p,-3,19,3.33,6.53,6.66,honey);
 const cap=child(p,-6.46,14.5,5.97);
 cyl(cap,honey,0,3,0,1.44,6.65,1.65,11);
 cyl(cap,navy,0,9,0,1.87,5.34,.035,11);
 cyl(cap,iron,0,12,0,.075,1.77,.063,6);
 for(const k of both){
  cyl(p,honey,k*10.31,4.46,4.61,2.04,8.92,2.04,9);
  cyl(p,iron,k*10.31,10.69,4.61,2.22,3.61,.04,9)
 }
}
function benbulben(p){
 const wall=[[-43,2],[-38,13],[-35,20],[-28,27],[-22,36],[-20,49],[-16,50],[-11,49.7],[1,50.2],[8,49.6],[20,49.9],[23,48.8],[26,36],[32,27],[43,19],[51,15],[57,2]];
 massif(p,wall,32,14,true);
 // Fluted north face below the unmistakable flat table.
 for(let i=-5;i<6;i++){
  const x=i*2.75+1;
  faces(p,i%2?0x656866:0x847a6a,[[x,49.3,1],[x+1.9,49.1,1.4],[x+1.3,32,10],[x-.4,19,19]],[0,1,2,0,2,3])
 }
}
function vimy(p){
 // Twin nacelles on a strut-braced biplane. Alcock and Brown landed
 // alongside the Marconi station in June 1919.
 const drab=0x6c6a43,canvas=0xf2dfab;
 cyl(p,drab,0,0,0,1.21,11.64,.46,10).rotation.x=PI/2;
 ball(p,0x454440,0,0,-5.67,1.21,1.17,1.6,.13,10);
 ball(p,glass,0,.71,-4.93,.88,.71,1.04,.08,8);
 for(const k of both){
  const x=k*4.05;
  cyl(p,iron,x,.16,-1.82,.86,3.55,.74,9).rotation.x=PI/2;
  ball(p,ash,x,.22,-3.81,.43,.43,.46,.11,7);
  for(let j=0;j<3;j++)for(const z of [-2.36,-.59])rod(p,drab,[k*(5.21+j*2.75),-1.12,z],[k*(5.34+j*2.84),1.96,z],.08,0,5);
  if(k===1)for(const h of [-1.18,1.95])box(p,h<0?drab:canvas,0,h,-1.55,23.4,.21,2.82);
  box(p,cream,k*2.06,.65,5.4,.16,2.17,1.93);
  rod(p,iron,[x,-.4,-1.8],[x,-2.59,-1.42],.114,0,5);
  cyl(p,navy,x,-2.59,-1.42,.59,.32,.59,8).rotation.z=PI/2
 }
 box(p,drab,0,0,5.05,6.14,.16,1.95)
}
export function signatures(ctx){
 const {at,art,boat,live,air,stop}=ctx;
 // https://www.discoverireland.ie/donegal/malin-head
 at('Malin Head',s=>{
  art(s,-35.4,5.96,.61,p=>{
   island(p,14,12,16);
   tower(p,1.13,13.45,-.6,7.54,7.65,0x8a7b68,false);
   box(p,ash,1.13,13.41,-.6,8.41,.39,8.35);
   for(const k of both)box(p,stone,1.13+k*2.47,12.28,3.48,1.58,2.78,1.64);
   box(p,stone,-6.37,1.52,.91,6.25,3.25,3.48);
   box(p,iron,-6.37,3.23,.91,6.74,.34,3.88);
   pane(p,-6.37,1.89,2.83,4.58,.64,navy);
   for(let j=0;j<2;j++){
    const x=-8.18+j*1.68;cyl(p,ash,x,5.77,-.66,.099,10.32,.06,6);
    rod(p,navy,[x-.71,9+j*.79,-.65],[x+.71,9+j*.79,-.65],.075)
   }
  });
  art(s,-22,6.3,.61,p=>{
   island(p,10.39,6.72,11.37);
   const patch=group(p,0,1.96,1);
   patch.rotation.x=.65;marker(patch,'EIRE 80')
  },19);
  const d=art(s,33,-4.01,0,p=>{
   for(let j=0;j<3;j++){
    const v=child(p,j*5,0,j*7);ball(v,0x496276,0,.4,0,1.31,1.9,3.89,.23,7);
    cyl(v,0x40516b,0,1,0,.71,3.2,.035,5)
   }
  },-6,true);d.moving=true;
  live(s,t=>{d.position.y=-5.1+Math.sin(t*2.67)*1.2})
 });
 at('Fanad Head',s=>{
  const keep=art(s,35,2,-.95,p=>{
   island(p,16.6,12.5,35);
   lighthouse(child(p,6.1,.14,0));
   cottage(p,-3.6,0,2.3,white,0,1.17,iron);
   cottage(p,-5.61,0,-3.44,white,.05,.89,iron);
   box(p,white,-2.62,.63,6.81,20.05,1.32,.62);
   for(let i=-3;i<=1;i++)box(p,white,1+i*3.2,1.02,6.81,.59,2,.81)
  });
  const light=group(keep,6.1,20.42,0);
  light.moving=true;ball(light,0xfffc9c,0,0,2.05,.91,.94,.31,-1,8);batch(light);
  live(s,t=>light.rotation.y=t*2.61)
 });
 at('Sliabh Liag',s=>{
  const ridge=[[-44,6],[-38,17],[-28,23],[-26,29],[-17,38],[-12,44],[-7,42],[-4,46],[7,51],[13,42],[19,37],[22,27],[29,24],[31,19],[44,6]];
  art(s,-59,-1,1.2,p=>massif(p,ridge,24,51));
  art(s,67,-4,-1.19,p=>massif(p,ridge.map(([x,h])=>[x*1.57,h*1.22]),38,115),19,true);
  for(const [d,x,h] of [[-18,50,24],[9,41,31],[44,58,41]]){
   art(s,x,-4,-.7,p=>ledge(p,14,12,h,6,h*3,true),d,true)
  }
 });
 at('Mullaghmore Head',s=>{
  art(s,39,1.82,-.84,classiebawn,9);
  art(s,88,-4,-1.1,benbulben,-8,true);
  // Raised breaking lip with a foamy crest and a moving board.
  const curl=art(s,40,-4,-.72,p=>{
   for(let j=-7;j<=7;j++){
    const h=6.48-.075*j*j;
    const line=(a,b,c)=>quad(p,c,[j*1.94,...a],[(j+1)*1.94,...a],[(j+1)*1.94,...b],[j*1.94,...b]);
    line([-.48,-.4],[h,.63],0x2cb9aa);line([h,.63],[h-.06,1.72],0xa9eee2);
    ball(p,white,j*1.94,h-.33,1.82,1.4,.84,.95,-1,6)
   }
   const board=child(p,1,2.93,3.9,1.12,1.32);
   ball(board,gold,0,0,0,.43,.13,1.75,-1,8);
   ball(board,navy,0,.79,0,.37,.71,.27,.02,6);
   ball(board,0xca8d5f,0,1.54,0,.211,.27,.24,.02,6);
   for(const k of both)rod(board,navy,[0,1,0],[k*.98,1+.19*k,.35],.081,0,5)
  },-36,true);
  curl.moving=true;live(s,t=>{curl.position.y=-4.12+.37*Math.cos(t*1.95);curl.rotation.z=Math.sin(t*1.5)*.04})
 });
 at('Downpatrick Head',s=>{
  art(s,47,-4.14,-.34,p=>{
   ledge(p,12.74,10.17,39.8,31,147,true);
   for(let i=0;i<10;i++)ball(p,0xc1eced,Math.sin(i*.628)*15,.06,Math.cos(i*.628)*12,2.6,.43,2.81,-1,7)
  },4,true);
  art(s,-24.4,6.62,.72,p=>{
   island(p,10.3,6,15);const field=child(p,0,1.96,2);field.rotation.x=.62;marker(field,'EIRE 64');
   box(p,stone,-5,1.44,-3,5.63,2.76,2.97);
   box(p,ash,-5,2.88,-3,6.03,.32,3.4);
   pane(p,-5,1.93,-1.48,4.61,.51,navy)
  },28)
 });
 at('Keem Bay',s=>{
  stop(s).waterFrom=13;
  // A crescent of fine sand between the two green shoulders. Build
  // across sections normal to the curve to keep the inner verge clear.
  art(s,0,0,0,p=>{
   const f=frame(s),up=f.up.clone().set(0,1,0);
   const local=v=>v.sub(f.pos).applyAxisAngle(up,-f.yaw).toArray();
   let last;
   for(let j=-10;j<=10;j++){
    const r=frame(s+j*3),u=j/10,w=1-u*u;
    const xy=(x,y)=>{const h=r.at(x);h.y=y;return local(h)};
    const a=local(r.at(12.7,-.04)),b=xy(14.3+6.6*w,-1.37),c=xy(16.7+10.45*w,-3.55),d=xy(17.85+11.33*w,-3.94),e=xy(19.21+14.8*w,-4.61);
    const row=[a,b,c,d,e];
    if(last)for(let k=0;k<4;k++)quad(p,[0xf9ce85,0xffe6ae,0xffffff,0x43cac0][k],last[k],row[k],row[k+1],last[k+1]);
    last=row
   }
  });
  art(s,-55,-4,1.1,p=>massif(p,[[-40,2],[-26,15],[-17,30],[-8,38],[0,39],[8,32],[20,22],[32,12],[42,2]],21,52,true),17);
  art(s,-21,.23,1.02,p=>{
   island(p,8,7,11);cottage(p,0,0,0,white,0,1.16,0xa25c3c)
  });
  for(const side of both)art(s,63,-4,.8*side,p=>{
   const mm=child(p,0,0,0,0,.72);
   massif(mm,[[-26,2],[-16,17],[-10,30],[0,46],[15,37],[20,21],[26,5]],31,20+side,true)
  },42*side,true);
  const fin=art(s,31,-4,0,p=>{
   ball(p,0x2e5565,0,-.76,0,1.57,1.53,6.91,0,9);
   faces(p,0x274958,[[0,0,-1.13],[0,3.04,.31],[0,.19,1.89]],[0,1,2]);
   faces(p,0x446875,[[0,-.1,5.95],[0,2.12,6.49],[0,-.1,4.64]],[0,1,2])
  },-2,true);
  fin.moving=true;live(s,t=>{fin.position.y=-4.17+.3*Math.sin(t*2.2);fin.rotation.y=-.23+.38*Math.sin(.87*t)})
 });
 at('Killary Harbour',s=>{
  const saw=[[-55,2],[-43,22],[-37,25],[-32,29],[-21,38],[-14,31],[-8,41],[2,47],[7,43],[17,47],[25,40],[34,31],[42,21],[52,2]];
  art(s,77,-4,-1.2,p=>massif(p,saw,29,25,true),9,true);
  art(s,-66,-3,1.29,p=>massif(p,saw.map(([x,h])=>[x*.9,h*.64]),23,55,true),-6);
  art(s,41,-3.82,-1.13,p=>{
   for(let i=-1;i<=1;i++){
    for(let j=-6;j<=6;j++)ball(p,j===-6?gold:navy,j*3.34,0,i*4.91,.66,.74,.65,.2,6);
    rod(p,navy,[-20,0,i*4.91],[20,0,i*4.91],.1,0,5)
   }
  },3,true);
  boat(s,31,-14,false,0x116090,1.16)
 });
 at('Derrigimlagh',s=>{
  art(s,-24,.11,1.14,p=>{
   for(const i of both){
    const x=10*i;
    for(const k of both){
     rod(p,iron,[x+k*1.19,0,0],[x,21,0],.128,0,6);
     rod(p,iron,[x+7*k,.1,3],[x,17,0],.047,0,5)
    }
    rod(p,iron,[x,0,-1.32],[x,21,0],.128,0,6);
    for(let j=0;j<5;j++)rod(p,iron,[x-.87+.16*j,j*4,0],[x+.83-.16*j,(j+1)*4,0],.096,0,5)
   }
   for(const h of [17,18,19,20.2])rod(p,iron,[-10,h,0],[10,h,0],.054,0,5);
   cottage(p,0,0,-1,ash,0,.68,red)
  });
  art(s,17,-.6,-.46,p=>{
   cyl(p,ash,0,.74,0,4.69,3.6,4.68,14);
   cyl(p,white,0,4.3,0,1.86,3.56,.94,10);
   box(p,white,0,6.34,0,8.13,.87,2.41).rotation.z=.28
  });
  const plane=air(s,-15,16.6,-6);
  const body=group(plane);vimy(body);batch(body);
  const prop=both.map(k=>{
   const rot=group(plane,k*4.05,.22,-4);
   box(rot,0x644732,0,0,0,3.54,.17,.13);
   batch(rot);return rot
  });
  live(s,(t,q)=>{
   const d=clamp((q.s-s+170)/210);
   plane.position.x=-53+108*d;plane.position.y=8.81+2.04*Math.sin(PI*d);
   plane.position.z=-64+64*d;
   plane.rotation.set(.13,-2.04,-.25+.19*d);
   for(const r of prop)r.rotation.z=t*24
  })
 })
}
