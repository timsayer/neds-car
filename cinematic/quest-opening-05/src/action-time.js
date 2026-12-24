// Match the existing action and audio marks to the open sections of the three galleries.
const cues=[[0,0],[.115,.155],[.214,.256],[.368,.324],[.452,.433],[.495,.486],[.65,.519],[.704,.569469],[.751,.688905],[.802,.765],[1,1]]
export function actionTime(u){
 for(let i=1;i<cues.length;i++){
  const [p,a]=cues[i-1],[q,b]=cues[i]
  if(u<=q)return a+(b-a)*(u-p)/(q-p)
 }
 return 1
}
