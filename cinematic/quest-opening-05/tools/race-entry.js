// Publish a second entry with the same renderer, scene files and controls.
// Keep the standalone preview (including its two-rival default) independent.
export function raceEntry(){
 return {
  name:'neds-car-race-entry',
  enforce:'post',
  generateBundle(_,bundle){
   let html=bundle['index.html'].source
   function replace(from,to){
    if(!html.includes(from))throw Error('Missing race entry marker: '+from)
    html=html.replace(from,to)
   }
   const back='<a class="menuLink" href="../?track=lord-of-the-rings&amp;v=36">‹ Main menu</a>'
   replace(' · Preview 20</title>','</title>')
   replace('<body data-state','<body data-journey data-state')
   replace('PREVIEW 20  ·','39 STAGES  ·')
   replace('<div class="brand">NED’S CAR</div>','<div class="brand"><a href="../?track=lord-of-the-rings&amp;v=36" aria-label="Back to the main menu">‹ NED’S CAR</a></div>')
   replace('<option value="2" selected>2 rivals','<option value="2">2 rivals')
   replace('<option value="8">8 rivals','<option value="8" selected>8 rivals')
   for(const id of ['homeButton','finish-home']){
    const button=html.match(new RegExp('<button [^>]*id="'+id+'"[^>]*>Back to start</button>'))?.[0]
    if(!button)throw Error('Missing navigation button '+id)
    replace(button,'<div class="routeActions">'+button.replace('Back to start','Race setup')+back+'</div>')
   }
   replace('</head>',`<style>
    #home .brand a{display:inline-flex;align-items:center;min-height:42px;padding:0 .7em;color:inherit;text-decoration:none;background:#061e2fbe;border:1px solid #ffda6688;border-radius:1.5em}
    .routeActions{display:grid;grid-template-columns:1fr 1fr;gap:1.25vmin}
    .routeActions .sub,.panel .menuLink{display:flex;align-items:center;justify-content:center;padding:.4em;margin:0;font:inherit;font-size:clamp(13px,3.55vmin,19px);border-radius:1.4vmin;text-decoration:none;white-space:nowrap}
    .panel .menuLink{background:#183962;color:#ffda66}
    .menuLink:hover,#home .brand a:hover{background:#2b5781}
    #home .modes{display:grid;grid-template-columns:1fr 1.36fr 1.03fr .81fr}
    #home .modes button{padding-inline:.08em}
    @media(orientation:portrait){#home .modes{font-size:clamp(10px,3.04vw,13px)}}
    @media(max-height:390px){#overlay .panel{padding-block:1.4vmin;gap:1vmin}}
   </style></head>`)
   this.emitFile({type:'asset',fileName:'race.html',source:html})
  }
 }
}
