import {likeness} from './ink'
import {pursuit} from './run'
import {board} from './board'
import {statewide} from './fleet'
import {interview,roster} from './interview'
import {notebook} from './casework'
import {lab} from './lab'
import {log} from './field'
import team from './team.json'
import {island} from './island'
import {cases,type State} from './state'
import './hq.css'
export function portrait(i:number){return likeness(i)}
const icons=[
'M3 8V5H13L17 9H29V26H3ZM4 13H28M9 18H21M9 22H17',
'M3 9L16 3L29 9V23L16 29L3 23ZM3 9L16 15L29 9M16 15V29M10 6L23 12V17',
'M16 16A6 6 0 1 0 16 4A6 6 0 1 0 16 16M6 29Q6 19 16 19Q26 19 26 29M25 6Q32 13 25 16M27 19L31 26M7 6Q0 13 7 16M5 19L1 26',
'M2 8L11 4L21 8L30 4V24L21 28L11 24L2 28ZM11 4V24M21 8V28']
export const labels=['Case files','Evidence locker','Team','Island map']
export function hub(panel:string,s:State,beat=false,inner=false){
 const c=cases.find(x=>x.id===s.id)!
 const clock=(n:number)=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':')
 const time=(c.start+s.elapsed)%1440
 const active=team[s.agent]
 let inside=panel.startsWith('book-')?notebook(s,panel.slice(5)):''
 if(panel.startsWith('talk-'))inside=interview(s,panel==='talk-nora'?'nora':'dean',beat)
 if(panel==='command')inside=pursuit(s)
 if(panel==='wall')inside=board(s)
 if(panel==='case')inside=`<small>EPISODE 0${c.episode} / ${c.location}</small><h3>${c.title}</h3><p>${c.brief}</p><strong>${c.objective}</strong>${roster(s)}<button data-id="wall">Evidence board</button><button data-id="tv-start:0">Black Sand · Supplement 7B</button><button data-id="files">Season archive</button><button data-id="replay">Replay opening</button><details><summary>Command replay · no save changes</summary><div class="tabs"><button data-id="practice-0">H-3</button><button data-id="practice-1">Chinatown</button><button data-id="practice-2">Harbor</button></div></details>`
 if(panel==='lab')inside=lab(s)
 if(panel==='locker')inside=`<small>PROPERTY LOG / ${s.clues.length} ITEMS</small><h3>Evidence locker</h3><button data-id="wall">Evidence board</button><button class="accent" data-id="lab">Forensics lab →</button>${s.clues.length?log(s):'<p>No evidence logged yet. Check the island map for the first search site.</p>'}<button data-id="map">Island map →</button>`
 if(panel==='team')inside=`<small>SELECT FIELD LEAD</small><div class="roster">${team.map((a,i)=>`<button data-id="agent${i}" aria-pressed="${s.agent===i}">${portrait(i)}<em>${a.name}</em>${a.role}</button>`).join('')}</div><strong>${active.skill}</strong><p>${active.bio} <q>${active.line}</q></p>`
 if(panel==='chain')inside=statewide(s)
 if(panel.startsWith('region-'))inside=island(s,0,+panel.slice(7))
 if(['map','city','site'].includes(panel))inside=island(s,['map','city','site'].indexOf(panel))
 if(inner)return inside
 return `<div class="windows"></div>
 <header><i>★</i> HONOLULU HQ <time>${clock(time)} HST</time><button class="journal" data-id="book-facts">Notebook</button><button data-id="exit">Save & exit</button></header>
 ${inside?`<article><button class="close" data-id="hq">← HQ</button>${inside}</article>`:`<aside><small>${s.operation===2?'CASE CLOSED':'ACTIVE CASE'} &nbsp; / &nbsp; 0${c.episode}</small><h3>${c.title}</h3><strong>◷ ${clock(Math.abs(c.deadline-s.elapsed))} ${s.elapsed>c.deadline?"OVERDUE":"LEFT"}</strong></aside>
 <nav><div class="status">● &nbsp; OPERATIONS <span>LEAD &nbsp; / &nbsp; ${active.name}</span></div><div class="apps">${labels.map((label,i)=>`<button data-id="${['case','locker','team','map'][i]}"><svg viewBox="0 0 32 32"><path d="${icons[i]}"/></svg>${label}</button>`).join('')}</div></nav>`}`
}
