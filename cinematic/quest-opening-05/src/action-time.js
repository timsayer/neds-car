// Match the existing action and audio marks to the open sections of the three galleries.
const cues=[[0,0],[.115,.155],[.214,.256],[.368,.324],[.452,.416],[.495,.427],
 [.645,.435],[.673,.479],[.694,.501],[.707,.522],[.737,.57642],[.748,.613],[.773,.688905],[.803,.765],[1,1]]
export function actionTime(u){
 for(let i=1;i<cues.length;i++){
  const [p,a]=cues[i-1],[q,b]=cues[i]
  if(u<=q)return a+(b-a)*(u-p)/(q-p)
 }
 return 1
}
