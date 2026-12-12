import episodes from './season.json'
import {fresh,read,type State} from './state'
import {drive} from './island'
import {street,likeness} from './ink'
import {medal,fxTone} from './career'
import {light} from './sky'
import './paper.css'
const key='itf.season.v2'
const levels=['Rookie','Detective','Lieutenant']
export const start=()=>({time:0,seen:[] as number[],step:0,errors:0,hints:0,tier:0,end:-1,choice:-1,place:0,submitted:[] as number[],reviewed:[] as number[],notes:'',msg:'',opened:false})
type Progress=ReturnType<typeof start>
function initialize(){
 const legacy=read(Number(localStorage.getItem('itf.active'))||1)
 const police=legacy&&legacy!=='unavailable'?legacy:fresh()
 const chapters=episodes.map((e,i)=>{
 const old=JSON.parse(localStorage.getItem('season.1.'+i)||'null')
 const f=start()
 if(old){f.time=old.time;f.seen=old.seen;f.opened=true;if(old.end>=0)f.end=old.end}
 if(!i&&police.operation===2)f.end=1
 if(f.end>=0)f.opened=true
 return f
 })
 const current=chapters.findIndex(f=>f.end!==1)
 return {chapters,police,difficulty:1,active:current<0?3:current,replay:-1,savedPolice:null as State|null,backup:null as Progress|null}
}
type Season=ReturnType<typeof initialize>
export function getSeason():Season{
 const raw=localStorage.getItem(key)
 return raw?JSON.parse(raw):initialize()
}
export function persist(s:Season){localStorage.setItem(key,JSON.stringify(s))}
export const current=(s:Season)=>s.replay<0?s.active:s.replay
const btn=(id:string,t:string,c='')=>`<button class="${c}" data-id="${id}">${t}</button>`
const tabs=['HQ','Scene','Lab','Interviews','Notebook','Board','Map','File Charges']
const ids=['hq','scene','lab','people','book-facts','connect','map','submit']
const purpose=['Follow an open lead or review the case record.','Request records by location. Signed returns are logged automatically.','Review records for source, timing and limits before filing.','Take voluntary statements. Separate observation from hearsay.','Compare reports, receipts and statements before drawing conclusions.','Pair a statement with an independent record for each finding.','Check locations and travel estimates before dispatch.','Review the referral and choose the next action.']
export function archive(s:Season){
 return '<h2>Case files</h2>'+episodes.map((e,i)=>{
 const end=i===s.replay?s.backup!.end:s.chapters[i].end
 return end>=0?btn('again:'+i,e.title+' · Replay'):`<p>0${i+1} · ${e.title} — ${i===s.active?'In progress':i===s.active+1&&s.chapters[s.active].end===1?'Ready · Continue season':'Complete the previous case'}</p>`
 }).join('')
}
export const limits=(e:number,d:number)=>Math.round(episodes[e].hours*60*[1.5,1,.8][d])
export function goal(s:Season){
 const i=current(s),e=episodes[i],p=s.chapters[i],d=s.difficulty
 const logged=p.seen.filter(k=>k<15)
 const question=e.links[p.step]
 if(p.end!==-1)return ['hq','Review outcome','Read the disposition']
 if(!logged.length)return ['scene','Collect a source record',e.sites[0][0]+' · Request the first record']

 if(question){
 if(!p.seen.some(k=>k>=15)&&!i)return ['people','Interview a witness','Interviews · Start with the '+e.people[+question[0]][1].toLowerCase()]

 const options=[+question[1],e.alternates[p.step]]
 if(!p.seen.includes(+question[0]+15))return ['people','Check the relevant alibi','Interviews · Compare other accounts with the records']
 if(!options.some(k=>p.seen.includes(k)))return ['scene','Find corroboration','Scene · '+[...new Set(options.map(k=>e.sites[Math.floor(k/3)][0]))].join(' or ')]
 return ['connect','Test the finding',String(question[2])]
 }
 if(p.reviewed.length<d+1)return ['lab','Check source reliability','Lab · Review '+(d+1-p.reviewed.length)+' more supporting records']
 return ['submit','Prepare the referral','File Charges · Select the responsible party']
}
export function execute(s:Season,cmd:string,ui:HTMLElement){
 const [action,value]=cmd.split(':'),n=Number(value)
 if(action==='difficulty'){s.difficulty=n;return 'hq'}
 if(action==='again'){
 if(s.replay>=0){s.chapters[s.replay]=s.backup!}
 s.savedPolice??=s.police;s.police=fresh();s.backup=s.chapters[n];s.replay=n;s.chapters[n]=start();return 'hq'
 }
 if(action==='resume'){if(s.replay>=0){s.chapters[s.replay]=s.backup!;s.replay=-1;s.backup=null;s.police=s.savedPolice??s.police;s.savedPolice=null}return 'hq'}
 const i=current(s),e=episodes[i],p=s.chapters[i],f=e.links[p.step]
 p.msg=''
 const add=(m:number)=>{p.time+=m;s.police.elapsed+=m}
 if(action==='next'){s.active=Math.min(3,i+1);return 'hq'}
 if(action==='sitefile'){p.place=n;return 'scene'}
 if(action==='record'&&!p.seen.includes(n)){add(n>=15?20:12);p.seen.push(n);return n>=15?'people':'scene'}
 if(action==='verify'&&!p.reviewed.includes(n)&&p.submitted.includes(n)){
 const select=ui.querySelector<HTMLSelectElement>('[data-check="'+n+'"]')
 if(!select?.value){p.msg='Choose the limit of this source first.';return 'lab'}
 add(20)
 if(select.value==='limit'){p.reviewed.push(n);p.msg='Source and limitation recorded.'}
 else {p.errors++;p.msg='That goes beyond the record. Reconsider what the source directly establishes.'}
 return 'lab'
 }
 if(action==='hint'){
 const max=3-s.difficulty
 if(p.tier<max&&f){add([5,15,30][p.tier]);p.hints++;p.tier++}
 return 'connect'
 }
 if(action==='pair'&&f){
 const [a,b]=[...ui.querySelectorAll('select')].map(el=>+el.value)
 if(a<0||b<0){p.msg='Select a statement and one exhibit first.';return 'connect'}
 if(a!==+f[0]||![+f[1],e.alternates[p.step]].includes(b)||!p.seen.includes(a+15)||!p.seen.includes(b)){p.errors++;add(20);p.msg='Not established. Check the source and the time. Review cost 20 minutes.'}
 else{p.submitted.push(b);p.step++;p.tier=0;p.msg='Finding recorded. '+e.sites[Math.floor(b/3)][1+b%3];fxTone('impact')}
 return 'connect'
 }
 if(action==='accuse'&&goal(s)[0]==='submit'){
 if(n!==e.links[0][0]){add(45);p.errors++;p.msg='Referral returned. The selected person does not match the linked records.'}
 else p.choice=n
 return 'submit'
 }
 if(action==='close'&&p.choice>=0){
 p.end=n===e.best?1:0;fxTone('impact')
 medal('ep'+i,!p.end?'C':p.errors||p.hints||p.time>limits(i,s.difficulty)?'B':p.time<=limits(i,s.difficulty)*.75?'S':'A')
 return 'hq'
 }
 return action
}
export function desk(s:Season,page:string,inside:string){
 const i=current(s),e=episodes[i],p=s.chapters[i],f=e.links[p.step],d=s.difficulty
 const [next,call,where]=goal(s)
 const docs=e.sites.flatMap(a=>a.slice(1)),logged=p.seen.filter(k=>k<15)
 const time=limits(i,d)-p.time
 const clock=light(s.police).clock
 const sourceReview=(n:number)=>{
 const doc=docs[n]
 const indirect=/interview|statement/i.test(doc)
 const options=[['limit',indirect?'The witness could be mistaken. Verify their opportunity to observe.':'The record documents an event, not the actor’s intent.'],['over',indirect?'A direct quote establishes intent without corroboration.':'The named person must have acted knowingly.']]
 if(!i){
 const specific:Record<number,string[]> = {
 5:['The handoff is visible. The route is outside the frame.','The ticket handoff confirms the van reached the reef.'],
 3:['The amendment records a change of stop. Check the signature separately.','The carbon shows Adrian consented to the change of stop.'],
 13:['The transfer and memo support payment. Verify the purpose independently.','The bank verified the purpose when it recorded the memo.'],
 10:['The relief driver describes printing, not who boarded.','The relief driver witnessed the trip.'],
 11:['The driver reports an instruction. Check it against dispatch records.','The driver confirmed the reason for the change.'],
 14:['A participant describes payment. Check the transfer records.','The statement independently authenticates the accounts.']}
 if(specific[n])options.forEach((a,j)=>a[1]=specific[n][j])
 }
 if((n+p.submitted.indexOf(n))%2)options.reverse()
 return `<select aria-label="Limit of exhibit ${n+1}" data-check="${n}"><option value="">What can this source establish?</option>${options.map(([key,value])=>`<option value="${key}">${value}</option>`).join('')}</select>`+btn('verify:'+n,'Verify exhibit '+(n+1)+' · 20m')
 }
 const main=ids.includes(page)?page:page.startsWith('book')?'book-facts':page.startsWith('talk')?'people':page==='field'?'scene':page==='wall'?'connect':['chain','site','city','command'].includes(page)||page.startsWith('region')?'map':'hq'
 const pin=ids.indexOf(main)
 const timer=Math.abs(time)
 const purposeText=page==='field'?'Search the shoreline. Leaving the scene returns the team to HQ and bills travel time.':page==='team'?'Choose a field lead for searches and follow-up work.':page==='command'?'Assess conditions and choose a command call.':purpose[pin]
 const crumb=page==='hq'?'Season 01 / HQ':'HQ / '+e.title+' / '+tabs[pin]+(page===main?'':' / '+page.replace('book-','').replace('talk-',''))

 const go=()=>btn(next,call+' →','primary')
 let body=inside
 if(page==='hq'){
 body=`${street(+clock.slice(0,2))}<div class="pair"><div><small>INCIDENT 01–0${i+1} / ${e.place}</small><h3>${e.title}</h3><p>${e.brief}</p>${btn('team','Field team')} ${btn('replay','Opening film')}</div>
 <div class="leads"><small>Open leads</small><p>${where}</p>${go()}<p>${logged.length} records · ${p.seen.length-logged.length} interviews · ${p.step}/${e.links.length} findings</p>${f?'<p>'+f[2]+'</p>':''}</div></div>`
 if(p.end>=0)body=`<h3>${p.end?'Referral accepted':'Lead lost'}</h3><p>${p.end?e.win:e.loss}</p><strong>${e.tag}</strong><p>${p.errors} unsupported findings · ${p.hints} hints</p>${s.replay>=0?btn('resume','Return to season','primary'):!p.end?btn('retry','Reopen investigation','primary'):i<3?btn('next','Next · '+episodes[i+1].title,'primary'):btn('files','Season complete · Case files')}`
 }
 if(page==='scene')body=`<h3>Scene records</h3>${i?'':btn('field','North Shore · Search beach in person / '+drive(s.police)+'m each way, traffic permitting')}<div class="places">${e.sites.map((a,j)=>btn('sitefile:'+j,a[0],j===p.place?'active':where.includes(a[0])?'signal':'')).join('')}</div>
 ${e.sites[p.place].slice(1).map((v,j)=>{const k=p.place*3+j;return logged.includes(k)?`<p class="document">#${k+1} · ${v}</p>`:btn('record:'+k,'Request '+v.split(' · ').slice(0,2).join(' · ')+' · 12m','wide')}).join('')}`
 if(page==='people')body='<div class="people">'+e.people.map(([name,role,line],j)=>`<div>${likeness([[4,5,6,7,8],[9,10,11,12,13],[14,15,16,17,18],[19,20,21,22,23]][i][j])}<div><strong>${name}</strong><p>${role}</p>${p.seen.includes(j+15)?'<q>'+line+'</q>'+(e.aside[0]===j?`<details><summary>Follow-up</summary>${e.aside[1]}</details>`:''):btn('record:'+(j+15),'Interview '+name.split(' ')[0]+' · 20m',where.toLowerCase().includes(role.toLowerCase())?'signal':'')}</div></div>`).join('')+'</div>'+(!i&&inside?'<details><summary>Follow-up interviews</summary>'+inside+'</details>':'')
 if(page==='lab')body=`<h3>Source review</h3><p>Review ${d+1} records used on the Board. A review checks the source, not the truth of a statement.</p>${!p.submitted.length?'No findings yet. Link evidence on the Board first.':p.submitted.map(n=>`<div class="document">${docs[n]}<p>${p.reviewed.includes(n)?'Reviewed · '+(docs[n].match(/statement|interview/i)?'Witness account. Memory and identification may be mistaken.':'Record checked against the logged copy. This alone cannot establish intent.'):sourceReview(n)}</p></div>`).join('')}${!i?'<details><summary data-panel="lab">Physical evidence lab · '+s.police.clues.length+' items</summary>'+inside+'</details>':''}`
 if(page==='connect'){
 const option=(k:number)=>`<option value="${k>=15?k-15:k}">${k>=15?e.people[k-15][0]:'#'+(k+1)+' '+docs[k]}</option>`
 body=`<small>Finding ${Math.min(p.step+1,e.links.length)} / ${e.links.length}</small><h4>${f?f[2]:'Findings complete'}</h4>${f?`<div class="linkbox"><label>Statement<select aria-label="Statement"><option value="-1">Select a person</option>${p.seen.filter(k=>k>=15).map(option).join('')}</select></label><label>Supporting exhibit<select aria-label="Supporting exhibit"><option value="-1">Select an exhibit</option>${logged.map(option).join('')}</select></label></div>
 ${logged.length&&p.seen.length>logged.length?btn('pair','Record link','primary'):'Collect one record and one interview first.'}
 ${p.tier<3-d?btn('hint',['Nudge · 5m','Direction · 15m','Answer · 30m'][p.tier]):'No more hints at this difficulty.'}
 ${p.tier?'<p>'+['Check the record against the speaker’s exact words.','Look at '+e.sites[Math.floor(+f[1]/3)][0],e.people[+f[0]][0]+' · Exhibit '+(+f[1]+1)][p.tier-1]+'</p>':''}`:go()}
 <div class="pins">${p.seen.map(k=>`<div data-source="${k}">${k>=15?'<b>'+e.people[k-15][0]+'</b><br>'+e.people[k-15][2]:'#'+(k+1)+' '+docs[k]}</div>`).join('')}</div>${!i?'<details><summary data-panel="connect">Reconstruct the secondary timeline</summary>'+inside+'</details>':''}`
 }
 if(page==='submit')body=`<h3>Prosecutor review</h3><p>Refer the evidence for review. This does not establish guilt.</p><div class="filelist">${p.submitted.map((k,j)=>'<p>0'+(j+1)+' / '+docs[k]+' · '+(p.reviewed.includes(k)?'Reviewed':'Logged')+'</p>').join('')}</div>${next!=='submit'?'<p>Pending · '+where+'</p>'+go():p.choice<0?e.people.map(([name],j)=>btn('accuse:'+j,name)).join(''):'<p>Subject matched. Choose how to proceed.</p>'+e.actions.map((t,j)=>btn('close:'+j,t)).join('')}`
 if(page==='book-facts')body='<details open><summary>Season notes · '+p.seen.length+' entries</summary><textarea placeholder="Working theory · autosaved" aria-label="Season notes">'+p.notes.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</textarea>'+p.seen.map(k=>'<p>'+(k>=15?e.people[k-15][0]+' · '+e.people[k-15][2]:docs[k])+'</p>').join('')+'</details>'+(i?btn('guide','Field manual'):inside)
 return `<div class="console"><div class="mast"><div><small>ITF / 0${i+1} · ${levels[d]} · ${clock} HST · ${Math.floor(timer/60)}h ${timer%60}m ${time>=0?'left':'overdue · rating reduced'}</small><strong>${p.end>=0?'Case disposition':e.objective}</strong></div>${s.replay>=0?btn('resume','Leave replay'):btn('exit','Save & exit')}</div>
 <div class="ribbon">${ids.map((k,j)=>btn(k,tabs[j],k===main?'active':k===next?'signal':'')).join('')}</div></div>
 <div class="pad"><div class="crumb">${btn('prior','← Back')} ${crumb}</div>
 <div class="purpose">${purposeText} ${page!=='hq'&&page!=='submit'&&(f||page!=='connect')&&p.end<0?(next!==main?btn(next,call+' →','signal'):'<b>'+where+'</b>'):''}</div>
 ${p.msg&&['submit','connect','lab'].includes(page)?'<p class="notice">'+p.msg+'</p>':''}${body}</div>`
}
