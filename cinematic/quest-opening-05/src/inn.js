import {PointLight} from 'three'
import {group,ball,box,cone,ring,rod,bake,halo,glow} from './kit.js'
import {form,lock} from './sculpt.js'
import {plantFeet} from './feet.js'
import {ease,PI,windowed} from './route.js'
const {sin,cos}=Math
function tankard(hand){
 const mug=group(hand,0,.04,.092)
 for(let i=0;i<11;i++){
  const a=i*PI*2/11
  box(mug,i%2?0x98552a:0xb87a39,.066*sin(a),.044,.066*cos(a),.038,.164,.018).rotation.y=a
 }
 for(const y of [-.01,.102])ring(mug,0x433128,0,y,0,.076,.009).rotation.x=PI/2
 ring(mug,0x78431c,0,.04,-.091,.054,.012).rotation.y=PI/2
 cone(mug,0xf0d995,0,.124,0,.067,.072,.021,12)
 for(let i=0;i<6;i++)ball(mug,0xffedb4,.04*sin(i),.143,.04*cos(i),.028,.017,.023,6)
 bake(mug)
 return mug
}
export function innGuests(c,u){
 const {person,anim,horse,set,writing,lamp,g}=c
 if(c.models.t26)person('butterbur',u-.045,8.85,'wave',3.62,.08,-1.05)
 const crowd=[]
 for(let i=0;i<10;i++){
  const k=i%2?1:-1,j=i>>1
  const guest=person('guest'+(i%6),u+(j-2)*4.82/g.len,k*(10.6+.81*sin(i*7)),'idle',3.76+.26*cos(7*i),.09,-k*1.18+(j%2?.51:-.23))
  const mug=tankard(guest.grip)
  crowd.push({guest,mug})
 }
 // A weathered traveller steps into lantern light beside the stable gate.
 const watcher=person('aragorn',u+.074,-8.95,'idle',4.86,.08,.82)
 // Same rig as the later ranger. Keep the opening of the hood clear of
 // the eyes and attach the heavy folds to the shoulders, not the ground.
 if(!watcher.custom){
 const hood=group(watcher.joint('Head')),mantle=group(watcher.joint('Torso'))
 form(hood,0x26332e,[[-.074,.126,.088,-.075],[.071,.101,.086,-.061],[.142,.098,.089,-.016],[.178,.069,.079,-.02],[.189,.018,.021,-.037]],22,.044)
 form(mantle,0x24332d,[[-.449,.261,.081,-.151],[-.32,.231,.08,-.136],[.14,.188,.066,-.092],[.264,.194,.107,-.035],[.318,.134,.108,-.012]],28,.098)
 for(const k of [-1,1]){
  lock(hood,0x304137,[[k*.007,.164,.079,.023],[k*.079,.123,.062,.025],[k*.093,.049,.032,.027],[k*.111,-.054,.042,.039]],10)
  lock(mantle,0x314137,[[k*.084,.33,.041,.054],[k*.138,.275,.051,.072],[k*.157,.161,.021,.047],[k*.191,-.25,-.062,.029],[k*.194,-.389,-.118,.007]],10)
  rod(mantle,0xa58956,[k*.132,.258,.096],[0,.212,.095],.006)
 }
 ball(mantle,0xbb905b,.001,.215,.099,.021,.019,.009)
 bake(hood);bake(mantle)
 }
 const glowSpot=set(u+.068,-11.45)
 lamp(glowSpot,0,5.45,0,.37)
 const light=new PointLight(0xffd19d,47,9,1.7)
 watcher.p.add(light);light.position.set(1.56,5.79,2.4)
 const pip=group(watcher.grip)
 rod(pip,0x4c2e1a,[0,0,0],[.16,.04,.097],.016)
 cone(pip,0x864822,.16,.052,.097,.037,.052,.089)
 ball(pip,glow(0xff863a,2),.16,.103,.097,.044,.012,.044)
 halo(pip,0xff9226,.16,.103,.097,.41,.45)
 // The pack pony looks up from his hay as the driver clears the table.
 const stable=u+.089,pony=horse(stable,10.14,1.69,'bare',-.98)
 const pack=group(pony.r.body)
 for(const k of [-1,1]){
  box(pack,0x834521,k*.385,1.39,-.21,.25,.47,.69)
  for(const z of [-.43,.01])box(pack,0x4b3222,k*.505,1.39,z,.044,.48,.061)
  box(pack,0xe0b66a,k*.54,1.46,-.21,.036,.086,.111)
 }
 cone(pack,0x577468,0,1.808,-.36,.166,.166,1.02).rotation.z=PI/2
 bake(pack)
 const stablePost=set(stable+.012,11.37)
 for(const k of [-1,1])box(stablePost,0x65422c,1.76*k,2.47,-.32,.236,5.69,.26)
 writing(stablePost,'BILL THE PONY',5.07,5.78)
 const hay=set(stable-.015,9.6)
 box(hay,0x814424,0,.59,0,2.45,1.21,1.22)
 for(let i=0;i<27;i++)ball(hay,i%2?0xe4b644:0xc5882a,1.03*sin(i*2.4),1.29+.1*cos(i),.49*cos(i*2.4),.28,.23,.21,6)
 anim.push((v,t)=>{
  for(const [i,{guest:r,mug}] of crowd.entries()){
   if(!r.p.visible)continue
   const sip=ease(.46,.91,sin(t*1.52+2.32*i)),cheer=.5+.5*cos(t*3+i)
   r.pose('Head',-.21*sip,.21*sin(t+i))
   r.pose('UpperArmR',-.56-.44*sip,.24,-.19)
   r.pose('ForearmR',-1.02-.92*sip,0,.27)
   r.pose('UpperArmL',-.11,0,.26+.29*cheer)
   mug.rotation.x=1.58+.88*sip
   plantFeet(r)
  }
  watcher.pose('Head',.24-.31*ease(u-.057,u+.016,v),-.39+.84*ease(u-.011,u+.086,v))
  watcher.pose('UpperArmR',-.81,0,-.2);watcher.pose('ForearmR',-1.97,0,.41)
  plantFeet(watcher)
  const a=windowed(v,u+.014,u+.122,.06),r=pony.r
  r.body.position.y=.012*cos(t*2);r.body.rotation.x=0
  for(const {hip,knee} of r.legs){hip.rotation.x=0;knee.rotation.x=0}
  r.head.rotation.set(.55-.68*a+.07*sin(t*2),.39*a,.09*sin(t*2.2))
  r.tail.rotation.z=.42*sin(t*2.3)
 })
}
