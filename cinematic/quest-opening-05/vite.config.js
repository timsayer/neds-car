import {defineConfig} from 'vite'
import fs from 'node:fs'
import {raceEntry} from './tools/race-entry.js'
import path from 'node:path'
const legacy=fs.existsSync(path.resolve('../neds-car-dev/docs'))?path.resolve('../neds-car-dev/docs'):path.resolve('../../docs')

// Bundle a byte-for-byte alternative to the separate scenery requests.
// Both representations come from the same public assets in a single build.
function reserve(){
 const name='virtual:scenery-reserve'
 return {
  name:'scenery-reserve',
  resolveId(id){if(id===name)return '\0'+name},
  load(id){
   if(id!=='\0'+name)return
   if(this.meta.watchMode)return 'export default null'
   let size=0
   const files={},chunks=[]
   for(const dir of ['models','tex'])for(const file of fs.readdirSync('public/'+dir).sort()){
    if(!/\.(glb|hdr|jpg)$/.test(file))continue
    const key=dir+'/'+file,chunk=fs.readFileSync('public/'+key)
    files[key]=[size,chunk.length];size+=chunk.length;chunks.push(chunk)
   }
   const ref=this.emitFile({type:'asset',name:'scenery.bin',source:Buffer.concat(chunks)})
   return 'export default {url:import.meta.ROLLUP_FILE_URL_'+ref+',size:'+size+',files:'+JSON.stringify(files)+'}'
  }
 }
}
export default defineConfig({base:'./',resolve:{alias:{'@legacy':legacy}},plugins:[reserve(),raceEntry(),{name:'share-three-r170',resolveId(source,importer){if(source==='./three.js'&&importer?.startsWith(legacy))return this.resolve('three',importer,{skipSelf:true})}}],build:{assetsInlineLimit:0,sourcemap:false}})
