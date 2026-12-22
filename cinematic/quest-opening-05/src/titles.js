import {markers} from './markers.js'
import {ease,clamp,stages} from './route.js'
// The first title shares the countdown. The three chapter gates use race
// distance for the perspective move, so they pause and resume with the car.
const chapters=[
 [1,'I','The Fellowship of the Ring',61],
 [18,'II','The Two Towers',78],
 [23,'','Frodo & Sam',51],
 [26,'III','The Return of the King',79]
]
export function titleSequence(){
 const panel=document.createElement('div'),tag=document.createElement('div'),title=document.createElement('strong')
 panel.id='film-title'
 panel.setAttribute('role','status')
 panel.append(tag,title);document.body.append(panel)
 const captionAt=markers()
 let last=''
 return function(s,id,countdown,active,reduced){
  const g=stages[id-1]
  captionAt(id,(s-g.start)/g.len,active&&countdown<=0)
  panel.hidden=true
  if(!active)return
  const chapter=chapters.find(e=>e[0]===id)
  if(!chapter)return
  const opening=id===1&&countdown>0
  if(countdown>0&&!opening)return
  const d=s-stages[id-1].start,far=chapter[3]
  const t=opening?1-countdown/3:clamp(d/far)
  if(t>=1)return
  const caption=opening?'The Lord of the Rings':chapter[2]
  if(caption!==last){
   title.textContent=caption
   tag.textContent=opening?'Ned’s Car':id===23?'The Dead Marshes':'Book '+chapter[1]
   panel.classList.toggle('prologue',opening)
   last=caption
  }
  panel.hidden=false
  const zoom=opening?.91+.107*t:.56/(1-.816*t)
  const lift=opening?0:-Math.max(0,zoom-1.01)*13
  panel.style.opacity=opening?ease(1,.79,t):ease(.043,.295,t)*ease(.982,.729,t)
  panel.style.transform='translate(-50%,-50%) translateY('+(reduced?0:lift)+'vh) scale('+(reduced?1:zoom)+')'
 }
}
