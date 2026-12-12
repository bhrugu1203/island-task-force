import {record} from './casework'
import type {State} from './state'
import tests from './lab.json'
import items from './shore.json'
import places from './locations.json'
import './lab.css'
const job=(id:string)=>tests.find(t=>t.id===id)!
const minutes=(s:State,id:string)=>Math.ceil(job(id).duration*(s.agent===2&&id!=='dna'?.8:1))
export function openSite(s:State,i:number){return i<2||tests.some(t=>t.place===i&&s.reports.includes(t.id))}
function gate(s:State,id:string){
 const t=job(id)
 if(!t)return 'Invalid test'
 if(!s.seals[t.source])return 'Log custody first'
 if(t.source==='phone'&&!s.orders.includes('phone'))return 'Phone order needed'
 if(id==='dna'&&!s.ref)return 'ME reference required'
 return ''
}
function available(s:State){return tests.filter(t=>s.clues.includes(t.source)&&(!t.requires||s.reports.includes(t.requires))&&!s.reports.includes(t.id)&&!s.queue.includes(t.id))}
export function processLab(s:State,action:string){
 const id=action.slice(4)
 if(action.startsWith('add-')&&!gate(s,id)&&available(s).some(t=>t.id===id))s.queue.push(id)
 if(action.startsWith('del-'))s.queue=s.queue.filter(x=>x!==id)
 if(action==='run'&&s.queue.length&&!gate(s,s.queue[0])){
 const current=s.queue.shift()!
 s.elapsed+=minutes(s,current)
 record(s,'Lab receipt and return • '+job(current).source+' / '+job(current).method);s.reports.unshift(current)
 }
}
export function footage(clear:boolean){
 return `<svg class="footage" viewBox="0 0 350 170" style="filter:blur(${clear?0:5}px)" aria-label="Lobby camera frame">
 <rect width="350" height="170" fill="#748f90"/><path fill="#1c3540" d="M0 0H240V118H0Z"/><path stroke="#b2d4c6" stroke-width="6" d="M50 0V118M134 0V118M210 0V118M0 94H235"/>
 <path fill="#26333b" d="M80 170V88Q120 58 151 88V170Z"/><circle cx="117" cy="56" r="23" fill="#1f252a"/>
 <path fill="#173043" d="M161 111V54Q187 9 214 54L222 111Z"/><path fill="#e6efdf" d="M151 170L158 92Q185 63 221 94L237 170Z"/>
 <path fill="#15568c" d="M184 113L278 105L283 154L189 163Z"/>
 <text x="194" y="144" fill="white" font-size="10" transform="rotate(-5 194 144)">PACIFIC TITLE</text>
 <text x="245" y="62" font-size="21" fill="#123">Waikīkī</text><text x="10" y="18" fill="white" font-family="monospace">CAM 02 • 05:06:20</text></svg>`
}
export function lab(s:State){
 const opts=available(s)
 return `<small>FORENSICS / ${s.agent===2?'EMI • 20% LESS TIME EXCEPT DNA':'STANDARD'}</small>
 <button data-id="book-custody">Custody & orders</button><p>Rush preliminary findings. DNA takes 72h and can follow the 48h case window. Final reports follow later.</p><div class="lab"><div><h4>Available tests</h4>
 ${opts.map(t=>`<button data-id="add-${t.id}" ${gate(s,t.id)?"disabled":""}><span>${t.method}<sub>${items.find(i=>i.id===t.source)?.name}</sub></span> ${gate(s,t.id)||'+'+minutes(s,t.id)+'m'}</button>`).join('')||'<p>No additional tests available for current samples.</p>'}
 <h4>Queue · ${s.queue.reduce((n,id)=>n+minutes(s,id),0)} min</h4>
 ${s.queue.map(id=>`<button data-id="del-${id}">${job(id).method} <span>Remove ×</span></button>`).join('')}
 ${s.queue.length?`<button class="accent" data-id="run">${gate(s,s.queue[0])||"Run next · "+minutes(s,s.queue[0])+" min →"}</button>`:'Select a test to queue it.'}</div>
 <div><h4>Results / ${s.reports.length}</h4>
 ${s.reports.includes('dump')?footage(s.reports.includes('frame')):''}
 ${s.reports.map(id=>{const t=job(id);return `<details open><summary>${t.method}</summary>${t.result}${t.place>=0?`<button data-id="map">View ${places[t.place].name} →</button>`:''}</details>`}).join('')||'<div class="scan"></div>Completed reports appear here.'}</div></div>`
}
