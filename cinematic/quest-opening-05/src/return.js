import {foot} from './hosts.js'
import {form,lock} from './sculpt.js'
import {adult} from './rohan.js'
import * as T from 'three'
import {group,ball,box,rod,ring,cone,glow,halo,bake} from './kit.js'
import {PI,TAU,ease,windowed,at} from './route.js'
import {gold,marble,pale} from './built.js'
const {cos,sin}=Math
export function court(c){
 const {set,site,models,person,arch,party,lamp,standard,tower,anim,motes}=c
 for(const k of [-1,1]){
  for(let i=0;i<3;i++)tower(set([.069,.22,.93][i],k*28),0,0,24+i*4,6.3,marble,0x394f65)
  for(let i=0;i<5;i++)standard(.132+i*.024,k*10,0x1f3d5d)
 }
 arch(.096,marble,15);arch(.91,marble,14)
 party(.157,-1,6,'wave',2.65,.04,true);party(.213,1,6,'wave',2.65,.04,true)
 const hall=site(.49,0,-1.09)
 if(models.court){
  const nave=models.court.clone(true)
  hall.add(nave);nave.scale.setScalar(42)
  anim.push(u=>hall.visible=u<.793)
 }else for(let j=0;j<5;j++)arch(.295+j*.095,marble,16)
 const cross=set(.49)
 for(const k of [-1,1]){
  box(cross,gold,6.65*k,.026,0,.19,.037,118)
  for(let j=-3;j<=3;j++){
   const p=group(cross,8.327*k,.18,17.18*j)
   cone(p,0x776354,0,1.96,0,.376,.236,4.11,8)
   for(let a=0;a<3;a++){
    const b=a*.791-.791
    rod(p,gold,[0,2.82,0],[0,4.46-b*b,b],.077)
    lamp(p,0,4.55-b*b,b,.247)
   }
   box(p,0x1a3658,1.04*k,9.72,0,.152,6.35,3.12)
   for(let l of [-1,1])box(p,gold,1.04*k,9.72,1.43*l,.175,6.35,.115)
   rod(p,pale,[.931*k,8,0],[.931*k,11,0],.119)
   for(let n=0;n<3;n++)for(let l of [-1,1])rod(p,pale,[.93*k,8.77+n*.42,0],[.93*k,9.67+n*.524,.925*l],.087)
  }
  for(let j=0;j<4;j++){
   const herald=person('guard',.348+j*.092,10.43*k,'idle',3.05,0,-k*1.57)
   adult(c,herald);herald.grip.clear()
   const horn=group(herald.joint('Head'),0,.031,.21);horn.scale.setScalar(.86)
   rod(horn,gold,[0,0,0],[0,.149,.716],.028)
   cone(horn,gold,0,.192,.8,.041,.164,.39,12).rotation.x=1.36
   box(horn,0x84363a,0,-.117,.505,.021,.36,.271)
   anim.push(()=>{herald.pose('UpperArmR',-1.1,0,-.41);herald.pose('ForearmR',-1.28)})
  }
  for(let j=0;j<5;j++){
   const banner=set(.72+.024*j,k*16.85)
   rod(banner,gold,[0,0,0],[0,14,0],.13)
   box(banner,j%2?0x903935:0x244a69,0,10,0,.14,6.82,2.89)
   ring(banner,gold,-.081*k,10,0,.92,.086,16).rotation.y=PI/2
   cone(banner,gold,0,14,0,.33,.012,1.53)
  }
 }
 for(const u of [.337,.509,.672]){
  const light=new T.PointLight(0xffdeb3,171,28,1.35)
  site(u,0,9.5).add(light)
 }
 const stage=set(.778,13.47)
 for(let i=0;i<4;i++)box(stage,i%2?0xb58d50:marble,0,i*.51,0,11.61-i*.66,.54,22.5-i*.81)
 tower(stage,13,0,38,6.8,pale,0x537384)
 const king=person('aragorn',.764,11.62,'idle',4.06,1.83,-.84)
 // New court dress on the ranger's own joints. The white mantle hangs
 // behind the cuirass and the pauldrons rise with his arms.
 let crown
 if(!king.custom){
 const silver=0xb1c4d4,bright=0xf1f5f4,steel=0x465c76
 const courtDress=group(king.joint('Torso'))
 form(courtDress,0xf1ede0,[[-.459,.242,.115,-.106],[-.211,.218,.123,-.103],[.207,.165,.096,-.077],[.313,.132,.072,-.042]],30,.117)
 form(courtDress,0xe4e4de,[[-.351,.162,.119,.016],[-.031,.133,.102,.023],[.047,.122,.092]],22,.07)
 form(courtDress,steel,[[-.07,.144,.115,.022],[.021,.126,.108,.022],[.183,.159,.121,.017],[.277,.171,.101,.015],[.322,.104,.099]],22)
 for(const k of [-1,1]){
  const pauldron=group(king.joint('UpperArm'+(k>0?'L':'R')))
  for(let n=0;n<4;n++){
   ball(pauldron,n===1?steel:silver,k*(.071+.027*n),-.024-n*.036,.004,.096,.043,.102)
   rod(pauldron,n===3?gold:bright,[k*(.034+n*.025),-.02-n*.036,.093],[k*(.118+n*.021),-.046-n*.036,.073],.007)
  }
  bake(pauldron)
  for(let j=0;j<4;j++)lock(courtDress,j%2?silver:bright,[[0,.029+j*.05,.141,.014],[k*.079,.073+j*.045,.132,.017],[k*.148,.114+j*.039,.081,.009]])
  for(let i=0;i<3;i++)rod(courtDress,bright,[0,.122+.037*i,.173],[k*(.071-.014*i),.158+.039*i,.162],.006)
  ball(courtDress,gold,.127*k,.26,.096,.023,.024,.015)
  rod(courtDress,gold,[0,.193,.162],[k*.13,.263,.108],.006)
 }
 rod(courtDress,bright,[0,.064,.17],[0,.251,.17],.009)
 cone(courtDress,gold,0,-.011,.019,.145,.149,.028,20).scale.z*=.85
 bake(courtDress)
 crown=group(king.joint('Head'))
 ring(crown,gold,0,0,0,.091,.012,20).rotation.x=PI/2
 for(let i=0;i<9;i++){
  const a=i*TAU/9
  cone(crown,i%3?silver:gold,.09*sin(a),.025,.09*cos(a),.017,.001,i%3?.057:.096,5)
 }
 bake(crown)
 }
 const bride=person('lady',.781,10.85,'idle',4.72,1.83,-1.14)
 anim.push((v,t)=>{
  bride.pose('Head',.21-.3*ease(.69,.762,v),.54*ease(.691,.771,v))
  const cheer=ease(.698,.736,v)
  bride.pose('UpperArmL',-.32-.08*sin(t*2)-1.63*cheer,0,.14+.49*cheer)
  bride.pose('ForearmL',-.41*cheer,0,.27*cheer*sin(t*6))
  bride.pose('UpperArmR',-.18,0,-.15)
  bride.pose('ForearmR',-.65,0,.19)
 })
 foot(c,38,i=>{
  const f=at(c.g,.696+.0089*i,-10.5,.01)
  f.yaw+=PI/2;return f
 },false)
 person('wizard',.778,14.74,'raise',3.3,1.83)
 if(c.models.t06&&c.models.t07){
  person('legolas',.801,13.34,'idle',3.42,1.8,-1.55)
  person('gimli',.806,10.54,'idle',2.65,1.8,-1.59)
 }
 party(.797,-1,4,'bow',3.1)
 const sunrise=halo(king.p,0xffdb6d,0,5,0,5,.56)
 anim.push(u=>{
  const lower=ease(.625,.69,u)
  if(crown)crown.position.y=.118+(.188*(1-lower))
  king.pose('Head',.31*windowed(u,.646,.685,.024),-.38*windowed(u,.692,.713,.013))
  king.act=u>.706?'wave':'idle'
  const lift=ease(.693,.727,u)
  king.pose('UpperArmR',-.26-1.97*lift,0,-.36*lift)
  king.pose('ForearmR',-.5*lift,0,.27*sin(u*144)*lift)
  sunrise.material.opacity=.74*windowed(u,.683,.695,.012)
 })
 motes(.79,0,2,24,37,18,277,0xffde71,.21,'snow')
}
export function rescue(c){
 const {site,person,party,anim,bird}=c
 const pair=[person('friend',.561,17.39,'kneel',3.03,1.49),person('bearer',.594,21.18,'kneel',3.09,1.49)]
 // Carry the same two figures from the ledge into the ascent. Blend in
 // world coordinates, keeping the model scale independent of the eagles.
 for(const [i,h] of pair.entries()){
  const origin=h.p.position.clone(),pivot=bird(.697+i*.036,1,true)
  const offset=new T.Vector3()
  anim.push((u,t)=>{
   const approach=ease(.243+i*.053,.456+i*.102,u),rise=ease(.455+i*.102,.742+i*.052,u)
   const side=15+i*4
   const p=origin.clone()
   p.y+=3.56+22*(1-approach)**2+36*rise*rise
   const yaw=at(c.g,.58).yaw,across=side*(1-approach)-45*rise,z=33*(1-approach)-73*rise
   p.x+=across*cos(yaw)+z*sin(yaw);p.z+=z*cos(yaw)-across*sin(yaw)
   pivot.position.copy(p);pivot.rotation.set(-.21+.58*rise,yaw+.57-.58*rise,.238*cos(PI*rise),'YXZ')
   pivot.visible=u>.274&&rise<1
   h.p.visible=u<.81&&rise<1
   h.p.position.copy(origin).lerp(offset.copy(p).add(new T.Vector3(0,-3.12,0)),ease(.408+i*.102,.463+i*.102,u))
  })
 }
}

export function sendoff(c,boat){
 const {person}=c
 function wave(role,phase){
  c.anim.push((v,t)=>{
   role.pose('UpperArmR',-.31,0,1.91+.15*sin(t*3+phase))
   role.pose('ForearmR',-.15,0,1.02+.52*sin(t*4+phase))
  })
 }
 for(let [i,who] of ['host','bearer','wizard'].entries()){
  const spot=group(boat,-1.54,1.952,1.87-i*1.89)
  const passenger=person(who,.667,15,'wave',i===2?2.17:1.52,0,-1.41,spot)
  if(i<2)wave(passenger,i*1.36)
 }
 for(let [i,who] of ['friend','music','keeper'].entries())wave(person(who,.607+i*.018,9.95,'wave',2.94,0,1.56),2*i)
}
export function celebration(c){
 // Seed the stars once. Ballistic arcs rewind deterministically on replay.
 for(let i=0;i<6;i++){
  const u=.808+i*.046,k=i%2?1:-1,p=c.site(u,k*(8+i%3*4),17+i%3*5)
  const N=68,geo=new T.BufferGeometry(),a=new T.BufferAttribute(new Float32Array(N*3),3)
  geo.setAttribute('position',a)
  const mat=new T.PointsMaterial({color:[0xffcd46,0xff7448,0x89fff0][i%3],size:.61,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const stars=new T.Points(geo,mat)
  stars.frustumCulled=false;p.add(stars)
  const flash=halo(p,mat.color,0,0,0,10)
  c.anim.push((v,t)=>{
   const q=(t*.641+i*.47)%1
   p.visible=v>.568&&u>v-.16
   if(!p.visible)return
   mat.opacity=ease(1,.43,q);flash.material.opacity=.71*ease(.31,0,q)
   for(let j=0;j<N;j++){
    const f=2*j/N-1,r=11*Math.sqrt(1-f*f)*q,ang=j*2.4
    a.setXYZ(j,r*cos(ang),11*q*f-8*q*q,r*sin(ang))
   }
   a.needsUpdate=true
  })
 }
}
