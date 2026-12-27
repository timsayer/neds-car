import {Vector3,PointLight} from 'three'
import {ball,group} from './kit.js'
import {clamp,ease,PI} from './route.js'
const {sin,cos}=Math
// Each Ent has its own release and impact station. The bowling hand is
// also the flight origin when entering the shot late or seeking backwards.
export function attackTower(c,p,j,ground,u,k,batter,grip){
 const {g,root}=c,centre=g.centre
 const outward=new Vector3(p.position.x-centre.x,0,p.position.z-centre.z).normalize()
 const last=!batter&&!grip&&c.id===22
 const balcony=last?c.site(.705,14.8,4.65).position:null
 const facing=last?Math.atan2(balcony.x-p.position.x,balcony.z-p.position.z):Math.atan2(-outward.x,-outward.z)
 if(batter){
  p.position.set(centre.x+outward.x*24.35,centre.y+.12,centre.z+outward.z*24.35)
  ground.position.copy(p.position)
  // A stone footing projects from the lower bastion above the water.
  ball(ground,0x373445,0,-5.48,0,6.9,5.47,6.9,12)
 }
 p.rotation.y=facing
 const hand=grip??group(j.Elbow,.033,-.128,-.07),start=new Vector3()
 const radius=batter?18.86:8.3
 const hit=new Vector3(centre.x,centre.y+(batter?10:32+8*sin(13*u+k)),centre.z).addScaledVector(outward,radius)
 if(last)hit.copy(balcony).y+=1.98
 const stone=ball(root,0x756760,0,0,0,1.58,1.36,1.51,9)
 stone.name='Boulder';stone.visible=false
 const chips=group(root),flash=new PointLight(0xffae54,0,11,1.35)
 chips.position.copy(hit);chips.name='Tower impact';chips.add(flash)
 for(let i=0;i<11;i++)ball(chips,i%3?0x736462:0xd89454,0,0,0,.19+i*.018,.34,.19,5)
 function bowl(d){
  const load=ease(-37,-15,d),drive=ease(-18,7,d),finish=ease(0,15,d),settle=ease(14,38,d)
  const coil=load-drive
  j.Trunk.rotation.set(-.21*load+.46*drive-.25*settle,.52*coil-.28*(drive-settle),-.084*coil,'YXZ')
  // Swing back, carry the straight arm over the crown and follow through.
  j.Reach.rotation.set(1.39*load+3.56*drive+1.33*finish,0,-.22-.12*coil)
  j.Elbow.rotation.x=-.24*coil-.37*(finish-settle)
  j.Bough.rotation.set(-1.48*coil+.44*(drive-settle),0,.18+.24*coil)
  j.Crown.rotation.y=-.47*coil+.14*(drive-settle)
 }
 const release=last?(.555-u)*g.len:u===.128?-31:-46
 bowl(0);hand.getWorldPosition(start)
 c.anim.push((v,t)=>{
  const near=(v-u)*g.len
  const d=near-release
  p.visible=near> -112&&near<(last?59:37)
  stone.visible=!batter&&p.visible&&d<34
  chips.visible=false
  if(!p.visible)return
  p.rotation.y=facing
  let impact=d-34
  if(batter){
   // A second attacker strikes the lower bastion at close quarters.
   const beat=(t*1.13)%1,lift=ease(.03,.49,beat),smash=ease(.49,.65,beat),recover=ease(.71,.99,beat)
   j.Reach.rotation.x=-.21-2.71*lift+1.52*smash+1.19*recover
   j.Elbow.rotation.x=-.19*(lift-smash)
   j.Trunk.rotation.x=-.18*lift+.46*smash-.28*recover
   j.Bough.rotation.x=.38*sin(2*PI*beat)
   impact=(beat-.63)*54
   if(impact>=0&&impact<18){
    hand.getWorldPosition(hit)
    hit.x=centre.x+outward.x*radius;hit.z=centre.z+outward.z*radius
    chips.position.copy(hit)
   }
  }else{
   bowl(d)
   if(d<0)hand.getWorldPosition(stone.position)
   else if(d<34){
    const f=d/34
    stone.position.lerpVectors(start,hit,f)
    stone.position.y+=4*9.62*f*(1-f)
    stone.rotation.set(6*f,2*f,-3*f)
   }
  }
  chips.visible=impact>=0&&impact<18
  if(chips.visible){
   const f=clamp(impact/18)
   flash.intensity=280*(1-ease(0,.29,f))
   for(let i=1;i<chips.children.length;i++){
    const shard=chips.children[i]
    shard.position.copy(outward).multiplyScalar(f*(3+i*.43))
    shard.position.x+=sin(i*2.4)*4*f;shard.position.z+=cos(i*2.4)*4*f
    shard.position.y=f*(i*.78+1)-11*f*f;shard.rotation.x=13*f+i
    shard.scale.setScalar(1-ease(.46,1,f))
   }
  }
 })
}
