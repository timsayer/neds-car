import {gzipSync} from 'node:zlib'
// Build the race GLB from the approved workshop. Retain every vertex, joint,
// animation key and material. Bound texture memory at phone viewing distances.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const input=fs.readFileSync(process.argv[2])
const len=input.readUInt32LE(12),json=JSON.parse(input.subarray(20,20+len)),bin=input.subarray(28+len)
const images=new Map(json.images.map((x,i)=>[x.bufferView,i]))
const chunks=[]
let at=0
for(const [i,v] of json.bufferViews.entries()){
 let bytes=bin.subarray(v.byteOffset,v.byteOffset+v.byteLength)
 if(images.has(i)){
  const j=images.get(i),size=[4,6,8,10].includes(j)?1024:512
  if(j!==1&&j!==2&&j!==3){
   bytes=execFileSync('convert',['-','-resize',size+'x'+size+'>','-strip','-quality','91',j===0?'png:-':'jpg:-'],{input:bytes,maxBuffer:8000000})
  }
 }
 v.byteOffset=at;v.byteLength=bytes.length
 chunks.push(bytes,Buffer.alloc((4-bytes.length%4)%4))
 at+=bytes.length+chunks.at(-1).length
}
json.buffers[0].byteLength=at
const data=Buffer.from(JSON.stringify(json)),pad=Buffer.alloc((4-data.length%4)%4,32)
const header=Buffer.from(input.subarray(0,20)),tail=Buffer.alloc(8)
header.writeUInt32LE(28+data.length+pad.length+at,8);header.writeUInt32LE(data.length+pad.length,12)
tail.writeUInt32LE(at);tail.write('BIN',4)
fs.writeFileSync('public/actors/balrog-v2.glb.gz',gzipSync(Buffer.concat([header,data,pad,tail,...chunks]),{level:9}))
