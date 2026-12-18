import {type CaseFile,esc} from './model'
import {contact} from './brief'
import {seal,icon,button} from './icons'
import {shore} from './shore'
import {line,many,path,group,print,ink} from './draw'
import {fx} from './sound'
import './dispatch.css'

// A coast survey spread, the subject print and a strip of weathered scene tape.
const hazard=many(5,n=>path(`M${n*14} 0h7l-12 22h-7z`,ink))
const tape=group('translate(-12 246) rotate(-6)',
 path('M-4 0H440V22H-4Z','#efba43')+line('M-4 1H440M-4 21H440',ink,1)+hazard+
 print(210,16,'POLICE LINE   •   DO NOT CROSS',13)+group('translate(345 0)',hazard))
export function jacket(file:CaseFile){
 return `<div class="dispatch-picture" aria-hidden="true">
    <svg class="steps-print" viewBox="0 44 400 222" preserveAspectRatio="xMidYMid slice">${shore.steps}${tape}</svg>
    ${contact(file)}<b>Haleʻiwa · Oʻahu</b>
  </div>`
}
export const loopStrip=()=>`<div class="loop-strip">${[['search','Look'],['envelope','Pick'],['attach','Attach proof']].map(([i,t])=>`<b>${icon(i)}${t}</b>`).join('')}</div>`
export const dispatchFile=(file:CaseFile)=>`<article class="paper-pad dispatch-file">
  ${jacket(file)}
  <div class="dispatch-copy">
   <div class="dispatch-byline">${esc(file.number)}　 /　${esc(file.date)}</div>
   <h1>${esc(file.name)}</h1>
   <p>Adrian Bell came to challenge a shoreline deed. He died on the reef steps.</p>
   <strong>You’re the detective. Was it really a drowning?</strong>
  </div>
  ${loopStrip()}
 </article>`

export function briefing(ui:HTMLElement,file:CaseFile,back:()=>void,teach:()=>void,begin:()=>void){
 ui.className='workspace dispatch'
 ui.onchange=null
 ui.innerHTML=`<header class="dispatch-head">${button('back','Back','back')}<div>${seal} Cold case unit</div></header>
  <div class="dispatch-scroll">${dispatchFile(file)}</div>
  <div class="dispatch-cta">${button('practice','Play tutorial','play','gold')}${button('begin','Skip to case')}</div>`
 ui.onclick=e=>{
  const cmd=(e.target as Element).closest<HTMLElement>('[data-action]')?.dataset.action
  if(cmd==='back')back()
  if(cmd==='practice'){fx('paper');teach()}
  if(cmd==='begin')begin()
 }
}
