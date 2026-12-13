import {type Bookmark,type CaseFile,type Stage} from './model'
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

export function nextInPacket(stage:Stage,id:number,seen:number[]){
  const docs=stage.exhibits,pos=docs.findIndex(e=>e.id===id)
  if(pos<0)return
  return [...docs.slice(pos+1),...docs.slice(0,pos)].find(e=>!seen.includes(e.id))
}
