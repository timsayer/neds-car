// Oak-only asset adapter for the prototype; original EZ-Tree MIT geometry code unchanged.
import * as THREE from 'three';
import ao from './assets/bark/oak_ao_1k.jpg';
import color from './assets/bark/oak_color_1k.jpg';
import normal from './assets/bark/oak_normal_1k.jpg';
import roughness from './assets/bark/oak_roughness_1k.jpg';
import leaves from './assets/leaves/oak_color.png';
const loader=new THREE.TextureLoader();
function load(url,srgb=true){const t=loader.load(url);t.premultiplyAlpha=true;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t}
const textures={ao:load(ao,false),color:load(color),normal:load(normal,false),roughness:load(roughness,false)};
const leaf=load(leaves);
export function getBarkTexture(type,fileType,scale={x:1,y:1}){const t=textures[fileType];t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(scale.x,1/scale.y);return t}
export function getLeafTexture(){return leaf}
