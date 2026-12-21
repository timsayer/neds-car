// Native Ned's Car renderer integration for original woodland NPCs.
import {T,mesh,batch} from './render.js';
import {makeRowan} from './rowan-bramblefoot.mjs';
export function spawnRowan(parent,{x=0,y=0,z=0,yaw=0,scale=1}={}){
 const npc=makeRowan(T,parent,{mesh,batch});
 npc.root.position.set(x,y,z);
 npc.root.rotation.y=yaw;
 npc.root.scale.setScalar(scale);
 return npc;
}
