import type {State} from './state'
import {light} from './sky'
import scenes from './pursuits.json'
import {record} from './casework'
export function environment(s:State){
 const mins=(1050+s.elapsed)%1440
 const weather=Math.floor((1050+s.elapsed)/140)%4
 return {night:light(s).night,traffic:mins>=420&&mins<570||mins>=930&&mins<1140,weather:['Trade winds','Rain','Clear','Squall'][weather],rain:weather%2===1,rough:weather===3||weather===0}
}
export const initial=()=>({turn:0,contact:3,risk:1,call:'',report:'',used:[] as string[]})
export function call(s:State,i:number,id:string){
 const q=s.command,a=scenes[i],w=environment(s)
 if(s.runs[i]||q.used.includes(id)||s.runs.indexOf(false)!==i)return
 const expert=s.agent===a.skill
 const danger=(w.rain||w.night?1:0)+(i===2?w.rough?1:0:w.traffic?1:0)
 let gain=0,risk=0,minutes=5
 if(id==='air'){
 gain=w.rain?0:w.night?1:2
 if(s.agent===2)gain++
 q.report=w.rain?'Cloud cover interrupts the air feed.':'Air unit reports continuous contact.'
 }else if(id==='agency'){
 gain=expert?3:2;risk=-1;minutes=12
 q.report='Local unit checks in. Civilian traffic diverted.'
 }else if(id==='hold'){
 risk=-3;gain=-1;minutes=8
 q.report='Civilians clear the area. The lead widens.'
 }else if(id==='follow'){
 risk=1+danger;gain=expert?3:2
 q.report='Closer contact. Bystanders are still nearby.'
 }else if(id==='relay'){
 gain=s.agent===1||s.agent===2?2:1;risk=-1;minutes=10
 q.report='Dispatch confirms a new sighting.'
 }else return
 s.elapsed+=minutes
 q.turn++;q.contact=Math.max(0,q.contact+gain);q.risk=Math.max(0,q.risk+risk);q.used.push(id)
 q.call=id
 record(s,a.name+' · '+q.report)
 if(q.turn<3&&q.risk<4)return
 const hurt=q.risk>=4
 const success=!hurt&&q.contact>=7
 if(hurt){s.credibility=Math.max(0,s.credibility-15);s.injuries++;s.elapsed+=90}
 s.runs[i]=success
 s.escape=success||hurt?'':'Maui'
 s.after=success?a.result:hurt?'Civilian injury. Medical response and review cost 90 minutes and 15 credibility. Contact lost.':'Contact lost. A witness reports a departure for Maui. Verify through authorized records.'
 if(!success)s.elapsed+=30
 record(s,a.name+' • '+s.after)
 if(success&&i===2)record(s,'Signed inventory received from harbor office.')
 s.command=initial()
}
