// The physical checkpoint stays at the centre of a landmark. Show the
// town name from the entry sign, including on the bridge and mine approach.
export function townEntry(id,p){
 if(id===40&&p.name==='Homer Tunnel')return p.s-106;
 if(id===16){
  if(p.name==='Bristol')return p.s-137;
  if(p.name==='Exeter'||p.name==='Taunton')return p.s-108
 }
 if(id===22&&p.name==='Kimberley')return p.s-366;
 if((id===18||id===22)&&p.s>25&&p.name!=="Xi'an"&&p.name!=='Cairo')return p.s-106;
 if((id===29||id===30||id===31||id>=36&&id<=38)&&p.s>1&&p.name!=='Finish line')return p.s-41;
 if(id===13&&p.name==='St Louis')return p.s-105;
 if(p.fuel)return p.s-12;
 return p.s
}
