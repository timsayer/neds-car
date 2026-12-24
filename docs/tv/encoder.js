// A worker avoids waiting for idle time on the game's render thread.
// The sender permits only one outstanding encode, regardless of frame rate.
let canvas,ctx;
self.onmessage=async({data:{bitmap,quality}})=>{
 try{
  if(!canvas||canvas.width!==bitmap.width||canvas.height!==bitmap.height){
   canvas=new OffscreenCanvas(bitmap.width,bitmap.height);
   ctx=canvas.getContext('bitmaprenderer')||canvas.getContext('2d',{alpha:false});
  }
  if(ctx.transferFromImageBitmap)ctx.transferFromImageBitmap(bitmap);
  else ctx.drawImage(bitmap,0,0);
  bitmap.close();
  const blob=await canvas.convertToBlob({type:'image/jpeg',quality});
  if(blob.type!=='image/jpeg')throw Error('No JPEG encoder');
  const bytes=await blob.arrayBuffer();
  self.postMessage(bytes,[bytes]);
 }catch{bitmap.close();self.postMessage(null)}
};
