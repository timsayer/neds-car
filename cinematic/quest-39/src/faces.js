// Reuse the authored joints. These details are baked into the same draw
// and move with the head, including during the turns on the inn table.
import {ball,rod} from './kit.js'
const prepared=new WeakMap()
export function openingCast(models){
 if(prepared.has(models))return prepared.get(models)
 const out={...models}
 for(const [i,name] of ['birthday-host','grey-wanderer','young-traveller','gardener','fiddler','lantern-keeper'].entries()){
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
 prepared.set(models,out)
 return out
}
