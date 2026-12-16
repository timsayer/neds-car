// Long-form one-way journey routes. They are compressed scenic adaptations,
// not turn-by-turn reproductions of the real roads.
export const ROUTE66=13,ARCTIC=14,VENICE_DOLOMITES=15,LANDS_END=16,NULLARBOR=17,SILK_ROAD=18;
const route=(name,feature,length,path,stops)=>({name,feature,length,path,journey:true,stops});
export const journeys={
 [ROUTE66]:route('Route 66','Chicago • desert towns • neon motels • Santa Monica',11200,[[0,0],[180,-40],[350,-15],[520,-120],[700,-180],[880,-100],[1030,-240],[1170,-220],[1320,-330],[1470,-270],[1620,-390],[1770,-340]],['Chicago','St Louis','Oklahoma','Amarillo','Santa Monica']),
 [ARCTIC]:route('Arctic Ice Road','Frozen lakes • aurora • snowstorm • polar checkpoint',9800,[[0,0],[140,-80],[280,-160],[390,-310],[350,-480],[470,-630],[650,-700],[820,-820],[1010,-760],[1180,-900],[1360,-840]],['Whitehorse','Frozen Lake','Polar Station']),
 [VENICE_DOLOMITES]:route('Venice to the Dolomites','Venice • vineyards • mountain tunnels • Dolomite pass',8600,[[0,0],[160,-20],[300,-100],[390,-250],[520,-330],[680,-300],[790,-440],[760,-610],[900,-760],[1080,-820],[1230,-970],[1390,-1030]],['Venezia','Treviso','Cortina','Dolomites']),
 [LANDS_END]:route("Land's End to John o' Groats",'Atlantic coast • moors • lochs • Highland finish',10500,[[0,0],[130,-70],[240,-180],[210,-330],[350,-470],[510,-520],[640,-660],[800,-710],[930,-860],[1080,-900],[1210,-1050],[1380,-1110]],['Land’s End','Bristol','Liverpool','Edinburgh','John o’ Groats']),
 [NULLARBOR]:route('Nullarbor Run','Australia • roadhouses • long straights • fuel strategy',12000,[[0,0],[220,-20],[460,-35],[700,-20],[940,-80],[1180,-55],[1420,-110],[1660,-90],[1900,-140],[2140,-120],[2380,-170]],['Ceduna','Nullarbor Roadhouse','Madura','Eucla','Norseman']),
 [SILK_ROAD]:route('Silk Road','Istanbul • Samarkand • desert passes • mountain frontier',11800,[[0,0],[150,-100],[290,-130],[410,-260],[560,-330],[690,-470],[850,-520],[1000,-680],[1160,-730],[1320,-860],[1470,-930],[1600,-1080]],['Istanbul','Cappadocia','Samarkand','Pamir Gate'])
};
export const journeyList=Object.values(journeys);
