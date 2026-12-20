// Map data © OpenStreetMap contributors, ODbL 1.0. See LONDON-WORLDBUILDER.md
import d0 from './london-blocks/district-00.js';
import d1 from './london-blocks/district-01.js';
export const frontDistricts=[d0,d1];
export const rearDistricts=[
 ()=>import('./london-blocks/district-02.js'),
 ()=>import('./london-blocks/district-03.js'),
 ()=>import('./london-blocks/district-04.js'),
 ()=>import('./london-blocks/district-05.js'),
 ()=>import('./london-blocks/district-06.js'),
 ()=>import('./london-blocks/district-07.js'),
 ()=>import('./london-blocks/district-08.js'),
];
export const mapTotals={
 "greens": 625,
 "sourceBuildings": 26771,
 "meshes": 25984,
 "buildings": 25931,
 "estimated": 14142,
 "front": 1172,
 "clipped": 454,
 "behind100": 23216,
 "behind300": 14729,
 "tagged": 11789,
 "bespoke": 26,
 "ponds": 30,
 "covered": 685,
 "nonStanding": 65,
 "slivers": 64,
 "streetWays": 7212,
 "trees": 2501
};
