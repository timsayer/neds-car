import {atlanticSky} from './atlantic.js';
import {heath} from './heather.js';
import {northLand} from './northland.js';
import {wildSigns} from './wildsigns.js';
import {northSigns} from './northsigns.js';
import {wildNorth} from './wildnorth.js';
import {wildSouth} from './wildsouth.js';
import {highlands} from './northscots.js';
import {northern,WILD} from './northern.js';
import {current} from './track.js';
export function coastalWorld(root){
 const {stops}=northern[current];
 (current===WILD?wildSigns:northSigns)(root,stops);
 const moves=(current===WILD?[wildNorth,wildSouth]:[highlands]).map(fn=>fn(root,stops));
 moves.unshift(northLand(root,northern[current]),heath(root,northern[current]));
 return {sky:current===WILD?atlanticSky:undefined,update(t,q){for(const step of moves)step?.(t,q)}}
}
