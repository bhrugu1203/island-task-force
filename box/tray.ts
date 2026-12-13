import {type Exhibit,type Stage,esc,num} from './model'
import {type Progress,minimum,unchanged,validSources} from './proof'
import {icon,button} from './icons'
import './tray.css'

/** Each slip is a second label for the same exhibit checkbox. It never changes the answer. */
export function proofSlips(stage:Stage,p:Progress,find:(id:number)=>Exhibit){
 const count=Math.max(minimum(stage),p.attached.length)
 return Array.from({length:count},(_,n)=>{
   const k=p.attached[n]
   if(!k)return `<span class="slot open">${icon('attach')}<span class="sr-only">Empty proof slot ${n+1}</span></span>`
   const e=find(k)
   return `<label class="slot filled" for="exhibit-${k}" data-action="remove:${k}" title="Uncheck ${num(k)} · ${esc(e.title)}">
    <span><b>${num(k)}</b>${icon('close')}</span><strong>${esc(e.title)}</strong></label>`
 }).join('')
}
export function proofBar(stage:Stage,p:Progress,find:(id:number)=>Exhibit){
 const theory=stage.fields.map((f,n)=>esc(f.options[p.answers[n]])).join(' · ')
 return `<div class="filing"><div class="proof-caption"><b>${instruction(stage,p)}</b><span>${theory}</span></div>
  <div class="slips" role="status" aria-label="Your proof">${proofSlips(stage,p,find)}</div></div>`
}
export function instruction(stage:Stage,p:Progress){
 const min=minimum(stage)
 if(unchanged(p)&&!validSources(stage,p.attached))return '× Swap a file'
 return p.attached.length>=min?p.attached.length+' attached':'Check '+min+' files'
}
export function proofActions(stage:Stage,p:Progress){
 const min=minimum(stage),n=p.attached.length,stale=unchanged(p)
 if(stale&&validSources(stage,p.attached))return button('answer','Edit answer','back','gold')
 const text=n<min?'Submit · '+n+'/'+min:'Submit proof'
 return button('answer','Answer','back')+button('submit',text,'envelope','gold',n<min||stale?'disabled':'')
}
export function inspectButtons(id:number,p:Progress){
 const selected=p.attached.includes(id),full=!selected&&p.attached.length>=3
 return button('return','Proof','back')+button('toggle:'+id,
   full?'Remove one first':(selected?'Remove ':'Attach ')+num(id),selected?'close':'attach','gold',full?'disabled':'')
}
