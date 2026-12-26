import {actionTime} from './action-time.js'
// A short title and an optional supporting line during the shot. The track position is the clock,
// so a standing start, camera change, pause or restart cannot queue text.
export const beats={
 1:[[.016,.085,'Concerning Hobbits'],[.222,.31,'The Duck Pond'],[.413,.48,'Bag End'],[.551,.636,'Bilbo’s 111th Birthday'],[.674,.74,'Dragon Firework'],[.759,.814,'Bilbo slips away','Frodo inherits Bag End'],[.819,.867,'17 years later'],[.87,.961,'Frodo sets out','Sam and Pippin follow']],
 2:[[.001,.139,'Merry joins them','Farmer Maggot warns of a Black Rider'],[.14,.247,'Black Riders','Run for the ferry!'],[.314,.587,'Bucklebury Ferry','Four friends cross the Brandywine']],
 3:[[.21,.399,'The Old Forest'],[.424,.568,'Old Man Willow']],
 4:[[.221,.485,'Meeting Tom Bombadil'],[.561,.73,'Crossing the Withywindle']],
 5:[[.498,.648,'The Barrow-wight'],[.655,.756,'Sam’s torch']],
 6:[[.086,.27,'Entering Bree'],[.453,.718,'The Prancing Pony'],[.751,.918,'Strider','Aragorn watches by the lantern']],
 7:[[.271,.482,'Attack on Weathertop']],
 8:[[.217,.472,'The Stone Trolls']],
 9:[[.185,.36,'Ford of Bruinen'],[.395,.55,'White Horses']],
 10:[[.098,.27,'Hidden Rivendell'],[.348,.494,'Council of Elrond'],[.71,.904,'The Fellowship Departs']],
 11:[[.267,.546,'Crossing Caradhras']],
 12:[[.06,.467,'The Watcher'],[.49,.644,'Doors of Durin']],
 13:[[.035,.213,'Mines of Moria','Movement in the shadows'],[.374,.487,'Balin’s Tomb'],[.519,.647,'The Cave Troll'],[.649,.817,'Goblin archers']],
 14:[[.11,.235,'Durin’s Bane'],[.341,.418,'Bridge of Khazad-dûm'],[.436,.515,'Gandalf strikes','“You shall not pass!”'],[.567,.649,'The bridge breaks'],[.653,.752,'Gandalf falls']],
 15:[[.31,.605,'Galadriel’s Mirror']],
 16:[[.129,.352,'The Argonath','Pillars of the Kings'],[.45,.67,'Down the Anduin']],
 17:[[.263,.454,'Boromir stands firm','Three Uruk-hai charge'],[.455,.5,'One archer remains'],[.507,.568,'Boromir falls'],[.571,.657,'Boromir’s death','Aragorn kneels beside him']],
 18:[[.343,.55,'Meeting Gollum']],
 19:[[.119,.334,'Meeting Treebeard'],[.542,.771,'Gandalf Returns']],
 20:[[.117,.286,'Edoras · Golden Hall'],[.399,.50,'King Théoden','Saruman’s spell has aged him'],[.501,.562,'Gandalf frees Théoden','The spell breaks'],[.568,.628,'Éowyn and Éomer']],
 21:[[.083,.182,'Helm’s Deep'],[.183,.262,'Legolas & Gimli','Bow against axe. Who’ll win?'],[.263,.346,'Legolas','“Twelve with the bow!”'],[.347,.416,'Gimli','“Thirteen with my axe!”'],
     [.417,.489,'Legolas','“Thirteen each!”'],[.49,.562,'Gimli','“Fourteen! Watch your back!”'],[.563,.635,'The Breach','Gimli and Legolas hold the wall'],[.823,.97,'The White Rider']],
 22:[[.008,.159,'Orthanc · Isengard'],[.16,.357,'The Ents attack'],[.492,.561,'Treebeard','The assault on Orthanc'],[.562,.689,'Saruman Falls'],[.723,.89,'Isengard Floods']],
 23:[[.314,.597,'The Dead Marshes']],
 24:[[.267,.549,'The Black Gate']],
 25:[[.303,.385,'Ithilien'],[.388,.612,'Faramir’s choice','He lets Frodo and Sam go free']],
 26:[[.36,.569,'The Dead Kings'],[.648,.893,'The Dead Follow']],
 27:[[.042,.309,'Osgiliath · Ruined city'],[.31,.643,'Faramir retreats']],
 28:[[.044,.189,'Ride of Rohan'],[.255,.399,'Pelennor Fields'],[ .47,.538,'Shield Wall'],[.54,.721,'War Mûmakil'],[.728,.809,'The Witch-king lands','Éowyn stands her ground'],[.81,.831,'Éowyn strikes','The winged beast falls'],[.832,.856,'The Witch-king attacks'],[.857,.91,'Éowyn prevails','The Witch-king falls']],
 29:[[.019,.134,'Minas Tirith'],[.203,.326,'Seven Gates'],[.462,.588,'Gandalf Repels Nazgûl'],[.793,.855,'Denethor’s pyre','He thinks Faramir is dead'],[.856,.895,'Faramir lives','Gandalf and Pippin pull him clear'],[.896,.956,'Denethor’s death','The steward falls on the pyre']],
 30:[[.117,.347,'Minas Morgul'],[.468,.682,'The Secret Stair']],
 31:[[.093,.265,'Shelob’s Lair'],[.422,.554,'Shelob Strikes'],[.668,.815,'Sam’s Light']],
 32:[[.074,.259,'Black Gate Battle'],[.365,.548,'Sam Helps Frodo'],[.605,.782,'Eye of Sauron']],
 33:[[.218,.39,'Mount Doom'],[.598,.677,'Gollum Struggles'],[.683,.727,'The Ring Falls'],[.728,.798,'Mount Doom Erupts'],[.804,.955,'Barad-dûr Falls']],
 34:[[.311,.613,'The Eagles']],
 35:[[.306,.506,'The White Court'],[.513,.799,'Aragorn Crowned','Arwen stands beside him']],
 36:[[.287,.578,'Rivendell Revisited']],
 37:[[.283,.52,'Reclaiming the Shire']],
 38:[[.231,.411,'The Grey Havens'],[.481,.735,'Sailing West']],
 39:[[.367,.735,'Home Again','Sam, Rosie and the children']]
}
export function markers(){
 const tag=document.createElement('div')
 const title=document.createElement('span'),sub=document.createElement('small')
 sub.style.cssText='display:block;font-size:.86em;line-height:1.18;font-weight:500;margin-top:.23em;color:#fff5d4;text-shadow:0 1px 3px black,0 0 5px #000'
 tag.append(title,sub)
 tag.id='story-beat';tag.hidden=true
 document.body.append(tag)
 return (id,v,visible)=>{
  if(id===14)v=actionTime(v)
  const beat=visible&&beats[id]?.find(([a,b])=>a<=v&&v<=b)
  tag.hidden=!beat
  if(!beat)return
  if(title.textContent!==beat[2])title.textContent=beat[2]
  if(sub.textContent!==(beat[3]||''))sub.textContent=beat[3]||''
  const fade=Math.min(.021,(beat[1]-beat[0])*.17)
  tag.style.opacity=Math.min(1,(v-beat[0])/fade,(beat[1]-v)/fade)
 }
}
