// New York. The game uses a closed street course at a uniform city scale.
// Real bridge centre lines and cross streets, with a racing cut through the
// Battery and the Washington Square pedestrian plaza. Bridge lengths in
// this file describe the entire playable deck, not the engineering span.
// https://www.nyc.gov/html/dot/html/infrastructure/brooklyn-bridge.shtml
// https://www.nyc.gov/html/dot/html/infrastructure/manhattan-bridge.shtml
// https://www.nyc.gov/assets/planning/download/pdf/plans/dumbo/dumbo_locator.pdf
// https://s-media.nyc.gov/agencies/lpc/lp/0899.pdf
const line=[
 [40.70275,-73.99297,'Brooklyn Heights'],[40.70403,-73.99454],
 [40.70606,-73.99699,'Brooklyn Bridge',1005],
 [40.7081,-73.99946],[40.70961,-74.00129],[40.71088,-74.00282],
 [40.71180,-74.00392,'Park Row'],[40.71247,-74.00505],
 [40.71223,-74.00693,'City Hall Park'],[40.71111,-74.00809,'Woolworth Building'],
 [40.71034,-74.00878],[40.70836,-74.01064,'Broadway'],
 [40.70744,-74.01153,'Wall Street'],[40.70573,-74.01302],
 [40.70469,-74.01384,'Bowling Green'],[40.70344,-74.01450],
 [40.70230,-74.01404,'State Street'],[40.70184,-74.01402],
 [40.70151,-74.01491,'The Battery'],[40.70234,-74.01641],[40.70312,-74.01700],
 [40.70413,-74.01691,'Castle Clinton'],[40.7049,-74.01604],
 [40.70623,-74.01558,'West Street'],[40.70835,-74.01443],
 [40.71028,-74.01379,'Liberty Street'],[40.71280,-74.01389,'One World Trade Center'],
 [40.71600,-74.01323],[40.71970,-74.01295,'Tribeca'],[40.72265,-74.01260],
 [40.72580,-74.01180,'Canal Street West'],[40.7291,-74.01071],
 [40.73309,-74.01017,'Pier 40'],[40.73702,-74.01002],[40.73948,-74.00959,'West Village'],
 [40.74164,-74.00878,'Little Island'],[40.74377,-74.00845],[40.74701,-74.00754,'Chelsea Piers'],
 [40.75078,-74.00655],[40.75420,-74.00457,'Hudson Yards'],[40.75709,-74.00231],
 [40.76156,-73.99918,'Twelfth Avenue'],[40.76017,-73.99600],[40.75876,-73.99296,'Hell’s Kitchen'],
 [40.75734,-73.98987],[40.75587,-73.98648,'Times Square'],
 [40.75522,-73.98493],[40.75460,-73.98359,'Bryant Park'],[40.75338,-73.9809,'Fifth Avenue'],
 [40.75262,-73.97932],[40.75196,-73.97752,'Grand Central Terminal'],
 [40.7507,-73.97846,'Park Avenue'],[40.74918,-73.97955],
 [40.74692,-73.98121,'East 34th Street'],[40.74756,-73.98282],
 [40.74840,-73.98458,'Empire State Building'],[40.74591,-73.98637],[40.74338,-73.98824,'Madison Square'],
 [40.74139,-73.98970,'Flatiron Building'],[40.73818,-73.99201],[40.73528,-73.99403,'Union Square West'],
 [40.73315,-73.99563],[40.73160,-73.99676,'Greenwich Village'],
 [40.73084,-73.99734,'Washington Square'],[40.72977,-73.99792],
 [40.72838,-73.99530,'Washington Square South'],[40.7268,-73.99638],
 [40.72551,-73.99717,'West Houston Street'],[40.72287,-73.99876,'SoHo'],
 [40.72050,-74.00026,'Spring Street'],[40.71942,-74.00111],[40.71804,-74.00192,'Canal Street'],
 [40.71739,-74.00011,'Centre Street'],[40.71695,-73.99778,'Chinatown'],
 [40.71648,-73.99665],[40.71593,-73.99573,'Bowery'],
 [40.71447,-73.99414],[40.71243,-73.99293],[40.70987,-73.99153],
 [40.70744,-73.99020,'Manhattan Bridge',1055],
 [40.70484,-73.98878],[40.70274,-73.98763,'DUMBO'],
 [40.70016,-73.98621],[40.69856,-73.98557,'Flatbush Avenue'],
 [40.69731,-73.98526],[40.69575,-73.98508,'Tillary Street'],
 [40.69604,-73.98787],[40.69645,-73.98994,'Adams Street'],
 [40.69887,-73.98923],[40.70045,-73.99023],[40.70162,-73.99159]
];
const traffic=[
 ['City Hall Park',50,1],['The Battery',28,-1],['Tribeca',16,1],
 ['West Village',-24,-1],['Hudson Yards',42,1],['Hell’s Kitchen',27,-1],
 ['Park Avenue',19,1],['Flatiron Building',71,-1],['SoHo',31,1],
 ['Flatbush Avenue',17,-1]
];
export const newYork={name:'New York',slug:'new-york',feature:'Brooklyn Bridge • Times Square • Fifth Avenue • 1¼ min',line,scale:.1972,traffic};
