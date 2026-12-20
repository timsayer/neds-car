import {elevation,umbrellaPine,kiosk} from './europeanfronts.js';
// Modular street elevations. Each type is built once and re-used in the
// streets that share its architectural character. The foreground has more
// layers than the distant roofline, including dormers and shop canopies.
import {box,ball,cyl,group,batch,rod,quad,faces,PI,shade,clamp} from './render.js';
import {stamp,seeded} from './ribbons.js';
import {frame,bend,point,separation,length} from './track.js';
import {visitors} from './visitors.js';
import {londonProp,lettering} from './londonstreet.js';
const sides=[-1,1],iron=0x1e3846,glass=0x40657b,slate=0x41485a,cream=0xfff4d1,gold=0xefbd6c;
const cache=new Map();
function prototype(key,build){
 if(!cache.has(key)){
  const p=group(null);build(p);cache.set(key,batch(p))
 }
 return cache.get(key)
}
function panel(p,c,x,y,z,w,h){
 const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2;
 quad(p,c,[l,b,z],[r,b,z],[r,t,z],[l,t,z])
}
const trades=['THE FOX','BOOKS','TEA ROOM','THE CROWN','TAILOR','BAKERY','FLORIST','COFFEE',
 'BRASSERIE','FLEURS','BOULANGERIE','CAFE','PATISSERIE','LIBRAIRIE','FROMAGERIE','BISTROT'];
function frontage(p,uk,k,far){
 const colour=(uk?[0xbb7655,0xeee3c9,0xa3553d,0xceaa81,0x9c5949,0xe1d5be,0x995c44,0xd09871]:
  [0xf2dabb,0xecd5ac,0xe4c5a4,0xe3cda7,0xffedd3,0xf8dbbc,0xeedbc2,0xe4cbae])[k];
 const zinc=uk?slate:[0x62687b,0x526379,0x68778d][k%3];
 const tint=[0x0b5850,0x873f38,0x123955,0x733640,0x095263,0x324f4d,0x4e6436,0x71322e][k];
 const floors=uk?2+k%3:3+k%2,h=4.8+floors*3.12;
 box(p,colour,0,h/2-.62,0,17.4,h+1.2,10);
 box(p,cream,0,h-.21,0,17.85,.52,10.51);
 for(const a of sides)box(p,zinc,0,h+1.58,a*2.57,17.72,.48,6.35).rotation.x=a*(uk?.52:.61);
 box(p,zinc,0,h+2.98,0,17.6,.22,1.35);
 for(const a of sides){
  const x=a*6.93;
  box(p,uk?colour:0xb88973,x,h+2.37,-.64,1.66,4.51,.98);
  if(!far)for(let i of sides)cyl(p,0x995338,x+i*.41,h+4.94,-.64,.244,.85,.24,6);
  if(!uk||k%2)for(const side of sides){
   const z=side*3.38;
   box(p,colour,x,h+1.08,z,2.04,2,1.89);
   box(p,glass,x,h+1.14,z+side,1.22,1.44,.16);
   box(p,zinc,x,h+2.13,z,2.33,.3,2.45)
  }
 }
 for(let j=0;j<floors;j++){
  const y=6.16+3.12*j;
  for(let i=-2;i<=2;i++){
   const x=i*3.26;
   const reflection=(i+2*j+k+4)%6===1?0xe9bb76:(i+2*j+k)%3?glass:0x527c96;
   panel(p,cream,x,y,5.018,2.04,2.46);
   panel(p,reflection,x,y,5.056,1.62,2.21);
   if(far)continue;
   panel(p,cream,x,y,5.09,.106,2.19);panel(p,cream,x,y+.3,5.11,1.62,.1);
   box(p,cream,x,y-1.21,5.185,2.13,.14,.41);
   if(uk&&k%2===0)box(p,0xddd4c3,x,y+1.27,5.13,2.18,.21,.35);
   if((j+k+i)%5===0){
    box(p,0x385436,x,y-.94,5.34,1.76,.32,.47);
    for(let f=-1;f<=1;f++)box(p,f?0xe44543:0xff7b9c,x+f*.57,y-.69,5.43,.48,.29,.32)
   }
  }
  if(!uk&&!far&&(j===0||j===floors-1)){
   box(p,cream,0,y-1.21,5.43,17.26,.26,1.1);
   for(let i=0;i<2;i++)box(p,iron,0,y-1+i*.66,5.94,17.2,.09,.09);
   for(let i=-13;i<=13;i++)panel(p,iron,i*.648,y-.68,5.942,.078,.73)
  }
 }
 box(p,tint,0,2,5,17.28,4.49,.36);
 for(let i=-2;i<=2;i++){
  panel(p,i%3?0x315367:0x24384c,i*3.18,1.82,5.23,i===0?2.14:2.81,2.94);
  if(!far)panel(p,gold,i*3.18,2.81,5.26,2.56,.091);
 }
 // Side streets and the opposite bank expose the ends and backs of rows.
 for(const side of sides){
  const face=group(p,side*8.71,0,0);face.rotation.y=side*PI/2;
  const rear=group(p,side*4.25,0,-5.014);rear.rotation.y=PI;
  for(let j=0;j<=floors;j++)for(const end of [face,rear]){
   const y=j===0?2.24:3.04+3.12*j;
   for(let x of [-2.94,0,2.94]){
    panel(end,cream,x,y,.012,1.73,2.34);
    panel(end,(j+k+x*2)%3?0x3a5366:0x75909e,x,y,.036,1.42,2.076);
    if(!far){
     panel(end,cream,x,y+.24,.071,1.41,.083);
     panel(end,cream,x,y,.085,.093,2.12)
    }
   }
   panel(end,0xe2d0b1,0,y-1.39,.054,end===face?9.96:8.45,.17)
  }
 }
 if(far){
  if(!uk&&k%2||uk&&k%3===0){
   quad(p,k%2?tint:0xc14946,[-8.3,3.55,5.05],[-8.3,2.92,7.16],[8.3,2.92,7.16],[8.3,3.55,5.05]);
   panel(p,cream,0,2.88,7.18,16.61,.22)
  }
  if(!uk)for(const j of [0,floors-1])panel(p,iron,0,5.26+j*3.12,5.93,17.2,.33);
  return
 }
 if(!uk&&k%2||uk&&k%3===0){
  for(let i=-7;i<=7;i++){
   const c=i%2?cream:k%2?tint:0xcd3b38;
   box(p,c,i*1.11,3.25,6.14,1.115,.14,2.13).rotation.x=.29;
   panel(p,c,i*1.11,2.84,7.13,1.112,.34)
  }
 }
 if(k%2===0||k===3)lettering(p,trades[k+(uk?0:8)],0,4.04,5.43,10.26,1.03,tint,cream);
 if(uk&&k%3===0){
  box(p,iron,6.03,4.98,6.66,.1,.12,3.51);
  const blade=group(p,6.03,4,8.02);
  blade.rotation.y=PI/2;
  box(blade,gold,0,0,0,1.57,1.92,.14);
  for(let a of sides){const side=group(blade);side.rotation.y=a<0?PI:0;lettering(side,'PUB',0,0,.14,1.42,1.76,tint,gold)}
 }
}
function tree(p,k){
 const r=seeded(951+k*47),tone=[0x397245,0x5b8939,0x588440,0x577637];
 cyl(p,0x614639,0,2.53,0,.31,6.7,.17,7);
 for(let i=0;i<6;i++){
  const a=2.41*i,x=Math.cos(a)*1.63,z=Math.sin(a)*1.63;
  const y=5.01+r()*1.48;
  if(i<4)rod(p,0x594336,[0,2.9+r()*1.27,0],[x,y,z],.112,0,5);
  ball(p,tone[(k+i)%4],x,y,z,1.76,2.16+r(),1.74,0,6)
 }
 ball(p,k===0?0x7c9b43:0x689343,0,7.49,0,2.57,2.96,2.43,0,7);
 shade(p,.26,.033,.17,3.45,3,.47)
}
function lamp(p,uk){
 cyl(p,iron,0,2.81,0,.107,5.72,.084,7);
 cyl(p,iron,0,.63,0,.26,1.4,.16,7);
 for(let y of [.2,1.32,4.41,5.17])cyl(p,gold,0,y,0,.194,.104,.195,7);
 const globes=uk?[0]:[-.61,.61];
 for(let x of globes){
  rod(p,iron,[0,4.57,0],[x,5.33,0],.063,.06,6);
  cyl(p,iron,x,5.28,0,.17,.235,.26,6);
  if(uk)cyl(p,0xffebaa,x,5.71,0,.24,.71,.413,5,-1);
  else ball(p,0xffedbb,x,5.76,0,.448,.493,.448,-1,7);
  cyl(p,iron,x,6.22,0,.49,.287,.08,6);
  cyl(p,gold,x,6.48,0,.073,.25,.022,6)
 }
}
function terrace(p){
 const wood=0x793e24;
 for(let x of sides){
  cyl(p,iron,x*1.6,.44,0,.05,.88,.05,6);
  cyl(p,0xffe8b6,x*1.6,.95,0,.698,.098,.69,10);
  for(let z of sides){
   box(p,wood,x*1.6,.54,z*.98,.68,.081,.68);
   box(p,wood,x*1.6,.83,z*1.27,.68,.73,.083);
   for(let k of sides)cyl(p,iron,x*1.6+.26*k,.25,z,.052,.57,.048,5)
  }
 }
 cyl(p,iron,0,1.61,0,.064,3.3,.06,8);
 for(let i=0;i<12;i++){
  const v=j=>[Math.cos(j*PI/6)*2.52,2.7,Math.sin(j*PI/6)*2.52];
  quad(p,i%2?cream:0xc53635,[0,3.52,0],v(i),v(i+1),[0,3.52,0])
 }
}
function flowers(p){
 const r=seeded(55);
 box(p,0x695440,0,.35,0,3.5,.78,1.29);
 box(p,0x395c30,0,.84,0,3.67,.51,1.56);
 for(let i=0;i<22;i++)ball(p,[0xf94237,0xffcf13,0xfff3dc,0xe74787][i%4],r()*3.52-1.76,1.06+r()*.22,r()-.5,.211,.154,.194,0,5)
}
function parkFurniture(p){
 for(let k of sides)box(p,iron,k*.96,.36,0,.14,.77,.64);
 for(let i=0;i<4;i++)box(p,0x9e6033,0,.75,i*.22-.37,2.84,.1,.19);
 for(let i=0;i<3;i++)box(p,0xbd7646,0,1.036+i*.24,-.39,2.8,.202,.12)
}
export function vista(city){
 const lines=[];
 for(const a of city.sights){
  if(a.s===undefined||a.secondary)continue;
  for(const d of (/Shard|Gherkin|Fenchurch|Tour Eiffel/.test(a.name)?[31,74,115,154,199,263,328]:[31,59,96,128,162])){
   const origin=frame(a.s-d).pos;
   const dx=a.pos.x-origin.x,dz=a.pos.z-origin.z,l=Math.hypot(dx,dz);
   lines.push({x:origin.x,z:origin.z,nx:dx/l,nz:dz/l,l,extent:Math.min(27,Math.max(9,a.x*.65))})
  }
 }
 return (p,r)=>lines.some(line=>{
  const dx=p.x-line.x,dz=p.z-line.z,t=dx*line.nx+dz*line.nz;
  return t>0&&t<line.l+7&&Math.abs(dx*line.nz-dz*line.nx)<r+line.extent*t/line.l
 })
}
export function dressStreets(city,stand){
 const {root,uk,free,data,bridgeAt}=city,r=seeded(data.id*698),clearView=vista(city);
 const inst=(s,x,y,kind,build,yaw=0,k=1,range=175)=>{
  const f=frame(s),p=f.at(x,y),a=f.yaw+(x>0?-PI/2:PI/2);
  const g=stamp(root,prototype(kind,build),p,a+yaw,k,range);g.name=kind;return g
 };
 const rome=data.id===36,budapest=data.id===37,central=rome||budapest;
 const stop=Object.fromEntries(data.stops.map(t=>[t.name,t.s]));
 const parade=(s,side)=>uk&&s>=(side>0?stop['Birdcage Walk']:stop['Guards Chapel']-95)&&s<stop['Admiralty Arch']+6;
 const style=central?data.slug:uk;
 const facade=(p,k,far)=>central?elevation(p,rome,k,far):frontage(p,uk,k,far);
 const avenue=(s,side)=>rome?s<520||s>3740||s>2550&&s<2770||s>2815&&s<3220||s>1500&&s<1632||s>1050&&s<1180&&side===1||s>3330&&s<3600&&side<0:
  budapest?s>914&&s<1390||s>2500&&s<3100||s>3620&&s<3900||s>1850&&s<1990||s>2180&&s<2500||s>565&&s<682||s>3140&&s<3410&&side>0||s>3490&&s<3598&&side>0:
  uk?s<86||s>length-173||s>stop['Trafalgar Square']-36&&s<stop.Strand&&side<0||s>stop['London Eye']-126&&s<stop['London Eye']+83:
  s>228&&s<593||s>1490&&s<1573&&side<0||s>1963&&s<2170&&side<0||
  s>2688&&s<3087&&side>0||s>3122&&s<3350||s>3595&&s<3910&&side>0||
  s>3960&&s<4056||s>4390;
 // Garden patches, distant rooflines and street fronts. The broad view
 // cones to each landmark are kept clear even from the other riverbank.
 const used=[],fronts=[];
 // Check the building corners too. The shallow viewing angle over the
 // river makes even a small overhang past a quay conspicuous.
 function onBank(f,x,scale){
  for(const dx of [-1,1])for(const dz of [-1,0,1]){
   if(city.wet(f.at(x+dx*scale*5.15).addScaledVector(f.dir,dz*scale*8.91)))return true
  }
  return false
 }
 const distant=k=>prototype('terrace-'+style+'-'+k+'-true',p=>facade(p,k,true)).data;
 for(const far of (uk?[]:[false,true]))for(const side of sides)for(let i=0,s=6;s<length;i++,s+=far?26:18.48){
  if(parade(s,side)||bridgeAt(s,far?26:10))continue;
  const f=frame(s),park=avenue(s,side),x=(far?65+r()*21:park?43:21.75)*side,p=f.at(x,-.21);
  if(park&&!far){
   const lawn=f.at(26*side,-.195);
   if(free(lawn,11)&&!city.wet(lawn,14)){
    const green=group(root,lawn.x,lawn.y,lawn.z);green.rotation.y=f.yaw;
    box(green,i%3?0x90aa55:0x89a454,0,-.04,0,23,.13,23,0,-.95);
    box(green,0x4b772e,-10*side,.41,0,1.25,.92,16);
    batch(green);green.range=249
   }
  }
  if(!far&&(park||(i+(side>0?0:2))%4===0))continue;
  if(city.mappedScenery?.occupies(p,far?12.66:10.45)||!free(p,far?12.66:10.45)||onBank(f,x,far?1.23:1)||clearView(p,9)||used.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<16.23**2))continue;
  used.push(p);
  if(city.arcades&&!far&&side>0&&s>1000&&s<1270){
   const o=inst(s,x,-.214,'rue-de-rivoli',city.arcades,0,1,304);o.facade=true;continue
  }
  const k=(i+(side>0?3:0)+Math.floor(s/210))%8,size=far?1.23:1;
  const o=inst(s,x,-.214,'terrace-'+style+'-'+k+'-'+far,g=>facade(g,k,far),0,size,far?376:304);
  o.facade=true;
  o.scale.y*=central?.68:uk?.81:.71;
  if(!far)fronts.push({o,near:o.data,far:distant(k)});
  if(far)o.scale.y*=.92+r()*.36
 }
 for(const side of sides)for(let i=side>0?8:0,s=side>0?13.5:7;s<length;i++,s+=12.6){
  if(parade(s,side)||bridgeAt(s,6))continue;
  if(uk&&(city.overlap(s,side)||data.slowZones.some(z=>s>z.start-6&&s<z.end+6)||Math.abs(s-stop['Borough Market']-16)<10))continue;
  const f=frame(s),park=avenue(s,side),view=clearView(f.at(side*14),3.8)||(!central&&!uk&&side===-1&&s>1963&&s<2170);
  const prim=(kind,fn,x,h=.235,yaw=0,scale=1,range=157)=>inst(s,x*side,h,kind,fn,yaw,scale,range);
  if(city.wet(f.at(side*13.68),1.98))continue;
  if(data.id===30&&(
   side>0&&([122,191,979,3535,4229].some(a=>Math.abs(s-a)<6)||s>3435&&s<3484)||
   side<0&&([634,896,1110,2050,2240,2320,4150].some(a=>Math.abs(s-a)<6)||Math.abs(s-3278)<16)
  ))continue;
  if(i%3===0){
   prim('lamp-'+uk,p=>lamp(p,uk),9.17);
   continue
  }
  if(uk){
   const kind=i%13===2?'bus':i%8===4?'taxi':i%31===6?'shop':i%13===7?'phone':i%17===8?'tube':null;
   if(kind&&!view){
    const vehicle=kind==='bus'||kind==='taxi',shop=kind==='shop';
    if(shop&&city.mappedScenery?.occupies(f.at(side*19),7.5))continue;
    if(!shop&&!vehicle||free(f.at(side*(shop?19:14.04)),shop?7:2.45)&&Math.abs(bend(s))<.009){
     prim(kind,p=>londonProp(p,kind),vehicle?12.84:shop?18.94:12.46,shop?-.23:.237,vehicle?-PI/2:0,1,vehicle?205:138);continue
    }
   }
  }else if(central){
   if(i%15===4&&!view&&free(f.at(side*12.3),2.1)){
    prim('kiosk-'+style,p=>kiosk(p,rome),12.31);continue
   }
   if(i%7===1&&!view&&!park&&free(f.at(14.46*side),2.85)){
    prim('parasol',terrace,14.32,-.22);continue
   }
  }else if((i%13===4||i%17===7)&&!view&&free(f.at(side*13),2.5)){
   const baguette=i%13!==4;
   prim('food'+baguette,p=>{
    stand(p,baguette?1:0);
    lettering(p,baguette?'BAGUETTES':'CREPES',0,3.19,.12,3.34,.72,baguette?0x922524:0x0b735d,cream)
   },12.31,.234,0,1.18);continue
  }else if(i%7===1&&!view&&free(f.at(14.46*side),2.85)){
   prim('parasol',terrace,14.32,-.22);continue
  }
  if(!view&&(park||!uk&&s<520||i%4===2)&&!city.mappedScenery?.occupies(f.at(side*13.18),2.2,false)&&free(f.at(side*13.18),2.46))
   prim((rome?'pinus':'plane')+i%3,p=>rome?umbrellaPine(p,i%3):tree(p,i%3),13.06,.23,0,.89+r()*.25,230);
  else if(i%5===1)prim('bench',parkFurniture,12.26);
  else if(i%4===2)prim('blooms',flowers,12.3,.23,0,1,107)
 }
 // Add a further roofline behind the squares. Keep the river, the open
 // Champ de Mars and every approach to a monument clear.
 const seed=seeded(uk?311:845);
 for(const side of sides)for(let s=20;!uk&&s<length;s+=21.6){
  if(parade(s,side)||bridgeAt(s,35)||(central?avenue(s,side):!uk&&s>3595&&s<4056))continue;
  const x=(121+16*Math.sin(s*.0071))*side,p=frame(s).at(x,-.2);
  if(city.mappedScenery?.occupies(p,14)||!free(p,14)||onBank(frame(s),x,1.24)||clearView(p,12)||used.some(a=>(a.x-p.x)**2+(a.z-p.z)**2<18.7**2))continue;
  const k=Math.floor(seed()*8),o=inst(s,x,-.21,'terrace-'+style+'-'+k+'-true',g=>facade(g,k,true),0,1.24,418);
  o.facade=true;o.scale.y*=(central?.66:.82)+seed()*.25;used.push(p)
 }
 // Outside reading distance reuse a facade with the same roof, awning
 // and window pattern. Hysteresis avoids toggling details near a bend.
 let last=-1e5;
 city.events.push((t,q)=>{
  if(!q||Math.abs(last-q.s)<4)return;
  const eye=point(q.s);last=q.s;
  for(const {o,near,far} of fronts){
   const d=o.position.distanceToSquared(eye);
   if(d>132*132)o.data=far;
   else if(d<119*119)o.data=near
  }
 });
 visitors(city)
}
