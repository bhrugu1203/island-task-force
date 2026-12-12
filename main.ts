import {career,daily,fxTone} from './career'
import {getSeason,persist,current} from './flow'
import {roster} from './interview'
import './paper.css'
import {call} from './command'
import {wire,link} from './board'
import {play} from './show'
import {travel} from './fleet'
import {cross} from './interview'
import {act,record} from './casework'
import {light} from './sky'
import {drive} from './island'
import {processLab} from './lab'
import {inspect,field} from './field'
import {hub} from './hq'
import {comic} from './comic'

import {fresh,type State} from './state'
import './style.css'
const ui=document.querySelector('main')!
const campaign=getSeason(),slot=1
let state=campaign.police,lastTime=state.elapsed,screenNow='home'
const stack:string[]=[]
function save(_:number,next:State){
 campaign.chapters[current(campaign)].time+=Math.max(0,next.elapsed-lastTime)
 lastTime=next.elapsed;campaign.police=next;persist(campaign)
}
function setup(){
 const visual=comic(ui,campaign,screen=>{
 state=campaign.police;lastTime=state.elapsed;screenNow='home';stack.length=0
 if(screen==='daily'){daily(ui,'daily');return}
 if(screen==='field'){
 if(!state.out){state.elapsed+=drive(state);state.out=true;save(slot,state)}
 play('ride',ui,()=>show('field'));return
 }
 show(screen)

 })
 function show(screen='home',beat=false){
 if(['home','hq','scene','connect','submit','files','levels','manual','guide'].includes(screen)){visual(screen==='home'?'title':screen==='manual'||screen==='guide'?'lesson0':screen==='levels'?'difficulty':screen);return}
 if(screen!==screenNow){if(screen==='hq'||screen==='home')stack.length=0;else if(screenNow!=='home'&&stack.at(-1)!==screen)stack.push(screenNow);screenNow=screen}
 ui.scrollTop=0
 if(screen==='career'){ui.className='hub';ui.innerHTML='<article><button class="close" data-id="home">← Back</button>'+career()+'</article>';return}
 const body=screen==='people'?roster(state)||'<button data-id="field">Find witnesses or test prints →</button>':screen==='field'?field(state):hub(screen,state,beat,true)
 ui.className='hub station'+(screen==='field'?' field':'')
 ui.innerHTML='<div class="console"><div class="mast"><button data-id="prior">← Back</button>'+light(state).clock+'<button data-id="hq">HQ</button></div></div><div class="pad">'+body+'</div>'
 }
 ui.onpointermove=e=>{
 const view=(e.target as Element).closest<HTMLElement>('.view')
 if(view){const b=view.getBoundingClientRect();view.querySelectorAll('button').forEach(btn=>{
 const box=btn.getBoundingClientRect()
 btn.classList.toggle('near',Math.hypot(box.left+box.width/2-e.clientX,box.top+box.height/2-e.clientY)<b.width*.105)
 })
 ui.style.setProperty('--x',100*(e.clientX-b.left)/b.width+'%');ui.style.setProperty('--y',100*(e.clientY-b.top)/b.height+'%')}
 }
 ui.oninput=e=>{if((e.target as HTMLElement).getAttribute('aria-label')==='Season notes'){campaign.chapters[current(campaign)].notes=(e.target as HTMLTextAreaElement).value;persist(campaign)}}
 ui.onchange=e=>{
 const field=e.target as HTMLSelectElement
 if(field.dataset.reason!==undefined){state.reason[Number(field.dataset.reason)]=field.value;save(slot,state)}
 }
 wire(ui,(from,to)=>{
 fxTone('pin')
 if(from===to||!state.thread.length)link(state,from)
 else if(state.thread.at(-1)!==from)return
 if(from!==to)link(state,to)
 save(slot,state);show('wall')
 })
 let rehearsal:State|undefined
 let subject:'nora'|'dean'='dean'
 let book='facts'
 function placeClaim(key:string,m:number){
 state.focus=key;state.claims[key]=m;save(slot,state);show('book-timeline')
 }
 ui.ondragstart=e=>{const key=(e.target as HTMLElement).dataset.claim;if(key)e.dataTransfer?.setData('text/plain',key)}
 ui.ondragover=e=>{if((e.target as HTMLElement).dataset.minute)e.preventDefault()}
 ui.ondrop=e=>{const key=e.dataTransfer?.getData('text/plain'),m=(e.target as HTMLElement).dataset.minute;if(m&&key&&['dean','nora'].includes(key)){e.preventDefault();placeClaim(key,+m)}}
 ui.onclick=e=>{
 let id=(e.target as Element).closest('button')?.dataset.id
 const source=(e.target as Element).closest<HTMLElement>('[data-source]')
 if(source){
 const n=Number(source.dataset.source),sel=ui.querySelectorAll('select')[n>=15?0:1]
 if(sel){sel.value=String(n>=15?n-15:n);ui.querySelectorAll<HTMLElement>('[data-source]').forEach(c=>{if((Number(c.dataset.source)>=15)===(n>=15))c.classList.toggle('chosen',c===source)})}
 return
 }
 const region=(e.target as Element).closest<SVGGElement>('[data-region]')?.dataset.region
 if(region){show('region-'+region);return}
 const plan=(e.target as Element).closest<SVGSVGElement>('.plan')
 if(plan){const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(plan.getScreenCTM()!.inverse());state.marks.push({x:pt.x,y:pt.y,kind:state.pen});save(slot,state);show('site');return}
 const el=e.target as HTMLElement
 if(el.dataset.claim){state.focus=el.dataset.claim;show('book-timeline');return}
 if(el.dataset.minute){placeClaim(state.focus,+el.dataset.minute);return}
 if(!id)return
 fxTone(id==='wall-deduce'?'impact':'tap')
 if(id.startsWith('daily')){daily(ui,id);return}
 if(id==='copy-result'){const card=ui.querySelector('.result')!;navigator.clipboard.writeText(card.textContent!).then(()=>el.textContent='Copied',()=>{window.getSelection()?.selectAllChildren(card);el.textContent='Selected · copy text'});return}


 try{
 if(!id.startsWith('verify:')&&!id.startsWith('pair'))campaign.chapters[current(campaign)].msg=''
 if(id==='prior'){const target=screenNow==='hq'?'home':stack.pop()||'hq';screenNow='home';id=target==='field'&&!state.out?'scene':target}
 if(id==='levels'||id==='files'||id==='home'){show(id);return}
 if(id==='locate'&&state.escape&&state.base===5&&state.orders.includes('transit')){
 state.escape='';state.elapsed+=60;state.runs[state.runs.indexOf(false)]=true
 record(state,'Maui · Local officers located the missing subject and obtained a signed harbor return.');save(slot,state);show('region-5');return
 }
 if(id.startsWith('practice-')){
 const i=Number(id.slice(9))
 rehearsal=structuredClone(state)
 rehearsal.runs=[0,1,2].map(n=>n<i);rehearsal.command=fresh().command;rehearsal.after=''
 ui.innerHTML=hub('command',rehearsal);ui.scrollTop=0;return
 }
 if(!id.startsWith('call-'))rehearsal=undefined
 if(id.startsWith('run-')){state.after='';show('command');return}
 if(id.startsWith('call-')&&rehearsal){call(rehearsal,rehearsal.runs.indexOf(false),id.slice(5));ui.innerHTML=hub('command',rehearsal);return}
 if(id.startsWith('call-')){call(state,state.runs.indexOf(false),id.slice(5));save(slot,state);show('command');return}
 if(state.out&&!/^(kit|hit|swap)/.test(id)){state.elapsed+=drive(state);state.out=false;record(state,'Return to HQ');save(slot,state)}
 if(id==='wall')state.notice=''
 if(id.startsWith('wall-')){link(state,id.slice(5));save(slot,state);id='wall'}
 if(id==='replay'){play('cold',ui,()=>show('hq'),current(campaign));return}
 if(id.startsWith('fly-')){
 const [,to,mode]=id.split('-');travel(state,+to,+mode);save(slot,state);play(mode==='0'?'insert':mode==='1'?'boat':'flight',ui,()=>show('region-'+to));return
 }
 if(id.startsWith('talk-')||id.startsWith('q-')){
 const start=id.startsWith('talk-')
 if(start)subject=id==='talk-nora'?'nora':'dean'
 const proof=ui.querySelector('select')?.value??''
 const next=structuredClone(state)
 const beat=cross(next,subject,start?'open':id.slice(2),proof)
 save(slot,next);state=next;show('talk-'+subject,beat);return
 }
 if(id==='book-filing')id='submit'
 if(id.startsWith('book-')){
 const action=id.slice(5)
 if(['facts','reports','custody','warrants','timeline','filing'].includes(action)){book=action;state.notice=''}
 else{
 const form=el.closest('form')!,data=new FormData(form),set=el.closest('fieldset')
 if(set)set.querySelectorAll('input,select').forEach(x=>{const ctrl=x as HTMLInputElement;data.set(ctrl.name,ctrl.value)})
 act(state,action,data);save(slot,state)
 }
 show('book-'+book);return
 }
 if(/^(add-|del-|run)/.test(id)){
 const next=structuredClone(state);processLab(next,id);save(slot,next);state=next;show('lab');return
 }
 if(/^(field|kit|hit|swap)/.test(id)){
 const next=structuredClone(state)
 if(id==='field'&&!next.out){next.elapsed+=drive(state);next.out=true;record(next,'Arrived at North Shore')}
 inspect(id,next);save(slot,next);state=next;if(id==='field'){play('ride',ui,()=>show('field'));return}show('field');return
 }
 if(id.startsWith('agent')){state.agent=Number(id.slice(5));save(slot,state);id='team'}
 if(id==='route'){state.route=!state.route;id='map'}
 if(id==='pen'){state.pen=(state.pen+1)%4;id='site'}
 if(id==='undo'){state.marks.pop();save(slot,state);id='site'}
 if(id==='hq'){state.scene='hq';save(slot,state)}
 if(id==='exit'){save(slot,state);id='home'}
 }catch{alert('Could not complete that action. Check browser storage and try again.');return}
 show(id)
 }
 show()
}
setup()
