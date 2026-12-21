// Progress controls blocking. Only the local gait and pennant flutter use time.
// All mounts of a given type share one instanced draw per articulated part.
import * as T from '../three.js'
import {group, box, ball, cone, rod, anchor, merge, clamp, ease} from './kit.js'

const TAU = 2 * Math.PI
const leather = 0x452d27, iron = 0x26323b, brass = 0xe7b56d, ivory = 0xffefc0

function cavalry(parent, count, dusk) {
  const coat = dusk ? 0x554c56 : 0xd48252
  const mane = dusk ? 0x211d2b : 0x51322b
  const cloth = dusk ? 0x552842 : 0x127377
  const trim = dusk ? 0xbb7965 : brass
  const mail = dusk ? 0x303141 : 0x768994
  const parts = []
  const pose = new T.Object3D(), matrix = new T.Matrix4()
  function part(build, repeat=1) {
    const g = new T.Group()
    build(g)
    const mesh = merge(g).children[0]
    const batch = new T.InstancedMesh(mesh.geometry,mesh.material,count*repeat)
    batch.frustumCulled = false
    batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
    parent.add(batch)
    parts.push(batch)
    return (base,x,y,z,rx=0,ry=0,rz=0,sy=1,tint=0xffffff) => {
      pose.position.set(x,y,z)
      pose.rotation.set(rx,ry,rz)
      pose.scale.y = sy
      pose.updateMatrix()
      batch.setMatrixAt(batch.count,matrix.multiplyMatrices(base,pose.matrix))
      if (tint !== 0xffffff || batch.instanceColor)
        batch.setColorAt(batch.count,new T.Color(tint))
      batch.count++
    }
  }
  const body = part(g=>{
    ball(g,coat,0,0,0,.38,.43,.94)
    ball(g,coat,0,.015,.62,.39,.455,.48)
    ball(g,coat,0,0,-.61,.37,.475,.42)
    ball(g,cloth,0,.31,.1,.44,.19,.57)
    ball(g,leather,0,.42,.04,.34,.14,.38)
    for(const side of [-1,1]) {
      box(g,cloth,side*.36,.105,.14,.106,.53,.72)
      box(g,trim,side*.36,-.145,.14,.113,.055,.74)
      rod(g,leather,[side*.41,.34,-.24],[side*.36,-.31,-.26],.047)
      rod(g,leather,[side*.25,.20,-.89],[side*.4,-.01,-.27],.038)
      ball(g,brass,side*.33,.11,-.62,.055,.068,.068,6)
    }
  })
  const head = part(g=>{
    ball(g,coat,0,.31,-.19,.26,.59,.31).rotation.x=-.55
    ball(g,mane,0,.43,-.015,.13,.59,.19).rotation.x=-.53
    ball(g,coat,0,.735,-.56,.213,.275,.315)
    ball(g,coat,0,.59,-.805,.166,.346,.186).rotation.x=.7
    ball(g,mane,0,.37,-.982,.157,.134,.16)
    if (!dusk) ball(g,ivory,0,.667,-.91,.054,.194,.032).rotation.x=.65
    for (const side of [-1,1]) {
      cone(g,mane,side*.126,1.03,-.54,.075,.014,.245,5).rotation.z=-side*.18
      ball(g,iron,side*.176,.77,-.71,.041,.052,.049,6)
      ball(g,ivory,side*.21,.785,-.724,.009,.016,.014,5)
      rod(g,leather,[side*.166,.955,-.53],[side*.148,.395,-.957],.029)
      rod(g,leather,[side*.148,.395,-.957],[side*.25,.538,.039],.017)
      ball(g,trim,side*.16,.45,-.91,.048,.048,.048,6)
    }
    rod(g,leather,[-.14,.46,-1.065],[.14,.46,-1.065],.028)
  })
  const tail = part(g=>{
    cone(g,mane,0,-.44,0,.053,.12,.89,7)
    ball(g,mane,0,-.33,.05,.13,.34,.114,7)
  })
  const rider = part(g=>{
    cone(g,mail,0,.315,0,.186,.26,.555,8)
    cone(g,leather,0,.117,0,.212,.209,.105,8)
    ball(g,cloth,0,.558,.024,.34,.14,.239)
    ball(g,iron,0,.765,-.05,.182,.221,.181)
    ball(g,mail,0,.859,-.05,.211,.175,.205)
    cone(g,trim,0,.815,-.051,.222,.219,.047,10)
    box(g,trim,0,.746,-.233,.041,.145,.047)
    ball(g,cloth,0,1.05,.04,.067,.114,.235).rotation.x=-.32
    for(const side of [-1,1]) {
      rod(g,mail,[side*.25,.53,0],[side*.31,.263,-.178],.089)
      rod(g,leather,[side*.31,.263,-.178],[side*.206,.345,-.449],.067)
      ball(g,iron,side*.206,.345,-.449,.078,.078,.079,6)
      rod(g,iron,[side*.135,.016,0],[side*.416,-.258,-.279],.121)
      rod(g,leather,[side*.416,-.258,-.279],[side*.45,-.635,-.08],.09)
      ball(g,iron,side*.45,-.635,-.152,.09,.083,.174,6)
    }
    rod(g,leather,[.28,-.47,-.475],[.28,1.952,-.475],.028)
    cone(g,trim,.28,2.043,-.475,.07,.001,.224,6)
    // Rounded timber shield slung over the left shoulder.
    ball(g,trim,-.342,.289,.08,.071,.345,.345)
    ball(g,cloth,-.377,.289,.08,.081,.307,.307)
    ball(g,brass,-.45,.289,.08,.049,.084,.084,6)
  })
  const banner = part(g=>{
    for(let j=0;j<5;j++) {
      const z=.118+j*.23
      box(g,cloth,.036*Math.sin(5*z),-.035*z,z,.041,.41-.283*z,.241)
      box(g,trim,.036*Math.sin(5*z),.157-.171*z,z,.046,.042,.241)
    }
  })
  // Each leg points from its pivot along local -Y. Length is set by the
  // animated joint positions to prevent gaps when hooves are planted.
  const upper = part(g=>{
    cone(g,coat,0,-.5,0,.081,.157,1,7)
    ball(g,coat,0,-.21,0,.153,.41,.172,7)
    ball(g,mane,0,-.965,0,.091,.116,.096,6)
  },4)
  const shin = part(g=>{
    cone(g,mane,0,-.5,0,.056,.077,1,6)
    cone(g,dusk ? mane : ivory,0,-.837,0,.072,.059,.28,6)
    ball(g,mane,0,-.953,0,.073,.116,.074,6)
  },4)
  const hoof = part(g=>{
    cone(g,iron,0,-.059,-.02,.096,.067,.122,7)
  },4)
  const shadow = new T.InstancedMesh(new T.CircleGeometry(1,12),
    new T.MeshBasicMaterial({color:0x131522,transparent:true,opacity:.32,depthWrite:false}),count)
  shadow.frustumCulled=false
  parent.add(shadow)
  parts.push(shadow)
  const mount = new T.Object3D(), seat = new T.Object3D()
  function place(i,x,y,z,yaw,scale,phase,rear=0,roll=0) {
    const wave=Math.sin(phase*TAU)
    const tint = [0xffe3bf,0xcfbebe,0xffffff,0xba9b88,0xe2edef][i%5]
    mount.position.set(x,y,z)
    mount.rotation.set(0,yaw,roll,'YXZ')
    mount.scale.setScalar(scale)
    mount.updateMatrix()
    const world=mount.matrix
    if(!dusk) {
      matrix.makeScale(.72,.01,1.63).multiply(new T.Matrix4().makeRotationX(-Math.PI/2))
      matrix.setPosition(0,.042,0)
      shadow.setMatrixAt(shadow.count++,matrix.premultiply(world))
    }
    const height=1.342+.061*wave+.34*rear, pitch=.052*Math.cos(phase*TAU)+.55*rear
    body(world,0,height,0,pitch,0,0,1,tint)
    head(world,0,height+.038+.61*pitch,-.63,pitch*.46-.096*wave,0,0,1,tint)
    tail(world,0,height+.218-.96*pitch,.985,-.81+.135*wave,0,.146*Math.sin(phase*TAU*.5))
    seat.position.set(0,height+.533+.042*wave,.015)
    seat.rotation.x=-.18+.065*wave+.39*rear
    seat.updateMatrix()
    rider(world,0,seat.position.y,.015,seat.rotation.x)
    banner(seat.matrix.premultiply(world),.28,1.59,-.475,.092*wave,.21*Math.cos(phase*TAU*2))
    for (let j=0;j<4;j++) {
      const front=j<2, side=j%2 ? 1 : -1
      const p=(phase+[.46,.59,0,.142][j])%1
      const air=clamp((p-.218)/.782)
      const lift=Math.sin(Math.PI*air)
      const pivot=front ? -.61 : .633
      const hip=height-pivot*pitch
      const dx=.69*(p<.218? 2*p/.218-1 : Math.cos(Math.PI*air))
      const footZ=pivot+dx+(front ? .14 : -.15)*lift-(front ? rear*.39 : 0)
      const footY=.12+(front ? .468 : .376)*lift+(front ? rear*.76 : 0)
      const kneeZ=(pivot+footZ)*.5-(front ? .08+.36*lift : -.16-.18*lift)
      const kneeY=(hip+footY)*.5+.06*lift
      const tx=side*.24
      upper(world,tx,hip,pivot,Math.atan2(pivot-kneeZ,hip-kneeY),0,0,Math.hypot(hip-kneeY,pivot-kneeZ),tint)
      shin(world,tx,kneeY,kneeZ,Math.atan2(kneeZ-footZ,kneeY-footY),0,0,Math.hypot(kneeY-footY,kneeZ-footZ))
      hoof(world,tx,footY,footZ,.31*lift)
    }
  }
  return function animate(fn) {
    for(const batch of parts) batch.count=0
    fn(place)
    for(const batch of parts) {
      batch.instanceMatrix.needsUpdate=true
      if(batch.instanceColor) batch.instanceColor.needsUpdate=true
    }
  }
}

export function riders(scene) {
  const bank=anchor(scene,735), field=anchor(scene,1760)
  const flood=cavalry(bank,4,true), charge=cavalry(field,12,false)
  return ({s,time,low})=>{
    bank.visible=s>480 && s<701
    if(bank.visible) flood(place=>{
      const wave=-32+77*ease(561,707,s)
      for(let i=0;i<4;i++) {
        const start=-7.5+i*5
        const approach=ease(524,608+5*i,s)
        const impact=ease(-12,3,wave-start)
        const wake=ease(680,721,s)
        const x=Math.max(start,wave+3+i*1.25)+wake*37
        const z=-31*(1-approach)+[3,-5,1,-8][i]
        place(i,x,-.18+impact*(1-wake)*(1.5+.6*Math.sin(time*5+i)),z,
          Math.PI+impact*(1.18+.26*i),2.46,time*1.7+i*.28,
          ease(-18,-1,wave-start)*(1-wake),-.27*impact)
      }
    })
    field.visible=s>1510 && s<2005
    if(field.visible) charge(place=>{
      // Tangential entry then fan out before the low bridge at station 1974.
      const lead=Math.max(0,s-1710)
      const follow=lead<50 ? lead*lead/100 : lead-25
      for(let i=0;i<(low?8:12);i++){
        const side=i%2 ? -1 : 1
        const rank=Math.floor(i/2)
        const pace=follow+[0,16,-10,8,-15,18][rank]+side*3+Math.sin(.042*s+i)*1.6
        const d=Math.max(0,pace-175)
        const x=side*([9.75,13.9,14.8,20,20,24][rank]+.43*Math.sin(.08*s+i)+d-20*Math.atan(d/20))
        const z=-Math.min(pace,175+14*Math.atan(d/14))
        const yaw=-side*Math.atan(d*d/440)
        place(i,x,0,z,yaw,1.61+.075*Math.sin(i),time*(2.29+.047*Math.cos(i))+i*.43)
      }
    })
  }
}
