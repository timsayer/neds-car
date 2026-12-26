import {roadsideVents} from './vents.js'
import {shelf} from './journey.js'
import {court,rescue,sendoff,celebration} from './return.js'
import {waterfall} from './water.js'
import * as T from 'three'
import {V,group,model,solid,anchor,cone,box,ball,rod,ring,glow,halo,merge,bake} from './kit.js'
import {frame,at,ease,mix,clamp,PI,TAU,windowed} from './route.js'
import {oak} from './land.js'
import {sides,friends} from './cast.js'
import {river,surface} from './water.js'
import {stone,base,marble,pale,gold,ebony,bark,linen} from './built.js'
const {sin,cos}=Math
export function home(c){
 const {g,id,stat,root,set,site,arch,tower,house,homes,person,party,anim,horse,march,bird,lamp,standard,beacon,motes,rand,debris,forge,sail,modelsClone,writing}=c
 if(id===34){
  const p=set(.578,18.92)
  cone(p,base,0,-6,0,10.72,7.21,15,9)
  rescue(c)
  roadsideVents(c)
 }
 if(id===35)court(c)
 if(id===36){
  waterfall(c,.346,-22,12,38);waterfall(c,.491,24,11,31)
  for(let i=0;i<4;i++){
   const k=i%2?1:-1;tower(set(.07+i*.21,24*k),0,0,17+i*4,4,marble,0x568076)
   arch(.128+i*.224,marble,12)
  }
  party(.469,1);person('elder',.528,-9.6,'wave',5.34);person('lady',.548,-11,'wave',3.77)
  motes(.462,0,.24,21,31,12,135,0xffeb87,.31,'snow')
 }
 if(id===37){
  if(c.models.t17)person('watcher',.514,-11.3,'raise',3.61,0,.37)
  for(let k of sides){
   house(k===1?.21:.34,18*k,17,9,0x85715d,0x49423b)
   for(let j=0;j<3;j++)cone(set(.075+j*.077,25*k),base,0,8.12,0,2.66,1.25,19+j*5)
  }
  const hurdle=site(.53,-9.13)
  for(let j=0;j<6;j++)rod(hurdle,bark,[-j*.91,0,0],[-j*.91,4.11+sin(j),.21],.306)
  rod(hurdle,bark,[-5.5,1.81,.32],[.33,2.39,.32],.254)
  bake(hurdle)
  anim.push(u=>{hurdle.rotation.x=-1.51*ease(.392,.511,u)})
  march(.36,-1,7);party(.469,1,4,'raise',3.4)
  debris(.563,-11,7,8,0x735141,.432)
  const post=site(.61,10)
  box(post,bark,0,3.58,0,.79,7.33,.76);box(post,0x752e1e,0,5.15,0,5.03,3.28,.26)
  anim.push(u=>post.rotation.z=-1.56*ease(.392,.602,u))
  homes(.732,17.94);homes(.881,-18.4,1.72)
  party(.823,1,5,'dance',2.65,.04,true)
 }
 if(id===38){
  for(let i=0;i<9;i++){
   let p=set(.112+i*.082,9)
   cone(p,0x815837,0,-1.8,0,.42,.31,7.51)
   lamp(p,0,2.06,0,.28)
  }
  for(let i=0;i<4;i++)tower(set(.112+i*.204,-18.51),0,0,14+i*4.72,4.77,marble,0x638487)
  shelf(c,.53,.716,9.55,bark,0,4.44)
  const boat=sail(.69,23,-1.61,true),q=boat.position.clone(),r=boat.rotation.y
  for(let j=0;j<3;j++)sail(.29+j*.172,rand(53,71),-1.78,true)
  sendoff(c,boat);person('lady',.588,10.41,'wave',3.66)
  anim.push((v,t)=>{
   const f=ease(.568,.878,v),a=at(g,.69,21+38*f,-1.86)
   boat.position.set(a.x,a.y,a.z);boat.rotation.y=r+.06+1.26*f
  })
 }
 if(id===39){
  shelf(c,.48,.776,10.54,0x6c7b31,0,6.24)
  celebration(c)
  for(let i=0;i<5;i++)homes(.082+.179*i,i%2?-18.52:19.85,1.42+.14*(i%3))
  for(let j=0;j<3;j++)modelsClone('pavilion',set(.64+j*.116,j%2?23:-24),1.31)
  const traveller=person('friend',.657,10.01,'run',3.39)
  person('goldberry',.688,10.74,'wave',3.56)
  for(let i=0;i<2;i++)person(i?'music':'keeper',.669+.011*i,9.29,'wave',1.931-.18*i,0,-1.82)
  anim.push(u=>{
   const q=ease(.371,.61,u),f=at(g,.544+.113*q,9.86)
   traveller.p.position.set(f.x,f.y,f.z);traveller.body.rotation.y=PI-.96*ease(.559,.621,u)
   traveller.act=q>.94?'wave':'run'
  })
  for(let k of sides){party(.845,k,8,'dance');party(1.033,k,4,'wave')}
  const finish=set(1)
  for(let k of sides){cone(finish,bark,k*9,5.3,0,.37,.28,12.1);lamp(finish,k*9,11.52,0,.52)}
  writing(finish,'Welcome home',9.06,17.7)
  for(let j=0;j<3;j++)for(let i=0;i<24;i++){
   const s=j*.611-1.221
   box(finish,(i+j)%2?ebony:linen,(i-11.5)*.625,.059,s,.628,.067,.613)
   box(finish,(i+j)%2?base:linen,(i-11.5)*.742,6.332+j*.47,0,.749,.48,.18)
  }
  motes(.992,0,.52,14,13,9,235,0xffd764,.37,'snow')
 }
}
