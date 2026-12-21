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
 const dark=kind==='shadow',hide=dark?0x251f25:kind==='bare'?0x884c2a:0x6b3923
 const mane=dark?0x11101a:0x37201a,hoof=0x15151c,rein=0x43271b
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
 if(kind!=='bare'){
  b.add(rider)
  rider.position.set(0,1.67,-.173);rider.rotation.x=.22
 }
 ball(b,rein,0,1.658,-.158,.365,.102,.427)
}
// The fabric is independent of the rigid body mesh. Each column has a
// different hem length. The pinned top edge always follows the shoulders.
export function mantle(rider){
 const w=12,h=14,positions=[],idx=[]
 for(let i=0;i<=h;i++)for(let j=0;j<=w;j++){
  const a=i*(w+1)+j
  positions.push(0,0,0)
  if(i&&j)idx.push(a-w-2,a-w-1,a,a-w-2,a,a-1)
 }
 const geo=geometry(positions,idx)
 const cape=model(rider,geo,solid(0x232234,{side:T.DoubleSide,roughness:.94}))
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
