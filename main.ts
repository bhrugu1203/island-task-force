import {career,daily,fxTone} from './career'
import {archive,getSeason,persist,desk,current,execute} from './flow'
import {roster} from './interview'
import {manual,coach,resetTips} from './manual'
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
import Phaser from 'phaser'
import {coast} from './art'
import {fresh,type State} from './state'
import './style.css'
let fx=true
class Film extends Phaser.Renderer.WebGL.Pipelines.PostFXPipeline{
 constructor(game:Phaser.Game){super({game,fragShader:`
 precision highp float;
 uniform sampler2D uMainSampler;
 uniform float t;
 varying vec2 outTexCoord;
 float hash(vec2 p){return fract(sin(dot(p,vec2(53.12,91.31)))*43758.54);}
 void main(){
 vec2 p=outTexCoord;
 float sea=(1.-smoothstep(.33,.345,p.y))*smoothstep(.09,.17,p.x)*(1.-smoothstep(.79,.85,p.x));
 float wave=sin(p.y*530.+2.*t+sin(63.*p.x+t));
 p.x+=sea*wave*.003;
 vec3 col=texture2D(uMainSampler,p).rgb;
 col.r=texture2D(uMainSampler,p+vec2(.00065,0.)).r;
 col+=sea*vec3(.45,.34,.2)*smoothstep(.85,1.,wave)*exp(-abs(p.x-.71)*14.);
 col*=1.04-.68*dot(p-.5,p-.5);
 col+=(hash(gl_FragCoord.xy+floor(t*14.))-.5)*.055;
 gl_FragColor=vec4(col,1.);
 }`})}
 onPreRender(){this.set1f('t',this.game.loop.time/1000)}
}
const ui=document.querySelector('main')!
const campaign=getSeason(),slot=1
let state=campaign.police,lastTime=state.elapsed,screenNow='home'
const stack:string[]=[]
function save(_:number,next:State){
 campaign.chapters[current(campaign)].time+=Math.max(0,next.elapsed-lastTime)
 lastTime=next.elapsed;campaign.police=next;persist(campaign)
}
class Backdrop extends Phaser.Scene{
 create(){
 const tex=this.textures.createCanvas('shore',1600,900)!
 let last=-1
 this.add.image(0,0,'shore').setOrigin(0)
 const cam=this.cameras.main
 this.game.renderer instanceof Phaser.Renderer.WebGL.WebGLRenderer && this.game.renderer.pipelines.addPostPipeline('film',Film)
 cam.setPostPipeline('film')
 this.tweens.add({targets:cam,zoom:1.035,duration:18000,yoyo:true,repeat:-1,ease:'Sine.inOut'})
 const btn=(label:string,id:string,accent=false)=>`<button class="${accent?'accent':''}" data-id="${id}">${label}<b>›</b></button>`
 function show(screen='home',beat=false){
 const l=light(state)
 if(last!==l.i){coast(tex.context,l);tex.refresh();last=l.i}
 if(screen!==screenNow){if(screen==='hq'||screen==='home')stack.length=0;else if(screenNow!=='home'&&stack.at(-1)!==screen)stack.push(screenNow);screenNow=screen}
 ui.scrollTop=0
 if(screen==='manual'||screen==='career'){ui.className='hub';ui.innerHTML=`<article><button class="close" data-id="home">← Back</button>${screen==="career"?career():manual()}</article>`;return}
 if(!['home','files','levels'].includes(screen)){
 const body=screen==='guide'?manual():screen==='people'?roster(state):screen==='field'?field(state):hub(screen,state,beat,true)
 ui.className='hub station'+(screen==='field'?' field':'')
 const keepOpen=screen===screenNow&&!!ui.querySelector('.pad > details[open] > summary[data-panel="'+screen+'"]')
 ui.innerHTML=desk(campaign,screen,body)
 if(keepOpen)ui.querySelector('.pad > details')?.setAttribute('open','')
 if(!current(campaign)&&!['wall','book-filing'].includes(screen))coach(screen,ui.querySelector('.pad')!)
 return
 }
 ui.className=''
 let body=''
 if(screen==='home')body=`<small>SEASON 01 &nbsp; / &nbsp; OʻAHU</small><h1>ISLAND<br><span>TASK FORCE</span></h1>${btn(campaign.chapters.some(c=>c.opened)?'Continue season':'Start season','begin',true)}${btn('Case files','files')}${btn('How to play','manual')}<div class="extras">${btn('Difficulty','levels')}${btn('Daily case','daily')}</div>`
 if(screen==='files')body='<small>SEASON PROGRESS</small>'+archive(campaign)+btn('Career','career')
 if(screen==='levels')body='<small>CHOOSE DIFFICULTY</small><h2>Season 01</h2><p>Rookie offers three hint tiers and longer deadlines. Detective offers two. Lieutenant allows nudges only and needs three reviewed sources.</p>'+['Rookie','Detective','Lieutenant'].map((k,i)=>btn(k,'difficulty:'+i,campaign.difficulty===i)).join('')
 if(screen!=='home'&&screen!=='brief')body+=btn('Back','home')
 ui.innerHTML=`<header><i>★</i> HAWAIʻI &nbsp; / &nbsp; STATE TASK FORCE<button data-id="fx">FX &nbsp; ${fx?'ON':'OFF'}</button></header><section>${body}</section><footer>21°16′ N &nbsp; 157°49′ W <span>HONOLULU &nbsp; // &nbsp; ${l.clock} HST</span></footer>`
 coach(screen,ui)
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

 if(id==='guide-reset'){resetTips();el.textContent='Tips enabled';return}
 if(id==='fx'){fx=!fx;fx?cam.setPostPipeline('film'):cam.resetPostPipeline();(e.target as HTMLElement).textContent='FX  '+(fx?'ON':'OFF');return}
 try{
 if(!id.startsWith('verify:')&&!id.startsWith('pair'))campaign.chapters[current(campaign)].msg=''
 if(id==='begin')id=campaign.chapters.some(p=>p.opened)?'hq':'levels'
 if(id==='prior'){const target=screenNow==='hq'?'home':stack.pop()||'hq';screenNow='home';id=target==='field'&&!state.out?'scene':target}
 if(id==='levels'||id==='files'||id==='home'){show(id);return}
 if(id==='retry'){const idx=current(campaign);campaign.chapters[idx].end=-1;campaign.chapters[idx].choice=-1;id='hq'}
 if(/^(again|resume|next|difficulty|sitefile|record|verify|hint|pair|accuse|close)(:|$)/.test(id)){
 id=execute(campaign,id,ui);state=campaign.police;lastTime=state.elapsed;persist(campaign)
 }
 if(id==='hq'&&!campaign.chapters[current(campaign)].opened){
 campaign.chapters[current(campaign)].opened=true;persist(campaign);play('cold',ui,()=>show('hq'),current(campaign));return
 }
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
}
new Phaser.Game({type:Phaser.WEBGL,parent:'stage',width:1600,height:900,scale:{mode:Phaser.Scale.ENVELOP,autoCenter:Phaser.Scale.CENTER_BOTH},scene:Backdrop,audio:{noAudio:true},banner:false})
