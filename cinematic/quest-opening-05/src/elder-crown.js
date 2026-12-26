// Elderwood V2. Grow the reviewed crown once, then instance its geometry
// at the head pivot of each rig. All dimensions here are in bind space.
import * as T from 'three'
let geo,material
export function elderCrown(){
 if(!geo){
  const {sin,cos,min,max,abs,PI}=Math
  const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]]
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
  const times=(v,s)=>[v[0]*s,v[1]*s,v[2]*s]
  const unit=v=>times(v,1/(Math.hypot(...v)||1))
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
  const clamp=T.MathUtils.clamp,faces=[],positions=[],normals=[],colors=[],bone=[]
  function vertex(p,n,col,k){
   positions.push(...p);normals.push(...n);colors.push(...col.map(x=>(x/255)**2.2))
   bone.push(k);return bone.length-1
  }
  let seed=91022;
  function rand(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
  const jitter=a=>(rand()*2-1)*a,mix=(a,b,r)=>add(times(a,1-r),times(b,r)),tint=(c,s)=>c.map(t=>clamp(t*s,0,255)),wind=[];
  function oak(rows,num,knots=1,id=2,hue=[115,104,94],sway=0){
   let old,frame,phase=rand()*6.28,traces=Array.from({length:num},()=>jitter(.155));
   for(let i=0;i<rows.length;i++){
    let p=rows[i].slice(0,3),rr=rows[i][3],d=unit(sub(rows[min(rows.length-1,i+1)].slice(0,3),rows[max(i-1,0)])),u=frame?unit(sub(frame,times(d,frame.reduce((a,x,l)=>a+x*d[l],0)))):unit(cross(d,abs(d[2])>.9?[0,1,0]:[0,0,1])),v=cross(u,d),row=[];
    frame=u;
    for(let j=0;j<num;j++){
     let a=2*PI*j/num+.097*i,s=phase+5*a-.31*i,flute=sin(s)*.115+sin(a*3+.51*i)*.11+traces[j],r=rr*(1+knots*(flute+jitter(.048))),n=add(times(u,cos(a)),times(v,sin(a))),m=a-knots*.36*cos(s);
     let N=unit(add(add(times(u,cos(m)),times(v,sin(m))),times(d,jitter(.2))));
     let f=vertex(add(p,times(n,r)),N,tint(hue,(1+knots*flute*.88+jitter(.08))*(i===0?.83:1)),id);row.push(f);wind[f]=sway*i/(rows.length-1)
    }
    if(old)for(let j=0;j<num;j++){let k=(j+1)%num;faces.push(old[j],row[j],row[k],old[j],row[k],old[k])}
    old=row
   }
  }
  function bough(pts,n=14){
   let rows=[];
   for(let j=0;j<pts.length-1;j++){
    let a=pts[j],b=pts[j+1],l=pts[max(0,j-1)],h=pts[min(j+2,pts.length-1)];
    for(let i=0;i<4;i++){
     let t=i*.25;
     rows.push(a.map((v,k)=>v+(b[k]-v)*t*t*(3-2*t)+.5*t*(1-t)*((b[k]-l[k])*(1-t)-(h[k]-v)*t)+(i?jitter(.0016):0)*(k===3?.45:1)))
    }
   }
   rows.push(pts[pts.length-1]);oak(rows,n);
   for(let j=0;j<3;j++){
    let ridge=[],a=rand()*6.28;
    for(let i=2;i<rows.length-2;i++){
     let r=rows[i][3],p=rows[i].slice(0,3),d=unit(sub(rows[i+1].slice(0,3),rows[i-1])),u=unit(cross(d,[0,0,1])),v=cross(d,u),s=a+i*.095;
     ridge.push([...add(p,times(add(times(u,cos(s)),times(v,sin(s))),r*.91)),r*(.065+.17*sin(PI*i/rows.length))])
    }
    oak(ridge,5,.65,2,[109,98,88])
   }
  }
  const forks=[
  [[-.175,.821,-.041,.013],[-.211,.852,-.05,.016],[-.218,.888,-.048,.014],[-.24,.911,-.061,.012],[-.248,.943,-.077,.008],[-.289,.963,-.073,.004],[-.303,.99,-.061,.0005]],
  [[-.202,.846,-.041,.008],[-.239,.859,-.045,.009],[-.28,.861,-.047,.008],[-.32,.881,-.021,.006],[-.347,.873,.006,.004],[-.38,.892,.023,.0006]],
  [[.108,.814,.046,.011],[.151,.837,.062,.014],[.183,.849,.069,.012],[.205,.868,.076,.01],[.212,.902,.068,.009],[.241,.934,.056,.007],[.247,.974,.04,.003],[.231,1.005,.032,.0005]],
  [[.169,.848,.071,.009],[.2,.852,.073,.009],[.239,.848,.067,.008],[.274,.864,.041,.007],[.31,.874,.045,.005],[.332,.897,.059,.003],[.361,.926,.067,.0006]],
  [[.031,.877,-.027,.021],[.019,.911,-.031,.026],[.025,.933,-.036,.025],[.015,.959,-.052,.02],[.032,.998,-.063,.015],[.023,1.031,-.082,.008],[.046,1.052,-.094,.005],[.066,1.085,-.092,.0007]],
  [[.022,.928,-.038,.016],[-.008,.952,-.063,.014],[-.048,.958,-.086,.011],[-.071,.987,-.083,.009],[-.112,1.002,-.062,.005],[-.127,1.043,-.069,.001]],
  [[.019,.958,-.05,.012],[.065,.973,-.088,.013],[.102,.972,-.114,.009],[.129,.993,-.141,.008],[.161,.99,-.14,.004],[.183,1.015,-.135,.001]],
  [[-.173,.823,-.045,.013],[-.187,.852,-.072,.012],[-.17,.891,-.106,.011],[-.18,.926,-.138,.008],[-.15,.946,-.151,.006],[-.15,.984,-.166,.001]],
  [[.051,.813,-.024,.015],[.074,.853,-.051,.012],[.109,.872,-.075,.009],[.138,.904,-.09,.006],[.172,.904,-.098,.004],[.188,.92,-.101,.001]]
  ];
  for(let path of forks)bough(path,path===forks[4]?20:13);
  let leafCount=0;
  const shades=[[100,95,68],[81,85,60],[130,115,81],[112,106,75],[87,88,68],[136,120,96],[102,104,78],[116,104,78]];
  function blade(p,dir,len,roll,col,w){
   let n=unit([jitter(.75),.4+rand(),jitter(.86)]),side=unit(cross(n,dir)),up=cross(dir,side),edge=add(times(side,cos(roll)),times(up,sin(roll))),normal=cross(dir,edge);
   let v0=bone.length,arch=jitter(.18),tip=.17+rand()*.2,start=0;
   for(let i=0;i<6;i++){
    let t=[0,.21,.45,.62,.81,1][i],b=add(add(p,times(dir,len*t)),[0,len*(arch*t-tip*t*t),0]),r=[0,.13,.214,.157,.196,0][i];
    for(let j of i===0||i===5?[0]:[-1,0,1]){
     let q=add(add(b,times(edge,j*len*r)),times(normal,-len*.052*abs(j))),k=vertex(q,unit(add(normal,add(times(edge,j*.39),times(dir,t*.42)))),tint(col,(.63+.48*t)*(j===0?1.19:.95)),2);wind[k]=w+t*.29
    }
    let z=bone.length-1;
    if(i===1)faces.push(v0,z-2,z-1,v0,z-1,z);
    else if(i===5)faces.push(z-3,z,z-2,z-2,z,z-1);
    else if(i>1)for(let a=z-2;a<z;a++)faces.push(a-3,a,a+1,a-3,a+1,a-2)
   }
   leafCount++
  }
  function spray(base,dir,length,level,shade){
   let row=[],p=base,d=dir;
   for(let i=0;i<=5;i++){
    row.push([...p,(level?.0034:.00145)*(1-i*.18)]);
    d=unit(add(d,[jitter(.32),jitter(.31)+.035,jitter(.28)]));p=add(p,times(d,length*.2))
   }
   oak(row,level?6:4,.58,2,[105,95,85],level?.12:.55);
   if(level){
    for(let j=2;j<=5;j++){
     let a=j*2.42+base[1]*19;let way=unit(add(times(d,.68),[cos(a),jitter(.65)+.18,sin(a)]));
     spray(row[j].slice(0,3),way,length*(.42+rand()*.52),0,shade)
    }
   }else if(rand()>.105){
    let c=tint(shades[shade],.8+rand()*.35),a0=rand()*6.28;
    for(let i=1;i<=6;i++){
     let a=a0+i*2.43,d2=unit(add(times(d,.6),[cos(a),jitter(.64)+.08,sin(a)]));
     blade(row[min(5,i)].slice(0,3),d2,.022+.019*rand(),jitter(.85),tint(rand()<.75?c:shades[Math.floor(rand()*8)],.86+rand()*.24),i*.105)
    }
   }
  }
  for(let f=0;f<forks.length;f++){
   let path=forks[f];
   for(let j=2;j<path.length;j++){
    let p=path[j].slice(0,3),a=f*4.17+j*2.43,d=unit(add(times(unit(sub(p,path[j-1])),.6),[cos(a),jitter(.56)+.4,sin(a)]));
    spray(p,d,.045+rand()*.052,1,Math.floor(rand()*8));
    if(j===path.length-1||j===3)spray(p,unit([-cos(a),.72+rand(),-sin(a)]),.039+rand()*.046,1,Math.floor(rand()*8))
   }
  }
  for(let f of [1,3,7,8]){
   let q=forks[f];
   for(let n=0;n<5;n++){
    let p=mix(q[2+n%2].slice(0,3),q[3+n%2].slice(0,3),rand()),r=[],len=.024+rand()**2*.085;
    for(let j=0;j<9;j++){r.push([...p,(.0018+jitter(.00055))*(1-.11*j)]);p=add(p,[.002*sin(j*.74+f)+jitter(.0012),-len/8,jitter(.0023)])}
    oak(r,4,1,2,[103,97,73],.7)
   }
  }
  geo=new T.BufferGeometry()
  for(const [name,array] of Object.entries({position:positions,normal:normals,color:colors}))
   geo.setAttribute(name,new T.Float32BufferAttribute(array,3))
  geo.setIndex(faces);geo.translate(.049,-.694,-.073)
  material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91})
 }
 return new T.Mesh(geo,material)
}
