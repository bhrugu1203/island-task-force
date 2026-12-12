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
export function portrait(i:number){
 const a=team[i],wide=i%2
 const hair=[
 'M45 125Q2 70 42 29Q79 -9 120 17Q167 24 151 132L134 83Q127 47 99 43Q82 66 49 67Z',
 'M37 85Q17 77 27 59Q11 31 40 32Q36 9 61 17Q74 -1 94 13Q122 -3 132 20Q165 15 153 43Q178 55 146 88L132 57L113 46L98 56L75 45L49 56Z',
 'M25 150L28 64Q25 9 90 9Q162 4 157 89L169 150L130 145L134 65L104 39L116 65L52 60L43 151Z',
 'M36 87L32 52Q36 12 88 12Q143 10 149 51L144 90L132 58L115 45H61L47 59Z'][i]
 return `<svg viewBox="0 0 180 205" aria-hidden="true" style="background:linear-gradient(125deg,${a.rim},${a.coat} 80%)">
 <path fill="#fff2" d="M0 150L170 0H90L0 90ZM0 177L180 15V9L0 171Z"/>
 <g class="breathe" style="animation-delay:-${i}s">
 <path fill="${a.hair}" d="${i===0?'M44 51Q5 85 20 172H159L144 55Z':''}"/>
 <path fill="${a.shadow}" d="M60 115L54 161L22 185L92 229L166 184L124 156L118 109Z"/>
 <path fill="${a.skin}" d="M63 137L90 155L117 136L113 164L79 202L53 164Z"/>
 <g transform="translate(${wide?-8:0} 0) scale(${wide?1.09:1} 1)">
 <path fill="${a.shadow}" d="M43 80Q20 62 37 108L49 111L56 129L82 153H101L132 127L138 108Q160 111 153 80L140 84V48L99 23L44 45Z"/>
 <path fill="${a.skin}" d="M44 53L87 30L131 45L127 79L117 97L121 111L107 133L85 148L57 125L43 92Z"/>
 <path fill="#ffdc994d" d="M44 70L55 52L92 46L73 72ZM48 94L78 99L52 106Z"/>
 <path fill="${a.shadow}" d="M87 81L80 108L94 111L99 106L87 105Z"/>
 <path fill="${a.hair}" d="${hair}"/>
 <path fill="${a.hair}" d="M50 76L59 70L80 76L79 81ZM95 77L120 69L131 74L97 82Z"/>
 <g class="blink" style="animation-delay:-${i}s"><path fill="#ffe9cc" d="M54 85Q68 80 78 87Q62 91 54 85M98 87Q111 79 124 84Q112 92 98 87"/>
 <path stroke="#121727" stroke-width="3" fill="none" d="M52 84L63 82L77 86M98 86L111 82L125 83"/><circle cx="66" cy="85" r="4"/><circle cx="110" cy="85" r="4"/></g>
 ${i===2?'<path stroke="#192436" stroke-width="4" fill="none" d="M44 79H81Q85 102 63 100Q45 99 44 79H94Q95 100 113 100Q132 99 133 79H94"/>':''}
 ${wide?'<path fill="#211929bb" d="M42 94L59 113L86 122L111 114L139 93L131 129L104 155H78L50 129Z"/>':''}
 <path fill="${wide?a.skin:'#a83741'}" d="M69 121L84 117L90 119L99 117L110 121L91 128L81 127Z"/>
 <path stroke="#391f2b" stroke-width="2" d="M70 121L91 122L109 120"/>
 <path fill="${a.rim}" d="M42 92L61 127L84 148L56 128Z"/>
 </g><path fill="${a.coat}" d="M-6 216L2 184L56 153L89 194L126 151L174 176L190 216Z"/>
 <path fill="#05182c99" d="M24 210L42 169L56 152L81 210H98L126 151L151 179L130 174L142 210Z"/>
 <path fill="${a.rim}" d="M0 192L55 154L4 181Z"/></g></svg>`
}
const icons=[
'M3 8V5H13L17 9H29V26H3ZM4 13H28M9 18H21M9 22H17',
'M3 9L16 3L29 9V23L16 29L3 23ZM3 9L16 15L29 9M16 15V29M10 6L23 12V17',
'M16 16A6 6 0 1 0 16 4A6 6 0 1 0 16 16M6 29Q6 19 16 19Q26 19 26 29M25 6Q32 13 25 16M27 19L31 26M7 6Q0 13 7 16M5 19L1 26',
'M2 8L11 4L21 8L30 4V24L21 28L11 24L2 28ZM11 4V24M21 8V28']
export const labels=['Case files','Evidence locker','Team','Island map']
export function hub(panel:string,s:State,beat=false){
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
 return `<div class="windows"></div>
 <header><i>★</i> HONOLULU HQ <time>${clock(time)} HST</time><button class="journal" data-id="book-facts">Notebook</button><button data-id="exit">Save & exit</button></header>
 ${inside?`<article><button class="close" data-id="hq">← HQ</button>${inside}</article>`:`<aside><small>${s.operation===2?'CASE CLOSED':'ACTIVE CASE'} &nbsp; / &nbsp; 0${c.episode}</small><h3>${c.title}</h3><strong>◷ ${clock(Math.abs(c.deadline-s.elapsed))} ${s.elapsed>c.deadline?"OVERDUE":"LEFT"}</strong></aside>
 <nav><div class="status">● &nbsp; OPERATIONS <span>LEAD &nbsp; / &nbsp; ${active.name}</span></div><div class="apps">${labels.map((label,i)=>`<button data-id="${['case','locker','team','map'][i]}"><svg viewBox="0 0 32 32"><path d="${icons[i]}"/></svg>${label}</button>`).join('')}</div></nav>`}`
}
