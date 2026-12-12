import {reports} from './reports'
import cast from './interviews.json'
import {cases,type State} from './state'
import people from './team.json'
import records from './records.json'
import tests from './lab.json'
import items from './shore.json'
import './casework.css'
export const officer=(s:State)=>people[s.agent].name
export function stamp(s:State){
 const m=cases.find(c=>c.id===s.id)!.start+s.elapsed
 return 'D'+(1+Math.floor(m/1440))+' '+[Math.floor(m/60)%24,m%60].map(v=>String(v).padStart(2,'0')).join(':')+' · '+officer(s)
}
export function record(s:State,text:string){s.history.unshift(stamp(s)+' — '+text)}
export const facts=(s:State):Record<string,string>=>Object.fromEntries([
 ...items.filter(a=>s.clues.includes(a.id)).map(a=>[a.id,a.name+' • '+a.note]),
 ...tests.filter(t=>s.reports.includes(t.id)).map(t=>[t.id,t.method+' • '+t.result]),
 ...records.warrants.filter(w=>s.orders.includes(w.id)).map(w=>['w'+w.id,w.fact]),
 ...s.runs[2]?[['inventory','Harbor inventory • Vale’s warehouse received the missing shipment. Signed receipt and source logged by the arrest team.']]:[],
 ['dean','Intake note • Dean says he stayed at the hotel until 06:30. Unverified.'],
 ['exit','06:04 • Dean signed the vehicle log at the North Shore rental stand.'],
 ['receipt','05:17 • Hotel café receipt, card issued to Dean Orr. No signature.'],
 ['me','Medical examiner • Last documented sighting 06:26. Found 07:15. Cause pending. Reference sample available.'],
 ['tide','North Shore • 05:00 low, 05:35 reef path submerged, 06:12 sunrise, 11:10 high. Simulated tide table.'],
 ['statement','Lifeguard • “From the tower I thought I saw the pair take the reef path just after sunrise.”'],
 ...(['dean','nora'] as const).filter(k=>s.interviews[k]?.caught&&s.interviews[k].rights!=='skip').map(k=>['statement-'+k,cast[k].name+' • '+cast[k].secret]),
 ...s.conflicts.map(x=>['conflict'+x,'Timeline discrepancy • '+x])
])
const permit=(s:State,w:string)=>s.orders.includes(w)
export function accepted(s:State,id:string){return s.seals[id]==='sealed'}
function valid(s:State,id:string):boolean{
 const t=tests.find(t=>t.id===id)
 if(t)return valid(s,t.source)&&(t.source!=='phone'||permit(s,'phone'))
 return !s.clues.includes(id)||accepted(s,id)
}
export function act(s:State,id:string,data:FormData){
 const value=(key:string)=>String(data.get(key)??'')
 const suspect=value('who')==='dean'?'dean':'nora'
 let note=''
 if(id.startsWith('seal-')||id.startsWith('loose-')){
 const key=id.split('-')[1]
 if(s.seals[key]||!s.clues.includes(key))return
 const good=id.startsWith('seal-')
 s.seals[key]=good?'sealed':'broken';s.elapsed+=good?5:0
 note=key+(good?' • packaged, tagged and signed into locker':' • unsigned transfer, chain compromised')
 }
 if(id==='reference'){s.ref=true;s.elapsed+=30;note='ME reference sample • Adrian Bell • sealed transfer to lab'}
 if(id==='theory'){s.theory=value('theory');note='Theory saved'}
 if(id==='partner'){s.elapsed+=20;note='Partner • Compare the lifeguard’s sunrise claim with the reef crossing window. A receipt places a card, not a person.'}
 if(id==='submit'){
 const w=records.warrants.find(a=>a.id===value('order'))!
 if(permit(s,w.id))return
 const basis=[...new Set([value('a'),value('b')])]
 const ok=basis.length===2&&basis.every(k=>!!facts(s)[k]&&(k==='inventory'&&w.id==='transit'&&s.runs[2]||w.basis.includes(k==='wbank'?'bank':k==='whome'?'home':k))&&valid(s,k))&&(w.id!=='home'||basis.includes('wbank'))
 s.elapsed+=30
 if(ok){s.orders.push(w.id);s.elapsed+=60}
 note='Judge I. Chen • '+w.name+' ['+basis.join(', ')+'] • '+(ok?'Granted. Return logged and sealed.':'Denied. Insufficient connection to requested evidence.')
 }
 if(id==='conflict'){
 const pair=value('compare'),time=s.claims[suspect]
 const ok=(suspect==='nora'&&time===300&&pair==='frame'&&s.reports.includes('frame'))||(suspect==='dean'&&time===390&&pair==='exit')
 s.elapsed+=10
 if(ok&&!s.conflicts.includes(suspect))s.conflicts.push(suspect)
 note=ok?(suspect==='dean'?'Conflict flagged • rental log and hotel departure disagree.':'Conflict flagged for review. The footage alone does not identify the woman.'):'No supported conflict at that time.'
 }
 if(id==='grid'||id==='charge'){
 const ids=['motive','means','opportunity','support1','support2'].map(value)
 s.grid[suspect]=ids
 note='Assessment saved • '+records[suspect].name
 if(id==='charge'){
 const ok=s.credibility>=60&&suspect==='nora'&&new Set(ids).size===5&&ids.every(k=>facts(s)[k]&&valid(s,k))&&ids[0]==='wbank'&&['whome','statement-nora'].includes(ids[1])&&['frame','witness','statement-dean'].includes(ids[2])&&ids.slice(3).every(k=>['ink','print','paper','frame','witness','wphone'].includes(k))
 s.elapsed+=60
 note=ok?'Prosecutor accepts the land-fraud filing. Homicide remains open.':'Prosecutor rejects filing. Insufficient independent, admissible support.'
 if(!s.filing.includes('accepts'))s.filing=note
 }
 }
 if(note){s.notice=note;record(s,note)}
}
export function notebook(s:State,page:string){
 const f=facts(s)
 const options=(selected='')=>'<option value="">Choose a fact</option>'+Object.entries(f).map(([id,v])=>`<option value="${id}" ${selected===id?'selected':''}>${v.slice(0,58)}</option>`).join('')
 const btn=(id:string,label:string)=>`<button type="button" data-id="book-${id}">${label}</button>`
 const tabs=['facts','reports','custody','warrants','timeline','filing']
 const pick=(key:string,v='')=>`<select name="${key}" aria-label="${key}">${options(v)}</select>`
 let view=''
 if(page==='reports')view=reports(s)
 if(page==='facts')view=`<button type="button" data-id="guide">Field manual</button><textarea name="theory" aria-label="Working theory" placeholder="Write your theory…">${s.theory.replaceAll('&','&amp;').replaceAll('<','&lt;')}</textarea><div class="tabs">${btn('theory','Save theory')}${btn('partner','Ask partner +20m')}</div>${Object.values(f).map(v=>`<p>${v}</p>`).join('')}`
 if(page==='custody')view=s.clues.map((key,i)=>`<p>#${i+1} · ${items.find(a=>a.id===key)?.name} · ${s.seals[key]??'Unlogged'}</p>${s.seals[key]?'':`<div class="tabs">${btn('seal-'+key,'Bag, tag & log +5m')}${btn('loose-'+key,'Unsigned transfer ⚠')}</div>`}`).join('')+(s.ref?'':btn('reference','Request ME reference +30m'))
 if(page==='warrants')view=`<p>Submit two independent grounds for probable cause. Review costs 30m. Execution adds 1h. A home request needs a financial link.</p><select name="order">${records.warrants.map(w=>`<option value="${w.id}">${w.name} ${permit(s,w.id)?'· Granted':''}</option>`).join('')}</select>${pick('a')}${pick('b')}${btn('submit','Submit to judge')}`
 if(page==='timeline')view=`<p>Reef access • 05:00 ▁ 05:35 ▃ 06:12 ▅ 11:10 █ · Sunrise 06:12</p><p>Drag each claim to its stated time, or tap the claim then the time. Compare a fact with the selected claim.</p>${(['nora','dean'] as const).map(k=>`<button type="button" draggable="true" data-claim="${k}" aria-pressed="${s.focus===k}">${records[k].name} · ${records[k].claim}</button>`).join('')}<div class="hours">${[300,330,360,390,420].map(m=>`<button type="button" data-minute="${m}">0${Math.floor(m/60)}:${m%60?'30':'00'} ${Object.keys(s.claims).filter(k=>s.claims[k]===m).join(' ')}</button>`).join('')}</div><input name="who" type="hidden" value="${s.focus}">${pick('compare')}${btn('conflict','Flag conflict +10m')}`
 if(page==='filing')view=`<p>Land fraud • Submit five distinct, supported facts. Review takes 1h.</p>${(['nora','dean'] as const).map(k=>`<fieldset class="dossier"><legend>${records[k].name}</legend><input type="hidden" name="who" value="${k}">${['motive','means','opportunity','support1','support2'].map((v,i)=>`<label>${v} ${pick(v,s.grid[k]?.[i])}</label>`).join('')}<div class="tabs">${btn('grid','Save grid')}${btn('charge','File charges')}</div></fieldset>`).join('')}${s.filing}`
 return `<form class="book"><small>ITF-01-007B / ${stamp(s)}</small><div class="tabs">${tabs.map(k=>btn(k,k)).join('')}</div><output>${s.notice}</output>${view}<details><summary>Incident history · ${s.history.length}</summary>${s.history.map(v=>`<p>${v}</p>`).join('')}</details><footer>Simulated procedures and times for gameplay</footer></form>`
}
