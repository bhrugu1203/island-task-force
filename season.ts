import episodes from './season.json'
import {play} from './show'
import './season.css'
export const blank=()=>({time:0,errors:0,seen:[] as number[],step:0,end:-1,notice:'',place:0,hints:0})
export type FileState=ReturnType<typeof blank>
let ep=0,tab='brief',p=blank()
export function load(i:number){return JSON.parse(localStorage.getItem('season.1.'+i)||'null') as FileState|null}
export function resolve(i:number,f:FileState,id:string,a=-1,b=-1){
 const e=episodes[i]
 if(f.end!==-1)return
 if(id==='read'&&!f.seen.includes(a)){
 f.time+=a>=15?20:12;f.seen.push(a);f.notice=''
 }
 if(id==='test'&&f.step<e.links.length&&f.seen.includes(a+15)&&f.seen.includes(b)){
 const [who,key]=e.links[f.step]
 if(a===who&&b===key){f.step++;f.notice='Link verified · '+e.people[a][0]}
 else{f.errors++;f.time+=30;f.notice='Insufficient support · 30 min spent reviewing.'}
 }
 if(id==='finish'&&f.step===e.links.length)f.end=a===e.best?1:0
 if(f.time>=e.hours*60)f.end=0
}
const button=(k:string,v:string)=>`<button data-id="tv-${k}">${v}</button>`
export function season(ui:HTMLElement,id:string){
 const [cmd,v]=id.split(':')
 const n=Number(v)
 if(cmd==='start'||cmd==='retry'){
 ep=n;p=cmd==='retry'?blank():load(ep)??blank();tab='brief'
 }
 const e=episodes[ep]
 const fresh=cmd==='start'&&!load(ep)||cmd==='retry'
 if(['brief','people','sites','connect'].includes(cmd))tab=cmd
 if(cmd==='site'){p.place=n;tab='sites'}
 if(cmd==='read')resolve(ep,p,cmd,n)
 if(cmd==='test'){
 const values=[...ui.querySelectorAll('select')].map(x=>+x.value)
 resolve(ep,p,cmd,values[0],values[1])
 }
 if(cmd==='finish')resolve(ep,p,cmd,n)
 localStorage.setItem('season.1.'+ep,JSON.stringify(p))
 if(fresh||cmd==='intro'){play('cold',ui,()=>season(ui,'brief'),ep);return}
 const docs=e.sites.flatMap(x=>x.slice(1))
 const remaining=Math.max(0,e.hours*60-p.time)
 let body=''
 if(tab==='brief')body=`<h3>${e.title}</h3><strong>${e.place}</strong><p>${e.brief}</p><p>Interview the five leads, collect records at each site and support the findings. Only investigative actions spend time.</p>${button('intro','Replay cold open')}`
 if(tab==='people')body=e.people.map(([name,job,line],i)=>`<section><strong>${name} · ${job}</strong>${p.seen.includes(i+15)?`<p>“${line}”</p>${e.aside[0]===i?`<details><summary>Follow-up · private statement</summary>${e.aside[1]}</details>`:""}`:button('read:'+(i+15),'Voluntary interview · 20m')}</section>`).join('')
 if(tab==='sites')body=`<div class="tabs">${e.sites.map(([place],i)=>button('site:'+i,place)).join('')}</div><h3>${e.sites[p.place][0]}</h3>`+e.sites[p.place].slice(1).map((line,j)=>{
 const ix=p.place*3+j
 return p.seen.includes(ix)?`<section><strong>Exhibit ${ix+1} · logged</strong><p>${line}</p></section>`:button('read:'+ix,line.split(' · ').slice(0,2).join(' · ')+' / review 12m')
 }).join('')
 if(tab==='connect'){
 const f=e.links[p.step]
 body=`<strong>Findings · ${p.step}/${e.links.length}</strong><p>${p.notice}</p>`+(f?`<p>${f[2]}</p><label>Statement<select aria-label="Statement">${e.people.map(([name,,line],i)=>p.seen.includes(i+15)?`<option value="${i}">${name} · ${line}</option>`:'').join('')}</select></label><label>Supporting record<select aria-label="Supporting record">${docs.map((d,i)=>p.seen.includes(i)?`<option value="${i}">#${i+1} · ${d}</option>`:'').join('')}</select></label>${p.seen.some(x=>x>=15)&&p.seen.some(x=>x<15)?button('test','Submit finding'):'<p>Log a statement and a record first.</p>'}<details><summary>Review logged exhibits</summary>${docs.map((d,i)=>p.seen.includes(i)?'<p>#'+(i+1)+' '+d+'</p>':'').join('')}</details>`:e.actions.map((t,i)=>button('finish:'+i,t)).join(''))
 }
 if(p.end>=0)body=`<h3>${p.end?'Case closed':'Lead lost'}</h3><p>${p.end?e.win:e.loss}</p><strong>After hours</strong><p>${e.tag}</p>${ep<3?button('start:'+(ep+1),'Next · '+episodes[ep+1].title):''}${button('retry:'+ep,'Replay episode')}`
 ui.className='hub'
 ui.innerHTML=`<article class="episode"><button class="close" data-id="files">← Archive</button><small>ITF / S01 E0${ep+1} · ${remaining} MIN LEFT · ${p.seen.length}/20</small>${p.end<0?'<div class="tabs">'+['brief','people','sites','connect'].map(t=>button(t,t)).join('')+'</div>':''}${body}</article>`
 ui.scrollTop=0
}
export function archive(){return episodes.map((e,i)=>button('start:'+i,'0'+(i+1)+' · '+e.title+(load(i)?' / Resume':''))).join('')}
