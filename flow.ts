import episodes from './season.json'
import {fresh,read,type State} from './state'
import {medal,fxTone} from './career'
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
export function execute(s:Season,cmd:string,ui:HTMLElement,input?:{pair?:number[],review?:string}){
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
 const select=input?.review?{value:input.review}:ui.querySelector<HTMLSelectElement>('[data-check="'+n+'"]')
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
 const [a,b]=input?.pair??[...ui.querySelectorAll('select')].map(el=>+el.value)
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
