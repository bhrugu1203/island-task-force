import type {Exhibit} from './model'
import {grainPlate} from './draw'
import {shore} from './shore'
import {wharf} from './wharf'
import {hilo} from './hilo'
import {wailea} from './wailea'
export * from './draw'
const scenes:Record<string,string>={...shore,...wailea,...wharf,...hilo}
export function plan(d:Exhibit){
 const art=scenes[d.image!]
 if(!art)throw new Error('Missing art for '+d.title)
 return art
}
export function photo(d:Exhibit){return plan(d)+grainPlate(d.id)}
