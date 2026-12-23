import { AnimationMixer } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { staffLight } from './white-light.js'

// Create independent actors from one already loaded GLTF. The caller owns the
// source geometry and materials. These are shared by the actors.
export function whiteRider(gltf, { light = true } = {}) {
  const body = clone(gltf.scene)
  body.traverse(o => {
    if (o.isSkinnedMesh) {
      o.frustumCulled = false
      o.castShadow = true
    }
  })
  const joint = name => body.getObjectByName(name)
  const mixer = new AnimationMixer(body)
  const clips = new Map(gltf.animations.map(clip => [clip.name, clip]))
  const tip = joint('StaffTip')
  const illuminate = light ? staffLight(tip) : () => {}
  let active
  function play(name) {
    const clip = clips.get(name)
    if (!clip) throw new Error('Unknown Gandalf clip ' + name)
    mixer.stopAllAction()
    active = mixer.clipAction(clip).reset().play()
    update(0)
  }
  function update(seconds) {
    mixer.update(seconds)
    const clip = active.getClip()
    illuminate(clip.name === 'StaffRaise' ? active.time / clip.duration : 0)
  }
  function seek(name, fraction) {
    if (active.getClip().name !== name) play(name)
    body.userData.gandalfMotion=name
    active.time = Math.max(0, Math.min(1, fraction)) * active.getClip().duration
    update(0)
  }
  function dispose() {
    body.removeFromParent()
    mixer.stopAllAction()
    mixer.uncacheRoot(body)
    const maps = new Set()
    if (light) tip.traverse(o => {
      if (o.isPoints) { o.geometry.dispose(); o.material.dispose() }
      if (o.isSprite) {
        maps.add(o.material.map)
        o.material.dispose()
      }
      if (o.isLight) o.dispose?.()
    })
    for (const map of maps) map.dispose()
    body.traverse(o => { if (o.isSkinnedMesh) o.skeleton.dispose() })
  }
  play('Idle')
  return { body, joint, play, update, seek, dispose }
}
