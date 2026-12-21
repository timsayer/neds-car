// Draw from the exact route used by the simulation. No detached illustration coordinates.
import {starts,finish,frame,crossings,names,gates} from '../../../docs/phase2/route.js'
import {writeFileSync} from 'node:fs'
const marks=[[70,385,498,581],[788,878],[1185,1308],[1520,1656],[1950,2105],[2315,2442,2516],[2815],[3106],[3600],[3890,3950,4110,4288]]
const notes=['Cart · dwelling · kite · stage','Board · land','Root rescue · arch','Cottage · gate','Rescue · stone passage','Arch · shelter · arch','Camp terrace','Three stone figures','Shallow crossing','Falls · gallery · court · gallery']
const px=x=>x.toFixed(1)
let out='<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="1750" viewBox="0 0 1120 1750"><rect width="1120" height="1750" fill="#0e2631"/><g font-family="Arial,sans-serif" fill="#e8f9fa">'
const label=(x,y,size,msg,col='#e8f9fa')=>out+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+col+'">'+msg+'</text>'
const line=(d,c,w)=>out+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const dot=(x,y,r,c)=>out+='<circle cx="'+px(x)+'" cy="'+px(y)+'" r="'+r+'" fill="'+c+'"/>'
label(36,47,29,'The Valley Run   /   Batch 1   •   4,386 m')
label(36,79,16,'Plan and road height by chapter. Each plan is fitted to its panel. Heights run from 0 to 11 m.')
for(const [i,[c,k]] of [['#56dbad','Entry'],['#ed8f79','Exit'],['#ffda7c','Story location'],['#a8a9ff','Crossing'],['#88b1c5','Gate']].entries()){
 dot(44+i*194,109,5,c);label(57+i*194,115,16,k)
}
for(let i=0;i<10;i++){
 const x=27+(i%2)*543,y=136+Math.floor(i/2)*317,a=starts[i],b=starts[i+1]??finish
 out+='<rect rx="15" x="'+x+'" y="'+y+'" width="522" height="299" fill="#183944"/>'
 label(x+20,y+32,20,String(i+1).padStart(2,'0')+'    '+names[i])
 label(x+357,y+32,15,a+' – '+b+' m','#b5d3df')
 label(x+20,y+58,15,notes[i],'#ffda7c')
 const samples=Array.from({length:b-a+1},(_,j)=>frame(a+j))
 const xx=samples.map(p=>p.x),zz=samples.map(p=>p.z)
 const w=Math.max(...xx)-Math.min(...xx),h=Math.max(...zz)-Math.min(...zz),scale=Math.min(460/w,125/h)
 const plan=p=>[x+260+(p.x-Math.min(...xx)-w/2)*scale,y+139+(p.z-Math.min(...zz)-h/2)*scale]
 const elev=s=>[x+21+479*(s-a)/(b-a),y+271-3.5*frame(s).y]
 const path=(v,c,n)=>line('M'+v.filter((_,i)=>i%6===0||i===v.length-1).map(q=>q.map(px).join(',')).join(' '),c,n)
 const plot=s=>plan(frame(s))
 path(samples.map(plan),'#7ecdd9',5)
 path([elev(a),elev(b)].map(([u])=>[u,y+271]),'#456674',1)
 path(samples.map((_,j)=>elev(a+j)),'#7ecdd9',3)
 for(const g of gates)if(g>=a&&g<=b)dot(...elev(g),2.7,'#88b1c5')
 for(const [p,q] of crossings)if(p>=a&&q<=b){dot(...plot(p),7,'#a8a9ff');for(const s of [p,q])dot(...elev(s),5,'#a8a9ff')}
 for(const m of marks[i]){dot(...plot(m),4.5,'#ffda7c');dot(...elev(m),4,'#ffda7c')}
 for(const [s,c] of [[a,'#56dbad'],[b,'#ed8f79']]){dot(...plot(s),6,c);dot(...elev(s),5,c)}
}
writeFileSync(new URL('route.svg',import.meta.url),out+'</g></svg>')
