import {getSeason,current,execute,goal,persist,limits} from './flow'
import {play,films} from './show'
import {fxTone} from './career'
import {head,prop,landscape,kind} from './panels'
import {facts,quotes,exhibit} from './exhibits'
import episodes from './season.json'
import team from './team.json'
import './comic.css'
type Season=ReturnType<typeof getSeason>
const button=(id:string,text:string,cls='',label='')=>`<button data-go="${id}" class="${cls}" ${label?'aria-label="'+label+'"':''}>${text}</button>`
const primary=(id:string,t:string)=>button(id,t+'  ›','cta')
const row=(html:string)=>'<div class="taprow">'+html+'</div>'
const levels=['Rookie','Detective','Lieutenant']
const questions=[['Who issued 31?','Who changed the stop?','Who got paid?'],['Who saw blue?','Who profits?','Who booked the room?'],['Who came back?','Who approved four?','Who got paid?'],['Who still had control?','Who paid all three?','Who got the balance?']]
const reasons=[
['Gate photo','Route instruction','Payment record'],
['Revised pickup','Firm ownership','Room booking'],
['Office access','Approval','Payment'],
['Authority','Release','Distribution']]
const wrong=[['Cause of death','Adrian’s consent','Proof of murder'],['June’s location','June’s identity','Proof of injury'],['Theft','Cargo contents','Proof of theft'],['Criminal intent','Personal motive','Proof of fraud']]
const locations=[['street','street','shore','street','port'],['coast','street','port','port','street'],['port','street','street','port','port'],['port','coast','coast','street','street']]
const hint=(s:string)=>'<div class="koatip">'+head(1)+'<div>'+s+'</div></div>'
export function comic(ui:HTMLElement,s:Season,extra:(screen:string)=>void){
 let page='title',last='title',site=0,person=0,key=0,pick=-1,who=-1,notice='',from='scene',filmNo=0,review=-1
 const seenTips=new Set<string>()
 const act=(cmd:string,input?:Parameters<typeof execute>[3])=>{execute(s,cmd,ui,input);persist(s)}
 function show(to:string){
 if(to!==page&&to==='more'&&page!=='reel'&&page!=='tools')last=page
 page=to
 const i=current(s),e=episodes[i],p=s.chapters[i],j=p.step,link=e.links[j],docs=e.sites.flatMap(a=>a.slice(1)),logs=p.seen.filter(k=>k<15),people=p.seen.filter(k=>k>=15).map(k=>k-15)
 const next=goal(s)[0],target=link?+link[1]:0
 const first=!i&&!logs.length
 const lead=first?'North Shore':next==='scene'?e.sites[logs.length?Math.floor(target/3):0][0]:next==='people'?'Interview':next==='connect'?'Connect':next==='lab'?'Review':p.end>=0?'Outcome':'File case'
 const proceed=()=>primary('lead',lead)
 const face=(n:number,t=false)=>head(4+i*5+n,t)
 const name=(n:number)=>e.people[n][0].split(' ')[0]
 const card=(k:number,id='inspect:'+k)=>button(id,prop(kind(i,k))+'<span>'+(id.startsWith('pick')||id.startsWith('note')?(logs.length>5?'':'#'+(k+1)):docs[k].split(' · ')[1])+'</span>',pick===k?'selected':'',docs[k].split(' · ')[1])
 const faces=(list:number[],id:string)=>row(list.map(n=>button(id+':'+n,face(n)+(id==='who'?'':name(n)),(id==='who'?who:person)===n?'selected':'',name(n))).join(''))
 const strip=(arr:number[],id='inspect')=>'<div class="cards">'+arr.map(k=>card(k,id+':'+k)).join('')+'</div>'
 const tip=(text:string)=>{if(seenTips.has(to)||notice)return '';seenTips.add(to);return hint(text)}
 let title=e.title,body='',foot='',back='hq',menu=true
 const left=Math.ceil((limits(i,s.difficulty)-p.time)/60)
 if(to==='title'){
 last='title'
 menu=false;back='';title='HAWAIʻI  /  01'
 body='<div class="poster">'+landscape('cover')+'<div class="masthead">ISLAND<div>TASK FORCE</div></div><div class="cast">'+team.map((_,n)=>head(n)).join('')+'</div></div>'
 foot=primary('begin',p.opened?'Continue':'Start season')+row(button('tutorial','How to play')+button('more','••• More'))
 }else if(to==='more'){
 title=last==='title'?'More':'◷ '+left+'h';back=last;menu=false
 const home=last==='title'
 body='<div class="tiles">'+(home?button('files','Case files')+button('difficulty','Difficulty')+button('extra:daily','Daily case')+button('extra:career','Career')+button('reel','Cinema'):['HQ','Scene','Interviews','Board','Lab','File','Notebook','Map','Team','Reports','Tools','Cinema'].map((v,n)=>button(['hq','scene','people','connect','lab','submit','notes','extra:map','team','report','tools','reel'][n],v)).join(''))+'</div>'
 foot=home?primary('begin',p.opened?'Continue':'Play'):primary(s.replay>=0?'resume':'title',s.replay>=0?'Leave replay':'Save & exit')
 }else if(to==='tools'){
 title='Fieldwork';back='more';menu=false
 body='<div class="tiles">'+['Search','Custody','Forensics','Warrants','Timeline','Interrogate','Wall','Pursuit','Atlas','Tutorial'].map((v,n)=>button(['extra:field','extra:book-custody','extra:lab','extra:book-warrants','extra:book-timeline','extra:people','extra:wall','extra:command','extra:chain','tutorial'][n],v)).join('')+'</div>'
 foot=proceed()
 }else if(to==='reel'){
 title='Cinema';menu=false;back='more'
 body='<div class="tiles">'+episodes.map((v,n)=>button('film:'+n,v.title)+button('film:'+(n+4),'Ending 0'+(n+1))).join('')+films.slice(2).map((v,n)=>button('film:'+(n+8),v)).join('')+'</div>'
 foot=primary('watch','Play all')
 }else if(to==='team'){
 title='Field lead'
 body='<div class="squad">'+team.map((a,n)=>button('agent:'+n,head(n)+a.name,s.police.agent===n?'selected':'')).join('')+'</div>'
 foot=proceed()
 }else if(to==='files'||to==='difficulty'){
 menu=false;back='title';title=to==='files'?'Case files':'Difficulty'
 body='<div class="stack">'+(to==='files'?episodes.map((v,n)=>(n===s.replay?s.backup!:s.chapters[n]).end>=0?button('again:'+n,v.title+' ↻ Replay'):'<div>'+v.title+(s.active===n?' •':' ◇')+'</div>').join(''):levels.map((v,n)=>button('level:'+n,v+' • '+(3-n)+' hints',s.difficulty===n?'selected':'')).join(''))+'</div>'
 foot=primary('begin',p.opened?'Continue':'Play')
 }else if(to==='hq'){
 back='title'
 if(p.end>=0){
 body='<div class="verdict">'+landscape('cover')+'<div class="stamp">'+(p.end?'CASE CLOSED':'RETURNED')+'</div></div>'
 foot=primary(s.replay>=0?'resume':!p.end?'retry':i<3?'next':'files',s.replay>=0?'Return':!p.end?'Retry':i<3?episodes[i+1].title:'Season complete')+button('report','Disposition')
 }else{
 body='<div class="objective">'+(questions[i][j]??'Prepare referral')+'</div><div class="verdict">'+landscape(locations[i][site])+'</div>'+strip(p.submitted)
 foot=proceed()+row(button('scene','Scene')+button('people','Interviews')+button('connect','Board'))
 }
 }else if(to==='scene'){
 title=e.sites[site][0]
 const mode=locations[i][site],spots=mode==='shore'?[[58,82],[85,84],[19,57]]:[[21,77],[74,81],[56,53]]
 const fresh=[0,1,2].filter(n=>!logs.includes(site*3+n))
 const focus=first&&site===2?0:next==='scene'&&lead===e.sites[site][0]?fresh[0]:-1
 body='<div class="sceneart">'+landscape(mode,i===1||i===2)+spots.map(([x,y],n)=>{
 const k=site*3+n
 return `<button class="thing ${logs.includes(k)?'taken':''} ${focus===n?'beacon':''}" style="left:${x}%;top:${y}%" aria-label="${docs[k].split(' · ')[1]}" data-go="collect:${k}">${prop(kind(i,k))}</button>`
 }).join('')+(site===2&&!i?'<button aria-label="Examine body" class="bodyspot" data-go="collect:6"></button>':'')+'</div>'
 foot=row(button('prev','‹','','Previous location')+button('places',e.sites[site][0]+' ▾')+button('forward','›','','Next location'))+(first&&site===2?tip('Tap the camera.'):next==='scene'&&lead===e.sites[site][0]?tip('Find another source.'):proceed())
 }else if(to==='places'){
 title='Locations';back='scene';body='<div class="stack">'+e.sites.map((a,n)=>button('site:'+n,a[0]+' · '+logs.filter(k=>Math.floor(k/3)===n).length+'/3',site===n?'selected':'')).join('')+'</div>';foot=proceed()
 }else if(to==='inspect'){
 title='Exhibit '+(key+1);back=from
 body=button('doc',exhibit(i,key),'openproof','Open original')
 foot=proceed()+row(button('doc','Original')+button('scene','Search'))
 }else if(to==='people'){
 title='Interviews'
 const heard=people.includes(person)
 body='<div class="talking">'+face(person,heard)+'<div class="bubble">'+(heard?quotes[i][person]:e.people[person][1])+'</div></div>'+faces([0,1,2,3,4],'person')
 foot=heard?(next==='people'?primary('lead','Next witness'):proceed())+button('statement','Statement'):primary('ask','Ask '+name(person)+' ◷ 20m')
 }else if(to==='connect'&&link){
 title='Board '+(j+1)+'/3'
 const hintText=['','Check the timing.',e.sites[Math.floor(target/3)][0],name(+link[0])+' • '+docs[target].split(' · ')[1]][p.tier]
 body='<div class="objective">'+questions[i][j]+'</div><div class="pinwall">'+faces(people,'who')+'<div class="string"></div>'+(pick>=0?button('zoom',exhibit(i,pick),'mini','Inspect selection'):'<div class="empty">?</div>')+'</div>'+strip(logs,'pick')
 foot=(next!=='connect'?proceed():primary('pair','Link'))+row(button('scene','⌕','','Search')+(p.tier<3-s.difficulty?button('hint','Hint ◷ '+[5,15,30][p.tier]+'m'):'')+button('people','◉','','Ask'))+(p.tier&&!notice?hint(hintText):tip('Face first. Then evidence.'))
 }else if(to==='linked'){
 title='Finding '+j
 body='<div class="pinwall linked">'+face(who)+'<div class="string"></div>'+button('doc',exhibit(i,key),'mini','Original')+'<div class="stamp">LINKED</div></div>'
 foot=proceed()
 }else if(to==='lab'&&p.reviewed.length<s.difficulty+1&&p.submitted.some(v=>!p.reviewed.includes(v))){
 title='Review '+(p.reviewed.length+1)+'/'+(s.difficulty+1)
 review=p.submitted.find(v=>!p.reviewed.includes(v))!
 const m=p.submitted.indexOf(review)
 body=button('reviewdoc',exhibit(i,review),'openproof','Original')+'<div class="objective">What’s supported?</div>'
 const choices=[button('limit',!i&&!m?'Ticket issued':reasons[i][m]),button('over',wrong[i][m])]
 foot=row((review%2?choices.reverse():choices).join(''))
 }else if(to==='submit'&&next==='submit'){
 title='Referral'
 if(p.choice<0){
 body='<div class="objective">Who’s responsible?</div><div class="squad suspects">'+e.people.map(([v],n)=>button('nominate:'+n,face(n)+v,who===n?'selected':'')).join('')+'</div>'
 foot=primary('charge','Refer')
 }else{
 body='<div class="talking">'+face(p.choice,true)+'</div>'
 foot=e.actions.map((v,n)=>button('close:'+n,v)).join('')
 }
 }else if(to==='notes'){
 title='Notebook'
 body=strip(logs,'note')+faces(people,'person')+'<textarea aria-label="Theory" placeholder="Your theory…"></textarea>'
 foot=proceed()+button('report','Reports')
 }else if(['report','doc','statement'].includes(to)){
 title='Original';back=to==='statement'?'people':to==='doc'?from:'hq'
 body='<div class="fullreport">'+(to==='doc'?docs[key]:to==='statement'?e.people[person][0]+'<hr>'+e.people[person][2]+(e.aside[0]===person?'<hr>'+e.aside[1]:''):e.brief+'<hr>'+e.objective+(p.end>=0?'<hr>'+(p.end?e.win:e.loss)+'<hr>'+e.tag:''))+'</div>'
 foot=primary(back,'Return')
 }else if(to.startsWith('lesson')){
 menu=false;back='title';const n=+to.slice(-1);title=n===4?'Ready':'Practice '+(n+1)+'/4'
 body=['<div class="sceneart">'+landscape('shore')+button('lesson1',prop('camera'),'thing beacon training','Camera')+'</div>',exhibit(0,6),'<div class="talking">'+head(7,true)+'<div class="bubble">That’s my strap. I sold the camera.</div></div>','<div class="objective">Which item confirms the sale?</div>'+row(button('lesson4',prop('ticket')+'Receipt')+button('lesson2',prop('phone')+'Voicemail')),'<div class="stamp">LINKED</div>'][n]
 foot=[hint('Tap the camera.'),primary('lesson2','Ask Ben'),primary('lesson3','Check his story'),'',primary('begin',p.opened?'Continue':'Start season')][n]
 }else{
 title=next==='submit'?'Ready':'Pending'
 body='<div class="objective">'+(questions[i][j]??(next==='lab'?'Review sources':'Findings complete'))+'</div>'+strip(p.submitted)
 foot=proceed()
 }
 ui.className='comic';ui.scrollTop=0
 ui.innerHTML=`<div class="playbox page-${to}"><div class="top">${back?button(back,'←','','Back'):''}<div>${title}</div>${menu?button('more','•••','','More'):''}</div><div class="middle">${body}</div><div class="bottom">${notice?hint(notice):''}${foot}</div></div>`
 if(to==='connect'&&pick>=0){const selected=ui.querySelector<HTMLElement>('.cards .selected');if(selected)selected.parentElement!.scrollLeft=selected.offsetLeft-100}
 const notes=ui.querySelector('textarea');if(notes){notes.value=p.notes;notes.oninput=()=>{p.notes=notes.value;persist(s)}}
 notice=''
 }
 function film(n:number,all=false){
 filmNo=n
 play(n<4?'cold':n<8?'end':films[n-6],ui,(skipped)=>{if(all&&!skipped&&filmNo<11)film(n+1,true);else show('reel')},n%4)
 }
 function begin(){
 const i=current(s),p=s.chapters[i]
 who=pick=-1;site=p.place;person=0
 if(p.opened){show('hq');return}
 p.opened=true;site=i?0:2;p.place=site;persist(s)
 play('cold',ui,()=>show('scene'),i)
 }
 function run(cmd:string){
 const [action,value]=cmd.split(':'),n=+value
 const i=current(s),p=s.chapters[i],f=episodes[i].links[p.step]
 const next=goal(s)[0]
 fxTone(['collect','lesson1','lesson4','ask'].includes(action)?'impact':'tap')
 if(action==='extra'){extra(value);return}
 if(action==='film'||action==='watch'){film(action==='watch'?0:n,action==='watch');return}
 if(action==='tutorial'){show('lesson0');return}
 if(action==='level'){act('difficulty:'+n);show('difficulty');return}
 if(action==='agent'){s.police.agent=n;persist(s);show('team');return}
 if(action==='again'||action==='next'||action==='resume'||action==='begin'){
 if(action!=='begin')act(cmd)
 begin();return
 }
 if(action==='retry'){p.end=-1;p.choice=-1;persist(s);show('hq');return}
 if(action==='lead'){
 if(next==='people')person=!i?2:episodes[i].people.findIndex((_,n)=>!p.seen.includes(15+n))
 if(next==='scene'){site=!p.seen.some(v=>v<15)?(i?0:2):f?Math.floor(+f[1]/3):0;act('sitefile:'+site)}
 if(next==='connect'){pick=-1;who=-1}
 if(next==='submit')who=-1
 show(next);return
 }
 if(['prev','forward','site'].includes(action)){site=action==='site'?n:(site+(action==='prev'?4:1))%5;act('sitefile:'+site);show('scene');return}
 if(action==='collect'||action==='inspect'||action==='note'){key=n;from=page;if(action==='collect')act('record:'+n);show('inspect');return}
 if(action==='zoom'||action==='reviewdoc'){key=action==='zoom'?pick:review;from=page;show('doc');return}
 if(action==='person'){person=n;show('people');return}
 if(action==='ask'){act('record:'+(person+15));show('people');return}
 if(action==='pick'||action==='who'||action==='hint'){
 if(action==='pick')pick=n
 if(action==='who')who=n
 if(action==='hint')act('hint')
 show('connect');return
 }
 if(action==='pair'){
 const before=p.step
 if(who<0||pick<0){notice=who<0?'Pick a face.':'Pick a clue.';show('connect');return}
 act('pair',{pair:[who,pick]})
 if(before===p.step){notice='Try another link. −20m';show('connect');return}
 key=pick;from='connect';show('linked');return
 }
 if(action==='limit'||action==='over'){
 act('verify:'+review,{review:action})
 if(action==='over')notice='That’s a stretch. −20m'
 else fxTone('pin')
 if(goal(s)[0]==='submit'){who=-1;show('submit')}else show('lab')
 return
 }
 if(action==='nominate'){who=n;show('submit');return}
 if(action==='charge'){
 if(who>=0)act('accuse:'+who)
 if(p.choice<0)notice=who<0?'Choose a suspect.':'Check your evidence. −45m'
 show('submit');return
 }
 if(action==='close'){act(cmd);if(p.end===1)play('end',ui,()=>show('hq'),i);else show('hq');return}
 show(action)
 }
 ui.addEventListener('click',ev=>{
 const cmd=(ev.target as Element).closest<HTMLElement>('[data-go]')?.dataset.go
 if(!cmd)return
 ev.stopImmediatePropagation();run(cmd)
 },true)
 return show
}
