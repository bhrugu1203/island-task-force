import type {Exhibit} from './model'
import {grainPlate} from './draw'
import {shore} from './shore'
export * from './draw'
const scenes:Record<string,string>={...shore}
export function plan(d:Exhibit){
 const art=scenes[d.image!]
 if(!art)throw new Error('Missing art for '+d.title)
 return art
}
export function photo(d:Exhibit){return plan(d)+grainPlate(d.id)}
