import {type CaseFile,type Stage,esc,num} from './model'
import {type Progress,validSources} from './proof'
import {paper} from './paper'
import './connections.css'

// Present copies in reasoning order. Never replace a player's evidence with a canonical solution.
export function credits(stage:Stage,ids:number[]){
 const route=stage.routes.find(groups=>validSources({...stage,routes:[groups]},ids))
 return ids.map(id=>{
   const index=route?.findIndex(group=>group.includes(id))??-1
   return {id,index,tag:stage.link.tags[index]??''}
 }).sort((a,b)=>a.index-b.index)
}

export function connections(file:CaseFile,p:Progress,i:number,inspectable:boolean){
 const stage=file.stages[i],ids=p.proved[i]
 if(!stage||!ids?.length)return ''
 const exhibits=file.stages.slice(0,i+1).flatMap(packet=>packet.exhibits)
 const pieces=credits(stage,ids)
 const cord=pieces.length===2?'M25 3Q50 25 75 3':'M16.667 3Q31 19 50 3Q69 27 83.333 3'
 const tag=inspectable?'a':'span'
 return `<div class="connection" style="--papers:${pieces.length}" role="group" aria-label="Filed evidence">
   <svg class="string" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true">
     <path d="${cord}" vector-effect="non-scaling-stroke"/>
   </svg>
   ${pieces.map(({id,tag:fact})=>{
      const doc=exhibits.find(e=>e.id===id)
      if(!doc)return ''
      const label=num(id)+' · '+doc.title
      const attrs=inspectable?`href="#file-${id}" data-action="source:${id}" title="${esc(label)}" aria-label="Open file ${esc(label)} · ${esc(fact)}"`:''
      return `<${tag} class="evidence-sample" ${attrs}>
        <i class="tack" aria-hidden="true"></i>
        <span class="proof-print">${paper(file,doc,'front',p.desk.highlights[id+'-front'],true)}<strong>${num(id)}</strong></span>
        <span class="fact-tag">${esc(fact||doc.title)}</span>
      </${tag}>`
   }).join('')}
 </div>`
}
