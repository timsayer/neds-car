// Contiguous cross-sections of Middle-earth: the road is a carved ledge,
// valley bottom, city street, forest trail or causeway, not a flat ribbon
// with scenery set beside it. The same height function places the models.
import {clamp} from './render.js';
export const DIST=[7.28,8.7,11.5,15,21,29,41,57,78,105,143,190];
const grassy=[0,-.09,-.24,-.5,-.85,-1.4,-2.3,-3.4,-3.7,3,9,16];
const woods=[0,.10,.38,.9,1.7,2.7,4.8,9,12,18,24,32];
const valley=[0,-.28,-.9,-2.7,-5.9,-9,-13,-18,-13,4,36,48];
const water=[0,-.45,-1.9,-2.7,-3.3,-3.7,-4.3,-4.9,-5.3,-6,-7,-8];
const mine=[0,-.2,-.9,-2,-3,-3,-3,-3,-4,-4,-4,-4];
const rockWall=[0,.18,.9,3.2,9,20,35,49,52,58,68,77];
const sheer=[0,-.25,-1.4,-5.8,-13,-21,-31,-41,-48,-32,-12,29];
const snowWall=[0,.22,1.4,5.8,16,29,43,61,72,80,98,112];
const snowDrop=[0,-.35,-2.4,-7,-15,-23,-35,-49,-55,-40,-10,32];
const volcano=[0,.05,.35,2.3,9,16,29,46,57,62,75,90];
const darkGully=[0,-.32,-2.1,-5.4,-10,-14,-20,-26,-21,-9,25,47];
const city=[0,.02,.14,.24,.36,.45,.6,1.1,2,4,10,16];
const ruins=[0,-.10,.32,.7,1.4,3,6,11,14,20,32,45];
const rohanHill=[0,.02,.18,.8,2.5,6,12,22,35,43,51,60];
const marsh=[0,-.18,-.7,-1.1,-1.4,-1.65,-1.8,-2.1,-2.3,-2.4,-2.3,-2.5];
const profiles={
 hobbiton:[grassy,grassy],home:[grassy,grassy],
 ferry:[water,water],ford:[water,water],argonath:[water,water],havens:[water,city],
 oldforest:[woods,woods],bombadil:[woods,grassy],trolls:[rockWall,woods],fangorn:[woods,woods],lorien:[woods,woods],
 barrows:[ruins,ruins],weathertop:[sheer,rockWall],amonhen:[valley,rockWall],emyn:[rockWall,sheer],
 bree:[city,city],scouring:[city,city],edoras:[grassy,rohanHill],helmsdeep:[city,rockWall],
 rivendell:[valley,rockWall],returnvalley:[valley,rockWall],caradhras:[snowDrop,snowWall],
 westgate:[water,rockWall],moria:[mine,mine],balrog:[sheer,sheer],dead:[mine,mine],
 isengard:[water,city],marsh:[marsh,marsh],blackgate:[rockWall,rockWall],
 ithilien:[valley,woods],minas:[city,city],coronation:[city,city],osgiliath:[water,water],
 pelennor:[grassy,grassy],morgul:[rockWall,darkGully],shelob:[rockWall,sheer],
 baraddur:[darkGully,volcano],doom:[darkGully,volcano],eagles:[darkGully,sheer]
};
const amplitude={forest:4.8,goldwood:4.1,shire:5.5,river:.45,elven:5.5,snow:8.5,mine:.45,barrow:6.0,ash:8.0,doom:7.0,city:.6,bree:.5,marsh:.3,battle:2.5,plains:4.5};
function rawHeight(ch,s,x){
 const d=Math.abs(x);if(d<=7.28)return 0;
 const p=(profiles[ch.key]??[grassy,grassy])[x>0?1:0];
 const i=Math.max(0,Math.min(DIST.length-2,DIST.findLastIndex(v=>v<=d)));
 const u=clamp((d-DIST[i])/(DIST[i+1]-DIST[i]));
 const baseline=p[i]+(p[i+1]-p[i])*u;
 const a=amplitude[ch.realm]??2;
 // Fine undulations near the track, large sculpted folds at the skyline.
 const envelope=clamp((d-10)/36);
 const phase=s*.026+(x>0?1.8:0);
 const wave=(Math.sin(phase+d*.045)*.58+Math.sin(s*.079-x*.077)*.24+Math.sin(s*.012+x*.038)*.44);
 return baseline+wave*a*envelope;
}
// The terrain is blended through chapter boundaries. No sudden cliffs
// between adjacent biomes and no discontinuity in the ground under a model.
export function terrainHeight(ch,s,x){
 const h=rawHeight(ch,s,x);
 if(ch.before&&s-ch.s<28){
  const u=clamp((s-ch.s)/28),w=.5*(1-u*u*(3-2*u));
  return h*(1-w)+rawHeight(ch.before,s,x)*w
 }
 if(ch.after&&ch.end-s<28){
  const u=clamp((ch.end-s)/28),w=.5*(1-u*u*(3-2*u));
  return h*(1-w)+rawHeight(ch.after,s,x)*w
 }
 return h
}
export function terrainColour(ch,s,x,land,hill){
 const d=Math.abs(x),snow=ch.realm==='snow',hot=ch.realm==='ash'||ch.realm==='doom';
 const h=terrainHeight(ch,s,x);
 if(d<12)return land;
 let tint=hill;
 if(snow)tint=h>32?0xdbe6e7:h>8?0x8997a4:0xa7b7bb;
 else if(hot)tint=h>30?0x514048:h>3?0x55434a:0x473039;
 else if(ch.key==='caradhras'||ch.key==='emyn'||ch.key==='weathertop'||ch.key==='trolls'||ch.key==='shelob'||ch.key==='westgate')tint=h>4?0x7c807d:land;
 else if(ch.realm==='forest')tint=d>42?0x294b38:0x405a38;
 else if(ch.realm==='goldwood')tint=d>40?0x7b783b:0x898f43;
 else if(ch.realm==='elven')tint=h>4?0x687f81:0x4e795d;
 else if(ch.realm==='river'||ch.realm==='marsh')tint=ch.realm==='marsh'?0x466b62:0x417f8f;
 const shade=.91+.09*Math.sin(s*.039+d*.14)+.05*Math.cos(s*.073-d*.22);
 return (Math.min(255,Math.round((tint>>16)*shade))<<16)|(Math.min(255,Math.round((tint>>8&255)*shade))<<8)|Math.min(255,Math.round((tint&255)*shade))
}
