import reserve from 'virtual:scenery-reserve'

// Three's image loader rejects with a DOM Event, often without a message.
// Retry the specific file once, then use the matching bytes from the build.
// A successful start never downloads the reserve.
export const courseURL=path=>new URL((import.meta.env?.MODE==='map'?'quest-opening-05/':'')+path,location.href)
let backup
function deadline(work,ms){
 let timer
 const stop=new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Load timed out')),ms)})
 return Promise.race([work,stop]).finally(()=>clearTimeout(timer))
}
async function recover(path,read){
 const entry=reserve?.files[path]
 if(!entry)throw new Error('No reserve for '+path)
 const [offset,size]=entry
 backup??=deadline(fetch(reserve.url).then(response=>{
  if(!response.ok)throw new Error('Scenery unavailable')
  return response.blob()
 }),30000)
 const pack=await backup
 if(pack.size!==reserve.size)throw new Error('Incomplete scenery')
 const file=pack.slice(offset,offset+size,path.endsWith('.jpg')?'image/jpeg':'application/octet-stream')
 const local=URL.createObjectURL(file)
 try{return await deadline(read(local),12000)}
 finally{URL.revokeObjectURL(local)}
}
export async function loadScenery(path,read){
 const url=courseURL(path)
 if(new URLSearchParams(location.search).has('retry'))url.searchParams.set('v',new URLSearchParams(location.search).get('retry'))
 try{return await deadline(read(url.href),14000)}
 catch{
  url.searchParams.set('v',String(Date.now()))
  try{return await deadline(read(url.href),10000)}
  catch{
   try{return await recover(path,read)}
   catch(cause){
    console.warn('Could not load',path,cause)
    throw new Error('The scenery didn’t finish loading. Check your connection and try again.')
   }
  }
 }
}
