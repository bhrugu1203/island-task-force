import {likeness} from '../ink'
import team from '../team.json'
import {type CaseFile,type Stage,esc,num} from './model'
import {type Progress, costs,grade,letter,elapsed} from './proof'
import {icon,button,seal} from './icons'
import './envelopes.css'
export const partner=(index:number,msg:string)=>`<div class="partner" role="status">${likeness(index)}<div><small>${team[index].name}</small>${esc(msg)}</div></div>`

export function caseSlip(file:CaseFile,stage:Stage){
 return `<aside class="brief-slip" aria-label="Case recap">
 <div><b>Case recap</b><small>${esc(file.island)}　/　${esc(file.number)}</small></div>
 <p>${esc(stage.recap)}</p><p><strong>Look for</strong> ${esc(stage.seek)}</p></aside>`
}

function timeline(file:CaseFile,p:Progress,showSources=false){
 return `<ol class="findings">${p.proved.map((_,i)=>
  `<li><b>${letter(i)}</b><div>${esc(file.stages[i].reveal)}
   ${showSources?`<div class="evidence-links">${p.proved[i].map(k=>`<a href="#file-${k}" aria-label="Open file ${num(k)}" data-action="source:${k}">${icon('attach')}${num(k)}</a>`).join('')}</div>`:''}</div></li>`).join('')}</ol>`
}

export function caseSummary(file:CaseFile,p:Progress){
 const stage=file.stages[p.proved.length]
 return `<div class="envelope-scroll"><article class="paper-pad recap">
   <div class="letterhead">${seal}<b>Case recap</b></div>
   <small>${esc(file.number)}　·　${esc(file.date)}　·　${esc(file.island)}</small>
   <h2>What happened</h2><p>${esc(file.background)}</p>
   ${p.proved.length?'<h2>What you proved</h2>'+timeline(file,p):''}
   ${stage?`<div class="assignment"><b>What to look for</b><p>${esc(stage.seek)}</p></div>`:
    (file.finale?`<p>${esc(file.finale)}</p>`:'')}
 </article></div>`
}

export function answerSheet(stage:Stage,p:Progress){
 const fields=stage.fields.map(({label,options},i)=>
   `<fieldset><legend>${esc(label)}</legend><div class="answers ${options.length===4&&options.every(o=>o.length<=14)?'short':''}">${options.map((name,v)=>
     `<label><input type="radio" name="q${i}" value="${v}" data-field="${i}" ${p.answers[i]===v?'checked':''}><span>${esc(name)}</span></label>`).join('')}</div></fieldset>`).join('')
 return `<div class="envelope-scroll"><div class="form paper-pad"><div class="letterhead">${seal}<b>Statement of findings</b></div>
    <p>${esc(stage.brief)}</p>${fields}</div></div>`
}
export function hintSheet(stage:Stage,count:number){
 const labels=['Nudge','Name a file','Reveal answer']
 return `<div class="envelope-scroll"><div class="paper-pad hintpad">
 <h2>Ask the team</h2>
 ${stage.hints.slice(0,count).map((msg,k)=>partner((stage.partner+k)%4,msg)).join('')}
 ${count<3?button('takeHint',labels[count]+'　−'+costs[count]+' points','hint','gold'):'<p>All three hints used.</p>'}
 </div></div>`
}
export function resultView(file:CaseFile,p:Progress,actions:string){
 const {letter:mark,points,delay,help,missed}=grade(p,file.id.startsWith('daily'))
 const hints=p.hints.reduce((a,n)=>a+n,0)
 return `<header class="bar">${button('leave','Shelf','back')}<b>Case report</b></header><div class="envelope-scroll"><div class="paper-pad results">
 <div class="closed-stamp">CASE CLOSED</div><div class="grade-row"><div><small>${file.number}　/　${esc(file.island)}</small><h1>${esc(file.name)}</h1></div><div class="grade">${mark}</div></div>
 <div class="score"><div>${icon('clock')}${elapsed(p.elapsed)}</div><div>${hints} hints</div><div>${p.wrong} wrong</div></div>
 <section class="recap"><h2>What happened</h2>${timeline(file,p,true)}</section>
 ${file.finale?`<p>${esc(file.finale)}</p>`:''}
 ${file.teaser?`<div class="teaser">${esc(file.teaser)}</div>`:''}
 <div class="deductions"><b>${points} / 100</b><span>Time −${delay}　Hints −${help}　Guesses −${missed}</span></div>
 </div></div><div class="report-actions">${actions}</div>`
}
export function reveal(file:CaseFile,p:Progress){
 const i=p.proved.length-1,stage=file.stages[i],next=file.stages[i+1]
 return `<div class="envelope-scroll"><div class="verdict"><div class="envelope">
   <div class="insert"></div><div class="flap"></div><div class="tear-line"></div><div class="wax">${seal}</div><div class="mail-id">UNSEAL  /  ${letter(i)}</div><div class="approved">VERIFIED</div>
 </div><div class="reveal-note"><b>Finding ${letter(i)}</b><p>${esc(stage.reveal)}</p></div>
 ${button('openSeal',next?'Open '+letter(i)+'　·　'+next.exhibits.length+' new file'+(next.exhibits.length===1?'':'s'):'Open '+letter(i)+'　·　Close case','envelope','gold')}
 </div></div>`
}
