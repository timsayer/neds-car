import {actionTime} from './action-time.js'
// A single line of context during the shot. The track position is the clock,
// so a standing start, camera change, pause or restart cannot queue text.
export const beats={
 1:[[.016,.085,'Concerning Hobbits'],[.222,.31,'The Duck Pond'],[.413,.48,'Bag End'],[.551,.636,'Bilbo’s 111th Birthday'],[.674,.74,'Dragon Firework']],
 2:[[.034,.225,'Black Riders'],[.314,.575,'Bucklebury Ferry']],
 3:[[.21,.399,'The Old Forest'],[.424,.568,'Old Man Willow']],
 4:[[.221,.485,'Meeting Tom Bombadil'],[.561,.73,'Crossing the Withywindle']],
 5:[[.42,.713,'The Barrow-wights']],
 6:[[.086,.27,'Entering Bree'],[.453,.718,'The Prancing Pony']],
 7:[[.271,.482,'Attack on Weathertop']],
 8:[[.217,.472,'The Stone Trolls']],
 9:[[.185,.36,'Ford of Bruinen'],[.395,.55,'White Horses']],
 10:[[.098,.27,'Hidden Rivendell'],[.348,.494,'Council of Elrond'],[.71,.904,'The Fellowship Departs']],
 11:[[.267,.546,'Crossing Caradhras']],
 12:[[.06,.467,'The Watcher'],[.49,.644,'Doors of Durin']],
 13:[[.141,.321,'Mines of Moria'],[.374,.487,'Balin’s Tomb'],[.519,.647,'The Cave Troll'],[.649,.817,'Goblins swarm']],
 14:[[.11,.235,'Durin’s Bane'],[.341,.453,'Bridge of Khazad-dûm'],[.615,.741,'Gandalf Falls']],
 15:[[.31,.605,'Galadriel’s Mirror']],
 16:[[.217,.421,'The Argonath'],[.516,.696,'Down the Anduin']],
 17:[[.317,.506,'Boromir protects hobbits'],[.51,.65,'Boromir’s death']],
 18:[[.343,.55,'Meeting Gollum']],
 19:[[.119,.334,'Meeting Treebeard'],[.542,.771,'Gandalf Returns']],
 20:[[.117,.286,'Edoras · Golden Hall'],[.349,.493,'Saruman’s spell'],[.494,.557,'Gandalf frees Théoden'],[.559,.598,'Éowyn and Éomer']],
 21:[[.083,.232,'Helm’s Deep'],[.288,.462,'Uruk-hai Assault'],[.503,.628,'The Breach'],[.823,.97,'The White Rider']],
 22:[[.008,.159,'Orthanc · Isengard'],[.16,.357,'The Ents attack'],[.562,.689,'Saruman Falls'],[.723,.89,'Isengard Floods']],
 23:[[.314,.597,'The Dead Marshes']],
 24:[[.267,.549,'The Black Gate']],
 25:[[.303,.385,'Ithilien'],[.388,.612,'Faramir helps Frodo']],
 26:[[.36,.569,'The Dead Kings'],[.648,.893,'The Dead Follow']],
 27:[[.042,.309,'Osgiliath · Ruined city'],[.31,.643,'Faramir retreats']],
 28:[[.044,.189,'Ride of Rohan'],[.255,.399,'Pelennor Fields'],[.488,.604,'Shield Wall'],[.637,.746,'War Mûmakil'],[.766,.889,'Éowyn slays Witch-king']],
 29:[[.019,.134,'Minas Tirith'],[.203,.326,'Seven Gates'],[.462,.588,'Gandalf Repels Nazgûl'],[.78,.855,'Faramir is rescued'],[.858,.917,'Denethor’s death'],[.92,.997,'Faramir survives']],
 30:[[.117,.347,'Minas Morgul'],[.468,.682,'The Secret Stair']],
 31:[[.093,.265,'Shelob’s Lair'],[.422,.554,'Shelob Strikes'],[.668,.815,'Sam’s Light']],
 32:[[.074,.259,'Black Gate Battle'],[.365,.548,'Sam Helps Frodo'],[.605,.782,'Eye of Sauron']],
 33:[[.218,.39,'Mount Doom'],[.598,.677,'Gollum Struggles'],[.683,.727,'The Ring Falls'],[.728,.798,'Mount Doom Erupts'],[.804,.955,'Barad-dûr Falls']],
 34:[[.311,.613,'The Eagles']],
 35:[[.306,.526,'The White Court'],[.611,.779,'Aragorn Crowned']],
 36:[[.287,.578,'Rivendell Revisited']],
 37:[[.283,.52,'Reclaiming the Shire']],
 38:[[.231,.411,'The Grey Havens'],[.481,.735,'Sailing West']],
 39:[[.367,.681,'Home Again']]
}
export function markers(){
 const tag=document.createElement('div')
 tag.id='story-beat';tag.hidden=true
 document.body.append(tag)
 return (id,v,visible)=>{
  if(typeof __SCENE_LAB__!=="undefined"&&__SCENE_LAB__&&id===14)v=actionTime(v)
  const beat=visible&&beats[id]?.find(([a,b])=>a<=v&&v<=b)
  tag.hidden=!beat
  if(!beat)return
  if(tag.textContent!==beat[2])tag.textContent=beat[2]
  tag.style.opacity=Math.min(1,(v-beat[0])*47,(beat[1]-v)*47)
 }
}
