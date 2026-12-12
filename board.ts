import questions from './deductions.json'
import {record} from './casework'
import type {State} from './state'
import './board.css'
const cards=[
 ['receipt','Hotel café','05:17 · Card sale','▤'],
 ['paper','Parcel 7B','1998 · Title deed','✎'],
 ['exit','Rental log','06:04 · Signature','⌖'],
 ['wtransit','Manifest','Vale · Kahului','✈'],
 ['dean','Dean Orr','Hotel until 06:30','◉'],
 ['wbank','Bank return','04:46 · Nora Pike','$'],
 ['ink','Register','Pacific Title · 7B','▦'],
 ['statement','Lifeguard','Just after sunrise','☀'],
 ['frame','CCTV 02','Pacific Title · 05:02','▣']
]
const ready=(s:State,key:string)=>['dean','exit','receipt','statement'].includes(key)||s.clues.includes(key)||s.reports.includes(key)||key.startsWith('w')&&s.orders.includes(key.slice(1))
export function link(s:State,id:string){
 const q=questions[s.solved]
 if(!q)return
 if(id==='clear'){s.thread=[];s.notice='';return}
 if(id==='deduce'){
 if(s.thread.length!==3)return
 const path=s.thread.join()
 if(path===q.chain.join()||path===[...q.chain].reverse().join()){
 s.solved++;s.notice=q.result;record(s,'Breakthrough • '+q.result)
 }else{
 s.credibility=Math.max(0,s.credibility-5);s.elapsed+=30;s.notice='Unsubstantiated chain · −5 credibility · 30 min lost';record(s,s.notice)
 }
 s.thread=[];return
 }
 if(!ready(s,id)||!cards.some(([k])=>k===id))return
 if(s.thread.at(-1)===id)s.thread.pop()
 else if(s.thread.length<3&&!s.thread.includes(id))s.thread.push(id)
 s.notice=''
}
export function board(s:State){
 const q=questions[s.solved],won=questions.some(a=>a.result===s.notice)
 const coord=(key:string)=>{const i=cards.findIndex(([k])=>k===key);return [50+i%3*100,9+Math.floor(i/3)*100]}
 return `<div class="wall"><small>DEDUCTIONS · ${s.solved}/3 · ${s.credibility} CRED</small>
 <p>${q?.question??'All three chains established.'}</p>
 ${s.notice?`<strong class="${won?'solved':''}">${won?'BREAKTHROUGH • ':''}${s.notice}</strong>`:''}
 <div class="cork">${cards.map(([k,name,note,symbol],i)=>{
 const ok=ready(s,k)
 return `<button data-pin="${k}" ${ok&&q?'':'disabled'} style="--turn:${i%2?2:-2}deg" aria-pressed="${s.thread.includes(k)}"><i>${ok?symbol:'?'}</i>${ok?name:'Unfiled'}<sub>${ok?note:'Awaiting evidence'}</sub></button>`
 }).join('')}<svg viewBox="0 0 300 300" preserveAspectRatio="none"><polyline points="${s.thread.map(coord).join(' ')}"/><line/></svg>
 ${won?Array.from({length:26},(_,i)=>`<em style="--dx:${Math.cos(i*4)*380}px;--dy:${Math.sin(i*4)*340}px"></em>`).join(''):''}</div>
 ${q?`<div class="tabs"><button data-id="wall-clear">Clear string</button><button data-id="wall-deduce" ${s.thread.length!==3?'disabled':''}>Test chain • ${s.thread.length}/3</button></div><footer>Drag between pins or tap three cards in order.</footer>`:'<button data-id="book-filing">Review filing →</button>'}</div>`
}
export function wire(ui:HTMLElement,commit:(from:string,to:string)=>void){
 let start=''
 const pin=(e:PointerEvent)=>document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLButtonElement>('[data-pin]:enabled')
 ui.onpointerdown=e=>{const b=pin(e);if(!b)return;start=b.dataset.pin!;b.setPointerCapture(e.pointerId)}
 ui.addEventListener('pointermove',e=>{
 if(!start)return
 const b=ui.querySelector('[data-pin="'+start+'"]'),c=ui.querySelector('.cork'),line=c?.querySelector('line')
 if(!b||!c||!line)return
 const r=c.getBoundingClientRect(),p=b.getBoundingClientRect()
 for(const [k,v] of Object.entries({x1:(p.x+p.width/2-r.x)*300/r.width,y1:(p.y-r.y)*300/r.height,x2:(e.clientX-r.x)*300/r.width,y2:(e.clientY-r.y)*300/r.height}))line.setAttribute(k,String(v))
 })
 ui.onpointerup=e=>{if(!start)return;const end=pin(e)?.dataset.pin;const from=start;start='';if(end)commit(from,end);else ui.querySelector('.cork line')?.removeAttribute('x2')}
 ui.onpointercancel=()=>{start=''}
 ui.onkeydown=e=>{const key=(e.target as HTMLElement).dataset.pin;if(key&&['Enter',' '].includes(e.key)){e.preventDefault();commit(key,key)}}
}
