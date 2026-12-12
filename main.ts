import {career,daily,fxTone} from './career'
import {archive,season} from './season'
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
import {cases,read,save,fresh,type State} from './state'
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
let slot=1,state:State=fresh()
try{const recent=read(Number(localStorage.getItem('itf.active')));if(recent&&recent!=='unavailable')state=recent}catch{}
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
 const c=cases.find(x=>x.id===state.id)!
 if(screen==='manual'||screen==='guide'||screen==='career'){ui.className='hub';ui.innerHTML=`<article><button class="close" data-id="${screen==='guide'?'book-facts':'home'}">← Back</button>${screen==="career"?career():manual()}</article>`;ui.scrollTop=0;return}
 if(screen==='field'){ui.className='field';ui.innerHTML=field(state);coach(screen,ui);return}
 const inHQ=['hq','case','locker','team','map','city','site','lab'].includes(screen)||screen.startsWith('book-')||screen.startsWith('talk-')||screen==='command'||screen==='wall'||screen==='chain'||screen.startsWith('region-')
 ui.className=inHQ?'hub':''
 if(inHQ){ui.innerHTML=hub(screen,state,beat);coach(screen,ui);ui.scrollTop=0;return}
 let body=''
 if(screen==='home')body=`<small>SEASON 01 &nbsp; / &nbsp; OʻAHU</small><h1>ISLAND<br><span>TASK FORCE</span></h1>${btn('Play season','slots',true)}${btn('Case files','files')}${btn('How to play','manual')}<div class="extras">${btn('Career','career')}${btn('Daily case','daily')}</div>`
 if(screen==='slots')body='<small>SEASON 01</small><h2>Select save</h2>'+[1,2,3].map(i=>{
 const s=read(i)
 return btn('0'+i+' &nbsp; '+(s==='unavailable'?'Unavailable':s?'Resume · '+cases.find(x=>x.id===s.id)!.title:'New game'),'s'+i)
 }).join('')
 if(screen==='files')body='<small>EPISODE ARCHIVE</small><h2>Case files</h2>'+archive()
 if(['preview','brief'].includes(screen))body=`<small>${screen==='brief'?'SAVE 0'+slot+' &nbsp; / &nbsp; ':''}EPISODE 0${c.episode}</small><h2>${c.title}</h2><strong>${c.location} &nbsp; · &nbsp; ${(c.deadline-state.elapsed)/60}H LEFT</strong><p>${c.brief}</p><p>${c.objective}</p>${screen==='preview'?btn('Select save','slots',true):btn('Enter HQ','hq',true)+btn('Save & exit','exit')}`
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
 if(id.startsWith('tv-')){season(ui,id.slice(3));return}
 if(id==='guide-reset'){resetTips();el.textContent='Tips enabled';return}
 if(id==='fx'){fx=!fx;fx?cam.setPostPipeline('film'):cam.resetPostPipeline();(e.target as HTMLElement).textContent='FX  '+(fx?'ON':'OFF');return}
 try{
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
 if(id==='replay'){play('cold',ui,()=>show('hq'));return}
 if(id==='maui'||id==='finale'){
 const target=id;state.operation=id==='maui'?1:2
 record(state,id==='maui'?'Maui • Warehouse ledger recovered. Hilo lead.':'Vale detained on Hawaiʻi Island. Case closed.')
 save(slot,state);play(target,ui,()=>show('hq'));return
 }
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
 if(/^s\d$/.test(id)){
 slot=Number(id[1]);const s=read(slot);if(s==='unavailable')throw Error()
 state=s??fresh();save(slot,state);localStorage.setItem('itf.active',String(slot));id=state.scene
 if(state.out){inspect('field',state);show('field');return}
 if(!s){show('brief');play('cold',ui,()=>show('brief'));return}
 }
 if(/^(add-|del-|run)/.test(id)){
 const next=structuredClone(state);processLab(next,id);save(slot,next);state=next;show('lab');return
 }
 if(/^(field|kit|hit|swap)/.test(id)){
 const next=structuredClone(state)
 if(id==='field'){next.elapsed+=drive(state);next.out=true;record(next,'Arrived at North Shore')}
 inspect(id,next);save(slot,next);state=next;if(id==='field'){play('ride',ui,()=>show('field'));return}show('field');return
 }
 if(id.startsWith('agent')){state.agent=Number(id.slice(5));save(slot,state);id='team'}
 if(id==='route'){state.route=!state.route;id='map'}
 if(id==='pen'){state.pen=(state.pen+1)%4;id='site'}
 if(id==='undo'){state.marks.pop();save(slot,state);id='site'}
 if(id==='hq'){state.scene='hq';save(slot,state)}
 if(id==='exit'){save(slot,state);id='home'}
 }catch{alert('Save unavailable. Try another slot or allow local storage.');return}
 cam.flash(220,26,83,97,true);show(id)
 }
 show()
 }
}
new Phaser.Game({type:Phaser.WEBGL,parent:'stage',width:1600,height:900,scale:{mode:Phaser.Scale.ENVELOP,autoCenter:Phaser.Scale.CENTER_BOTH},scene:Backdrop,audio:{noAudio:true},banner:false})
