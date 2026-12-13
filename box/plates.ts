import type {Exhibit} from './model'
import {ink,ivory,coral,hatched,group,rect,line,path,circle,print,grainPlate} from './draw'
import {dailyArt} from './dailyArt'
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
const dailyScale=rect(0,0,400,300,'#9ca797')+rect(45,197,332,60,ink)+
  rect(79,32,236,159,'#c79a63')+hatched(168,58,15,28,'#965e3b')+
  line('M132 31V190M282 31V190',ink,11)+rect(115,86,164,59,ivory)+print(195,124,'ART CLUB',26)+
  rect(128,210,144,32,'#b3d4be')+print(201,234,'GROSS • kg',20)
const scenes:Record<string,string>={...shore,...wailea,...wharf,...hilo,dailyParcel,dailyScale}
export function plan(d:Exhibit){
 const art=d.panel?dailyArt[d.image!]?.(d.panel):scenes[d.image!]
 if(!art)throw new Error('Missing art for '+d.title)
 return art
}
export function photo(d:Exhibit){return plan(d)+grainPlate(d.id)}
