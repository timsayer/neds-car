import {openingCast} from './faces.js'
import {late} from "./king.js"
import {home} from "./home.js"
import {middle} from "./towers.js"
import {moria} from './moria.js'
import {effects} from './effects.js'
import {cast} from './cast.js'
import {build} from './built.js'
import {first} from './first.js'
export function story(ctx){
 if(ctx.id<=6)ctx.models=openingCast(ctx.models)
 build(ctx);cast(ctx);effects(ctx)
 if(ctx.id<=10)first(ctx);else if(ctx.id<=16)moria(ctx);else if(ctx.id<=26)middle(ctx);else if(ctx.id<=33)late(ctx);else home(ctx)
}
