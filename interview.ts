import {likeness} from './ink'
import cast from './interviews.json'
import {record} from './casework'
import type {State} from './state'
import './interview.css'
type Key=keyof typeof cast
export const roomKeys=['nora','dean'] as const
const exhibit:Record<string,string>={exit:'06:04 · Rental log',receipt:'05:17 · Café receipt',wbank:'Bank authorization',print:'Partial print',frame:'Lobby CCTV',wphone:'Phone location',ink:'Document scan',paper:'Deed',witness:'Dawn patrol'}
export function allowed(s:State,k:Key){return k==='dean'?s.clues.includes('witness')||s.clues.includes('board'):s.reports.some(v=>['print','ink'].includes(v))}
export function roster(s:State){
 return roomKeys.map(k=>allowed(s,k)?`<button data-id="talk-${k}">Interview ${cast[k].name} →</button>`:'').join('')
}
let audio:AudioContext|undefined
function sting(){
 try{
 audio??=new AudioContext()
 void audio.resume()
 const t=audio.currentTime
 for(const [freq,offset,duration] of [[110,0,.48],[73,.075,.8],[220,.09,.25],[330,.12,.22],[55,.2,1.1]]){
 const o=audio.createOscillator(),g=audio.createGain()
 o.type='triangle';o.frequency.setValueAtTime(freq*1.65,t+offset);o.frequency.exponentialRampToValueAtTime(freq,t+offset+.07)
 g.gain.setValueAtTime(.001,t+offset);g.gain.exponentialRampToValueAtTime(.18,t+offset+.012);g.gain.exponentialRampToValueAtTime(.001,t+offset+duration)
 o.connect(g).connect(audio.destination);o.start(t+offset);o.stop(t+offset+duration+.01)
 }
 }catch{/* Visual beat remains available without audio. */}
}
export function grounds(s:State,k:Key){
 return k==='nora'?s.orders.includes('bank')&&s.reports.includes('ink')&&s.seals.paper==='sealed':s.interviews.nora?.caught&&s.interviews.nora.rights==='warn'&&s.conflicts.includes('dean')
}
export function cross(s:State,k:Key,action:string,proof:string){
 const a=cast[k]
 if(!allowed(s,k))return false
 const q=s.interviews[k]??={stress:a.stress,honesty:a.honesty,rights:'choice',line:'open',asked:false,caught:false}
 if(action==='open'&&q.rights==='pending'&&!s.history.some(v=>v.includes(a.name+' • Arrest approved')))q.rights='choice'
 if(action==='open'||q.caught||q.line==='lawyer')return false
 if(q.rights==='choice'){
 if(action==='free'){q.rights='free';record(s,a.name+' • Voluntary interview, free to leave')}
 if(action==='arrest'&&grounds(s,k)){q.rights='pending';record(s,a.name+' • Arrest approved on documented grounds')}
 return false
 }
 if(q.rights==='free'&&action==='intimidate')return false
 if(q.rights==='pending'){
 if(action!=='warn'&&action!=='skip')return false
 q.rights=action;s.elapsed+=5;record(s,a.name+(action==='warn'?' • Miranda given, voluntary waiver recorded':' • No warning recorded. Statement excluded.'));return false
 }
 s.elapsed+=10
 let line=''
 if(action==='ask'){q.asked=true;q.stress+=5;q.line='ask';line=a.ask}
 if(action==='press'){q.stress+=22;q.honesty+=6;q.line=q.honesty>=75?'cooperate':'press';line=q.line==='cooperate'?'I was worried about the time on the paperwork.':a.press}
 if(action==='deal'){q.stress=Math.max(5,q.stress-12);q.honesty=Math.min(100,q.honesty+18);q.line='deal';line=a.deal}
 if(action==='intimidate'){q.stress+=s.agent===0?25:42;q.honesty+=s.agent===0?24:7;q.line='angry';line='You think raising your voice changes anything?'}
 if(action==='present'){
 if(q.asked&&proof===a.proof&&(proof==='exit'||s.orders.includes('bank'))){
 q.caught=true;q.line='secret';q.stress=92;line=a.secret;sting()
 }else{q.stress+=16;q.line='reject';line='And what exactly does that prove?'}
 }
 q.honesty=Math.min(q.honesty,100)
 if(q.stress>=100&&!q.caught){q.stress=100;q.line='lawyer';line='I’m done talking. I want my lawyer.'}
 record(s,a.name+' / '+action+(action==='present'?' · '+exhibit[proof]:'')+' / '+(q.rights==='skip'?'Excluded • no waiver':line))
 return q.caught
}
export function face(k:Key,stress:number,lie:boolean,angry:boolean){return likeness(k==='nora'?4:5,stress,lie,angry)}
export function interview(s:State,k:Key,beat=false){
 const a=cast[k],q=s.interviews[k]
 const lines:Record<string,string>={...{open:a.open,ask:a.ask,press:a.press,deal:a.deal,secret:a.secret},cooperate:'I was worried about the time on the paperwork.',reject:'And what exactly does that prove?',angry:'You think raising your voice changes anything?',lawyer:'I’m done talking. I want my lawyer.'}
 const b=(id:string,t:string)=>`<button data-id="q-${id}">${t}</button>`
 const proof=['receipt','exit',...s.clues,...s.reports,...s.orders.map(x=>'w'+x)].filter(x=>exhibit[x])
 return `<div class="room ${beat?'impact':''}"><div>${face(k,q.stress,['ask','press'].includes(q.line),q.line==='angry')}<small>STRESS · ${q.stress}%</small><meter value="${q.stress}" max="100"></meter></div>
 <div><small>REC ● &nbsp; ${q.rights==='free'?'VOLUNTARY':q.rights==='choice'?'INTAKE':'CUSTODY 01'}</small><h3>${a.name}</h3><strong>${a.role}</strong>
 ${q.caught?`<p class="rebuttal">${a.rebuttal}</p>`:''}
 <p>“${lines[q.line]}”</p>
 ${q.rights==='choice'?`${b('free','Voluntary · free to leave')}${grounds(s,k)?b('arrest','Arrest · grounds reviewed'):'<p>Insufficient probable cause for arrest.</p>'}`:q.rights==='pending'?`<p>Record a rights warning and waiver before questioning. Skipping excludes the statement from this case.</p>${b('warn','Miranda & waiver')}${b('skip','Skip warning')}`:q.caught||q.line==='lawyer'?`<strong>${q.caught?q.rights!=='skip'?'Statement logged':'Statement excluded':'Counsel requested'}</strong><button data-id="book-facts">Open notebook</button>`:`
 <div class="choices">${b('ask','Ask')}${b('press','Press')}${q.rights==='free'?'':b('intimidate','Intimidate')}${b('deal','Offer deal')}</div>
 <select aria-label="Evidence">${proof.map(x=>`<option value="${x}">${exhibit[x]}</option>`).join('')}</select>${b('present','Present evidence')}<p>10 min per action</p>`}</div>
 ${beat?'<div class="strike">CLAIM BROKEN</div>':''}</div>`
}
