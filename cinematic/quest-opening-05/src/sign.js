import * as T from 'three';
const PI=Math.PI
export function signArt(name,pony=false){
 const canvas=document.createElement('canvas'); canvas.width=1536; canvas.height=pony?320:352;
 const c=canvas.getContext('2d'),h=canvas.height;
 const bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#24443b');bg.addColorStop(.53,'#142e29');bg.addColorStop(1,'#0b211d');
 c.fillStyle=bg;c.fillRect(0,0,1536,h);c.strokeStyle='#dfa85e';c.lineWidth=10;c.strokeRect(12,12,1512,h-24);c.lineWidth=3;c.strokeRect(28,28,1480,h-56);
 c.fillStyle='#f2c479';for(let x of [47,1489])for(let y of [48,h-48]){c.beginPath();c.arc(x,y,8,0,PI*2);c.fill()}
 if(pony){
  c.save();c.translate(52,26);c.scale(1.045,1.045);
  c.fillStyle='#ffeecc';c.fill(new Path2D('M 167 71 Q 153 46 176 27 L 179 8 191 21 209 6 206 29 239 51 232 63 207 60 198 56 Q 191 80 208 106 L 240 112 257 153 247 160 226 127 201 128 229 151 221 182 209 179 211 157 178 144 Q 160 161 134 161 L 117 185 145 220 130 226 91 189 98 161 Q 87 181 54 197 L 40 227 26 227 36 185 79 149 Q 67 130 86 108 Q 65 97 47 122 Q 20 151 6 123 Q 24 139 42 105 Q 59 78 96 100 Q 143 110 167 71 Z'));
  c.fillStyle='#e0ad61';c.fill(new Path2D('M 169 25 Q 154 35 143 49 L 119 55 143 58 111 79 139 75 118 95 Q 158 82 160 55Z'));c.fillRect(205,37,5,6);c.restore()
 }
 c.textAlign='center';c.textBaseline='middle';c.font='bold '+(pony?130:185)+'px Georgia,serif';c.fillStyle='#fff0c9';c.shadowColor='#000';c.shadowBlur=7;c.shadowOffsetY=6;c.fillText(name,pony?903:768,h*.515,pony?1126:1340);
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 return new T.MeshBasicMaterial({map:tex,toneMapped:false});
}
