import {V,T,PI,group,box,faces,rod,cyl,ball,batch} from './render.js';
import {frame} from './track.js';
import {ribbonBatch} from './ribbons.js';
// North and south quays in west-to-east order. Each named section takes its
// endpoints from the modelled crossing, so the quay meets both abutments.
const thames=[
 [51.4928,-.1250,51.4928,-.1210],[51.4963,-.12382,51.4963,-.12055],
 [51.49906,-.12296,51.49869,-.11943],'Westminster Bridge',
 [51.50263,-.12322,51.50224,-.11995],[51.50495,-.12255,51.50403,-.11914],
 [51.50673,-.12108,51.50512,-.11764],[51.50813,-.11921,51.50635,-.11633],
 'Waterloo Bridge',[51.50999,-.11474,51.50770,-.11371],[51.51065,-.11130,51.50823,-.11019],
 [51.51116,-.10656,51.50880,-.10637],[51.51105,-.10402,51.50872,-.10426],
 [51.51069,-.10023,51.50840,-.10063],[51.51016,-.09729,51.50800,-.09793],
 'Southwark Bridge',[51.50928,-.09043,51.50708,-.09124],
 [51.50857,-.08702,51.50644,-.08805],[51.50801,-.08429,51.50591,-.08524],
 [51.50745,-.07968,51.50516,-.08077],'Tower Bridge',
 [51.50609,-.07094,51.50389,-.07142],[51.50535,-.06224,51.50287,-.06259],
 [51.50554,-.05269,51.50294,-.05274]
];
const seine=[
 [48.84905,2.27304,48.84808,2.27534],[48.85596,2.28541,48.85446,2.28751],
 'Pont d’Iéna',[48.86296,2.29601,48.86168,2.29792],[48.86442,2.29945,48.86298,2.30078],
 [48.86519,2.30332,48.86372,2.30386],[48.86517,2.30765,48.86377,2.30755],
 'Pont Alexandre III',[48.86329,2.31852,48.86195,2.31761],
 [48.86249,2.32179,48.86101,2.32078],[48.86144,2.32516,48.86011,2.32417],
 'Pont Royal',[48.85972,2.33253,48.85838,2.33157],[48.85879,2.33559,48.85742,2.33488],
 [48.85821,2.33735,48.85669,2.33713],[48.85790,2.33924,48.85554,2.33990],
 [48.85764,2.34256,48.85404,2.34302],[48.85700,2.34524,48.85308,2.34517],
 'Cité',[48.85477,2.35348,48.85092,2.35137],[48.85314,2.35673,48.84972,2.35512],
 [48.85045,2.36238,48.84836,2.36149],[48.84677,2.3688,48.84535,2.36697]
];
export function polygon(root,outer,holes,level,colour,spec){
 const ring=list=>list.map(p=>new T.Vector2(p.x,p.z));
 const v=[...outer,...holes.flat()].map(p=>[p.x,level,p.z]);
 const tri=T.ShapeUtils.triangulateShape(ring(outer),holes.map(ring));
 const part=group(root);faces(part,colour,v,tri.flat(),spec);batch(part)
}
function cruise(city,points,flip,phase,barge){
 const path=new T.CatmullRomCurve3(points,false),len=path.getLength();
 const ship=group(city.root),p=group(ship),both=[-1,1];
 ship.scale.setScalar(city.uk?.92:.69);
 const stripe=city.uk?0x126baa:0xbe3531,hull=0xfeffec;
 box(p,0x26374a,0,.38,0,5.73,1.14,18.1);
 box(p,hull,0,1.13,0,5.86,.91,18.3);
 for(const k of both){
  box(p,stripe,k*2.94,1,0,.12,.34,18.3);
  for(let i=-3;i<4;i++)cyl(p,0x355878,k*3,.84,2.55*i,.27,.17,.27,7).rotation.z=PI/2;
  box(p,hull,k*1.43,1.14,-9.87,3.26,.86,3.63).rotation.y=-k*.38;
  for(let j=0;j<3;j++)rod(p,0xbbc3c6,[k*2.63,2.38+j*.32,-8.7],[k*2.63,2.38+j*.32,8.65],.045,0,5)
 }
 if(barge){
  box(p,0x64422c,0,1.8,2.6,4.3,.65,11);
  box(p,0xf6e9b1,0,2.78,-5.65,4.2,2.57,4.66);
  box(p,0x18435c,0,3.24,-5.68,4.31,1.27,4.75);
  box(p,stripe,0,4.16,-5.68,4.79,.32,5.26);
  cyl(p,0xa63324,1,4.66,-5,.31,1.41)
 }else{
  box(p,0x144762,0,2.26,-.3,4.96,1.83,15.2);
  for(let i=-4;i<=4;i++)box(p,hull,0,2.32,i*1.79,5.06,1.86,.16);
  box(p,hull,0,3.26,-.3,5.54,.35,16.5);
  for(const k of both)for(let i=0;i<8;i++){
   box(p,stripe,k*1.27,3.76,1.46*i-3.43,1.78,.79,.48);
   if(i%3!==0)ball(p,i%2?0xe6a563:0x784328,k*1.53,4.25,1.46*i-3.68,.26,.31,.26,0,6)
  }
  box(p,0x21566b,0,4.14,-6.45,4.45,1.65,3.15);
  box(p,hull,0,5,-6.45,4.86,.17,3.73)
 }
 for(const k of both)for(let i=0;i<6;i++){
  const x=k*(3.6+i*.51);box(p,0xa3e1da,x,.03,6+i*2.08,.34,.05,3.58,0,-1).rotation.y=.24*k
 }
 batch(p);p.moving=true;p.range=435;
 city.events.push(t=>{
  const a=(t*(barge?3:5.7)/len+phase)%1,u=flip?1-a:a;
  const v=path.getPointAt(u),d=path.getTangentAt(u);
  ship.position.copy(v);ship.position.y=city.sea+.1*Math.sin(t*2+phase);
  ship.rotation.y=Math.atan2(-d.x,-d.z)+(flip?PI:0);
  ship.rotation.z=.012*Math.sin(t+phase);
  ship.visible=a>.018&&a<.982&&city.wet(v)
 })
}
// The other crossings give the river a middle distance. Leave the low
// parapets behind the racing line and keep the arches clear for the ferries.
function backdropSpan(city,a,b,type){
 const centre=a.clone().lerp(b,.5),f=b.clone().sub(a),span=f.length();
 const p=group(city.root,centre.x,0,centre.z);
 p.rotation.y=Math.atan2(-f.z,f.x);
 const foot=type==='millennium',rail=type==='jubilee',paris=!city.uk;
 const colour=foot?0x87979a:rail?0x414f56:paris?0xcfbca1:0xd4ccbd;
 const thick=foot?2.45:rail?7:6,steps=foot?3:paris?5:3;
 const y=-.99;
 box(p,colour,0,y,0,span,1.22,thick);
 for(const side of [-1,1])box(p,foot?0x809996:0x625c59,0,.12,side*thick*.46,span,.44,.22);
 for(let j=1;j<steps;j++){
  const x=span*(j/steps-.5);
  box(p,colour,x,city.sea*.5-1,0,foot?1.34:2.36,1-city.sea,thick+.33);
  for(const k of [-1,1]){
   rod(p,colour,[x,-4,0],[x+k*span/(steps*3),-1.18,0],.75,.05,6);
   if(rail){
    rod(p,0xf2f4ec,[x,-2,k*2],[x+2,13,k*5],.62);
    for(let i=-4;i<=4;i++)
     rod(p,0xf2f4ec,[x+2,12.4,k*5],[x+i*4,0,k*3.12],.073,0,5)
   }
  }
 }
 if(foot)for(const side of [-1,1])for(let j=0;j<steps;j++){
  const v=i=>[span*((j+i/10)/steps-.5),.48-2.22*Math.sin(i*PI/10),2.3*side];
  for(let i=0;i<10;i++)rod(p,0xd5dada,v(i),v(i+1),.147,0,5)
 }
 batch(p);p.range=473;p.name=type
}
export function waterfront(city){
 const {root,uk,data,project}=city;
 city.sea=uk?-8:-6.2;
 const coast=name=>{
  const b=data.bridges.find(t=>t.name===name);
  return [frame(b.s-b.span*.48).pos,frame(b.s+b.span*.48).pos]
 };
 const sections=(uk?thames:seine).map(pair=>{
  if(pair==='Cité')return [coast('Pont d’Arcole')[0],coast('Petit Pont')[1]];
  if(typeof pair==='string'){
   const cross=coast(pair);
   return ['Southwark Bridge','Westminster Bridge','Pont Royal','Pont d’Iéna'].includes(pair)?cross.reverse():cross
  }
  return [project(...pair),project(...pair.slice(2))]
 });
 const north=sections.map(q=>q[0]),south=sections.map(q=>q[1]);
 const river=[...north,...south.slice().reverse()];
 const islands=uk?[]:[
  [project(48.85733,2.34066),project(48.85650,2.34487),coast('Pont d’Arcole')[1],
   project(48.85286,2.35286),project(48.85211,2.35151),coast('Petit Pont')[0],project(48.85452,2.34336)],
  [project(48.85384,2.35330),project(48.85208,2.35757),project(48.85065,2.35933),project(48.85047,2.35649),project(48.85134,2.35322)]
 ];
 data.mapWater=[river,...islands].map(poly=>poly.map(p=>({x:p.x,y:p.z})));
 const exterior=[V(-4200,0,-4000),V(4800,0,-4000),V(4800,0,4700),V(-4200,0,4700)];
 const colour=uk?0xbab5a4:0xdcc8a0;
 polygon(root,exterior,[river],-.29,colour,-.88);
 for(const island of islands)polygon(root,island,[],-.29,colour,-.88);
 const edge=ribbonBatch(root,9500);
 for(let i=1;i<sections.length;i++){
  const [a,b]=sections[i-1],[c,d]=sections[i];
  const water=p=>V(p.x,city.sea,p.z);
  edge.face(water(a),water(b),water(d),water(c),uk?0x397b8b:0x379495,-1.42)
 }
 for(const bank of [north,south,...islands.map(i=>[...i,i[0]])])for(let i=1;i<bank.length;i++){
  const a=bank[i-1],b=bank[i],n=Math.ceil(a.distanceTo(b)/9);
  for(let j=0;j<n;j++){
   const pos=(u,h)=>V(a.x+(b.x-a.x)*u,h,a.z+(b.z-a.z)*u);
   function face(y,h,c){edge.face(pos(j/n,y),pos((j+1)/n,y),pos((j+1)/n,y+h),pos(j/n,y+h),c)}
   face(city.sea-.1,1.6,0x485853);face(city.sea+1.5,-city.sea-1.78,j%3?0xa9987b:0xbbab87);
   face(-1,.32,0xd6c497)
  }
 }
 edge.finish();
 function inside(p,line){
  let wet=false;
  for(let i=0,j=line.length-1;i<line.length;j=i++){
   const a=line[i],b=line[j];
   if((a.z>p.z)!==(b.z>p.z)&&p.x<(b.x-a.x)*(p.z-a.z)/(b.z-a.z)+a.x)wet=!wet
  }
  return wet
 }
 const inundated=p=>inside(p,river)&&!islands.some(i=>inside(p,i));
 city.wet=(p,r=0)=>inundated(p)||!!r&&[[-r,0],[r,0],[0,-r],[0,r]].some(([x,z])=>inundated({x:x+p.x,z:z+p.z}));
 const other=uk?[[6.02,'jubilee'],[13.62,'millennium'],[17,'london']]:[[5.15,'alma'],[8.34,'concorde'],[14,'arts']];
 for(const [index,type] of other){
  const i=Math.floor(index);
  const pair=sections[i].map((edge,j)=>edge.clone().lerp(sections[i+1][j],index-i));
  backdropSpan(city,...pair,type)
 }
 const fairway=sections.slice(0,uk?sections.length:15);
 for(let i=0;i<(uk?8:6);i++)cruise(city,fairway.map(([a,b])=>a.clone().lerp(b,i%2?.473:.539)),i%2,i/(uk?8:6),i%3===1);
 if(!uk)for(let i=0;i<2;i++)cruise(city,sections.slice(12).map(([a,b],k)=>a.clone().lerp(b,k<4?.44:k===4?.20:.117)),!!i,.29+i*.51,false)
}
