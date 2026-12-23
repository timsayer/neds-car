import {collection,owned} from '@legacy/collection.js'
import {trimDesign} from '@legacy/courses.js'

// Share the active driver's vehicle and local solo milestones with the menu.
// Capture the driver at the start, then read the latest progress at the finish
// so a garage sync during the race cannot be overwritten by an old snapshot.
export function journeyGarage(store=window){
 const read=key=>JSON.parse(store.localStorage.getItem('tour.'+key))
 const write=(key,data)=>store.localStorage.setItem('tour.'+key,JSON.stringify(data))
 try{
  let id=read('id')
  if(id==null){
   id=crypto.randomUUID().replaceAll('-','')
   write('id',id)
  }
  if(typeof id!=='string'||!/^[a-f0-9]{32}$/.test(id))return null
  const key='progress.'+id
  const account=()=>collection(read(key),data=>write(key,data))
  const progress=account().totals(),design=trimDesign(read('look.'+id))
  for(const slot of [0,1])if(!owned(progress,slot,design[slot]))design[slot]=0
  return {design,finish(seconds){
   // A complete return to Hobbiton counts as one solo lap. The main garage
   // handles its normal sync on return. No ranked result is submitted here.
   try{return account().finish({type:'race',done:true,count:1,laps:[seconds]})}
   catch{return []}
  }}
 }catch{return null} // Private storage may be unavailable. Still allow play.
}
