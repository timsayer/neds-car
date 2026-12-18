// Original meshes, based on the southbound wayfinding plates pictured at
// https://www.thewildatlanticway.com/navigating-the-wild-atlantic-way/
// and the open-sided steel viewfinders at https://wawmarkers.co.uk/malin-head/
// Combine route and destination on one board for readability at race speed.
import {group,box,quad,batch,faces} from './render.js';
import {along} from './track.js';
import {sign} from './roadsigns.js';
import {lettering} from './londonstreet.js';
import {wildPassport} from './wildroute.js';

const white=0xfffcef,black=0x171e27,brown=0x803c24,shadow=0x433333;
function paint(g,c,x,y,z,w,h){
 const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2;
 quad(g,c,[l,b,z],[r,b,z],[r,t,z],[l,t,z])
}
// The long, asymmetric double crest is legible even at phone resolution.
function wave(g,x,y,z,w,col){
 const pts=[[0,0],[.19,.097],[.14,-.113],[.44,.166],[.335,-.145],[.68,.109],[.60,-.081],[1,.043]];
 for(let i=1;i<pts.length;i++){
  const [a,b]=pts[i-1],[c,d]=pts[i],k=.03/Math.hypot(c-a,d-b);
  const dx=(b-d)*k,dy=(c-a)*k;
  const point=(u,v,side)=>[x+w*(u+dx*side),y+w*(v+dy*side),z];
  quad(g,col,point(a,b,1),point(a,b,-1),point(c,d,-1),point(c,d,1))
 }
}
function south(g,h){
 paint(g,brown,0,0,.086,2.76,h);
 paint(g,white,0,0,.10,2.61,h-.14);
 paint(g,brown,0,0,.115,2.5,h-.25);
 const y=(h-1.88)/2;
 paint(g,0x164e91,0,y+.29,.125,2.36,.90);
 quad(g,0x0080be,[-1.18,y-.16,.134],[1.18,y-.16,.134],[1.18,y+.49,.134],[-1.18,y+.015,.134]);
 wave(g,-1.12,y+.24,.151,2.24,white);
 // (S) / South. Draw both brackets explicitly as they are absent in the
 // game's road lettering. Keep the S free of a second outline.
 const sy=y-.46;
 for(const k of [-1,1]){
  paint(g,white,0,sy+k*.161,.15,.28,.072);
  paint(g,white,k*.114,sy-k*.081,.15,.07,.19);
  paint(g,white,k*.315,sy,.15,.058,.29);
  for(const j of [-1,1]){
   const a=j*.131+sy,b=j*.248+sy;
   quad(g,white,[k*.345,a,.15],[k*.286,a,.15],[k*.211,b,.15],[k*.270,b,.15])
  }
 }
 paint(g,white,0,sy,.15,.29,.067)
}
function shaft(g,w,h,town){
 const bw=town?1.26:2.76;
 box(g,0x39414a,0,0,0,w+bw+.08,h+.08,.15);
 for(const k of [-1,1]){
  box(g,0x919997,k*(w+bw)*.34,-1.92,-.12,.127,5.12,.126);
  box(g,0x575f5a,0,k*h*.29,-.13,w+bw-.28,.107,.104)
 }
 const panel=group(g,-w*.5);
 if(town){
  paint(panel,black,0,0,.087,bw,h);
  paint(panel,white,0,0,.099,bw-.14,h-.18);
  paint(panel,black,0,-.131,.12,.154,.74);
  faces(panel,black,[[-.39,.076,.12],[.39,.076,.12],[0,.55,.12]],[0,1,2])
 }else south(panel,h);
 return batch(g).data
}
function viewfinder(){
 const p=group(),rust=0xb55527;
 // An L-section with a cantilevered top. The view of the sea remains
 // unfilled, even when the driver is alongside the marker.
 box(p,0x76584a,.9,-.21,0,2.82,1.23,.76);
 box(p,0xc7b59e,.9,.403,0,2.84,.132,.77);
 box(p,rust,0,1.918,0,.80,2.94,.25);
 box(p,rust,.947,3.395,0,2.694,.115,.25);
 box(p,0x954625,.947,.49,0,2.694,.098,.25);
 box(p,0x663628,-.381,1.92,-.19,.047,2.94,.37);
 paint(p,0xdb7941,.34,1.946,.13,.072,2.876);
 paint(p,0x773926,-.34,1.946,.13,.10,2.876);
 for(let i=0;i<13;i++){
  const h=.29+.87*Math.sin(4*i)**2;
  paint(p,[0x984023,0xb14c25,0xd06731][i%3],i*.049-.27,.542+h*.5,.134,.027,h)
 }
 wave(p,-.303,3.089,.14,.59,shadow);
 for(let i=0;i<3;i++){
  const w=[.35,.60,.29][i];
  paint(p,shadow,-.29+w*.5,2.90-i*.109,.14,w,.066)
 }
 lettering(p,'WILD\nATLANTIC\nWAY',0,2.21,.14,.69,.529,rust,white);
 return batch(p).data
}
// Short Irish / English pairs fit the two-line plates. Longer names get
// the whole plate, with a line break at the nearest space to the centre.
const gaeltacht=new Set([13,14,20,22,23,24,25,26,27,28,29,31,32,34,35,52,53,55,58,59,60,67,
 68,89,90,92,93,97,98,99,133,134,135,136,137,138,139,149,150,151,152,177]);
function wrap(name,stamp){
 const alt=wildPassport[stamp-1];
 if(gaeltacht.has(stamp)&&Math.max(name.length,alt.length)<=15)return alt+'\n'+name;
 if(name.length<15)return name;
 const places=[...name.matchAll(/ /g)].map(m=>m.index);
 if(!places.length)return name;
 const mid=name.length/2;
 const i=places.reduce((a,b)=>Math.abs(mid-a)<Math.abs(mid-b)?a:b);
 return name.slice(0,i)+'\n'+name.slice(i+1)
}
function nameplate(board,text,w,h,bg,ink){
 if(!/[áéíóú]/i.test(text))return sign(board,text,w,h,bg,ink);
 // Restore the síneadh fada above the 5x7 capitals in roadsigns.js.
 const g=group(board),lines=text.split('\n');
 lettering(g,text,0,0,0,w,h,bg,ink);
 lines.forEach((line,j)=>{
  const x=Math.min(w*.91/(line.length*6-1),h*.113/lines.length);
  const y=Math.min(h*.1/lines.length,x*1.43);
  const top=(lines.length-1-2*j)*h*.404/lines.length+3.5*y;
  const rise=Math.min(.74*y,h*.405-top);
  for(const m of line.matchAll(/[áéíóú]/ig)){
   const a=(m.index*6-3*(line.length-1))*x;
   quad(g,ink,[a-x,top+.01,.03],[a,top+.01,.03],[a+x,top+rise,.03],[a,top+rise,.03])
  }
 });
 return batch(g)
}
export function wildSigns(root,stops){
 const frames=new Map(),marker=viewfinder();
 for(const o of stops.slice(1,-1)){
  const town=o.kind==='town',major=o.kind==='signature';
  const text=wrap(o.name,o.passport),cols=Math.max(...text.split('\n').map(line=>line.length));
  const w=cols<=8?5.3:cols<=11?6.7:8.15;
  const h=text.includes('\n')?2.36:town?1.61:1.91;
  const panel=town?1.26:2.76,tag=[w,h,town].join();
  if(!frames.has(tag))frames.set(tag,shaft(group(),w,h,town));
  // Place at the inside edge of the verge, slightly before each stop.
  // Remove pitch and banking so both supports stay plumb in the passes.
  const board=along(root,o.s-(major?19:7),-9.4-(w+panel)*.5);
  board.rotation.set(0,board.rotation.y+.278,0);
  const backing=group(board,0,2.16);
  backing.data=frames.get(tag);
  backing.range=115;
  const label=nameplate(board,text,w,h,town?white:brown,town?black:white);
  label.position.set(panel*.5,2.16,.088);
  label.range=115;
  if(!o.passport)continue;
  const p=along(root,o.s,10.64);
  p.rotation.set(0,p.rotation.y-.39,0);
  p.scale.setScalar(major?1.27:1);
  p.data=marker;p.range=98
 }
}
