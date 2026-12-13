import {emptyDesk, type Stage, type CaseFile} from './model'

export function beginCase(){
  return {
    desk:emptyDesk(), proved:[] as number[][], wrong:0, hints:[] as number[],
    answers:[] as number[], attached:[] as number[], elapsed:0, pending:false
  }
}
export type Progress=ReturnType<typeof beginCase>

export function validSources(stage:Stage,ids:number[]){
  if(ids.length<2||ids.length>3||new Set(ids).size!==ids.length)return false
  // A different exhibit must establish each fact. A third source may corroborate one.
  function covers(groups:number[][],left:number[]):boolean{
    if(!groups.length)return true
    return left.some(n=>groups[0].includes(n)&&covers(groups.slice(1),left.filter(v=>v!==n)))
  }
  return stage.routes.some(groups=>
    ids.every(n=>groups.some(g=>g.includes(n)))&&covers(groups,ids))
}
export function validate(stage:Stage,answers:number[],ids:number[]){
  if(answers.length!==stage.fields.length||stage.fields.some((f,k)=>!f.options[answers[k]]))
    return 'Choose an answer for each part.'
  if(ids.length<2)return 'Attach at least two records.'
  if(!validSources(stage,ids))return stage.misses[0]
  if(stage.fields.some((f,k)=>answers[k]!==f.correct))return stage.misses[1]||'Check your conclusion against those records.'
  return ''
}
export function submit(file:CaseFile,p:Progress){
  const stage=file.stages[p.proved.length]
  if(p.pending||!stage)return 'Envelope already cleared.'
  const mistake=validate(stage,p.answers,p.attached)
  if(mistake){
    if(p.attached.length>=2&&stage.fields.every((f,i)=>f.options[p.answers[i]]))p.wrong++
    return mistake
  }
  p.proved.push(p.attached.slice());p.pending=true
  p.answers=[];p.attached=[]
  return ''
}
export const costs=[5,11,16]
export function grade(p:Progress,mini=false){
  const minutes=p.elapsed/60000
  const delay=Math.min(12,Math.ceil(Math.max(0,minutes-(mini?10:75))/(mini?1:5)))
  const help=p.hints.reduce((sum,h)=>sum+costs.slice(0,h).reduce((a,b)=>a+b,0),0)
  const missed=p.wrong*4
  const points=Math.max(0,100-delay-help-missed)
  return {points,letter:points>=97?'S':points>=85?'A':points>=70?'B':'C',delay,help,missed}
}
export const letter=(index:number)=>String.fromCharCode(65+index)
export const elapsed=(ms:number)=>{
  const sec=Math.floor(ms/1000)
  return [Math.floor(sec/60),sec%60].map(x=>String(x).padStart(2,'0')).join(':')
}

export type SaveStatus=boolean|'changed'
// Timer ticks and scroll position may differ across tabs viewing the same file.
// A new theory, hint, seal or mark takes precedence over a stale tab's autosave.
export function guardSave(before:Progress,progress:Progress,latest:()=>Progress|undefined,commit:()=>boolean){
 const state=(p:Progress)=>JSON.stringify({...p,elapsed:0,desk:{...p.desk,scroll:0,place:undefined}})
 let saved=state(before)
 return ():SaveStatus=>{
   const other=latest()
   if(other&&state(other)!==saved)return 'changed'
   if(other&&before===progress)progress.elapsed=Math.max(progress.elapsed,other.elapsed)
   const result=commit()
   if(result)saved=state(progress)
   return result
 }
}
