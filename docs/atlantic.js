// Wild Atlantic Way only. Positions are in course metres. The gradient follows
// the route rather than the wall clock so two racers at a stop get the same sky.
// station, high sky, low sky, haze, cloud threshold, road moisture, sun slope, warmth
const light=[
 [0,0x354f75,0x819bb0,0xecc094,.483,.84,.19,.76],
 [1350,0x284e78,0x749bb6,0xf5d3a6,.51,.58,.24,.63],
 [2750,0x253d55,0x637e92,0xb6bfbf,.417,.91,.33,.15],
 [3800,0x2d587e,0x7dacc5,0xd3ddd8,.52,.52,.43,.28],
 [4600,0x314d65,0x618b9f,0xc0d3d9,.462,.42,.49,.12],
 [5670,0x1e527d,0x60a1bd,0xc6dce1,.56,.14,.56,.2],
 [6640,0x263e54,0x5d7482,0xaac0c3,.392,.98,.55,.09],
 [7980,0x375979,0x759eb5,0xcddadd,.503,.6,.51,.22],
 [8740,0x2b526f,0x79a0b7,0xd2deda,.484,.46,.44,.28],
 [9900,0x355774,0x7ea2b6,0xdccdba,.533,.22,.38,.38],
 [11000,0x2e4e6a,0x668aa2,0xbacacf,.425,.76,.35,.15],
 [12040,0x334f77,0x8ea7b8,0xebca9d,.49,.64,.26,.59],
 [13080,0x314868,0x8b9aab,0xe4c196,.461,.72,.23,.54],
 [14200,0x364664,0x988b8a,0xffbc86,.506,.46,.173,.84],
 [15494,0x323d61,0xaf7474,0xffb475,.533,.54,.106,.98]
];
export function atlanticSky(s){
 let i=1;while(i<light.length-1&&s>light[i][0])i++;
 const a=light[i-1],b=light[i],t=Math.min(1,Math.max(0,(s-a[0])/(b[0]-a[0]))),f=t*t*(3-2*t);
 const mix=(x,y)=>x+(y-x)*f;
 const sky=[1,2,3,3].map(j=>[16,8,0].map(k=>mix(a[j]>>k&255,b[j]>>k&255)));
 return {tour:true,sky,atlantic:[4,5,6,7].map(j=>mix(a[j],b[j]))}
}
const {sin,cos,min,max,abs,floor}=Math;
const sat=x=>min(1,max(0,x)),smooth=x=>sat(x)**2*(3-2*sat(x));
function hash(x,y){
 let h=Math.imul(x,73856093)^Math.imul(y,19349663);
 h=Math.imul(h^h>>>16,0x7feb352d);h=Math.imul(h^h>>>15,0x846ca68b);
 return ((h^h>>>16)>>>0)/4294967296
}
export function noise(x,z){
 const a=floor(x),b=floor(z),u=smooth(x-a),v=smooth(z-b);
 return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v
}
// Geometry outside the road ribbon. Short wavelengths break the silhouette
// without making the whole horizon into a row of equally tall peaks.
export function highlandsY(x,z,r,p,wet){
 const w=noise(.008*x,.008*z),m=noise(x*.021+41,z*.019),crag=noise(.047*x,.047*z);
 const field=noise(x*.004+8,z*.004+3);
 const inland=p.s>3150&&p.s<4500||p.s>5020&&p.s<7200||p.s>10700&&p.s<13100;
 const h=(inland?164:104)*Math.pow(.53*field+.47*w,1.67);
 const hill=(h+26*(m-.4)+10*(crag-.46))*smooth((r-35)/177);
 const bank=smooth((r-15)/48)*(4+17*(m-.44)+3*(crag-.5));
 const low=p.y-2.5;
 const land=low*(1-smooth((r-27)/97))+hill+bank;
 // Low islands and open ocean alternate. Keep the seaward sightline clear.
 const sea=-14+smooth((r-168)/125)*max(0,field*.54+.46*w-.49)*184+4*(m-.5);
 return land*(1-wet)+sea*wet
}
