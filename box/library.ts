import black from './cases/black.json'
import winds from './cases/winds.json'
import tide from './cases/tide.json'
import lava from './cases/lava.json'
import {read,write,type CaseFile} from './model'
import {beginCase,grade,type Progress} from './proof'

export const boxes:CaseFile[]=[black,winds,tide,lava]
export type ShelfEntry={run:Progress,best?:Progress}
export type Season={cases:Record<string,ShelfEntry>}
const key='itf.coldcase.season.1'
export const loadSeason=()=>read<Season>(key,{cases:{}})
export const cleared=(file:CaseFile,p?:Progress)=>p?.proved.length===file.stages.length&&!p.pending
export function available(season:Season,index:number){
  return index===0||!!season.cases[boxes[index-1].id]?.best
}
export function defaultBox(season:Season){
 const next=boxes.findIndex(f=>!season.cases[f.id]?.best)
 if(next!==-1)return next
 const replay=boxes.findIndex(f=>!cleared(f,season.cases[f.id]?.run))
 return replay>=0?replay:boxes.length-1
}
export function session(season:Season,file:CaseFile,replay=false){
 const slot=season.cases[file.id]??={run:beginCase()}
 if(replay&&cleared(file,slot.run))slot.run=beginCase()
 const progress=slot.run
 function save(){
   if(cleared(file,progress)&&(!slot.best||grade(progress).points>grade(slot.best).points))
      slot.best=structuredClone(progress)
   return write(key,season)
 }
 save()
 return {file,progress,save}
}
