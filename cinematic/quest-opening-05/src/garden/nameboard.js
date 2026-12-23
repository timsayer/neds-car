import * as T from 'three';

// The name is painted into the front plank of the gable window box.
// The flowers, joinery and lettering all inherit the window transform.
export function namedPlanter(e,windowFrame,sillY){
 const {group,box,rod,blob,oak,wood,brass,iron,mesh,leaf,ivory,pink,peach,pebble}=e;
 const g=group(windowFrame,0,sillY,0);
 const width=3.27;
 for(const k of [-1,1]){
  box(g,k*(width/2-.065),-.39,.46,.13,.81,.66,oak);
  box(g,k*1.13,-.58,.16,.155,.92,.16,oak);
  rod(g,[k*1.13,-.98,.19],[k*1.13,-.69,.62],.077,wood,6);
  for(const y of [-.215,-.57])blob(g,k*1.5,y,.832,.032,.032,.02,brass)
 }
 box(g,0,-.69,.46,width-.12,.15,.59,oak);
 box(g,0,-.39,.73,width,.65,.15,oak);
 box(g,0,-.046,.73,width+.066,.09,.21,wood);
 box(g,0,-.737,.73,width+.024,.083,.18,wood);
 box(g,0,-.095,.414,width-.18,.12,.55,iron);
 // Fill out the two corners without changing the random stream for the meadow.
 for(const s of [-1,1])for(let j=0;j<8;j++){
  const x=s*(.82+j*.095),y=.03+.069*Math.sin(j*1.51),z=.47+.117*Math.cos(j*2.7);
  blob(g,x,y,z,.195,.136,.188,leaf,pebble);
  blob(g,x,y+.089,z+.058,.069,.078,.076,[ivory,peach,pink][j%3],pebble)
 }
 const c=document.createElement('canvas');c.width=1024;c.height=208;
 const ctx=c.getContext('2d');
 const grain=ctx.createLinearGradient(0,0,0,c.height);
 grain.addColorStop(0,'#381e13');grain.addColorStop(.25,'#70401f');grain.addColorStop(.76,'#63321c');grain.addColorStop(1,'#401f0f');
 ctx.fillStyle=grain;ctx.fillRect(0,0,1024,208);
 for(let j=0;j<108;j++){
  const y=j*2;
  ctx.strokeStyle=j%3?'#2e110c46':'#febb7040';ctx.lineWidth=1+(j%4)*.64;
  ctx.beginPath();ctx.moveTo(0,y);
  ctx.bezierCurveTo(410,y+12*Math.sin(j*.2),558,y+22*Math.cos(j*.13),1024,y-5);ctx.stroke()
 }
 ctx.textAlign='center';
 ctx.font='bold 153px Georgia,serif';
 const name='Tom Bombadil';
 // A narrow cut shadow, warm paint and a rubbed lower edge.
 for(const [colour,y] of [['#bc7846',166],['#281008',157],['#f8dfae',161]]){
  ctx.fillStyle=colour;ctx.fillText(name,512,y,895)
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const material=new T.MeshStandardMaterial({map,roughness:.96,emissiveMap:map,emissive:0x4c3623});
 mesh(new T.PlaneGeometry(width-.017,.627),material,new T.Vector3(0,-.39,.813),g);
 // Retain the lettering bounds for the view tests before static batching.
 e.nameCorners=[-1.43,1.43].flatMap(x=>[-.57,-.215].map(y=>g.localToWorld(new T.Vector3(x,y,.813))))
}
