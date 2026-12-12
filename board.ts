import questions from './deductions.json'
import reasons from './reasons.json'
import {face} from './interview'
import {footage} from './lab'
import coast from './coast.json'
import {facts,record} from './casework'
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
const ready=(s:State,key:string)=>!!facts(s)[key]&&
 (key!=='paper'||!!s.seals.paper)&&(key!=='frame'||s.orders.includes('phone')&&!!s.seals.phone)
const cardName=(id:string)=>cards.find(c=>c[0]===id)?.[1]
const index=(s:State)=>s.review?0:s.solved
function photo(id:string){
 if(id==='dean')return face('dean',20,false,false)
 if(id==='frame')return footage(true)
 if(id==='wtransit')return `<svg class="mini" viewBox="0 0 350 260"><path d="${coast}" fill="#73975e" stroke="white" stroke-width="5"/><path d="M224 219L330 234" stroke="#ffce63" stroke-width="9" stroke-dasharray="12 6"/><circle cx="224" cy="219" r="12" fill="coral"/></svg>`
 if(id==='statement')return '<i>“</i>'
 return `<span class="type">${id==='paper'?'LAND TITLE':id==='exit'?'SIGN IN':id==='wbank'?'$92,000':id==='ink'?'7B / 1998':'SALE 001'}<u></u></span>`
}
function explain(s:State){
 const f=facts(s),i=index(s)
 return s.thread.map((k,j)=>`<div class="exhibit">${f[k]}${j>0?`<label>${cardName(s.thread[j-1])} ↔ ${cardName(k)}
 <select aria-label="Reason ${j}" data-reason="${j-1}"><option value="">Justify this link…</option>${(j===1?[3,1,0,2]:[2,0,3,1]).map(r=>`<option value="${r}" ${s.reason[j-1]===String(r)?'selected':''}>${reasons[i][r]}</option>`).join('')}</select></label>`:''}</div>`).join('')
}
export function link(s:State,id:string){
 const q=questions[index(s)]
 if(id==='review'&&s.solved===3){s.review=true;s.thread=[];s.reason=['',''];return}
 if(!q)return
 if(id==='clear'){s.thread=[];s.reason=['',''];s.notice='';return}
 if(id==='deduce'){
 if(s.thread.length!==3||s.reason.some(x=>!x)){s.notice='Justify both links before submitting.';return}
 if(!s.thread.every(k=>ready(s,k))){s.notice='Source unavailable. Check custody and warrants.';return}
 const path=s.thread.join()
 const forward=path===q.chain.join(),reverse=path===[...q.chain].reverse().join()
 if((forward&&s.reason.join()==='0,1')||(reverse&&s.reason.join()==='1,0')){
 const summary=s.reason.map(v=>reasons[index(s)][+v]).join(' / ')
 if(s.review){s.review=false;s.thread=[];s.reason=['',''];s.notice='Review confirmed.';return}
 s.solved++;s.notice=q.result;record(s,'Breakthrough • '+q.result+' / '+summary)
 }else{
 if(!s.review){s.credibility=Math.max(0,s.credibility-5);s.elapsed+=30;s.notice='Unsubstantiated chain · −5 credibility · 30 min lost';record(s,s.notice)}else s.notice='Unsupported conclusion.'
 }
 s.thread=[];s.reason=['',''];return
 }
 if(!ready(s,id)||!cards.some(([k])=>k===id))return
 if(s.thread.at(-1)===id){s.thread.pop();s.reason[Math.max(0,s.thread.length-1)]=''}
 else if(s.thread.length<3&&!s.thread.includes(id))s.thread.push(id)
 s.notice=''
}
export function board(s:State){
 const q=questions[index(s)],won=questions.some(a=>a.result===s.notice)
 const coord=(key:string)=>{const i=cards.findIndex(([k])=>k===key);return [50+i%3*100,9+Math.floor(i/3)*100]}
 return `<div class="wall"><small>DEDUCTIONS · ${s.solved}/3 · ${s.credibility} CRED</small>
 <p>${q?.question??'All three chains established.'}</p>
 ${s.notice?`<strong class="${won?'solved':''}">${won?'BREAKTHROUGH • ':''}${s.notice}</strong>`:''}
 <div class="timebar"><span>05:00</span><span>06:26 ━ Last image · 07:15 found</span><span>07:00</span></div><div class="cork">${cards.map(([k,name,note,symbol],i)=>{
 const ok=ready(s,k)
 return `<button data-pin="${k}" ${ok&&q?'':'disabled'} data-item="${k}" style="--turn:${i%2?2:-2}deg" aria-pressed="${s.thread.includes(k)}">${ok?photo(k):'<i>?</i>'}${ok?name:'Unfiled'}<sub>${ok?note:'Awaiting evidence'}</sub></button>`
 }).join('')}<svg viewBox="0 0 300 300" preserveAspectRatio="none"><polyline points="${s.thread.map(coord).join(' ')}"/><line/></svg>
 ${won?Array.from({length:26},(_,i)=>`<em style="--dx:${Math.cos(i*4)*380}px;--dy:${Math.sin(i*4)*340}px"></em>`).join(''):''}</div>
 ${q?`${explain(s)}<div class="tabs"><button data-id="wall-clear">Clear string</button><button data-id="wall-deduce" ${s.thread.length!==3?'disabled':''}>File reasoning • ${s.thread.length}/3</button></div><footer>Drag or tap three cards. Justify each link using the attached records.</footer>`:'<button data-id="wall-review">Review first chain</button><button data-id="book-filing">Review filing →</button>'}</div>`
}
export function wire(ui:HTMLElement,commit:(from:string,to:string)=>void){
 let start=''
 const pin=(e:PointerEvent)=>document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLButtonElement>('[data-pin]:enabled')
 ui.onpointerdown=e=>{const b=pin(e);if(!b)return;start=b.dataset.pin!;b.setPointerCapture(e.pointerId)}
 ui.addEventListener('pointermove',e=>{
 if(!start)return
 const b=ui.querySelector('[data-pin="'+start+'"]'),c=ui.querySelector('.cork'),line=c?.querySelector('line')
 if(!b||!c||!line)return
 line.removeAttribute('stroke');const r=c.getBoundingClientRect(),p=b.getBoundingClientRect()
 for(const [k,v] of Object.entries({x1:(p.x+p.width/2-r.x)*300/r.width,y1:(p.y-r.y)*300/r.height,x2:(e.clientX-r.x)*300/r.width,y2:(e.clientY-r.y)*300/r.height}))line.setAttribute(k,String(v))
 })
 ui.onpointerup=e=>{if(!start)return;const end=pin(e)?.dataset.pin;const from=start;start='';if(end)commit(from,end);else ui.querySelector('.cork line')?.setAttribute('stroke','none')}
 ui.onpointercancel=()=>{start=''}
 ui.onkeydown=e=>{const key=(e.target as HTMLElement).dataset.pin;if(key&&['Enter',' '].includes(e.key)){e.preventDefault();commit(key,key)}}
}
