// Reuse the authored joints. These details are baked into the same draw
// and move with the head, including during the turns on the inn table.
import {ball,rod} from './kit.js'
const prepared=new WeakMap()
export function openingCast(models){
 if(prepared.has(models))return prepared.get(models)
 // Workshop models stream in during the race. Inherit late arrivals
 // while keeping the village-only face variants local.
 const out=Object.create(models)
 for(const [i,name] of ['birthday-host','grey-wanderer','young-traveller','gardener','fiddler','lantern-keeper'].entries()){
  if(name==='grey-wanderer')continue // The scan has a complete textured face.
  const model=out[name]=models[name].clone(true),head=model.getObjectByName('Head')
  const wizard=i===1,y=wizard?.139:.126,z=wizard?.178:.162
  for(const k of [-1,1]){
   const x=k*(wizard?.054:.049)
   ball(head,0xfff5e6,x,y,z,.031,.025,.022,9)
   ball(head,i===2?0x284852:0x443427,x,y,z+.014,.019,.022,.013,8)
   ball(head,0x181019,x,y,z+.022,.013,.015,.008,8)
   ball(head,0xfffcdf,x+.006,y+.005,z+.029,.005,.006,.004,6)
   const brow=i===0?0x70574a:wizard?0x9b907d:0x472d26
   rod(head,brow,[k*.022,y+.038,z+.008],[k*.059,y+.047,z-.004],.009)
   rod(head,brow,[k*.059,y+.047,z-.004],[k*.084,y+.039,z-.015],.008)
   if(!wizard)ball(head,0xcd765c,k*.073,.092,.144,.031,.014,.011)
  }
  if(!wizard){
   ball(head,0xe29b79,0,.102,.188,.021,.019,.022)
   for(let j=0;j<6;j++){
    const v=a=>[(a-3)*.013,.052+.00157*(a-3)**2,.155-.00083*(a-3)**2]
    rod(head,0x763526,v(j),v(j+1),.0068)
   }
  }
 }
 // Separate meshes for the party. Keep the travel rigs unchanged.
 for(const key of ['young-traveller','gardener','lantern-keeper','fiddler','birthday-host']){
  const local=out['festive-'+key]=out[key].clone(true),remove=[]
  local.traverse(o=>{if(o.isMesh&&/wool[ _]cloak/i.test(o.material.name))remove.push(o)})
  for(const cloak of remove)cloak.removeFromParent()
 }
 for(let i=0;i<6;i++){
  const guest=out['guest'+i]=out['festive-'+['gardener','young-traveller','fiddler','lantern-keeper'][i%4]].clone(true)
  const head=guest.getObjectByName('Head')
  head.scale.multiplyScalar(.77)
  const coat=[0x954428,0x434638,0x46465c,0x6b483b,0x22575b,0x70402c][i]
  guest.traverse(o=>{
   if(!o.isMesh)return
   if(/waistcoat|woven[ _]coat/i.test(o.material.name)){
    o.material=o.material.clone();o.material.color.setHex(/waistcoat/i.test(o.material.name)?0xbf9a5a:coat)
   }
  })
  if(i!==2){
   const hue=[0x53321c,0x36281e,0x603927,0x272320,0x673a28,0x86552e][i]
   for(let j=-4;j<=4;j++)ball(head,hue,j*.029,.016+.005*j*j,.126-.003*j*j,.046,.075+.017*(i%3),.058,7)
   for(const k of [-1,1])ball(head,hue,k*.038,.076,.172,.056,.018,.027)
  }
 }
 prepared.set(models,out)
 return out
}
