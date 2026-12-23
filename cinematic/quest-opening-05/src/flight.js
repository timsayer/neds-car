import * as T from 'three'
// Camera-space distances in show units. Negative Z is away from the viewer.
// The last straight drops directly down the optical axis. Constant arc-length
// sampling avoids pausing when the dragon banks into a new direction.
const knots=[
 [10,8,-24],[4,14,-33],[-14,13.3,-32],[-17,9.8,-23],[-8,6.2,-15],
 [6,5.2,-14],[14,7,-19],[14,12,-29],[6,14,-32],[-6,11,-28],
 [-6.5,7.4,-22],[-1.2,4,-18],[0,1.1,-13],[0,.06,-9.6],[0,0,-5.7]
]
const path=new T.CatmullRomCurve3(knots.map(v=>new T.Vector3(...v)))
path.arcLengthDivisions=1200
const up=new T.Vector3(0,1,0)
export function flight(u,cam){
 const p=path.getPointAt(u),forward=path.getTangentAt(u)
 const before=path.getTangentAt(Math.max(0,u-.026)),after=path.getTangentAt(Math.min(1,u+.026))
 const bank=T.MathUtils.clamp(before.cross(after).y*1.32,-.73,.73)
 const right=up.clone().cross(forward).normalize().applyAxisAngle(forward,bank)
 const lift=forward.clone().cross(right)
 const q=cam.quaternion
 return {base:p.applyQuaternion(q).addScaledVector(cam.position,.5),
  dir:forward.applyQuaternion(q),right:right.applyQuaternion(q),up:lift.applyQuaternion(q)}
}
