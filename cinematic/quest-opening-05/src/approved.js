import {loadScenery} from './scenery.js'
import {gunzipSync} from 'three/addons/libs/fflate.module.js'

// The model and its animations are one unit. Some hosts transparently inflate
// .gz files. Inspect the header before decoding the other case.
export async function rig(loader,name,expected){
 return loadScenery('actors/'+name+'.glb.gz',async url=>{
  const r=await fetch(url)
  if(!r.ok)throw Error(name)
  let bytes=new Uint8Array(await r.arrayBuffer())
  if(bytes[0]===31&&bytes[1]===139){
   if(typeof DecompressionStream==='function'){
    const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
    bytes=new Uint8Array(await new Response(stream).arrayBuffer())
   }else bytes=gunzipSync(bytes)
  }
  const asset=await loader.parseAsync(bytes.buffer,'')
  if(asset.animations.length!==expected)throw Error('Incomplete animation set for '+name)
  asset.scene.animations=asset.animations
  asset.scene.userData.workshop=name
  return asset
 })
}
