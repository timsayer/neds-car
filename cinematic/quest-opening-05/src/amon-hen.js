// Fractions of the drive around the clearing. All three sweeps have the
// same interval. The last attacker clears the bow line before release.
import {ease,windowed,clamp} from './route.js'
export const strikes=[.334,.386,.438],release=.478,hit=.5
export const arrowFlight=v=>clamp((v-release)/(hit-release))
export const recoil=v=>windowed(v,hit+.006,hit+.009,.006)
export const kneel=v=>ease(hit+.008,.563,v)
export const bow=v=>ease(.55,.593,v)
export const arrival=v=>{const t=clamp((v-.448)/.125);return t*(1.27-.27*t)}
