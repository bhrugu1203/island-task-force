import {type Bookmark,type CaseFile,type Exhibit,type Stage,num} from './model'
import type {Progress} from './proof'

export function restore(file:CaseFile,p:Progress):Bookmark{
  const stage=p.proved.length
  const current=file.stages[stage]
  const mark=p.desk.place
  const atDesk:Bookmark={view:'desk',stage}
  if(!current||p.pending)return atDesk
  const complete=current.fields.every((f,i)=>!!f.options[p.answers[i]])
  // Even the first release saved the selected files, but had no page marker.
  if(!mark)return {...atDesk,view:complete&&p.attached.length?'attach':p.answers.length?'answer':'desk'}
  if(mark.stage!==stage)return atDesk
  if(mark.view==='read'&&file.stages.slice(0,stage+1).some(s=>s.exhibits.some(e=>e.id===mark.file))){
    return {...mark,proof:mark.proof&&complete}
  }
  if(mark.view==='attach'&&complete||mark.view==='answer')return mark
  return atDesk
}

const normalize=(value:string)=>value.normalize('NFD').replace(/\p{Mark}|[ʻ’']/gu,'').toLowerCase()
export function matches(e:Exhibit,query:string){
  const words=normalize(query.trim())
  if(!words)return true
  if(/^#\d+$/.test(words))return +words.slice(1)===e.id
  // Only fields printed on the front. Sealed content, hints and author notes are never indexed.
  const print=normalize([num(e.id),e.title,e.source,e.body,e.caption,e.sign,e.stamp,...e.rows?.flat()??[]].join(' '))
  return words.split(/\s+/).every(word=>print.includes(word))
}

export function nextInPacket(stage:Stage,id:number,seen:number[]){
  const docs=stage.exhibits,pos=docs.findIndex(e=>e.id===id)
  if(pos<0)return
  return [...docs.slice(pos+1),...docs.slice(0,pos)].find(e=>!seen.includes(e.id))
}
