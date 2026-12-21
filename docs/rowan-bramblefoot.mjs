// Rowan Bramblefoot — original woodland festival host for Ned's Car.
// Y-up, front +Z, ground origin; scene position never changed by animation.
// Accepts the game's native mesh/batch helpers or ordinary Three.js.
import {woodlandSculpt} from './rowan-sculpt.mjs?v=2';
export const ROWAN_ANIMATIONS = Object.freeze(['idle','wave','dance','skip']);
export function makeRowan(T, parent=null, adapter={}) {
 const C={teal:0x365e5e,tealShade:0x28484c,tealLight:0x527275,stitch:0xac9b75,
 rust:0x9b5e3b,plum:0x69515f,leather:0x644635,sole:0x44362a,boot:0xc99137,bootLight:0xe5ba63,
 moss:0x647b39,mossDark:0x3e542b,leaf:0xa2b548,copper:0xd49b62,brass:0xd9ad53,
 skin:0xc58b6d,skinLight:0xd6a083,blush:0xb8765b,ear:0xa26953,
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
  let key=color;
  if(Array.isArray(color)){
    key='vertex-pigment';const c=new T.Color(),rgb=new Float32Array(color.length*3);
    for(let i=0;i<color.length;i++){c.setHex(color[i]);c.toArray(rgb,i*3)}
    geometry.setAttribute('color',new T.BufferAttribute(rgb,3));
    if(!matCache.has(key))matCache.set(key,new T.MeshStandardMaterial({vertexColors:true,roughness:.9,metalness:0}));
  }else if(!matCache.has(key))matCache.set(key,new T.MeshStandardMaterial({color,roughness:.84,metalness:0}));
  const q=new T.Mesh(geometry,matCache.get(key));q.position.set(x,y,z);p.add(q);return q;
 }
 function sculpt(p,name){const {geometry,colors}=woodlandSculpt(T,name);return mesh(p,geometry,colors,0,0,0,.008)}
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
 sculpt(b,'coat');
 // Curved contrasting waistcoat and lapels; front facing +Z.
 ball(b,C.rust,0,.16,.306,.214,.30,.056,16);
 tube(b,C.leather,[[0,.36,.355],[0,.22,.373],[0,.05,.372],[0,-.09,.35]],.008,5);
 for(const s of [-1,1]){
   const l=ball(b,C.tealLight,s*.214,.31,.321,.055,.209,.021,12);l.rotation.z=s*.36;
   tube(b,C.stitch,[[s*.24,.49,.31],[s*.15,.29,.38],[s*.22,.09,.355]],.013,5);
   tube(b,C.tealShade,[[s*.10,-.15,.37],[s*.17,-.34,.37],[s*.23,-.43,.34]],.014,5);
   // Embroidered stems and alternating small leaf marks, deliberately large enough for a drive-by view.
   tube(b,C.stitch,[[s*.30,-.29,.275],[s*.325,-.19,.293],[s*.28,-.10,.31]],.009,5);
   for(let j=0;j<3;j++)leaf(b,s*(.30+(j%2?.042:-.019)),-.28+j*.075,.31,s*((j%2?-1:1)*.7),.017,.045,C.stitch);
   const patch=ball(b,0x49564a,s*.37,-.24,.17,.084,.11,.024,10);patch.rotation.z=s*.18;
   for(let j=0;j<4;j++)tube(b,C.stitch,[[s*(.32+j*.021),-.32,.21],[s*(.33+j*.021),-.31,.213]],.004,4);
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
 ball(b,C.leather,.43,-.28,.05,.13,.16,.11,12);ball(b,0x92724a,.437,-.20,.12,.125,.074,.043,10);
 ball(b,C.brass,.437,-.22,.165,.018,.018,.012,8);
 // Collar and plum neck scarf.
 ball(b,C.plum,0,.53,0,.27,.12,.23,14);ball(b,C.plum,.12,.46,.22,.11,.11,.09,12);
 const scarf=part(torso.pivot,.18,.48,.28);
 const tail=ball(scarf.shell,C.plum,.08,-.17,.02,.09,.22,.045,12);tail.rotation.z=.38;
 tube(scarf.shell,C.stitch,[[.10,-.27,.06],[.15,-.32,.06]],.011,5);
 // Head and layered facial sculpt.
 const head=part(torso.pivot,0,.79,0),h=head.shell;
 // Blender-built head geometry, long weathered hair, flowing beard, and broad felt hat.
 sculpt(h,'face');sculpt(h,'hair');sculpt(h,'beard');sculpt(h,'hat');
 // A natural, narrowed eye aperture with recessed lids instead of protruding cartoon eyes.
 for(const sign of [-1,1]){
   const x=sign*.113;
   ball(h,0x8b5e4f,x,.121,.245,.063,.038,.022,14);
   ball(h,0xe3d4b9,x,.12,.263,.046,.021,.014,14);
   ball(h,0x806842,x,.119,.276,.017,.018,.006,12);
   ball(h,0x30291f,x,.119,.281,.009,.010,.004,10);
   ball(h,0xeae2ce,x-.004,.127,.285,.0038,.004,.002,8);
   tube(h,0x815747,[[x-.046,.12,.262],[x-.024,.14,.276],[x+.014,.141,.278],[x+.045,.12,.263]],.006,5);
   tube(h,0xb37d64,[[x-.044,.117,.262],[x-.012,.100,.27],[x+.018,.102,.27],[x+.044,.117,.263]],.0045,5);
   // Subtle laugh lines and wiry eyebrows, visible on the drive-by.
   for(let j=0;j<2;j++)tube(h,0xb17a60,[[sign*(.16+j*.006),.107-j*.014,.235],[sign*(.184+j*.008),.101-j*.019,.225],[sign*(.199+j*.006),.09-j*.020,.211]],.0025,4);
   for(let j=0;j<6;j++)tube(h,j%3?0x735038:0x9d7a55,[[sign*(.067+j*.017),.170+Math.sin(j*.5)*.016,.257-j*.002],[sign*(.080+j*.017),.184+Math.sin(j*.5)*.011,.26-j*.002]],.007,4);
   ball(h,0x805044,sign*.047,.007,.325,.021,.009,.008,10);
 }
 // Upturned smile between the swept moustache and chest-length beard.
 tube(h,0x493029,[[-.084,-.045,.345],[-.051,-.073,.355],[0,-.085,.365],[.052,-.071,.356],[.083,-.045,.345]],.014,7);
 tube(h,0xd9c6a0,[[-.050,-.060,.359],[-.024,-.069,.369],[.024,-.069,.369],[.050,-.060,.359]],.0045,6);
 tube(h,0xa66856,[[-.049,-.083,.361],[0,-.093,.376],[.048,-.082,.361]],.005,5);
 // Articulated shoulder and elbow pivots. All shapes under each rigid shell batch independently.
 const arms=[];
 for(const s of [-1,1]){
  const a=part(torso.pivot,s*.423,.39,0);a.pivot.name=s===1?'UpperArm.R':'UpperArm.L';
  const sleeve=sculpt(a.shell,'upper_sleeve');sleeve.position.x=s*.025;sleeve.rotation.z=s*.065;
  tube(a.shell,0x566d64,[[s*.05,-.025,.12],[s*.06,-.12,.13],[s*.07,-.24,.105]],.008,5);
  const ap=ball(a.shell,0x64705a,s*.085,-.12,.095,.056,.09,.025,10);ap.rotation.z=s*.18;
  const f=part(a.pivot,s*.046,-.31,0);f.pivot.name=s===1?'Forearm.R':'Forearm.L';
  sculpt(f.shell,'fore_sleeve');
  cyl(f.shell,C.tealShade,0,-.254,0,.123,.072,.113,12);
  cyl(f.shell,0x8b7654,0,-.282,0,.114,.018,.114,12);
  tube(f.shell,0x4e716d,[[s*.07,-.04,.09],[s*.095,-.14,.08],[s*.08,-.245,.09]],.009,5);
  const hand=part(f.pivot,0,-.303,0);hand.pivot.name=s===1?'Wrist.R':'Wrist.L';
  ball(hand.shell,C.skin,0,-.048,.012,.070,.087,.049,14);
  ball(hand.shell,C.skinLight,-s*.055,-.026,.045,.030,.042,.027,12);
  for(let j=0;j<4;j++)ball(hand.shell,C.skinLight,(j-1.5)*.025,-.105-.009*Math.sin(j*1.1),.024,.019,.050,.024,10);
  for(let j=0;j<3;j++)tube(hand.shell,0xa86f56,[[(j-1)*.022,-.044,.058],[(j-1)*.022+.008,-.058,.058]],.003,4);
  arms.push({s,a:a.pivot,f:f.pivot,hand:hand.pivot});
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
  tube(boot.shell,0x94734e,[[-.105,-.07,.22],[-.065,-.025,.30],[0,-.012,.32],[.065,-.025,.30],[.105,-.07,.22]],.006,5);
  legs.push({s,l:l.pivot,sh:sh.pivot,boot:boot.pivot});
 }
 if(adapter.batch)for(const shell of rigid)adapter.batch(shell);
 const base={height:2.60,front:'+Z',animations:ROWAN_ANIMATIONS,rigidSegments:rigid.length,sculpt:'Blender / woodland-v2'};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function animate(time=0,mode='idle'){
   const t=Number.isFinite(time)?time:0;if(!ROWAN_ANIMATIONS.includes(mode))mode='idle';
   const p=t*Math.PI*2,w=Math.sin(p*.55),fast=Math.sin(p*1.45),kick=Math.sin(p*1.3);
   bounce.position.y=0;torso.pivot.rotation.set(0,0,0);head.pivot.rotation.set(0,0,0);scarf.pivot.rotation.set(.03,w*.13,0);
   for(const {s,a,f,hand} of arms){a.rotation.set(-.06,0,s*.13);f.rotation.set(-.21,0,0);hand.rotation.set(0,0,0)}
   for(const {l,sh,boot} of legs){l.rotation.set(0,0,0);sh.rotation.set(0,0,0);boot.rotation.set(0,0,0)}
   if(mode==='idle'){bounce.position.y=.012*(1+w);torso.pivot.rotation.z=w*.026;head.pivot.rotation.y=w*.09}
   if(mode==='wave'){
     // Large greeting: raised shoulder, pumping forearm, distinct wrist flick, body lean and a bounce.
     const greeting=Math.sin(p*1.9),sweep=Math.sin(p*.72),right=arms[1],left=arms[0];
     right.a.rotation.set(-.20+.24*sweep,.14*Math.cos(p*.72),1.78+.34*sweep);
     right.f.rotation.set(-.38+.19*greeting,.19*Math.cos(p*1.9),.54+.55*greeting);
     right.hand.rotation.set(-.15+.25*Math.cos(p*1.9),0,.36*greeting);
     left.a.rotation.set(-.2+.31*Math.cos(p*.72),0,-.42-.24*sweep);left.f.rotation.set(-.48,0,-.18);
     bounce.position.y=.025+.056*(1+Math.sin(p*1.44));torso.pivot.rotation.set(-.06,.17*sweep,-.10+.07*sweep);
     head.pivot.rotation.set(.06*Math.cos(p*.72),-.12*sweep,.10+.07*sweep);
     scarf.pivot.rotation.x=.2+.12*greeting;
   }
   if(mode==='dance'){
     // A four-beat loop: left/right arm sweeps opposite one another, bent elbows,
     // shoulder swings, wrist flicks and jaunty alternating knee lifts.
     const beat=Math.sin(p*1.55),phrase=Math.sin(p*.775),cross=Math.cos(p*.775),pulse=Math.abs(beat);
     bounce.position.y=.025+.15*pulse;
     torso.pivot.rotation.set(.09*Math.cos(p*1.55),.33*phrase,.17*beat);
     head.pivot.rotation.set(.075*Math.cos(p*1.55),-.22*phrase,-.12*beat);
     for(const {s,a,f,hand} of arms){
        const reach=clamp(.50+.50*s*phrase,0,1);
        a.rotation.set(-.48-.70*s*cross+.20*beat,s*.36*cross,s*(.60+1.25*reach));
        f.rotation.set(-.45-.65*(1-reach),s*.22*beat,s*(.14+.40*(1-reach)));
        hand.rotation.set(.16*cross,0,s*.35*beat);
     }
     for(const {s,l,sh,boot} of legs){const k=clamp(s*beat,0,1);l.rotation.x=-.63*k;l.rotation.z=s*(.07+.12*k);sh.rotation.x=.88*k;boot.rotation.x=-.37*k}
     scarf.pivot.rotation.x=.34*beat;scarf.pivot.rotation.z=.20*phrase;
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
