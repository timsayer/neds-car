// The physical checkpoint stays at the centre of a landmark. Show the
// town name from the entry sign, including on the bridge and mine approach.
export function townEntry(id,p){
 if(id===16){
  if(p.name==='Bristol')return p.s-137;
  if(p.name==='Exeter'||p.name==='Taunton')return p.s-108
 }
 if(id===22&&p.name==='Kimberley')return p.s-366;
 if(id===13&&p.name==='St Louis')return p.s-105;
 if(p.fuel)return p.s-12;
 return p.s
}
