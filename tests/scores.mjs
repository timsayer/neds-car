import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const data=new Map(),db={setProperty:(k,v)=>data.set(k,v),getProperty:k=>data.get(k),getProperties:()=>Object.fromEntries(data),deleteProperty:k=>data.delete(k)};
let now=Date.now();
const ctx=vm.createContext({
 PropertiesService:{getScriptProperties:()=>db},Utilities:{getUuid:()=>crypto.randomUUID()},
 LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},Date:{now:()=>now},
 ContentService:{MimeType:{JSON:'JSON'},createTextOutput:t=>({setMimeType:()=>JSON.parse(t)})}
});
vm.runInContext(readFileSync(new URL('../multiplayer/Code.gs',import.meta.url),'utf8'),ctx);
ctx.prepare();const auth=db.getProperty('MATCH_KEY');ctx.prepare();assert.equal(db.getProperty('MATCH_KEY'),auth);
const call=x=>ctx.doPost({postData:{contents:JSON.stringify(x)}});
const id='b'.repeat(64),race={night:false,level:1,rows:[{name:'ABC',laps:[30000,36000,42000]},{name:'XYZ',laps:[40000]}]};
const save={action:'save',auth,id,...race},read={action:'read',auth,id};
assert(!call({...save,auth:''}).ok);assert(!call({...save,rows:[]}).ok);
assert(!call({...save,rows:[{name:'NAME',laps:[]},race.rows[1]]}).ok);
assert(call(save).ok);assert(!call({...read,auth:'invalid'}).ok);
assert.deepEqual(call(read).race,{at:now,...race});
assert(!call({...read,id:'c'.repeat(64)}).ok);
now+=31*86400000;
assert(!call(read).ok);assert(call({...save,id:'d'.repeat(64)}).ok);
assert(!data.has('race.'+id));
for(let i=0;i<252;i++){now++;assert(call({...save,id:i.toString(16).padStart(64,'0')}).ok)}
assert.equal(data.size,251);
console.log('Results authentication, input checks, time limit and capped storage passed');
