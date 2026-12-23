// Match the existing action and audio marks to the open sections of the trial.
const cues=[[0,0],[.115,.155],[.214,.256],[.368,.324],[.452,.433],[.495,.486],[.64,.524],[.713,.569469],[.755,.688905],[.793,.765],[1,1]]
export function actionTime(u){
 for(let i=1;i<cues.length;i++){
  const [p,a]=cues[i-1],[q,b]=cues[i]
  if(u<=q)return a+(b-a)*(u-p)/(q-p)
 }
 return 1
}
