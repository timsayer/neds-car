// Rowan Bramblefoot — original woodland festival host for Ned's Car.
// Y-up, front +Z, ground origin; scene position never changed by animation.
// Accepts the game's native mesh/batch helpers or ordinary Three.js.
export const ROWAN_ANIMATIONS = Object.freeze(['idle','wave','dance','skip']);
export function makeRowan(T, parent=null, adapter={}) {
 const C={teal:0x218b88,tealShade:0x176568,tealLight:0x459b93,stitch:0xe7d8a4,
 rust:0xb74b2c,plum:0x70465e,leather:0x644635,sole:0x44362a,boot:0xc99137,bootLight:0xe5ba63,
 moss:0x647b39,mossDark:0x3e542b,leaf:0xa2b548,copper:0xd49b62,brass:0xd9ad53,
 skin:0xe6aa83,skinLight:0xf4bd91,blush:0xd7866a,ear:0xbb725b,
 hair:0x813f26,hairDark:0x623220,hairLight:0xaa5d31,white:0xffeed8,
 iris:0x81632c,pupil:0x24211b,mouth:0x4a2926,pants:0x685c4d};
 const geoCache=new Map(), matCache=new Map(), rigid=[];
 function g(p,x=0,y=0,z=0){const q=new T.Group();q.position.set(x,y,z);if(p)p.add(q);return q}
 const root=g(parent);root.name='Rowan Bramblefoot';const bounce=g(root);
 function part(p,x=0,y=0,z=0){const pivot=g(p,x,y,z), shell=g(pivot);rigid.push(shell);return {pivot,shell}}
 function geo(k,fn){if(!geoCache.has(k))geoCache.set(k,fn());return geoCache.get(k)}
 const allGeometries=new Set();
 function mesh(p,geometry,color,x,y,z,gloss=.025){
  allGeometries.add(geometry);
  if(adapter.mesh)return adapter.mesh(p,geometry,color,x,y,z,gloss);
  if(!matCache.has(color))matCache.set(color,new T.MeshStandardMaterial({color,roughness:.84,metalness:0}));
  const q=new T.Mesh(geometry,matCache.get(color));q.position.set(x,y,z);p.add(q);return q;
 }
 function ball(p,c,x,y,z,w,h,d,n=12){const q=mesh(p,geo('s'+n,()=>new T.SphereGeometry(1,n,Math.max(6,Math.floor(n*.67)))),c,x,y,z);q.scale.set(w,h,d);return q}
 function box(p,c,x,y,z,w,h,d){const q=mesh(p,geo('box',()=>new T.BoxGeometry(1,1,1)),c,x,y,z);q.scale.set(w,h,d);return q}
 function cyl(p,c,x,y,z,rb,h,rt=rb,n=12){return mesh(p,geo(['c',rb,h,rt,n].join(),()=>new T.CylinderGeometry(rt,rb,h,n)),c,x,y,z)}
 function tube(p,c,pts,r=.018,n=8){
  const v=pts.map(a=>new T.Vector3(...a));const curve=new T.CatmullRomCurve3(v);
  return mesh(p,new T.TubeGeometry(curve,Math.max(6,pts.length*3),r,n,false),c,0,0,0)
 }
 function ring(p,c,x,y,z,r,t,n=16){return mesh(p,geo(['t',r,t,n].join(),()=>new T.TorusGeometry(r,t,6,n)),c,x,y,z)}
 function leaf(p,x,y,z,angle,w,h,color=C.leaf){const q=ball(p,color,x,y,z,w,h,.022,8);q.rotation.z=angle;return q}
 function profile(p,c,points,sx,sz,n=24){const shape=points.map(([r,y])=>new T.Vector2(r,y));const q=mesh(p,new T.LatheGeometry(shape,n),c,0,0,0);q.scale.set(sx,1,sz);return q}
 const torso=part(bounce,0,1.15,0),b=torso.shell;
 // The jacket has a single continuous shaped silhouette rather than a stack of cylinders.
 profile(b,C.teal,[[0,-.48],[.42,-.48],[.5,-.43],[.51,-.35],[.43,-.12],[.42,.12],[.46,.35],[.39,.53],[.24,.61],[0,.61]],1,.73);
 ball(b,C.tealShade,0,.12,-.03,.44,.47,.315,16);
 // Curved contrasting waistcoat and lapels; front facing +Z.
 ball(b,C.rust,0,.16,.317,.229,.30,.068,14);
 for(const s of [-1,1]){
   const l=ball(b,C.tealLight,s*.214,.31,.321,.061,.209,.025,12);l.rotation.z=s*.36;
   tube(b,C.stitch,[[s*.24,.49,.31],[s*.15,.29,.38],[s*.22,.09,.355]],.013,5);
   tube(b,C.tealShade,[[s*.10,-.15,.37],[s*.17,-.34,.37],[s*.23,-.43,.34]],.014,5);
   // Embroidered stems and alternating small leaf marks, deliberately large enough for a drive-by view.
   tube(b,C.stitch,[[s*.30,-.29,.275],[s*.325,-.19,.293],[s*.28,-.10,.31]],.009,5);
   for(let j=0;j<3;j++)leaf(b,s*(.30+(j%2?.042:-.019)),-.28+j*.075,.31,s*((j%2?-1:1)*.7),.017,.045,C.stitch);
   const patch=ball(b,C.tealShade,s*.37,-.24,.17,.095,.12,.045,10);patch.rotation.z=s*.18;
 }
 // Embroidery continues around the back hem and across the shoulders.
 for(const s of [-1,1]){
  tube(b,C.stitch,[[0,-.33,-.365],[s*.13,-.29,-.35],[s*.26,-.34,-.30],[s*.36,-.25,-.22]],.011,5);
  for(let i=1;i<=3;i++)leaf(b,s*.103*i,-.295+(i%2)*.04,-.369+.014*i*i,s*(i%2?.78:-.55),.019,.052,C.stitch);
 }
 for(let j=0;j<3;j++)ball(b,C.brass,0,.24-j*.12,.393,.028,.028,.018,8);
 // Belt, raised clasp and side satchel.
 const belt=profile(b,C.leather,[[.435,-.19],[.452,-.19],[.452,-.09],[.435,-.09]],1,.795,24);
 box(b,C.brass,0,-.14,.369,.154,.112,.035);box(b,C.leather,0,-.14,.393,.102,.067,.016);
 box(b,C.brass,.012,-.14,.407,.012,.066,.012);
 ball(b,C.leather,.43,-.28,.05,.13,.16,.11,12);ball(b,C.bootLight,.437,-.20,.12,.125,.074,.043,10);
 ball(b,C.brass,.437,-.22,.165,.018,.018,.012,8);
 // Collar and plum neck scarf.
 ball(b,C.plum,0,.53,0,.27,.12,.23,14);ball(b,C.plum,.12,.46,.22,.11,.11,.09,12);
 const scarf=part(torso.pivot,.18,.48,.28);
 const tail=ball(scarf.shell,C.plum,.08,-.17,.02,.09,.22,.045,12);tail.rotation.z=.38;
 tube(scarf.shell,C.stitch,[[.10,-.27,.06],[.15,-.32,.06]],.011,5);
 // Head and layered facial sculpt.
 const head=part(torso.pivot,0,.79,0),h=head.shell;
 ball(h,C.skin,0,.085,0,.333,.355,.289,20);
 ball(h,C.hairDark,0,.18,-.125,.353,.341,.24,16);
 for(const s of [-1,1]){
   ball(h,C.skin,s*.324,.065,.006,.085,.11,.062,12);
   ball(h,C.ear,s*.349,.063,.047,.035,.068,.025,10);
   ball(h,C.blush,s*.19,-.005,.227,.089,.062,.048,12);
   // Organic curl silhouette around the temples.
   for(let i=0;i<4;i++){
    const q=ball(h,i%2?C.hairLight:C.hair,s*(.285+.014*Math.sin(i*2)),.205-i*.087,-.065+.035*i,.086,.108,.095,10);
    q.rotation.z=s*(.4+i*.13);
   }
 }
 // Scalloped curls continue across the back of the head.
 for(let i=0;i<7;i++){const a=Math.PI*(.08+i*.14);ball(h,i%2?C.hairLight:C.hair,.29*Math.cos(a),.10,-.23-.04*Math.sin(a),.075,.083,.076,10)}
 // Beard volume with flattened layered locks and forked tips.
 ball(h,C.hairDark,0,-.17,.146,.283,.195,.177,16);
 ball(h,C.hair,0,-.18,.195,.269,.188,.156,16);
 for(let i=0;i<7;i++){
   const x=(i-3)*.068;const y=-.22-.048*(1-Math.abs(i-3)/3);
   const lock=ball(h,i%3===0?C.hairLight:C.hair,x,y,.272-.04*Math.abs(x),.069,.113-.010*Math.abs(i-3),.084,10);
   lock.rotation.z=(i-3)*.14;
 }
 for(const s of [-1,1]){
   const tip=ball(h,C.hair,s*.071,-.35,.223,.085,.145,.082,12);tip.rotation.z=s*.21;
   tube(h,C.hairLight,[[s*.08,-.225,.322],[s*.095,-.30,.30],[s*.08,-.385,.27]],.013,6);
   tube(h,C.hairLight,[[s*.19,-.13,.278],[s*.21,-.19,.263],[s*.17,-.25,.282]],.012,5);
 }
 // Open smile sits on the beard, beneath the moustache (visible teeth, rosy lip edges).
 ball(h,C.mouth,0,-.077,.345,.123,.059,.027,18);
 ball(h,C.white,0,-.051,.365,.100,.021,.011,16);
 ball(h,0xc57062,0,-.112,.367,.055,.011,.008,10);
 for(const s of [-1,1]){
   const moust=ball(h,C.hair,s*.115,-.022,.313,.074,.025,.025,12);moust.rotation.z=-s*.24;
   tube(h,C.hairDark,[[s*.13,-.032,.338],[s*.171,-.050,.327],[s*.19,-.064,.301]],.009,5);
 }
 ball(h,C.skinLight,0,.043,.299,.085,.068,.084,16);
 ball(h,C.blush,0,.016,.365,.047,.022,.01,10);
 // White sclera, hazel irises, dark pupils and tiny highlights; brows raised asymmetrically.
 for(const s of [-1,1]){
   ball(h,C.skinLight,s*.131,.111,.226,.101,.076,.06,12);
   ball(h,C.white,s*.128,.107,.272,.078,.057,.032,12);
   ball(h,C.iris,s*.125,.104,.303,.040,.045,.013,10);
   ball(h,C.pupil,s*.125,.104,.316,.023,.030,.008,10);
   ball(h,C.white,s*.117,.121,.324,.009,.011,.005,8);
   const brow=ball(h,C.hairDark,s*.131,.197,.263,.098,.024,.026,12);brow.rotation.z=-s*.15;
 }
 // A low hand-moulded moss beret, with an offset oak-leaf sprig and seed pods.
 ball(h,C.mossDark,0,.303,0,.36,.061,.29,18);
 const cap=ball(h,C.moss,-.032,.412,-.017,.398,.155,.321,20);cap.rotation.z=-.17;
 ball(h,C.mossDark,-.057,.471,-.02,.046,.035,.042,10);
 tube(h,C.mossDark,[[.19,.33,.205],[.27,.39,.21],[.315,.48,.19]],.015,5);
 for(let i=0;i<3;i++){leaf(h,.26+i*.034,.387+i*.029,.208,-.7,.044,.068);leaf(h,.235+i*.034,.42+i*.03,.214,.55,.038,.06)}
 ball(h,C.copper,.258,.341,.225,.031,.05,.029,10);
 ball(h,C.copper,.312,.355,.224,.033,.051,.031,10);
 // Articulated shoulder and elbow pivots. All shapes under each rigid shell batch independently.
 const arms=[];
 for(const s of [-1,1]){
  const a=part(torso.pivot,s*.423,.39,0);
  const sleeve=ball(a.shell,C.teal,s*.046,-.15,0,.125,.224,.128,14);sleeve.rotation.z=s*.09;
  ball(a.shell,C.tealLight,0,-.008,0,.13,.12,.14,12);
  const f=part(a.pivot,s*.046,-.31,0);
  ball(f.shell,C.teal,0,-.129,0,.112,.174,.117,12);
  cyl(f.shell,C.tealShade,0,-.254,0,.123,.072,.113,12);
  cyl(f.shell,C.stitch,0,-.282,0,.114,.018,.114,12);
  ball(f.shell,C.skin,0,-.355,.01,.082,.109,.064,12);
  ball(f.shell,C.skinLight,-s*.064,-.34,.048,.039,.055,.036,10);
  for(let j=0;j<3;j++)ball(f.shell,C.skinLight,(j-1)*.037,-.414,.023,.025,.047,.033,8);
  arms.push({s,a:a.pivot,f:f.pivot});
 }
 const legs=[];
 for(const s of [-1,1]){
  const l=part(bounce,s*.195,.78,0);ball(l.shell,C.pants,0,-.17,0,.146,.23,.143,14);
  const sh=part(l.pivot,0,-.32,0);
  ball(sh.shell,C.leather,0,-.147,0,.125,.19,.128,14);
  cyl(sh.shell,C.bootLight,0,-.034,0,.147,.095,.139,14);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;const stripe=box(sh.shell,C.boot,Math.sin(a)*.143,-.033,Math.cos(a)*.143,.038,.085,.012);stripe.rotation.y=a}
  for(let j=0;j<2;j++)cyl(sh.shell,C.boot,0,-.104-j*.06,0,.134,.017,.134,16);
  const boot=part(sh.pivot,0,-.285,0);
  ball(boot.shell,C.leather,0,-.07,.084,.146,.116,.234,14);
  ball(boot.shell,C.leather,0,-.065,.203,.136,.091,.145,14);
  ball(boot.shell,C.sole,0,-.146,.096,.16,.049,.25,14);
  box(boot.shell,C.brass,0,.004,.245,.10,.042,.016);
  legs.push({s,l:l.pivot,sh:sh.pivot,boot:boot.pivot});
 }
 if(adapter.batch)for(const shell of rigid)adapter.batch(shell);
 const base={height:2.58,front:'+Z',animations:ROWAN_ANIMATIONS,rigidSegments:rigid.length};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function animate(time=0,mode='idle'){
   const t=Number.isFinite(time)?time:0;if(!ROWAN_ANIMATIONS.includes(mode))mode='idle';
   const p=t*Math.PI*2,w=Math.sin(p*.55),fast=Math.sin(p*1.45),kick=Math.sin(p*1.3);
   bounce.position.y=0;torso.pivot.rotation.set(0,0,0);head.pivot.rotation.set(0,0,0);scarf.pivot.rotation.set(.03,w*.13,0);
   for(const {s,a,f} of arms){a.rotation.set(-.06,0,s*.13);f.rotation.set(-.21,0,0)}
   for(const {l,sh,boot} of legs){l.rotation.set(0,0,0);sh.rotation.set(0,0,0);boot.rotation.set(0,0,0)}
   if(mode==='idle'){bounce.position.y=.012*(1+w);torso.pivot.rotation.z=w*.026;head.pivot.rotation.y=w*.09}
   if(mode==='wave'){
     const right=arms[1];right.a.rotation.set(0,0,1.95);right.f.rotation.set(-.12,0,.35+Math.sin(p*2.05)*.32);
     torso.pivot.rotation.z=-.045;head.pivot.rotation.z=.10+w*.04;head.pivot.rotation.y=.09*w;
   }
   if(mode==='dance'){
     const beat=Math.sin(p*1.55);bounce.position.y=.035+.10*Math.abs(beat);
     torso.pivot.rotation.set(.05,Math.sin(p*.77)*.16,.12*fast);head.pivot.rotation.set(.04*Math.cos(p),w*.13,-.11*fast);
     for(const {s,a,f} of arms){a.rotation.set(-.27+.25*s*fast,0,s*(1.13+.31*fast*s));f.rotation.set(-.68,0,s*.22)}
     for(const {s,l,sh,boot} of legs){const k=clamp(s*beat,0,1);l.rotation.x=-.48*k; l.rotation.z=s*.08;sh.rotation.x=.72*k;boot.rotation.x=-.28*k}
     scarf.pivot.rotation.x=.3*fast;
   }
   if(mode==='skip'){
     const step=Math.sin(p*1.5),hop=Math.abs(step);bounce.position.y=.14*hop;
     torso.pivot.rotation.x=-.09;torso.pivot.rotation.z=.065*step;head.pivot.rotation.z=-.08*step;
     for(const {s,a,f} of arms){a.rotation.set(s*step*.85,0,s*.45);f.rotation.x=-.5}
     for(const {s,l,sh,boot} of legs){l.rotation.x=s*step*.54;sh.rotation.x=Math.max(0,-s*step)*.78;boot.rotation.x=-.2*Math.max(0,-s*step)}
     scarf.pivot.rotation.x=.24+hop*.26;
   }
   root.updateMatrixWorld(true);
 }
 animate(0);
 return {root,animate,metadata:base,dispose(){root.removeFromParent();for(const geometry of allGeometries)geometry.dispose();for(const m of matCache.values())m.dispose();}};
}
