import {dressCourse} from './course-cues.js'
import {landscape,country} from './land.js'
import {waters} from './water.js'
import {stages,frame,clamp} from './route.js'
import {group,anchor,bake,random} from './kit.js'
import {story} from './chapters.js'
export function show(scene,maps,models,castPending){
 country(scene,maps);const loaded=new Map()
 const build=id=>{
  if(!id||id>39||loaded.has(id)||castPending?.(id)||(id===14&&!models.balrog))return
  const g=stages[id-1],root=group(scene),stat=group(root),anim=[],rand=random(4041*id)
  const site=(u,x=0,h=0,parent=root)=>anchor(parent,g.start+u*g.len,x,h)
  const ctx={id,g,root,stat,rand,site,anim,maps,models}
  landscape(ctx);waters(ctx);story(ctx);dressCourse(ctx);bake(stat)
  root.updateMatrixWorld(true);loaded.set(id,ctx)
 }
 const refreshed=new Set(Object.values(maps))
 function unload(k){
  const old=loaded.get(k)
  loaded.delete(k);old.root.removeFromParent()
  const active=new Set(refreshed)
  for(const {root} of loaded.values())root.traverse(o=>{if(o.geometry)active.add(o.geometry);if(o.material)active.add(o.material)})
  old.root.traverse(o=>{
   if(o.isInstancedMesh)o.dispose()
   if(o.skeleton)o.skeleton.dispose()
   if(o.geometry&&!active.has(o.geometry))o.geometry.dispose()
   if(o.material&&!active.has(o.material)){
    if(o.material.map?.isCanvasTexture)o.material.map.dispose()
    o.material.dispose()
   }
  })
 }
 return {
  reset(){for(let k of [...loaded.keys()])unload(k)},
  update(s,t,dt,camera,cars=[]){
   const f=frame(s),id=f.seg.id
   build(id)
   if(f.u>.31)build(id+1)
   if(f.u<.19)build(id-1)
   for(let [k,{root,g,anim}] of loaded){
    if(Math.abs(id-k)>1){unload(k);continue}
    root.visible=s>=g.start-(k===33?215:145)&&s<=g.end+61
    if(root.visible){
     for(let a of anim)a(clamp((s-g.start)/g.len),t,dt,camera,s,cars)
     for(const finish of loaded.get(k).contacts??[])finish()
    }
   }
  }
 }
}
