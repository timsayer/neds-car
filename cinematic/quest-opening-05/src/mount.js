import {form,lock} from './sculpt.js'
import * as T from 'three'
import {ball,cone,rod,group,model,geometry,solid} from './kit.js'
// Cross-sections follow the spine from the dock to the withers, then up
// the neck to the poll. Keep the harness pony's existing body and pivots.
export function loft(parent,colour,sections,vertical=false){
 const p=[],idx=[],N=16
 for(const [i,[z,y,rx,ry]] of sections.entries())for(let j=0;j<N;j++){
  const a=j*Math.PI*2/N,r=ry*Math.cos(a)
  p.push(rx*Math.sin(a),y+(vertical?0:r),z+(vertical?r:0))
  if(!i)continue
  const k=i*N+j,l=i*N+(j+1)%N
  idx.push(k-N,k,l,l,l-N,k-N)
 }
 const mat=solid(colour,{roughness:.78,side:T.DoubleSide})
 model(parent,geometry(p,idx),mat)
}
export function raceHorse(r,kind){
 const dark=kind==='shadow',hide=kind==='white'?0xf1e8d5:dark?0x251f25:kind==='bare'?0x884c2a:0x6b3923
 const mane=kind==='white'?0xd8cbb2:dark?0x11101a:0x37201a,hoof=0x15151c,rein=0x43271b
 const {body:b,head,tail,rider,legs}=r
 b.clear();head.clear();tail.clear()
 b.add(head,tail)
 loft(b,hide,[[-1.24,1.36,.03,.04],[-1.16,1.36,.25,.28],[-.93,1.33,.36,.395],[-.71,1.31,.38,.42],[-.39,1.34,.305,.34],[-.1,1.3,.327,.38],[.23,1.29,.368,.44],[.49,1.34,.355,.451],[.72,1.35,.31,.408],[.9,1.43,.225,.3],[.99,1.5,.012,.055]])
 loft(b,hide,[[.57,1.14,.16,.31],[.63,1.52,.305,.419],[.77,1.82,.254,.369],[.947,2.09,.179,.29],[1.13,2.29,.158,.231],[1.18,2.42,.102,.11]],true)
 for(let i=0;i<13;i++){
  const z=1.06-i*.059,y=2.433-i*.048
  const strand=ball(b,mane,.04*Math.sin(i),y,z-.097,.074,.076,.237+.07*Math.cos(i*3))
  strand.rotation.x=-.39+.04*i
 }
 head.position.set(0,2.273,1.21)
 loft(head,hide,[[-.23,.02,.05,.065],[-.12,.01,.18,.221],[.024,-.014,.201,.258],[.17,-.095,.17,.19],[.317,-.222,.131,.135],[.47,-.344,.125,.13],[.57,-.385,.055,.096]])
 ball(head,0x473637,0,-.377,.502,.151,.127,.133)
 for(const k of [-1,1]){
  const ear=cone(head,hide,k*.105,.299,-.078,.066,.009,.314,7)
  ear.rotation.z=-k*.23;ear.rotation.x=-.34
  ball(head,dark?0xf09753:0x160f0a,k*.177,.016,.122,.029,.025,.038)
  ball(head,hoof,k*.101,-.364,.58,.034,.038,.037)
  rod(head,rein,[k*.156,-.3,.412],[k*.174,.148,-.098],.02)
  rod(head,0xb19a76,[k*.14,-.324,.413],[k*.206,-.055,.1],.014)
  rod(b,rein,[k*.153,1.94,1.628],[k*.301,1.91,.24],.017)
  ball(head,0xbba06a,k*.158,-.3,.418,.046,.046,.046)
 }
 rod(head,rein,[-.143,-.207,.464],[.143,-.207,.464],.024)
 tail.position.set(0,1.55,-1.16)
 for(let j=0;j<8;j++){
  const a=j/8
  ball(tail,mane,.051*Math.sin(j*2),-.08-a*.72,-.08-a*.61,.092-.051*a,.228,.118).rotation.x=.68
 }
 for(const leg of legs){
  const {hip,knee}=leg,k=Math.sign(hip.position.x),front=hip.position.z>0
  hip.clear();knee.clear();b.add(hip);hip.add(knee)
  hip.position.set(k*.236,1.286,front?.633:-.814)
  knee.position.set(0,-.637,front?.04:-.12)
  // Shoulder to carpus, or the stifle and backward-pointing hock.
  const joint=front?-.045:.142
  ball(hip,hide,0,-.127,joint*.49,.137,.33,front?.15:.21).rotation.x=front?.12:-.29
  rod(hip,hide,[0,-.11,0],[0,-.34,joint],.119)
  rod(hip,hide,[0,-.337,joint],knee.position.toArray(),.086)
  ball(knee,hide,0,0,0,.078,.088,.085)
  rod(knee,hide,[0,0,0],[0,-.417,.014],.054)
  ball(knee,hide,0,-.409,.018,.063,.074,.07)
  rod(knee,hide,[0,-.41,.02],[0,-.536,.095],.055)
  cone(knee,hoof,0,-.567,.111,.093,.069,.132,9).scale.z=.12
 }
 if(kind!=='bare'&&kind!=='white'){
  if(dark){
   iron(rider)
   for(const k of [-1,1]){
    lock(head,0x4e4952,[[k*.108,.17,.158,.048],[k*.068,.048,.311,.046],[k*.049,-.208,.51,.029],[0,-.346,.572,.016]])
    for(let i=0;i<6;i++)cone(b,i%2?0x25232e:0x322f38,k*.325,1.251,-.811+i*.241,.008,.171,.8+.147*Math.cos(i*2),7)
   }
  }
  b.add(rider)
  if(kind==="rider")rider.scale.y=.9
  rider.position.set(0,1.67,-.173);rider.rotation.x=.22
 }
 ball(b,rein,0,1.658,-.158,.365,.102,.427)
}
// The fabric is independent of the rigid body mesh. Each column has a
// different hem length. The pinned top edge always follows the shoulders.
export function mantle(rider,colour=0x232234){
 const w=12,h=14,positions=[],idx=[]
 for(let i=0;i<=h;i++)for(let j=0;j<=w;j++){
  const a=i*(w+1)+j
  positions.push(0,0,0)
  if(i&&j)idx.push(a-w-2,a-w-1,a,a-w-2,a,a-1)
 }
 const geo=geometry(positions,idx)
 const cape=model(rider,geo,solid(colour,{side:T.DoubleSide,roughness:.94}))
 cape.frustumCulled=false;cape.userData.movingCloth=true
 return t=>{
  const v=geo.attributes.position
  for(let i=0;i<=h;i++)for(let j=0;j<=w;j++){
   const u=i/h,x=2*j/w-1,wave=Math.sin(t*9.3-u*9+x*.69)
   v.setXYZ(i*(w+1)+j,x*(.29+.43*u)+u*.144*Math.sin(t*5.8-4*u),
    .83-.61*u-.166*x*x+.069*Math.sin(x*13+u)*(.26+u)+u*.173*wave,
    -.1-u*(2.06+.19*Math.cos(13*x)+.096*Math.sin(31*x))+.035*wave*u)
  }
  v.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere()
 }
}

// A deep cowl with a projecting brow. The lining stays dark under backlight.
export function cowl(p){
 form(p,0x16141f,[[.67,.365,.286,-.084],[.83,.313,.29,-.03],[1,.229,.273,.007],[1.27,.27,.253,.096],[1.41,.179,.174,.161],[1.507,.04,.081,.242]],22,.044)
 ball(p,0x04040a,0,1.127,.317,.176,.24,.085)
 for(const k of [-1,1]){
  lock(p,0x373440,[[0,1.465,.359,.021],[k*.179,1.32,.382,.043],[k*.219,1.07,.368,.044],[k*.144,.923,.326,.052],[k*.269,.656,.28,.005]])
  for(let i=0;i<4;i++){
   const x=k*(.157+.046*i)
   lock(p,i%2?0x2e2b3a:0x171721,[[x*.76,1.15,.246-i*.094,.034],[x,.852,.198-i*.075,.087],[x*1.17,.687,.192-i*.096,.083],[x*1.49,.121-i*.067,-.25-i*.163,.004]])
  }
 }
}
export function iron(p){
 cowl(p)
 for(const k of [-1,1]){
  for(let j=0;j<5;j++){
   const t=j*.2
   cone(p,j%2?0x6c6871:0x514e56,k*(.31-.073*t),.427-.05*t,.37+.27*t,.108-.018*t,.092,.082,7).rotation.x=1.47
   cone(p,0x4d4a54,k*.453,-.299+.041*j,.091,.143,.154,.06,7)
  }
  for(let j=0;j<4;j++)rod(p,0x86808b,[k*(.187+.031*j),.419,.655],[k*(.187+.031*j),.344,.75],.016)
 }
 const sword=group(p,-.25,.38,.62)
 sword.rotation.set(.49,-.43,.75)
 rod(sword,0x907e62,[-.19,.135,0],[.19,.135,0],.026)
 form(sword,0xaaa5a4,[[.145,.065,.018],[.289,.053,.023],[1.23,.034,.013],[1.456,0,0]],4)
 rod(sword,0xcfcfdc,[0,.161,.022],[0,1.242,.015],.009)
}
export function cavalry(p,k){
 // Face, nasal guard, brass trim, cheek plates, horsehair and shield boss.
 ball(p,0xb07550,0,1.12,.174,.224,.265,.184)
 form(p,0x524c41,[[1.21,.27,.311,.08],[1.29,.268,.309,.08],[1.437,.171,.228,.068],[1.531,.033,.068,.037]],14)
 cone(p,0xe2bc6b,0,1.238,.08,.285,.285,.048,14).scale.z=.32
 rod(p,0xe4bc74,[0,1.522,.052],[0,1.281,.39],.035)
 rod(p,0xd6a561,[0,1.27,.396],[0,1.083,.396],.033)
 for(const a of [-1,1]){
  ball(p,0x2b1913,.083*a,1.153,.34,.033,.017,.013)
  lock(p,0x99743b,[[.215*a,1.235,.245,.049],[.206*a,1.09,.21,.064],[.186*a,.94,.218,.034]])
  for(let n=0;n<5;n++)lock(p,k<0?0xccaa6a:0x935432,[[a*.206,1.27,.16-n*.075,.047],[a*.23,1.02,.081-n*.067,.063],[a*.27,.79+.046*Math.sin(n),-.33-n*.026,.005]])
 }
 const shield=group(p,-.413,.423,.21)
 shield.rotation.z=1.42
 for(const [r,y,col] of [[.503,0,0xd8ad60],[.462,.027,0x235745],[.354,.046,0xb69c60],[.332,.063,0x174938],[.12,.08,0xd3b474]])cone(shield,col,0,y,0,r,r,.057,20)
 ball(shield,0x998066,0,.126,0,.103,.083,.103)
 for(let j=0;j<12;j++)ball(shield,0xf3d18c,.401*Math.sin(j*.524),.07,.401*Math.cos(j*.524),.024,.022,.024,5)
}
