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
export function face(k:Key,stress:number,lie:boolean,angry:boolean){
 const a=cast[k],n=k==='nora'
 return `<svg class="suspect ${lie?'tell':''} ${stress>=45?'tense':''}" viewBox="0 0 300 330" aria-label="${a.name} portrait">
 <defs><linearGradient id="lit"><stop stop-color="${a.rim}"/><stop offset="1" stop-color="#092539"/></linearGradient></defs>
 <rect width="300" height="330" fill="url(#lit)"/>
 <path fill="#08192e66" d="M0 0H300V68L0 180ZM0 225L300 110V130L0 245Z"/>
 <g class="breathe">
 <path fill="${a.hair}" d="${n?'M62 220Q12 119 72 54Q135 -19 220 45Q269 84 252 240L202 274L69 249Z':'M71 126L57 71L81 38L172 16L231 60L232 137Z'}"/>
 <path fill="${a.shade}" d="M104 180L193 193L205 263L154 319L88 262Z"/>
 <path fill="${a.coat}" d="M-10 335L12 280L98 240L151 298L202 240L295 278L316 335Z"/>
 <path fill="#05162b80" d="M100 240L151 298L203 240L194 330H113Z"/>
 <path fill="${a.skin}" d="M72 113Q74 43 152 45L222 90L216 176L192 216L161 239H137L94 206L72 157Z"/>
 <path fill="${a.shade}" d="M156 54L220 81L219 148Q244 118 226 172L214 179L193 218L162 239L132 235L171 212L189 169L165 148L180 108Z"/>
 <path fill="${a.hair}" d="${n?'M56 139L60 68L124 25L204 34L241 104L224 186L209 107L160 64Q127 104 72 112L76 197Z':'M66 111L53 66L73 70L87 22L109 37L145 10L168 26L221 30L239 90L218 126L205 77L167 67L137 82L97 69L81 110Z'}"/>
 <path fill="${a.hair}" d="M83 126L102 114L134 ${angry?130:118}L133 ${angry?136:125}L100 121ZM160 ${angry?130:117}L201 111L213 122L190 119L161 ${angry?136:124}Z"/>
 <g style="transform-origin:150px 138px" class="blink"><path fill="#ffe4c9" d="M90 137Q110 124 131 137Q108 149 90 137M161 136Q188 124 205 135Q185 146 161 136"/>
 <g class="eyes" fill="#111724"><circle cx="111" cy="136" r="7"/><circle cx="182" cy="135" r="7"/></g></g>
 <path fill="${a.shade}" d="M148 127L132 171L156 174L163 166L143 168Z"/>
 ${n?'':'<path fill="#191c28b0" d="M79 153L111 197L145 184L190 193L213 169L194 220L164 243L125 237L91 206Z"/>'}
 <path fill="${n?'#942538':'#522733'}" d="M117 194L140 187L147 191L155 187L179 194L151 ${stress>60?210:201}Z"/>
 <path stroke="#291520" stroke-width="3" d="M119 194L148 193L175 194"/>
 <path fill="${a.rim}" d="M72 131L97 198L131 232L92 206L73 161ZM0 299L96 240L13 275Z"/>
 ${stress>=40?'<path class="sweat" fill="#d4fcff" d="M84 139q-9 20 0 18q6 0 0 -18"/>':''}</g></svg>`
}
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
