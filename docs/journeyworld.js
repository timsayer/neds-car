import {group,box,ball,batch} from './render.js';
import {frame,length,current} from './track.js';
import {journeys} from './journeys.js';
function sign(root,s,label,colour){const f=frame(s),g=group(root,...f.at(10,2.1).toArray());g.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');box(g,0x5c3c25,0,1.1,0,.12,2.2,.12);box(g,colour,0,2.25,0,2.8,1.25,.1);batch(g)}
export function journeyWorld(root){const data=journeys[current];for(let i=0;i<Math.min(data.stops.length,5);i++)sign(root,(i+1)*length/(data.stops.length+1),data.stops[i],i===data.stops.length-1?0xffd21d:0xeaf0df);for(let s=90;s<length;s+=130){const f=frame(s),g=group(root,...f.at(-15,0).toArray());ball(g,current===17?0xd3a66b:0x4f9b50,0,3,0,3,3,3,0,8);batch(g)}return {journey:data}}
