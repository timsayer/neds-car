// Render both Garage pickers from the same 3D meshes used on track.
// Start the static server on port 8080 and run this from the project root.
const {chromium}=require('playwright');
const {writeFileSync}=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 try{
  const page=await browser.newPage();
  await page.goto('http://127.0.0.1:8080/credits.html');
  const atlases=await page.evaluate(async()=>{
   const {group,renderer,T,quad,batch}=await import('/render.js');
   const {portrait}=await import('/drivers.js');
   const {makeKart}=await import('/kart.js');
   const {standard,features}=await import('/courses.js');
   const c=document.createElement('canvas'),draw=renderer(c);

   // Fit the visible meshes, allowing for a circular mask on the portraits.
   // Wheel shadows can bleed past this crop, even on the low racing cars.
   function frame(scene,eye,round){
    scene.updateMatrixWorld();eye.updateMatrixWorld();
    const bounds=new T.Box3(),point=new T.Vector3();
    function project(visit){
     scene.traverseVisible(obj=>{
      if(!obj.data?.idx.length)return;
      const v=obj.data.v;
      for(let k=0;k<v.length;k+=11){
       visit(point.fromArray(v,k).applyMatrix4(obj.matrixWorld).project(eye))
      }
     })
    }
    project(p=>bounds.expandByPoint(p));
    if(bounds.isEmpty())throw Error('Missing garage model');
    const size=bounds.getSize(new T.Vector3()),centre=bounds.getCenter(new T.Vector3());
    let span=Math.max(size.x,size.y)/1.78;
    if(round)project(p=>{span=Math.max(span,Math.hypot(p.x-centre.x,p.y-centre.y)/.955)});
    const a=eye.aspect;
    eye.setViewOffset(a,1,(1+centre.x-span)*a/2,(1-centre.y-span)/2,a*span,span)
   }

   // Studio sweep behind the meshes. Build in screen space so the highlight
   // stays at the same height behind the bike, balloons and low spoilers.
   function studio(scene,eye,stops){
    const p=(x,y)=>new T.Vector3(x,y,.996).unproject(eye).toArray();
    const bg=group(scene);
    for(let i=1;i<stops.length;i++){
     const [a,r]=stops[i-1],[b,s]=stops[i];
     quad(bg,[r,r,s,s],p(-1,a),p(1,a),p(1,b),p(-1,b))
    }
    batch(bg)
   }
   function paint(width,height,columns,count,quality,setup){
    const out=document.createElement('canvas');
    out.width=width*columns;out.height=height*Math.ceil(count/columns);
    const g=out.getContext('2d');
    g.imageSmoothingQuality='high';
    draw.resize(width*3,height*3);
    for(let i=0;i<count;i++){
     const scene=group(),eye=new T.PerspectiveCamera(33,width/height,.05,30);
     setup(i,scene,eye);
     draw.draw(scene,eye,{backdrop:{tour:true}});
     g.drawImage(c,width*(i%columns),height*Math.floor(i/columns),width,height)
    }
    return out.toDataURL('image/webp',quality).split(',')[1]
   }
   const drivers=paint(108,108,5,features[0].length-1,.91,(i,scene,eye)=>{
    const avatar=portrait(scene,[i,...standard.slice(1)],false);
    const focus=i===2?2.1:i===6?1.79:i>=14?1.637:1.56;
    eye.position.set(-.67,focus+.13,-(i===6?3.09:i===2?2.89:2.71));eye.lookAt(0,focus,0);
    avatar.update(0,0,1.28,true,true);
    if(i===2)eye.updateMatrixWorld(); // Gigi's neck extends below the portrait.
    else frame(scene,eye,true);
    const [top,mid,low]=[
     [0x2380ff,0x8bd7ff,0xecffff],[0x8f5aa6,0xffd28b,0xfff1da],
     [0x087ba5,0x47e9ed,0xbffbff],[0x874ef4,0xffa5dc,0xffecd9],[0x1758b8,0x76b1ff,0xe2eaff]
    ][i%5];
    studio(scene,eye,[[1,top],[.12,mid],[-1,low]])
   });
   const vehicles=paint(280,160,2,features[1].length-1,.90,(i,scene,eye)=>{
    // Finish and elevation are chosen for each silhouette.
    const [colour,stripe,rim,tyre,wing,pitch]=[
     [0,0,0,0,0,.313],[1,3,2,2,0,.315],[5,1,0,0,1,.313],[3,4,3,1,2,.195],[0,3,0,2,2,.218],
     [4,2,3,0,0,.19],[2,0,0,1,2,.221],[7,3,2,1,2,.19],[0,0,1,0,0,.281],[1,0,1,0,1,.338]
    ][i];
    const kart=makeKart(scene,[7,i,colour,stripe,1,rim,tyre,wing,0,0,3,(i+8)%10]);
    kart.animate(0,0,0,.4,true,true);
    kart.wheelObj.visible=false;
    eye.position.set(.8,pitch,i===5?-.46:-.64).setLength(6.7);
    eye.position.y+=.98;eye.lookAt(0,.98,0);
    frame(scene,eye,false);
    studio(scene,eye,[[1,0x589cea],[.36,0xafe1ff],[0,0xdaefff],[-.71,0xadceee],[-1,0x94b7e6]])
   });
   return {drivers,vehicles}
  });
  for(const [name,atlas] of Object.entries(atlases))writeFileSync('docs/'+name+'.webp',Buffer.from(atlas,'base64'))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
