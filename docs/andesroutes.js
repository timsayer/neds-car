// Measured in race metres. Condense the distances between sights but retain
// order and direction. The fjord ferry has a continuous drive-through deck.
// https://www.nasjonaleturistveger.no/en/routes/atlanterhavsvegen/
// https://www.fjordnorway.com/en/see-and-do/tour-suggestion-by-car-andalsnes-and-trollstigen
// https://www.visitnorway.com/listings/trollstigen-viewpoint/274693/
// https://www.argentina.gob.ar/viaja-por-argentina/que-hacer/visitar-el-corazon-de-la-cordillera
// https://mendoza.ar/actividades/cruce-a-santiago-de-chile/
// https://chile.travel/en/attractions/portillo/
const stages=rows=>rows.map(([m,...info])=>[m/7500,...info]);
export const andesRoutes=[
 [41,'Atlantic Road & Trollstigen','atlantic-road','Island bridges, a fjord ferry & the Troll Ladder • 3 min',7500,
  [0,3,0,1,27,2,1,5,1,0,15,0,0,0,14,45,88,131],
  [0,18,-21,9,-22,24,-18,12,29,3,-22,0,0,28,11,-26,30,-8],
  stages([
   [0,'Kristiansund','city','Norway'],
   [420,'Kårvåg','coast'],
   [814,'Geitøya','coast'],
   [1200,'Eldhusøya','coast'],
   [1670,'Storseisundbrua','coast'],
   [2110,'Myrbærholmbrua','coast'],
   [2510,'Vevang','coast'],
   [2910,'Askevågen','coast'],
   [3320,'Bud','coast'],
   [3740,'Molde','city'],
   [4140,'Bolsøybrua','coast'],
   [4540,'Sølsnes','coast'],
   [4920,'Åfarnes','coast'],
   [5390,'Åndalsnes','city'],
   [5820,'Isterdalen','forest'],
   [6360,'Trollstigfoten','alpine'],
   [6930,'Stigfossen','alpine'],
   [7500,'Trollstigen','alpine']
  ])],
 [42,'Across the Andes','andes','Mendoza to Los Andes • Ruta 7 & Los Caracoles • 3 min',7500,
  [0,5,21,29,46,71,86,104,123,146,168,174,173,156,117,74,43,19],
  [0,-14,12,-22,31,-27,3,29,14,-14,-29,4,7,-12,39,-22,17,0],
  stages([
   [0,'Mendoza','city','Argentina'],
   [420,'Luján de Cuyo','farm'],
   [830,'Potrerillos','lagoon'],
   [1280,'Río Mendoza','desert'],
   [1690,'Uspallata','farm'],
   [2120,'Polvaredas','desert'],
   [2520,'Punta de Vacas','canyon'],
   [3050,'Los Penitentes','snow'],
   [3470,'Puente del Inca','desert'],
   [3870,'Aconcagua','snow'],
   [4270,'Las Cuevas','snow'],
   [4680,'Cristo Redentor','snow'],
   [5070,'Portillo','lagoon','Chile'],
   [5500,'Los Caracoles','alpine'],
   [6090,'Guardia Vieja','alpine'],
   [6640,'Río Blanco','highland'],
   [7140,'Valle de Aconcagua','farm'],
   [7500,'Los Andes','city']
  ])]
];
