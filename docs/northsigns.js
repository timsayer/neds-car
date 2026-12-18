// A playable interpretation of Highland signs, not a sign-by-sign survey.
// Place plates follow Highland Council's Gaelic-above-English convention.
// https://www.highland.gov.uk/download/meetings/id/78759/item_5_bilingual_signs_policy
// https://www.ainmean-aite.scot/wp-content/uploads/2016/09/Wester-Ross.pdf
// https://www.ainmean-aite.scot/wp-content/uploads/2016/09/Sutherland.pdf
// https://www.ainmean-aite.scot/wp-content/uploads/2016/09/Scotrail.pdf
// https://www.visit-applecross.org/pagex.asp?bioid=33646
import {group,box,faces,quad,batch,clamp} from './render.js';
import {frame,along,point} from './track.js';
import {sign} from './roadsigns.js';
const places={
 'Muir of Ord':'Am Blàr Dubh',Contin:'Cunndainn',Garve:'Gairbh',Achanalt:'Achadh nan Allt',
 Achnasheen:'Achadh na Sìne',Strathcarron:'Srath Carrann',Lochcarron:'Loch Carrann',
 Applecross:'A’ Chomraich',Shieldaig:'Sìldeag',Torridon:'Toirbheartan',Kinlochewe:'Ceann Loch Iù',
 Gairloch:'Geàrrloch',Poolewe:'Poll Iù',Aultbea:'An t-Allt Beithe',Dundonnell:'Achadh Dà Dhòmhnaill',
 Ullapool:'Ullapul',Ardmair:'Àird Mhèar',Inchnadamph:'Innis nan Damh',Lochinver:'Loch an Inbhir',
 Clashnessie:'Clais an Easaidh',Drumbeg:'Drombaig',Scourie:'Sgobhairigh',Rhiconich:'An Ruigh Còinnich',
 Durness:'Diùranais',Tongue:'Tunga',Coldbackie:'Callbacaidh',Bettyhill:'Am Blàran Odhar',
 Melvich:'A’ Mhealbhaich',Reay:'Ràth',Thurso:'Inbhir Theòrsa','John o’ Groats':'Taigh Iain Ghròt',
 Freswick:'Freasaig',Wick:'Inbhir Ùige',Lybster:'Liabost',Latheron:'Latharn',Berriedale:'Bearghdal',
 Helmsdale:'Bun Ilidh',Brora:'Brùra',Golspie:'Goillspidh',Tain:'Baile Dhubhthaich',
 Invergordon:'Inbhir Ghòrdain',Alness:'Alanais',Evanton:'Baile Eòghainn',Inverness:'Inbhir Nis'
};
const white=0xfffef2,black=0x101923,green=0x016348,iron=0x65727e,brown=0x81411e,
 blue=0x1557a6,gold=0xffda36,red=0xd61f2c;
const sides=[-1,1];
function rect(g,c,x,y,w,h,z=.15){
 const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2;
 quad(g,c,[l,b,z],[r,b,z],[r,t,z],[l,t,z])
}
function triangle(g,c,x,y,w,h,z=.15){
 faces(g,c,[[x-w/2,y,z],[x+w/2,y,z],[x,y+h,z]],[0,1,2])
}
// Re-use the game's road font without a separate frame per language. Add
// grave accents in its 5x7 grid, then batch the entire road sign once.
function words(g,label,x,y,w,h,ink,fit=label.length,z=.155){
 const line=label.toUpperCase(),cols=6*line.length-1;
 const width=w*cols/(fit*6-1),dx=Math.min(width*.91/cols,h*.113),dy=Math.min(h*.1,dx*1.43);
 const {v}=sign(null,label,width,h).data,verts=[],idx=[];
 for(let i=0;i<v.length;i+=44){
  if(v[i+2]<.1)continue;
  const n=verts.length;
  for(let k=0;k<44;k+=11)verts.push([v[i+k]+x,v[i+k+1]+y,z]);
  idx.push(n,n+1,n+2,n,n+2,n+3)
 }
 for(let i=0;i<line.length;i++)if(/[ÀÈÌÒÙ]/.test(line[i])){
  const a=x+(i*6+2.5-cols/2)*dx,b=y+dy*3.88;
  quad(g,ink,[a,b,z],[a+1.25*dx,b,z],[a-.45*dx,b+1.45*dy,z],[a-1.83*dx,b+1.45*dy,z])
 }
 faces(g,ink,verts,idx)
}
// Fronts are turned a little towards the approach, with level lettering
// and buried supports even on the banked descent from the pass.
function post(root,s,side,w,y,one=false){
 const f=frame(s),g=along(root,s,side*(10+w*.5));
 // At a hairpin the nearest part of the track may be a few metres either
 // side of the post. Keep the entire board outside the racing surface.
 let limit=10+w*.5;
 for(let ds=-24;ds<=24;ds+=2){
  const p=point(s+ds);
  limit=Math.min(limit,Math.hypot(g.position.x-p.x,g.position.z-p.z))
 }
 if(limit<9.75+w*.5)g.position.addScaledVector(f.right,side*(9.8+w*.5-limit));
 g.northSign={s,side};
 const approach=frame(s-28).pos.sub(g.position);
 const a=Math.atan2(approach.x,approach.z)-f.yaw;
 g.rotation.set(0,f.yaw+clamp(Math.atan2(Math.sin(a),Math.cos(a)),-.49,.49),0,'YXZ');
 for(const k of one?[0]:sides){
  const x=k*w*.36;
  box(g,iron,x,(y-3)*.5,-.16,.16,y+3,.18);
  box(g,0xb9c4c7,x-.049,(y-3)*.5,-.061,.043,y+3,.023)
 }
 return g
}
function panel(root,s,side,w,h,bg,ink){
 const y=(side<0?.83:1.55)+h*.5,g=post(root,s,side,w,y);
 box(g,iron,0,y,0,w,h,.14);
 rect(g,bg,0,y,w,h,.08);
 for(const k of sides){
  rect(g,ink,0,y+k*(h*.5-.135),w-.18,.09,.107);
  rect(g,ink,k*(w*.5-.135),y,.09,h-.18,.107)
 }
 return group(g,0,y,0)
}
function place(root,s,side,name){
 const gd=places[name],n=Math.max(gd?.length||0,name.length),w=clamp(1.05+n*.65,5.3,11.7);
 const g=panel(root,s,side,w,gd?3.04:1.95,white,black);
 if(gd)words(g,gd,0,.52,w-.35,1.28,green,n);
 words(g,name,0,gd?-.59:0,w-.35,1.28,black,n);
 batch(g.parent).range=194
}
function arrow(g,x,dir,ink=white){
 const q=group(g,x,0,0);q.rotation.z=-dir*Math.PI/2;
 rect(q,ink,0,-.26,.22,.98);
 triangle(q,ink,0,.16,.96,.63)
}
function direction(root,s,side,name,road){
 const primary=['A835','A9','A99'].includes(road),ink=primary?white:black;
 const gd=places[name],n=Math.max(gd?.length||0,name.length);
 const w=clamp(2.7+.61*n,7.6,11.8),g=panel(root,s,side,w,gd?3.85:3.04,primary?green:white,ink);
 arrow(g,-w*.5+1,0,ink);
 if(gd)words(g,gd,.79,1.02,w-2,1.15,primary?gold:green,n);
 words(g,name,.79,gd?-.06:.52,w-2,1.15,ink,n);
 words(g,road,.79,gd?-1.1:-.6,w-2,1.15,primary?gold:black);
 batch(g.parent).range=199
}
function pictogram(g,name){
 if(/Castle|Broch|Priory|Cathedral|Cairns|House|Monument|Liath/.test(name)){
  rect(g,white,0,-.09,1.19,.91);
  for(const x of [-.45,0,.45])rect(g,white,x,.46,.29,.31);
  rect(g,brown,0,-.35,.29,.43,.184);
  for(const x of [-.32,.32])rect(g,brown,x,.08,.14,.23,.184)
 }else if(/Glen|Beinn|Ben |Crag|Stac|Suilven|Road|Ord /.test(name)){
  triangle(g,white,.21,-.45,1.04,1.13);
  triangle(g,white,-.29,-.45,.97,.8);
  triangle(g,brown,.21,-.32,.53,.59,.187)
 }else if(/Bay|Beach|Loch|Firth|Kyle|Island|Fleet|Point|Wrath/.test(name)){
  triangle(g,white,.06,.03,.65,.66);
  quad(g,white,[-.65,-.04,.15],[.65,-.04,.15],[.39,-.34,.15],[-.4,-.34,.15]);
  for(const x of [-.48,0,.48])rect(g,white,x,-.51,.33,.1)
 }else{
  rect(g,white,0,-.06,1.37,.89);
  rect(g,white,-.25,.43,.55,.32);
  rect(g,brown,.08,-.06,.57,.57,.182);
  rect(g,white,.08,-.06,.29,.29,.213)
 }
}
const wrap={
 'Castle Sinclair Girnigoe':['Castle Sinclair','Girnigoe'],
 'Grey Cairns of Camster':['Grey Cairns','of Camster'],
 'Kyle of Tongue Causeway':['Kyle of Tongue','Causeway'],
 'Dornoch Firth Bridge':['Dornoch Firth','Bridge'],
 'Corrieshalloch Gorge':['Corrieshalloch','Gorge'],
 'Ceannabeinne Beach':['Ceannabeinne','Beach'],
 'Bealach na Bà':['Bealach na Bà','626 m'],
 'Tornapress':['Tornapress','Applecross Pass']
};
function sight(root,s,side,p){
 const {name,kind}=p,bridge=kind==='bridge',pass=kind==='pass'||name==='Tornapress';
 const detour=kind==='detour',lines=wrap[name]||[name],n=Math.max(...lines.map(t=>t.length));
 const extra=bridge||pass?0:2,w=clamp(extra+1.2+n*.61,6.4,12.5);
 const g=panel(root,s,side,w,lines.length>1?3.05:2.24,bridge?white:pass?blue:brown,bridge?black:white);
 let offset=0;
 if(detour){
  const turn=/Camster|Fyrish/.test(name)?1:-1;
  arrow(g,turn*(w*.5-1.07),turn);offset=-turn*.91
 }else if(extra){
  pictogram(group(g,1.15-w*.5),name);offset=.94
 }
 lines.forEach((line,j)=>words(g,line,offset,lines.length>1?.55-1.12*j:0,w-extra-.28,lines.length>1?1.26:1.48,bridge?black:white));
 batch(g.parent).range=193
}
function passing(root,s,side){
 const g=post(root,s,side,3.95,2.67,true),q=group(g,0,2.87);
 for(const [d,c,z] of [[1.97,iron,0],[1.91,white,.06],[1.81,black,.094],[1.72,white,.11]]){
  quad(q,c,[-d,0,z],[0,-d,z],[d,0,z],[0,d,z])
 }
 words(q,'Passing',0,.22,2.45,.59,black);
 words(q,'Place',0,-.29,1.92,.62,black);
 batch(g).range=136
}
function warning(root,s,side){
 const g=post(root,s,side,3.8,3,true);
 triangle(g,red,0,1.6,3.8,3.22,.03);
 triangle(g,white,0,1.88,2.68,2.3,.07);
 // Winding road silhouette
 const xy=[[0,2.01],[0,2.34],[.39,2.58],[-.29,2.93],[0,3.17],[0,3.47]];
 for(let i=1;i<xy.length;i++){
  const [x,y]=xy[i-1],[u,v]=xy[i];
  quad(g,black,[x-.127,y,.12],[x+.127,y,.12],[u+.127,v,.12],[u-.127,v,.12])
 }
 batch(g).range=139
}
export function northSigns(root,stops){
 const at=Object.fromEntries(stops.map(p=>[p.name,p.s]));
 for(const p of stops){
  if(p.kind==='finish'||p.name==='Inverness Castle')continue;
  const s=p.s-(p.kind==='bridge'?p.open+17:31),side=p.sea===1?-1:1;
  if(p.kind==='town'&&p.name!=='Tornapress')place(root,s,side,p.name);
  else sight(root,s,side,p)
 }
 // Long links between settlements. Keep the diamonds on the single-track
 // sections. Destination boards point ahead on the simplified racing line.
 for(const [atName,delta,side,name,road] of [
  ['Muir of Ord',53,1,'Garve','A835'],['Achnasheen',68,1,'Lochcarron','A890'],
  ['Lochcarron',68,1,'Shieldaig','A896'],['Corrieshalloch Gorge',64,1,'Ullapool','A835'],
  ['Ledmore',54,1,'Lochinver','A837'],['Drumbeg',49,1,'Kylesku','A894'],
  ['Bettyhill',94,1,'Thurso','A836'],['Wick',80,1,'Latheron','A99'],
  ['Tain',57,1,'Inverness','A9'],['Chanonry Point',55,1,'Inverness','A9']
 ])direction(root,at[atName]+delta,side,name,road);
 for(const [name,delta,side] of [
  ['Tornapress',92,-1],['Bealach na Bà',123,1],['Sand Bay',56,-1],['Kenmore',92,1],
  ['Clashnessie',48,-1],['Rhiconich',171,1],['Loch Eriboll',77,-1],['Bettyhill',42,1]
 ])passing(root,at[name]+delta,side);
 for(const [name,delta,side] of [
  ['Tornapress',174,1],['Bealach na Bà',29,-1],['Shieldaig',64,1],['Dundonnell',54,-1],
  ['Ardmair',53,1],['Sandwood Bay',52,-1],['Berriedale',43,1]
 ])warning(root,at[name]+delta,side)
}
