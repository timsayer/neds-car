// Give the offline baker the exact road, quays and landmark envelopes in play.
import {chooseTrack,length,frame} from '../docs/track.js';
import {cityWorld} from '../docs/cityworld.js';
import {capitals} from '../docs/capitals.js';
import {group} from '../docs/render.js';
chooseTrack(29);
const {reserved,sights,water}=cityWorld(group(null),true);
const path=[];
for(let s=0;s<length;s+=1.25){const p=frame(s).pos;path.push([p.x,p.z])}
console.log(JSON.stringify({path,scale:capitals[29].scale,reserved,sights,water}));
