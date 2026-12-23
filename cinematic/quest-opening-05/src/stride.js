// Share one elapsed-time cadence between company members. A route fraction
// alone can accelerate a gait without limit through short eased turns.
export function stride(fig,t,armed=false){
 fig.sample(armed?'RunSword':'Run',(t*1.18)%1,true,t)
}
