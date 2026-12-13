import black from './cases/black.json'
import winds from './cases/winds.json'
import tide from './cases/tide.json'
import lava from './cases/lava.json'
import {read,write,type CaseFile} from './model'
import {beginCase,grade,guardSave,type Progress} from './proof'

export const boxes:CaseFile[]=[black,winds,tide,lava]
export type ShelfEntry={run:Progress,best?:Progress}
export type Season={cases:Record<string,ShelfEntry>,current?:string}
const key='itf.coldcase.season.1'
export function loadSeason():Season{
 const season=read<Season>(key,{cases:{}})
 return season?.cases&&typeof season.cases==='object'?season:{cases:{}}
}
export const cleared=(file:CaseFile,p?:Progress)=>p?.proved.length===file.stages.length&&!p.pending
export function available(season:Season,index:number){
  return index===0||!!season.cases[boxes[index-1].id]?.best
}
export function unfinished(season:Season){
 const active=boxes.map((f,i)=>({f,i,run:season.cases[f.id]?.run})).filter(({f,i,run})=>
   run&&available(season,i)&&!cleared(f,run))
 return (active.find(({f})=>f.id===season.current)??active.at(-1))?.i
}
export function defaultBox(season:Season){
 const next=boxes.findIndex(f=>!season.cases[f.id]?.best)
 if(next!==-1)return next
 const replay=boxes.findIndex(f=>!cleared(f,season.cases[f.id]?.run))
 return replay>=0?replay:boxes.length-1
}
export function session(season:Season,file:CaseFile,replay=false){
 const id=file.id
 const slot=season.cases[id]??={run:beginCase()}
 const before=slot.run
 if(replay&&cleared(file,slot.run))slot.run=beginCase()
 const progress=slot.run
 let other:Season,opening=true
 const save=guardSave(before,progress,()=>{
    other=loadSeason()
    return other.cases[id]?.run
 },()=>{
    if(cleared(file,progress)&&(!slot.best||grade(progress).points>grade(slot.best).points))
      slot.best=structuredClone(progress)
    // Another tab can work on a different box without losing either run.
    Object.assign(season.cases,other.cases,{[id]:slot})
    // Periodic saves in a background box must not steal the resume button.
    season.current=opening&&!cleared(file,progress)?id:other.current
    opening=false
    return write(key,season)
 })
 save()
 return {file,progress,save}
}
