import {likeness} from '../ink'
import {type CaseFile,esc} from './model'
import {hilo} from './hilo'
import {ink,ivory,rect,line,group,many,path,strokeFill,sky,ridge,ripples,print,grainPlate} from './draw'

const pier=sky('#9eafb3','#decfa3')+ridge(96)+rect(0,94,400,206,'#397176')+
 ripples(112,150)+path('M0 222L400 161V300H0Z','#ad8d6f')+
 line('M68 218L365 166M86 249L392 186M104 285L420 219',ink,2)+
 line('M296 128V0M345 123V32L254 66M70 166V10L150 118',ink,6)+
 strokeFill('M19 100L392 87 353 130 68 153Z','#43555b',ink,3)+
 path('M49 131L362 113 354 124 65 148Z','#984334')+
 group('rotate(-6 200 180)',
   strokeFill('M96 106H259L305 135V246H96Z','#daab70')+
   path('M259 105L305 133V244L259 209Z','#8e673f')+
   many(6,i=>line(`M102 ${136+i*17}H296`,'#785436',1.6))+
   path('M96 108L125 81 221 84 299 107 316 150 254 137 202 161 141 144 88 152Z','#317875')+
   path('M135 89L144 143 100 149ZM170 85L203 160 198 117 208 127 246 139 233 91Z','#225453')+
   line('M117 86L126 242M263 90L272 243',ink,8)+
   line('M73 141L311 132M119 88L126 242M263 90L272 243',ivory,2)+
   rect(142,172,117,41,ivory)+print(200,200,'PUMPS',26))+
 line('M18 257Q66 236 101 278T206 277','#e8c49d',9)
const printCard=(svg:string)=>`<svg viewBox="80 0 240 300" aria-hidden="true" class="case-photo">${svg}${grainPlate(3)}</svg>`
const images:Record<string,string>={adrian:likeness(29),june:likeness(16),cargo:printCard(pier),archive:printCard(hilo.ash)}
export function contact(file:CaseFile){
 const photo=file.subject&&images[file.subject.print]
 return photo?`<span class="contact-print" aria-hidden="true">${photo}<i class="clip"></i></span>`:''
}
export function subjectHeader(file:CaseFile){
 const info=file.subject
 if(!info)return ''
 return `<div class="case-profile">
    ${contact(file)}
    <div><small>${esc(info.inquiry)}</small>
    <h2>${esc(info.name)}</h2>
    <span>${esc(info.location)} · ${esc(file.island)}</span>
    <small class="case-meta"><span>${esc(file.date)}</span><span>${esc(file.number)}</span></small></div>
 </div>`
}
