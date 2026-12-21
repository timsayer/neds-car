"""Bind the Bellwick prototype to Batch 1 without editing Phase 1 or the live game.
Run from the project root. Generated modules in docs/phase2 are local build outputs.
"""
from pathlib import Path
# This temporary adapter selects sections of Bellwick's scene modules.
# Fail visibly on upstream source changes until those sections have been reviewed.
from hashlib import sha256
for source,expected in {
    'docs/phase1/race.js':'5281f63fb38cbd2b9fe7554db05afbcf3d7750ef779810538db3ee6bda90f5c3',
    'docs/phase1/garden.js':'47a7528c61439f625d67a20d78a342e7da9ba3c09c69cbde659aa5b66e4bc88e',
    'docs/phase1/route.js':'1519d76282fbfbe3bb739f8eee7977eb34afb1290fd21cba8153542230b3ba86',
    'docs/phase1/kit.js':'f2603cb8c0d3e6124f9bb34cf50c4e9abf2b02171d43f40e0636e63c3378aebe',
    'docs/phase1/riders.js':'b29b2bd12cf86dfe37996fb32a17fb7dc16ca4de8626ea84e8d6f63292989746',
    'docs/phase1/world.js':'126e74f05a793b5745503f7faa109a9160fc897ec257c9c1ff21afdde043c484',
    'docs/phase1/water.js':'1f4104f6fd266efaf220820945e25837b5ce55df9868e43bf9e2c41508261cee',
    'docs/phase1/wildlife.js':'503b904ae813927c2b5c51b5f05ec408773ea4fa358a1459f254d4051b54a8e3',
    'docs/phase1/sound.js':'2377caa6febdcb44c7e2249cb0f32e1925864cbd6dfd269e6617b3417b3a2bb3',
    'docs/phase1/run.js':'254a243138eeec31bdd72e97510aa0bddd7b1e8d91e417660dc7270eed0426ae',
    'docs/phase1/index.html':'db1d81fde46bd3465a31767173e8a3199ffb17b51e52467dc6e25bc2dc889e17',
    'docs/courses.js':'5922a320c20a03c242e76328b2a5f58efa1e2ea89a6fcdef676d424a7470acef',
    'docs/render.js':'153573dd640b96dd817ef247239e35d90af81bbfdc7a955323a6a95767f3e679',
    'docs/drivers.js':'6e63a2c60a36ed0c9b0b29b0e188bf5c9eb7c192f06ea05e5ec9771623394303',
    'docs/kart.js':'d31993138852f3285c475a36723a6b8bd371b9369749271d9cfeca3f1982751f',
    'docs/heritage.js':'0b614d201d97560650e493d3fcd83a9a6531140c085161522a643d7bb69c6ba3',
    'docs/fleet.js':'a8c39c709adf43b1488e8325722decb653c4cf031fc33fc6dbd3e6859457add6',
    'docs/rescue.js':'de6b7b2e73b18fba165659b6f65ed083e64f5480415be44cafc3ee868695008a',
    'design/lotr/clearance.test.mjs':'528fb4d4f7b3c4aef9ac4d543b1d1b4ad1b591899a6a27eed33c4aeede0b331f',
}.items():
    if sha256(Path(source).read_bytes()).hexdigest()!=expected:
        raise RuntimeError('Review the Phase 1 adapter for changes in '+source)
P=Path('docs/phase1')
B=Path('docs/phase2')
def read(name): return (P/name).read_text()
def out(name,code): (B/name).write_text(code)
def excerpt(name,a,b=None): return ''.join(read(name).splitlines(True)[a-1:b])
def replace(text,pairs):
    for old,new in pairs:
        if old not in text: raise ValueError(f'Phase 1 binding changed: {old!r}')
        text=text.replace(old,new)
    return text

out('kit.js',read('kit.js'))
out('performer.js',(excerpt('garden.js',1,6)+excerpt('garden.js',73,113)).replace('function performer','export function performer'))
out('riders.js',(excerpt('riders.js',1,173)).replace('function cavalry','export function cavalry'))
out('route.js',"""// Course data only. Frame sampling and progression come from Phase 1.
export const finish=4386, layout='phase2-b1-survey-01',rocks=[],raft=()=>0,ferry=s=>ease(783,794,s)*ease(883,872,s),gap=10000,air=()=>0;
export const starts=[0,612,952,1360,1768,2176,2618,2958,3264,3774];
export const names=['Birthday field','River landing','Old Forest','Brook garden','Barrow-downs','Inn courtyard','Watch hill','Stone trio','Flood ford','Valley council'];
"""+excerpt('route.js',4,5)+"""
export const bends=[[168,38,270],[465,-160,32],[637,-152,22],[721,152,22],
 [972,54,80],[1100,-52,180],[1480,-38,270],[1888,38,270],[2179,-64,90],[2340,48,180],
 [2718,-34,270],[2960,-48,60],[3040,95,36],[3140,-95,36],[3288,-165,24],[3380,165,24],
 [4040,50,270]];
export const crossings=bends.filter(([a,r,d])=>d===270).map(([s,r],i)=>
 [s-Math.abs(r),s+Math.abs(r)*(1+1.5*Math.PI),['House','Garden','Mound','Summit','Court'][i]]);
export const gates=[...new Set([...starts,finish,...crossings.flatMap(([a,b])=>[a,b]),
 ...bends.flatMap(([a,r,d])=>Array.from({length:5},(_,i)=>a+Math.abs(r)*d*Math.PI*i/720)),
 360,412,788,878,2084,2126,2315,2516,3574,3626,3925,3957,4282,4302])].sort((a,b)=>a-b);
function height(s){
 const rise=(a,b,c,d)=>ease(a,b,s)-ease(c,d,s);
 return 11*(rise(20,110,179,305)+rise(1588,1680,1720,1808)+rise(1768,1830,1910,2010)
 +rise(2810,2896,2926,3016)+rise(4188,4300,4345,4435))
 +5*rise(3660,3774,3774,3860)+4*rise(550,645,670,775)+6*rise(3160,3264,3270,3400);
}
"""+read('route.js')[read('route.js').index('export function frame'):])
out('race.js',replace(read('race.js'),[('water=c.s>975&&c.s<1290','water=raft(c.s)>0')]))

# Select only the vehicle assets needed for the two local drivers.
def game(name,first=1,last=None):
    return ''.join((P.parent/name).read_text().splitlines(True)[first-1:last])
out('courses.js',game('courses.js',62,72))
out('render.js',game('render.js',3,66).replace("'./three.js'","'../three.js'").replace("'./round.js'","'../round.js'"))
out('drivers.js',game('drivers.js',2,7)+game('drivers.js',12))
out('kart.js',game('kart.js',1,6)+"const peak=null,lakeGap=0;\n"+game('kart.js',9))
for asset in ('rescue','fleet','heritage'):
    out(asset+'.js',game(asset+'.js'))

# Bind the ford at 3600 and falls at 3890. The raft course belongs to Batch 2.
def water(a,b=None): return excerpt('water.js',a,b)
fx=water(1,133)+water(182,196)+water(201,209)+water(211,226)+water(245,262)+water(269)
fx=replace(fx,[
 ('const stone=i=>({value:new T.Vector3(rocks[i].s, rocks[i].x, rocks[i].r)})','const stone=()=>({value:new T.Vector3()})'),
 ('frame,rocks,raft','frame,rocks,ferry as raft'),
 ('car.s<1160','car.s<833'),('wet?704:1030','wet?3574:789'),
 ('p.z-=froth*froth*2.;','p.y-=froth*2.1;'),
 ('river.visible=s>783&&s<1375','river.visible=s>525&&s<995'),
 ('stream(ford,116',"""// Phase 1 individual platform above continuous river. No competitive current here.
  stream(river,50,16,(a,b)=>{
    const x=150*a-75,z=90*b-45;
    return [frame(833+z,x,.045),x,z]
  },'POOL',fx)
  stream(ford,116"""),
 ('frame(730+z','frame(3600+z'),('s=870+26','s=3877+26'),
 ('s-883','s-3890'),('883+', '3890+'),('valley,684,772','valley,3554,3642'),
 ('u=705+', 'u=3575+'),('[703,757]','[3573,3627]'),('[691,769]','[3561,3639]'),
 ('s>628&&s<940','s>3650&&s<3990'),('s>450&&s<810','s>3320&&s<3680'),
 ('for(let d=22;d<65;d+=13)','for(let d=36;d<80;d+=13)'),
 ('ease(561,707,s)','ease(3460,3589,s)'),('ease(526,586,s)','ease(3396,3456,s)'),
 ('ease(704,724,s)','ease(3577,3597,s)'),('702,707,car.s','3572,3577,car.s'),('762,756,car.s','3632,3626,car.s'),
])
out('water.js',fx)
out('riders.js',(B/'riders.js').read_text()+replace(excerpt('riders.js',174,192)+excerpt('riders.js',209,210),[
 ('anchor(scene,735), field=anchor(scene,1760)','anchor(scene,3597)'),
 ('561,707,s','590,719,s'),('s<701','s<723'),('ease(680,721,s)','ease(703,726,s)'),
 ('2.46,time','3.15,time'),('1.5+.6','2.6+.6'),('i*1.25','i*1.45'),('wave+3','wave+4'),
 (', charge=cavalry(field,12,false)',''),('return ({s,time,low})=>{','return ({s:station,time,low})=>{\n    const s=station-2870')]))
out('kite.js',replace(excerpt('wildlife.js',1,99),[
 ('function firekite','export function firekite'),('anchor(scene,840)','anchor(scene,468)'),
 ('return ({s,low})=>{','return ({s:station,low})=>{\n  const s=766+(station-418)*1.38'),
 ('s>680','s>742')]))
out('sound.js',replace(read('sound.js'),[
 ('if(last<2900 && s>=2900) bell(t)','for(const mark of [430,554,1190,1530,2010,2314,2800,3135,4102]) if(last<mark && s>=mark) bell(t)'),
 ('band(684,708,758,778)','band(3554,3578,3628,3648)'),
 ('band(516,610,655,724)','band(3386,3480,3525,3594)'),
 ('band(832,912,1298,1395)','band(3700,3830,3910,4010)+.72*band(740,816,865,930)+.33*band(1270,1370,1650,1750)+.22*band(2160,2240,2500,2618)'),
 ('ease(561,707,s)','ease(3460,3589,s)'),
 ('band(1680,1740,1918,1986)+.38*band(470,550,571,625)','band(628,709,777,846)+.45*band(2640,2700,2770,2820)+.54*band(3170,3370,3450,3500)'),
 ('195+v*285','195+v*285+310*band(950,1020,1230,1330)+145*band(1770,1870,2110,2170)')]))

def world(a,b=None):return excerpt('world.js',a,b)
road=world(1,24)+world(50,64)+"""
 const limits=[-34,20,120,175,300,360,412,510,640,762,788,878,952,1100,1260,1360,
 1480,1590,1740,1840,1990,2084,2126,2176,2315,2420,2516,2618,2700,2810,2930,
 3040,3170,3264,3380,3520,3574,3626,3680,3774,3880,3990,4050,4200,4300,finish+65];
 const line=Array.from({length:905},(_,i)=>frame(i*5-35));
"""+world(68,69)+"""
  if(mid>788&&mid<878)continue;
  const deck=mid>762&&mid<952||mid>1590&&mid<1740||mid>360&&mid<412;
  const paved=mid>2084&&mid<2618||mid>2700&&mid<2930||mid>3520;
"""+world(73,88)+world(91,99)+world(104,114)+"""
 portal(scene,25,false);portal(scene,finish,true);
"""+world(159,175)+"""
  const blend=(a,b,c,d)=>ease(a,b,s)*ease(d,c,s);
  const dusk=.42*blend(408,575,941,1070)+.55*blend(976,1100,1200,1330)+.81*blend(1750,2210,2840,3050);
  const warm=blend(409,502,587,715)+blend(1240,1390,1590,1760)+.25*blend(3980,4040,4210,4320);
  const cold=blend(1770,1880,2120,2220)+blend(3330,3420,3570,3740);
  scene.fog.color.copy(day).lerp(night,dusk).lerp(sunset,.42*warm).lerp(grey,.6*cold);
  scene.fog.near=63-26*cold;scene.fog.far=228-91*cold;
  sky.material.uniforms.blue.value.set(0x4a99e1).lerp(night,dusk).lerp(peach,.62*warm);
  sun.color.set(0xffebc4).lerp(peach,.34*warm).lerp(moon,dusk);
  sun.intensity=2.04-dusk*1.35;fill.intensity=1.78-dusk*.68
 }
}
"""
out('world.js',replace(road,[
 ('if(f.y>.07||s>2540&&s<3340)','if(f.y>.07||s>788&&s<878)'),
 ('const timber=s<499','const timber=s>788&&s<1740'),('[386,1474,gap,3344]','[130,1697,1850,2912,4326]'),
 ('s>2580&&s<3290?8.65:6.7','6.7'),('Array.from({length:725},(_,i)=>i*5).some(v=>{','line.some((other,i)=>{const v=i*5-35;'),
 ('const other=frame(v);',''),('s>766||s<692','s>3632||s<3568'),
 ('if(Math.floor(s/2)%7===0)','if(Math.floor(s/2)%7===0&&!(s>350&&s<420)&&!(s>2075&&s<2135))'),
 ('[[144,8],[1716,23],[2305,19],[2538,8]]','[[385,25],[1442,8],[2105,21],[2315,6],[2516,6],[2684,8],[3990,8]]'),
 ('const day=', 'const sunset=new T.Color(0xffcd8c),peach=new T.Color(0xfe904a),grey=new T.Color(0x95a7ad),moon=new T.Color(0xa3c1f8);\n const day=')]))
def run(a,b=None):return excerpt('run.js',a,b)
code=run(1,8)+"""
import {starts,names} from './route.js';
import {party} from './party.js';
import {grove} from './grove.js';
import {heath} from './heath.js';
import {vale} from './vale.js';
import {land,landing} from './land.js';
import {riders} from './riders.js';
import {firekite} from './kite.js';
"""+run(13,19)+"""
const effects=[world,land,water,riders,party,firekite,landing,grove,heath,vale].map(fn=>fn(scene));
// Dynamic shadows stay local to the player. Reduced mode leaves only baked contact shading.
const sun=scene.children.find(n=>n.isDirectionalLight);
scene.add(sun.target);
renderer.shadowMap.type=T.PCFShadowMap;
Object.assign(sun.shadow.camera,{left:-58,right:58,top:58,bottom:-58,near:1,far:224});
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0004;sun.shadow.normalBias=.07;
scene.traverse(o=>{if(o.isMesh&&(o.material.isMeshLambertMaterial||o.material.isMeshStandardMaterial)){
 o.receiveShadow=true;o.castShadow=!o.material.transparent&&o.geometry.type!=='PlaneGeometry'
}});
starts.forEach((s,i)=>$('stage').add(new Option(String(i+1).padStart(2,'0')+' · '+names[i],s)));
"""+run(21,135)+"""
 const hold=(a,b,c,d)=>ease(a,b,s)*ease(d,c,s);
 const right=.25*hold(134,174,315,350)+.32*hold(1835,1880,2000,2060)
     +.41*hold(2307,2335,2450,2490)+.35*hold(3990,4020,4220,4260);
 const left=.34*hold(1060,1100,1192,1257)+.35*hold(1425,1470,1587,1656)
     +.40*hold(2688,2725,2812,2870)+.15*hold(3055,3090,3104,3136);
 const yaw=(frame(s-6).yaw+2*f.yaw+look.yaw)/4-right+left;
 camera.fov+=24*(left+right);
 const pitch=Math.atan((look.y-back.y)/23)-.175+.13*(left+right)+.09*hold(400,435,502,536);
"""+run(142,154)+"""
function point(s){const f=frame(s);return [331+f.x*.163,42+f.z*.163]}
"""+run(156)
out('run.js',replace(code,[('air,raft,clamp','air,ferry as raft,clamp'),('../kart.js','./kart.js'),('../courses.js','./courses.js'),('world.js?v=2','world.js'),
 ('renderer.render(scene,camera)', '''renderer.shadowMap.enabled=!low;
 const focal=frame(s+32);
 sun.target.position.set(focal.x,focal.y,focal.z);
 sun.position.copy(sun.target.position).add(new T.Vector3(50,80,-38));
 renderer.render(scene,camera)'''),
 ('grid(194,true)','grid(4058,true)'),
 ("$('time').textContent=(c.done??clock).toFixed(2)+' s';","""const chapter=starts.findLastIndex(start=>c.s>=start);
 $('time').textContent=(players===1?names[Math.max(0,chapter)]+'   ·   ':'')+(c.done??clock).toFixed(2)+' s';""")]))
html=read('index.html')
html=html[:html.index('<option value="0">')]+html[html.index('</select>'):]
out('index.html',replace(html,[
 ('Bellwick Run','The Valley Run'),('PHASE 01','PHASE 02　/　01–10'),
 ('A mill, a river and a climb through the foundry. Race four rivals or practise a single section.','4.39 km through ten chapters. Race four rivals, share a screen or watch the AI. Original stand-ins • individual ferries.'),
 ('./run.js?v=2','./run.js'),('min(15vw,190px)','min(19vw,208px)')]))

# Reuse the Phase 1 downward-ray check, adding all Batch 1 art in the default pose.
check=(Path(__file__).parent.parent/'clearance.test.mjs').read_text()
mods=['party','heath','vale','grove','land','landing','water']
imports=''.join("import {"+name+"} from '../../../docs/phase2/"+('land' if name=='landing' else name)+".js';\n" for name in mods)
(Path(__file__).parent/'clearance.generated.mjs').write_text(imports+replace(check,[
 ('../../docs/','../../../docs/'),('/phase1/','/phase2/'),
 ('try{world(scene)}','try{for(const build of [world,'+','.join(mods)+']){const fn=build(scene);if(build===party)fn({s:60,time:2,low:false})}}'),
 ('if(!m.isMesh','if(m.isInstancedMesh||!m.isMesh')]))
