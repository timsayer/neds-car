import * as T from 'three'
import {V,group,model,solid,anchor,cone,box,ball,rod,ring,glow,halo,merge,bake} from './kit.js'
import {frame,at,ease,mix,clamp,PI,TAU,windowed} from './route.js'
import {oak} from './land.js'
import {sides,friends} from './cast.js'
import {river,surface} from './water.js'
import {stone,base,marble,pale,gold,ebony,bark,linen} from './built.js'
const {sin,cos}=Math
export function home(c){
 const {g,id,stat,root,set,site,arch,tower,house,homes,person,party,anim,horse,march,bird,lamp,standard,beacon,motes,rand,debris,forge,flames,sail,modelsClone,writing}=c
 if(id===34){
  const p=set(.578,15.41)
  cone(p,base,0,-6,0,10.72,7.21,15,9)
  const two=party(.572,1,2,'kneel',3.12,1.56)
  bird(.691,1,true);bird(.613,-1,true)
  anim.push(u=>{for(let a of two)a.p.visible=u<.665})
  for(let j=0;j<4;j++){const k=j%2?-1:1;flames(set(.121+j*.086,k*13.63),0,0,0,2.54)}
 }
 if(id===35){
  for(let i=0;i<6;i++){
   const k=i%2?-1:1
   tower(set(.041+i*.17,k*28),0,0,26+i*3,7,marble,0x394f65)
   arch(.094+i*.134,marble,15);standard(.15+i*.132,-k*10,0x193a61)
   if(i!==3)party(.123+i*.164,k,4,'wave',2.72)
  }
  const court=set(.666,13.41)
  for(let i=0;i<4;i++)box(court,i%2?gold:marble,0,i*.51,0,11.6-i*.66,.54,21-i*.81)
  tower(court,13,0,38,6.8,pale,0x537384)
  person('king',.658,12.16,'wave',4.41,1.83);person('lady',.681,12.16,'wave',4.28,1.83)
  person('wizard',.693,14.46,'raise',3.41,1.83)
  party(.738,-1,4,'bow',3.1)
  motes(.614,0,2,24,55,19,226,0xffde71,.21,'snow')
 }
 if(id===36){
  for(let i=0;i<4;i++){
   const k=i%2?1:-1;tower(set(.07+i*.21,24*k),0,0,17+i*4,4,marble,0x568076)
   arch(.128+i*.224,marble,12)
  }
  party(.469,1);person('elder',.528,-9.6,'wave',5.34);person('lady',.548,-11,'wave',3.77)
  motes(.462,0,.24,21,31,12,135,0xffeb87,.31,'snow')
 }
 if(id===37){
  for(let k of sides){
   house(k===1?.21:.34,18*k,17,9,0x85715d,0x49423b)
   for(let j=0;j<3;j++)cone(set(.075+j*.077,25*k),base,0,8.12,0,2.66,1.25,19+j*5)
  }
  march(.36,-1,7);party(.469,1,4,'raise',3.4)
  debris(.563,-11,7,8,0x735141,.432)
  const post=site(.61,10)
  box(post,bark,0,3.58,0,.79,7.33,.76);box(post,0x752e1e,0,5.15,0,5.03,3.28,.26)
  anim.push(u=>post.rotation.z=-1.56*ease(.392,.602,u))
  homes(.732,17.94);homes(.881,-18.4,1.72)
  party(.823,1,5,'dance')
 }
 if(id===38){
  for(let i=0;i<9;i++){
   let p=set(.112+i*.082,9)
   cone(p,0x815837,0,-1.8,0,.42,.31,7.51)
   lamp(p,0,2.06,0,.28)
  }
  for(let i=0;i<4;i++)tower(set(.112+i*.204,-18.51),0,0,14+i*4.72,4.77,marble,0x638487)
  const boat=sail(.69,23,-1.61,true),q=boat.position.clone(),r=boat.rotation.y
  for(let j=0;j<3;j++)sail(.29+j*.172,rand(53,71),-1.78,true)
  party(.623,1);person('wizard',.672,10.72,'wave',3.54);person('lady',.588,10.41,'wave',3.66)
  anim.push((v,t)=>{
   const f=ease(.469,.904,v),a=at(g,.69,23+41*f,-1.86)
   boat.position.set(a.x,a.y,a.z);boat.rotation.y=r-.86*f
  })
 }
 if(id===39){
  for(let i=0;i<5;i++)homes(.082+.179*i,i%2?-18.52:19.85,1.42+.14*(i%3))
  for(let j=0;j<3;j++)modelsClone('pavilion',set(.64+j*.116,j%2?23:-24),1.31)
  const traveller=person('friend',.657,10.01,'run',3.39)
  person('goldberry',.688,10.74,'wave',3.56)
  anim.push(u=>traveller.act=u>.553?'wave':'run')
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
