// A single line of context during the shot. The track position is the clock,
// so a standing start, camera change, pause or restart cannot queue text.
const beats={
 13:[[.514,.642,'The cave troll smashes the rocks']],
 18:[[.372,.513,'Gollum offers to guide Frodo and Sam']],
 19:[[.125,.36,'Treebeard finds Merry and Pippin'],[.596,.791,'Gandalf returns in white']],
 20:[[.342,.552,'The king of Rohan rises']],
 21:[[.33,.551,'Hold the wall at Helm’s Deep']],
 22:[[.156,.418,'The Ents march on Isengard'],[.62,.85,'The dam gives way']],
 23:[[.369,.581,'Keep clear of the marsh lights']],
 24:[[.28,.524,'The Black Gate is sealed']],
 25:[[.397,.608,'Faramir questions the travellers']],
 26:[[.363,.611,'Aragorn calls the dead to honour their oath'],[.673,.887,'The dead ride with us']],
 27:[[.119,.327,'Seven gates to the White City'],[.667,.838,'The last watch at the White Tree']],
 28:[[.322,.554,'Gandalf shields the retreat']],
 29:[[.058,.193,'Ride with the Rohirrim'],[.49,.605,'Into the shield wall'],[.657,.742,'The mûmakil advance'],[.775,.879,'Éowyn faces the Witch-king']],
 30:[[.477,.661,'Gollum leads them to the secret stair']],
 31:[[.381,.592,'Sam turns the light on Shelob']],
 32:[[.062,.272,'Long ago, Isildur cut the Ring from Sauron’s hand'],[.394,.583,'Sam helps Frodo up the mountain']],
 33:[[.555,.66,'Gollum seizes the Ring'],[.686,.818,'The Ring falls into the fire']],
 34:[[.377,.641,'The Eagles carry them to safety']],
 35:[[.602,.798,'Aragorn is crowned King of Gondor']],
 36:[[.291,.519,'The long road home']],
 37:[[.288,.508,'The hobbits reclaim the Shire']],
 38:[[.414,.706,'Frodo, Bilbo and Gandalf sail west']],
 39:[[.446,.692,'Sam returns to his family']]
}
export function markers(){
 const tag=document.createElement('div')
 tag.id='story-beat';tag.hidden=true
 document.body.append(tag)
 return (id,v,visible)=>{
  const beat=visible&&beats[id]?.find(([a,b])=>a<=v&&v<=b)
  tag.hidden=!beat
  if(!beat)return
  if(tag.textContent!==beat[2])tag.textContent=beat[2]
  tag.style.opacity=Math.min(1,(v-beat[0])*47,(beat[1]-v)*47)
 }
}
