import type {Exhibit} from './model'
import {ink,ivory,coral,group,rect,line,path,circle,print,grainPlate} from './draw'
import {dailyArt,dryPallet,ledgerBoxes,platformScale} from './dailyArt'
import {shore} from './shore'
import {wharf} from './wharf'
import {hilo} from './hilo'
import {wailea} from './wailea'
export * from './draw'
const dailyParcel=rect(0,0,400,300,'#495d57')+rect(18,26,364,110,'#37453e')+
   print(200,65,'ARCHIVE • RETURNS',27,ivory)+path('M0 148L400 119V300H0Z','#a57650')+
   group('rotate(-6 200 180)',rect(96,81,220,135,'#dbb474')+rect(188,81,27,135,'#f2d7a6')+
     rect(108,157,121,40,ivory)+print(169,184,'RETURNS',23)+line('M94 126H315M263 81V216',ink,3)+circle(263,125,14,coral))+
   path('M0 74L52 99 76 102 133 123 135 133 105 127 130 145 127 154 99 146 117 161 110 167 60 150 0 139Z','#ce9564')+
   path('M400 169L326 173 298 163 273 169 273 181 285 183 268 208 271 223 313 221 400 232Z','#b97552')
const scenes:Record<string,string>={...shore,...wailea,...wharf,...hilo,dailyParcel,dryPallet,ledgerBoxes}
export function plan(d:Exhibit){
 // The same printed gross reading drives both the display and the photo strip.
 if(d.image==='dailyScale'){
    const reading=d.caption?.match(/^(\d+ kg)\s+GROSS$/)?.[1]
    if(!reading)throw new Error('Missing weight for '+d.title)
    return platformScale(reading)
 }
 const art=d.panel?dailyArt[d.image!]?.(d.panel):scenes[d.image!]
 if(!art)throw new Error('Missing art for '+d.title)
 return art
}
export function photo(d:Exhibit){return plan(d)+grainPlate(d.id)}
