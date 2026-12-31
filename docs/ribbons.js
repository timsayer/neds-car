// Bulk road triangles in the renderer's interleaved format. One draw call per
// visible section instead of thousands of small meshes for a 20 km lap.
import {T,group} from './render.js';
export function ribbonBatch(root,range){
 const g=group(root),verts=[],indices=[],bounds=new T.Box3();
 // Unlit coastal asphalt uses the normal's spare x component for
 // signed distance from the centreline, even through banked turns.
 function pair(a,b,col,spec,x1=0,x2=0){
  const base=verts.length/11,r=col>>16,green=col>>8&255,blue=col&255;
  bounds.expandByPoint(a);bounds.expandByPoint(b);
  verts.push(a.x,a.y,a.z,spec===-1.23?x1:(a.foam??0),1,0,r,green,blue,spec,1,b.x,b.y,b.z,spec===-1.23?x2:(b.foam??0),1,0,r,green,blue,spec,1);
  return base
 }
 function connect(i,j){indices.push(i,i+1,j+1,i,j+1,j)}
 function face(a,b,c,d,col,spec=-1){connect(pair(a,b,col,spec),pair(d,c,col,spec))}
 // Reuse the previous strip's end vertices along continuous bands. A change
 // of colour, cross section or frame starts a new strip at that seam.
 let tail,edges=[];
 function between(a,b){
  const prev=tail===a?edges:[],row=edges=[];tail=b;
  return (x1,x2,h1,h2,col,spec=-1)=>{
   const p=prev[row.length];
   const i=p&&p.x1===x1&&p.x2===x2&&p.h1===h1&&p.h2===h2&&p.col===col&&p.spec===spec?
    p.j:pair(a.at(x1,h1),a.at(x2,h2),col,spec,x1,x2);
   const j=pair(b.at(x1,h1),b.at(x2,h2),col,spec,x1,x2);
   row.push({x1,x2,h1,h2,col,spec,j});connect(i,j)
  }
 }
 function finish(){
  g.range=range;
  g.data={v:new Float32Array(verts),idx:new Uint32Array(indices),sh:new Uint32Array(),sphere:bounds.getBoundingSphere(new T.Sphere())}
 }
 return {face,between,finish}
}
export function seeded(seed){
 return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}
export function stamp(root,source,p,yaw=0,scale=1,range=245){
 const item=group(root,p.x,p.y,p.z);
 item.rotation.y=yaw;item.data=source.data;item.scale.setScalar(scale);item.range=range;
 return item
}
