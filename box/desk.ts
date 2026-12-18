import {type CaseFile,type Exhibit,changePin,toggleThread,esc,num} from './model'
import {button,icon,seal} from './icons'
import {paper} from './paper'
import {markSearch,matches} from './find'
import {restore,nextInPacket} from './place'
import {reader,viewport} from './reader'
import './desk.css'
import {training,lessonStep,lessonLine} from './lesson'
import {beginCase,type Progress,type SaveStatus,submit,letter,minimum,submittedFeedback,unchanged} from './proof'
import {inspectButtons,proofBar,proofActions,proofSlips,instruction} from './tray'
import {partner,caseSlip,caseSummary,answerSheet,hintSheet,resultView,reveal} from './envelopes'
import {fx,toggleSound,soundOn} from './sound'

type Mode='desk'|'board'|'compare'|'notes'|'read'|'answer'|'hint'|'attach'|'sealed'|'report'|'recap'
export interface DeskHost {
  file:CaseFile
  progress:Progress
  save:()=>SaveStatus
  leave:()=>void
  lessonExit?:string
  ending?:(done:()=>void)=>void
  reportButtons?:()=>string
  reportAction?:(code:string)=>void
}

export function practice(ui:HTMLElement,finish:()=>void,label='Return to case'){
 return deskApp(ui,{file:training,progress:beginCase(),save:()=>true,leave:finish,lessonExit:label})
}

export function deskApp(ui:HTMLElement,host:DeskHost){
 const teaching=!!host.lessonExit
 const {file,progress:p}=host,d=p.desk
 const phase=()=>Math.min(p.proved.length,file.stages.length-1)
 const stage=()=>file.stages[phase()]
 const done=()=>p.proved.length===file.stages.length
 const batches=()=>file.stages.slice(0,phase()+1).reverse()
 const all=()=>batches().flatMap(s=>s.exhibits)
 const find=(id:number)=>all().find(e=>e.id===id)!
 const title=(e:Exhibit)=>num(e.id)+' · '+e.title
 let feedback='',busy=false,transition=0,elapsedFrom=performance.now()
 let page:Mode='desk',from:Mode='desk',toolFrom:Mode='desk'
 let active=!document.hidden,warning='',proofSearch=false,proofQuery=''
 const start=restore(file,p)
 let reverse=!!start.back
 let turnFrom=0
 let citation:{from:Mode,id:number,reverse:boolean,scroll:number}|undefined
 let briefFocus=false
 let id=start.file??0,thread=false,anchor=0,filter='all',search='',choosing=false,attachScroll=start.offset??0
 let clean:(()=>void)[]=[],boardScroll=0,disposing=false,timer=0
 let opened:ReturnType<typeof reader>[]=[]
 function tick(){
   const now=performance.now()
   if(!done()&&!p.pending&&active)p.elapsed+=Math.min(30000,now-elapsedFrom)
   elapsedFrom=now;active=!document.hidden
 }
 function save(){
   const status=host.save()
   const note=status==='changed'?'Another tab saved changes. Reopen from the shelf.':!status?'Storage unavailable. Keep this tab open.':''
   if(note&&warning!==note&&!disposing&&ui.querySelector('.toast'))toast(note,5300)
   warning=note
 }
 const auto=window.setInterval(()=>{if(active){tick();save()}},15000)
 const pause=()=>{tick();save()}
 document.addEventListener('visibilitychange',pause)
 window.addEventListener('pagehide',pause)
 function tidy(){for(const f of clean)f();clean=[];opened.forEach(r=>r.dispose());opened=[]}
 function toast(message:string,ms=2500){
   const box=ui.querySelector('.toast')!
   box.textContent=message
   clearTimeout(timer);timer=window.setTimeout(()=>box.textContent='',ms)
 }
 const actionLabel=()=>done()?'Case report':p.answers.length?'My theory':'Pick answer'
 function go(){
   const docs=stage().exhibits
   if(!done()&&!p.answers.length&&(!choosing||page!=='desk')){
     const seen=docs.filter(e=>d.seen.includes(e.id))
     if(!seen.length&&page==='desk')return button('card:'+docs[0].id,'Read first file','search','gold')
     // The very first pair teaches comparison through the papers themselves.
     if((teaching||file.id==='black')&&phase()===0&&seen.length&&['desk','read'].includes(page)&&
        seen.every(e=>e.id%2===seen[0].id%2)){
       const first=seen[0].id,mate=first%2===1?first+1:first-1
       return button('card:'+mate,'Read next file','next','gold')
     }
     if(page==='read'&&from==='desk'&&!choosing&&docs.length>4){
       const next=nextInPacket(stage(),id,d.seen)
       if(next)return button('card:'+next.id,'Next file','next','gold')
     }
   }
   return button('answer',actionLabel(),done()?'check':'envelope','gold')
 }
 const opt=(value:string,label:string)=>`<option value="${value}">${esc(label)}</option>`
 function fileTools(prefix:string,pinId:number){
   return opt(prefix+'flip','Flip over')+opt(prefix+'pin',d.pins.includes(pinId)?'Unpin':'Pin to board')+
   opt(prefix+'lens','Magnifier on / off')+opt(prefix+'highlight','Highlighter on / off')+
   opt(prefix+'undo','Undo highlight')+opt(prefix+'plus','Zoom in')+opt(prefix+'minus','Zoom out')+opt(prefix+'fit','Fit page')
 }
 function menu(){
   let tools=''
   if(page==='read')tools=`<optgroup label="Document">${fileTools('file0:',id)+(citation?'':opt('pair','Compare with…'))}</optgroup>`
   if(citation)return `<label class="tool-select">${icon('more')}<span>Tools</span>
    <select aria-label="Tools"><option value="" selected disabled>Tools</option>${tools}
    ${opt('audio',soundOn()?'Mute sound':'Enable sound')}</select></label>`
   if(page==='compare')tools=[0,1].map(j=>d.compare[j]?`<optgroup label="${esc(find(d.compare[j]).title)}">${opt('swap:'+j,'Change this file')+fileTools('file'+j+':',d.compare[j])}</optgroup>`:'').join('')
   if(page==='board')tools+=opt('undoLink','Remove last string')
   return `<label class="tool-select">${icon('more')}<span>Tools</span>
   <select aria-label="Tools"><option value="" selected disabled>Tools</option>
   ${page==='read'&&from==='desk'&&!done()&&stage().exhibits.length>4?opt('answer',actionLabel()):''}
   ${page!=='recap'?opt('recap','Case recap'):''}
   ${!done()&&page!=='hint'?opt('hint','Ask for a hint'):done()&&host.ending?opt('reel','Replay ending'):''}
   ${opt('teach','How to play')+tools}
   <optgroup label="Workspace">${opt('filter',page==='attach'&&proofSearch?'Close search':'Find a file')+opt('board','Corkboard')+opt('compare','Compare')+opt('notes','Notebook')}</optgroup>
   ${opt('audio',soundOn()?'Mute sound':'Enable sound')+opt('leave','Case shelf')}
   </select></label>`
 }
 function top(){
   if(teaching)return `<header class="hunt-bar">${seal}<div><small>Practice · ${lessonStep(page,page==='read'&&from==='attach')}</small>
    <h1>${esc(stage().hunt)}</h1></div>${button('leave','Skip')}</header>`
   return `<header class="hunt-bar">${seal}<div><small>${esc(file.name)}　/　${done()?'CLOSED':'ENVELOPE '+letter(phase())}</small>
    <h1>${esc(done()?'Review your findings.':stage().hunt)}</h1></div>${menu()}</header>`
 }
 // Reuse unchanged exhibit art when navigating through a large packet.
 const thumbs=new Map<number,string>()
 function miniature(e:Exhibit){
   const marks=d.highlights[e.id+'-front']
   if(marks?.length)return paper(file,e,'front',marks,true)
   if(!thumbs.has(e.id))thumbs.set(e.id,paper(file,e,'front',[],true))
   return thumbs.get(e.id)!
 }
 function tile(e:Exhibit){
   const k=e.id,tilt=[-3,2,-1,4,-3,2,3,-4,1,-2,3,-1][(k-1)%12]
   const pin=d.pins.includes(k),read=d.seen.includes(k),attaching=page==='attach'
   const selecting=thread||attaching,checked=thread?anchor===k:p.attached.includes(k)
   const tag=attaching?'div':thread?'label':'a'
   const desc=esc(title(e))
   const link=`href="#file-${k}" data-action="card:${k}" aria-label="${desc}"`
   return `<${tag} class="paper-card ${e.kind} ${read?'seen':''} ${pin?'pinned':''} ${selecting?'selecting':''}" data-card="${k}" style="--angle:${tilt}deg;--delay:${Math.min(8,k%11)*30}ms"
    ${selecting?'':link}>
     ${selecting?`<input type="checkbox" id="exhibit-${k}" data-source="${k}" aria-label="${desc}" ${checked?'checked':''}>`:''}
     ${attaching?`<a class="preview-link" ${link}>`:''}
     <span class="miniature">
      <span class="artifact">${markSearch(miniature(e),attaching?proofQuery:page==='desk'?search:'')}</span>
      ${pin?'<i class="tack"></i>':k%3===1?'<i class="tape"></i>':k%3===2?'<i class="clip"></i>':''}
     </span>
     <span class="caption"><b>${num(k)}</b>${esc(e.title)}${read&&!selecting?icon('check'):''}</span>
     ${attaching?'</a>':''}
   </${tag}>`
 }
 function filters(){
   return `<div class="filters"><input type="search" placeholder="Word, name or #05" aria-label="Find exhibit" value="${esc(search)}"><select aria-label="Filter exhibits">
   ${[['all','All files'],['new','Unread'],['pins','Pinned'],['marked','Marked'],...file.stages.slice(0,phase()+1).map((_,i)=>['group'+i,'Packet '+letter(i)])].map(([value,name])=>`<option value="${value}" ${filter===value?'selected':''}>${name}</option>`).join('')}</select></div>`
 }
 function filterDocs(e:Exhibit){
   if(!matches(e,search))return false
   switch(filter){
    case 'new':return !d.seen.includes(e.id)
    case 'pins':return d.pins.includes(e.id)
    case 'marked':return ['front','back'].some(side=>d.highlights[e.id+'-'+side]?.length)
    case 'all':return true
    default:return file.stages[+filter.slice(5)].exhibits.includes(e)
   }
 }
 function spread(){
   const list=page==='board'?d.pins.map(find):page==='attach'?all().filter(e=>matches(e,proofQuery)):all().filter(filterDocs)
   if(!list.length)return page==='board'?`<div class="empty">${icon('pin')}<h2>No pins yet</h2><p>Open any file. Choose Tools → Pin to board.</p></div>`:
    '<div class="empty">No matches. Try a name or #05.</div>'
   if((page==='desk'&&!choosing||page==='attach'&&!proofQuery)&&(batches().length>1||list.length>4)){
     return batches().map(packet=>{
       const docs=packet.exhibits,opened=docs.filter(e=>d.seen.includes(e.id)).length
       const index=file.stages.indexOf(packet)
       return `<section class="packet">
         <h2><span>${packet===stage()&&!done()?'Packet':'Earlier'} ${letter(index)}</span><b>${opened} / ${docs.length} opened</b></h2>
         <div class="spread">${docs.map(tile).join('')}</div></section>`
     }).join('')
   }
   return `<div class="spread ${list.length<=4?'compact':''}">${list.map(tile).join('')}${page==='board'?'<svg class="thread-lines" aria-hidden="true"></svg>':''}</div>`
 }
 function wires(){
   if(!d.pins.length)return
   const grid=ui.querySelector<HTMLElement>('.spread')!,svg=grid.querySelector('svg.thread-lines')!
   const draw=()=>{
    const base=grid.getBoundingClientRect()
    const point=(k:number)=>{
      const pin=grid.querySelector('[data-card="'+k+'"] .tack')!.getBoundingClientRect()
      return [pin.x+pin.width/2-base.x,pin.y+pin.height/2-base.y]
    }
    svg.innerHTML=d.threads.map(([a,b])=>{
      const [x,y]=point(a),[u,v]=point(b)
      return `<path d="M${x} ${y} Q${(x+u)/2+3} ${(y+v)/2+17} ${u} ${v}"/>`
    }).join('')
   }
   const ro=new ResizeObserver(draw)
   ro.observe(grid);clean.push(()=>ro.disconnect())
   draw()
 }
 function notes(){
   return `<div class="workpad"><div class="notebook"><h2>${esc(file.name)}</h2><textarea aria-label="Case notes" maxlength="16000" placeholder="What doesn’t add up?"></textarea><div class="tiny">FIELD NOTES　/　${file.number}</div></div></div>`
 }
 function inspect(){
   const seq=browseList()
   const breaks=batches().slice(1).map(packet=>packet.exhibits[0].id)
   const strip=seq.length>1?`<div class="index-marks" aria-label="File ${seq.indexOf(id)+1} of ${seq.length}">${seq.map(n=>`<i class="${n===id?'here':d.seen.includes(n)?'seen':''} ${breaks.includes(n)?'divider':''}"></i>`).join('')}</div>`:''
   return `<div class="reader"><div class="reader-name">${esc(title(find(id)))}<span class="side-indicator"></span></div>${strip}${viewport()}</div>`
 }
 function compare(){
   const choosingSide=d.compare[0]?1:0
   return `<div class="pairview">${[0,1].map(n=>{
    const doc=find(d.compare[n])
    if(doc)return `<div class="reader"><div class="reader-name">${esc(title(doc))}<span class="side-indicator"></span></div>${viewport()}</div>`
    const select=`<select aria-label="Compare file ${n+1}" data-pair="${n}"><option value="0" disabled selected>Choose file ${n+1}</option>
     ${all().filter(e=>e.id!==d.compare[1-n]).map(e=>`<option value="${e.id}">${esc(title(e))}</option>`).join('')}</select>`
    return `<div class="reader"><div class="compare-blank">${icon('compare')}${n===choosingSide?select:''}</div></div>`
   }).join('')}</div>`
 }
 function readMark(k:number){if(!d.seen.includes(k))d.seen.push(k)}
 const toDesk=()=>button('desk','Desk','back')
 const answered=()=>stage().fields.every((f,i)=>!!f.options[p.answers[i]])
 function browseList(){
   if(from==='board')return d.pins
   if(from!=='desk'&&from!=='attach')return []
   return all().filter(e=>e.id===id||(from==='attach'?matches(e,proofQuery):filterDocs(e))).map(e=>e.id)
 }
 function turn(delta:number){
   const list=browseList()
   if(!list.length)return
   const n=list.indexOf(id)+delta
   if(n<0||n>=list.length){toast(delta<0?'First file':'Last file');return}
   turnFrom=delta;action('card:'+list[n])
 }
 function prompt(){
   const line=feedback||(teaching?lessonLine(page,p,id,page==='read'&&from==='attach'):'')
   return line?partner(stage().partner,line):''
 }
 function content(){
   if(page==='report')return resultView(file,p,host.reportButtons?.()??button('desk','Review desk','desk','outline'))
   if(page==='sealed')return reveal(file,p,host.lessonExit)
   let body='',bottom=toDesk()+go()
   switch(page){
    case 'desk':
      body=(choosing?filters():'')+'<div class="surface">'+(!teaching&&!choosing&&!done()?caseSlip(file,stage()):'')+spread()+'</div>'
      bottom=teaching?go():choosing?button('clear','Back to desk','back','gold'):button('leave','Shelf','back')+go()
      break
    case 'read':
      body=inspect()
      if(citation)bottom=button('return',from==='recap'?'Back to recap':'Back to report','back','gold')
      else bottom=from==='attach'?inspectButtons(id,p):button('return',from==='board'?'Board':'Desk','back')+go()
      break
    case 'board':
      body=`<div class="boardstatus">${thread?(anchor?'Choose another pin to link or unlink.':'Choose the first pin.'):d.threads.length+' links'}</div><div class="surface">${spread()}</div>`
      bottom=toDesk()+button('thread',thread?'Done':'Red string','thread','gold',d.pins.length<2?'disabled':'')
      break
    case 'notes':body=notes();bottom=button('toolBack','Return','back')+go();break
    case 'compare':
      body=compare()
      if(!d.compare[0]||!d.compare[1])bottom=toDesk()
      break
    case 'answer':
      body=answerSheet(stage(),p)
      bottom=toDesk()+button('attach','Attach proof','attach','gold',answered()?'':'disabled');break
    case 'recap':
      body=caseSummary(file,p)
      bottom=button('toolBack','Return','back','gold');break
    case 'hint':
      body=hintSheet(stage(),p.hints[phase()]||0)
      bottom=button('toolBack','Back','back');break
    case 'attach':
      feedback=submittedFeedback(stage(),p)
      body=proofBar(stage(),p,find)+(proofSearch?`<div class="filters"><input type="search" aria-label="Find exhibit" placeholder="Word, name or #05" value="${esc(proofQuery)}"></div>`:'')+
        `<div class="surface">${spread()}</div>`
      bottom=proofActions(stage(),p);break
   }
   return top()+body+`<div class="dock"><div class="feedback">${prompt()}</div><div class="dock-buttons">${bottom}</div></div>`
 }
 function show(mode:Mode=page,slide=false){
   const keyboard=ui.contains(document.activeElement)&&document.activeElement?.matches(':focus-visible')
   const returnTo=page==='read'&&mode===from?id:0
   tidy()
   if(mode!==page)feedback=''
   page=mode
   if(page!=='board'){thread=false;anchor=0}
   if(!p.pending&&!done()&&!citation){
     // Tools are temporary. A reload returns to the actual investigation underneath.
     if(page==='read'){
       d.place={stage:phase(),view:page,file:id,back:reverse,proof:from==='attach',offset:attachScroll}
     }else if(page==='desk'||page==='answer'||page==='attach'){
       d.place={stage:phase(),view:page,offset:attachScroll}
     }
   }
   ui.className='workspace page-'+page+(teaching?' practice':'')
   ui.innerHTML=content()+'<div class="toast" role="status"></div>'
   if(warning)toast(warning,5300)
   if(page==='notes'){
     const text=ui.querySelector('textarea')!;text.value=d.notes
     text.oninput=()=>{d.notes=text.value;save()}
   }
   if(page==='read'){
     const el=ui.querySelector<HTMLElement>('.reader')!
     opened.push(reader(el,file,find(id),d,save,browseList().length>1?turn:undefined,back=>{
       reverse=back
       if(!citation&&d.place?.view==='read')d.place.back=back
     },reverse,from==='attach'?proofQuery:from==='desk'?search:''))
     if(turnFrom&&!matchMedia('(prefers-reduced-motion: reduce)').matches)el.querySelector('.piece')!.animate(
       [{translate:(turnFrom*85)+'px 0',opacity:.5},{translate:'0 0',opacity:1}],{duration:170,easing:'ease-out'})
     turnFrom=0
   }
   if(page==='compare'){
     ui.querySelectorAll<HTMLElement>('.reader').forEach((el,n)=>{
       if(d.compare[n])opened[n]=reader(el,file,find(d.compare[n]),d,save)
     })
   }
   if(page==='board')wires()
   if(proofSearch&&page==='attach'){
     const input=ui.querySelector<HTMLInputElement>('.filters input')!
     input.oninput=()=>{
       proofQuery=input.value
       const surface=ui.querySelector<HTMLElement>('.surface')!
       surface.innerHTML=spread();surface.scrollTop=0
     }
     input.onkeydown=e=>{if(e.key==='Enter')input.blur()}
   }
   if(choosing&&page==='desk'){
     const searchBox=ui.querySelector('input')!,filterBox=ui.querySelector<HTMLSelectElement>('.filters select')!
     const redraw=()=>{
       const surface=ui.querySelector('.surface')!
       surface.innerHTML=spread();surface.scrollTop=0
     }
     searchBox.oninput=()=>{search=searchBox.value;redraw()}
     filterBox.onchange=()=>{filter=filterBox.value;redraw()}
   }
   const area=ui.querySelector<HTMLElement>('.surface')
   if(area){
     if(slide)area.classList.add('deal')
     // Reopening a box starts at the briefing. Returning from a file keeps your place.
     if(slide&&page==='desk')d.scroll=0
     area.scrollTop=page==='desk'?d.scroll:page==='board'?boardScroll:attachScroll
     if(returnTo){
       const previous=area.querySelector<HTMLElement>('[data-card="'+returnTo+'"]')
       previous?.scrollIntoView({block:'nearest',inline:'nearest'})
       if(keyboard&&previous)(previous.querySelector<HTMLElement>('.preview-link')??previous).focus({preventScroll:true})
     }
     area.onscroll=()=>{
       if(!area.isConnected)return
       if(page==='desk')d.scroll=area.scrollTop
       if(page==='board')boardScroll=area.scrollTop
       if(page==='attach'){
         attachScroll=area.scrollTop
         if(d.place?.view==='attach')d.place.offset=attachScroll
       }
     }
   }
   if(keyboard&&page==='read')ui.querySelector<HTMLElement>('.viewport')?.focus({preventScroll:true})
   if(!disposing)save()
 }
 function fileTool(n:number,which:string){
   const k=page==='compare'?d.compare[n]:id
   if(which==='pin'){
     changePin(d,k);save()
     ui.querySelector('.tool-select')!.outerHTML=menu()
     toast(d.pins.includes(k)?'Pinned to board':'Pin removed')
   }else opened[n].use(which)
 }
 function choose(el:HTMLInputElement){
   const k=Number(el.dataset.source)
   if(thread){
     if(!anchor||anchor===k){anchor=anchor?0:k;show();return}
     fx('thread');const add=toggleThread(d,anchor,k);anchor=0;save();show()
     toast(add?'Linked':'String removed')
   }else if(page==='attach')changeProof(k,el.checked)
 }
 function changeProof(k:number,checked:boolean){
   const input=ui.querySelector<HTMLInputElement>('#exhibit-'+k)
   if(checked&&p.attached.length===3){
     if(input)input.checked=false
     toast('Three files attached. Uncheck one first.');return
   }
   if(!checked)p.attached=p.attached.filter(n=>n!==k)
   else if(!p.attached.includes(k))p.attached.push(k)
   fx('pin')
   if(page==='read'){show('attach');return}
   if(input)input.checked=checked
   save()
   feedback=submittedFeedback(stage(),p)
   ui.querySelector('.feedback')!.innerHTML=prompt()
   ui.querySelector('.dock-buttons')!.innerHTML=proofActions(stage(),p)
   ui.querySelector('.proof-caption b')!.textContent=instruction(stage(),p)
   ui.querySelector('.slips')!.innerHTML=proofSlips(stage(),p,find)
   if(checked&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     ui.querySelector('.slips [for="exhibit-'+k+'"]')?.animate(
        [{translate:'0 12px',rotate:'-5deg',opacity:.25},{translate:'0',rotate:'0deg',opacity:1}],{duration:175,easing:'ease-out'})
   }
 }
 function action(code:string){
   if(busy)return
   const [cmd,val]=code.split(':'),k=+val
   if(cmd==='card'||cmd==='source')fx('paper')
   else if(!['submit','openSeal','toggle','remove'].includes(cmd))fx('pin')
   switch(cmd){
    case 'leave':dispose();host.leave();return
    case 'teach':dispose();practice(ui,()=>deskApp(ui,host));return
    case 'report':show('report');return
    case 'reel':if(host.ending){dispose();host.ending(()=>deskApp(ui,host))}return
    case 'answer':feedback='';show(done()?'report':'answer');return
    case 'hint':case 'notes':case 'recap':
      if(page==='desk')briefFocus=cmd==='recap'&&document.activeElement?.matches('.brief-slip:focus-visible')===true
      if(page!=='hint'&&page!=='notes'&&page!=='recap')toolFrom=page
      show(cmd);return
    case 'toolBack':
      show(toolFrom)
      if(toolFrom==='desk'&&briefFocus)ui.querySelector<HTMLElement>('.brief-slip')?.focus({preventScroll:true})
      briefFocus=false;return
    case 'takeHint':p.hints[phase()]=Math.min(3,(p.hints[phase()]||0)+1);save();show();return
    case 'attach':
      if(!stage().fields.every((f,i)=>f.options[p.answers[i]])){feedback='Choose one answer for each part.';show();return}
      show('attach');return
    case 'toggle':changeProof(k,!p.attached.includes(k));return
    case 'remove':changeProof(k,false);return
    case 'submit':
      if(unchanged(p))return
      if(p.attached.length<minimum(stage())){toast('Check the files that support your answer.');return}
      tick();feedback=submit(file,p);save()
      if(feedback){fx('miss');show();return}
      fx('stamp');show('sealed');return
    case 'openSeal':{
      busy=true;fx('tear');ui.querySelector('.verdict')!.classList.add('torn')
      transition=window.setTimeout(()=>{
        busy=false;tick();p.pending=false;choosing=false;filter='all';search='';d.scroll=0;attachScroll=0;proofQuery='';proofSearch=false;save()
        if(done()){
          if(teaching){dispose();host.leave();return}
          if(host.ending){dispose();host.ending(()=>deskApp(ui,host));return}
          fx('chime');show('report')
        }else {fx('paper');show('desk',true)}
      },matchMedia('(prefers-reduced-motion: reduce)').matches?15:490)
      return
    }
    case 'desk':case 'board':case 'compare':show(cmd);return
    case 'return':{
      if(!citation){show(from);return}
      // A recap may itself have been opened while reading a different exhibit.
      const target=from,ref=id,prior=citation
      from=prior.from;id=prior.id;reverse=prior.reverse;citation=undefined
      show(target)
      const scroll=ui.querySelector<HTMLElement>('.envelope-scroll')!
      scroll.scrollTop=prior.scroll
      scroll.querySelector<HTMLElement>('[data-action="source:'+ref+'"]')?.focus({preventScroll:true})
      return
    }
    case 'filter':
      if(page==='attach'||page==='read'&&from==='attach'){
        proofSearch=page==='read'||!proofSearch
        if(!proofSearch)proofQuery=''
        attachScroll=0;show('attach')
      }else {choosing=true;d.scroll=0;show('desk')}
      ui.querySelector<HTMLInputElement>('.filters input')?.focus()
      return
    case 'clear':search='';filter='all';choosing=false;d.scroll=0;show('desk');return
    case 'file0':case 'file1':fileTool(+cmd.slice(-1),val);return
    case 'pair':d.compare=[id];save();show('compare');return
    case 'swap':d.compare[k]=0;save();show('compare');return
    case 'audio':toggleSound();ui.querySelector('.tool-select')!.outerHTML=menu();toast(soundOn()?'Sound on':'Sound off');return
    case 'thread':thread=!thread;anchor=0;show();return
    case 'undoLink':d.threads.pop();save();show();return
    case 'source':
      citation={from,id,reverse,scroll:ui.querySelector<HTMLElement>('.envelope-scroll')!.scrollTop}
      from=page;id=k;reverse=false;readMark(k);show('read');return
    case 'card':if(page!=='read')from=page;id=k;reverse=false;readMark(k);show('read');return
    default: if(host.reportAction&&code.startsWith('result-')){dispose();host.reportAction(code)}
   }
 }
 ui.onclick=e=>{
   const code=(e.target as Element).closest<HTMLElement>('[data-action]')?.dataset.action
   if(code){e.preventDefault();action(code)}
 }
 ui.onchange=e=>{
   const el=e.target as HTMLInputElement|HTMLSelectElement
   if(el instanceof HTMLSelectElement){
     if(el.closest('.tool-select')){const value=el.value;el.value='';action(value)}
     if(el.dataset.pair!==undefined){
       const k=+el.value
       d.compare[+el.dataset.pair]=k;if(k)readMark(k)
       save();show()
     }
   }else if(el.dataset.field!==undefined){
     p.answers[+el.dataset.field]=+el.value
     ui.querySelector('[data-action="attach"]')!.toggleAttribute('disabled',!answered())
     feedback='';ui.querySelector('.feedback')!.innerHTML=prompt();fx('pin');save()
   }else if(el.dataset.source!==undefined)choose(el)
 }
 const keydown=(e:KeyboardEvent)=>{
   if(page==='read'&&!(e.target instanceof HTMLSelectElement)&&!(e.target as HTMLElement).closest('.viewport')){
     if(e.key==='ArrowLeft')turn(-1)
     if(e.key==='ArrowRight')turn(1)
   }
   if(e.key==='Escape'&&!p.pending&&!(e.target instanceof HTMLInputElement&&e.target.type==='search'&&e.target.value))
     action(page==='read'?'return':page==='attach'?proofSearch?'filter':'answer':['hint','notes','recap'].includes(page)?'toolBack':page==='report'?'leave':page!=='desk'?'desk':choosing?'clear':'leave')
 }
 window.addEventListener('keydown',keydown)
 function dispose(){
   if(disposing)return
   disposing=true
   tick();clearInterval(auto);clearTimeout(transition)
   document.removeEventListener('visibilitychange',pause)
   window.removeEventListener('pagehide',pause)
   window.removeEventListener('keydown',keydown)
   clearTimeout(timer);tidy();ui.onclick=null;ui.onchange=null;save()
 }
 if(start.proof)from='attach'
 show(p.pending?'sealed':done()?'report':start.view,start.view==='desk')
 return dispose
}
