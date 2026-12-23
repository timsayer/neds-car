import assert from 'node:assert/strict'
import {createServer} from 'vite'
const server=await createServer({server:{middlewareMode:true,hmr:false},appType:'custom',optimizeDeps:{noDiscovery:true}})
try{
 const {journeyGarage}=await server.ssrLoadModule('/src/journey-garage.js')
 const data=new Map()
 const store={localStorage:{getItem:key=>data.get(key)??null,setItem:(k,v)=>data.set(k,v)}}
 const empty=journeyGarage(store)
 const id=JSON.parse(data.get('tour.id'))
 assert.equal(id.length,32)
 assert.equal(empty.design[1],0)
 data.set('tour.look.'+id,JSON.stringify([2,3,4,1]))
 const race=journeyGarage(store)
 assert.deepEqual(race.design.slice(0,4),[2,0,4,1])
 assert.deepEqual(race.finish(601).map(p=>p.id),[3])
 assert.equal(JSON.parse(data.get('tour.progress.'+id)).mine.laps,1)
 const returned=journeyGarage(store)
 assert.deepEqual(returned.design.slice(0,4),[2,3,4,1])
 data.set('tour.id',JSON.stringify('a'.repeat(32)))
 returned.finish(591)
 assert.equal(JSON.parse(data.get('tour.progress.'+id)).mine.laps,2)
 assert(!data.has('tour.progress.'+'a'.repeat(32)))
 assert(!journeyGarage({get localStorage(){throw Error('unavailable')}}))
 console.log('Garage design, first unlock, lap count, active profile isolation and blocked storage passed')
}finally{await server.close()}
