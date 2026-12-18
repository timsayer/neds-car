import {fiordland} from "./pacificnz.js";
import {california} from './pacificplaces.js';
export {pacificSide} from './pacificland.js';
export function pacific(root,id,stops){
 const moving=[];
 (id===39?california:fiordland)(root,stops,moving);
 return t=>{for(const step of moving)step(t)}
}
