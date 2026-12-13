import {type CaseFile,type Desk,type Exhibit,changePin,toggleThread,esc,num} from './model'
import {button,icon,solo,seal} from './icons'
import {paper} from './paper'
import {reader,tools,viewport} from './reader'
import './desk.css'

type Mode='desk'|'board'|'compare'|'notes'|'read'|'pick'
export interface DeskHost {
  file:CaseFile
  desk:Desk
  unlocked:number
  save:()=>void
  leave:()=>void
}
export function deskApp(ui:HTMLElement,host:DeskHost){
 const {file,desk:d,save}=host
 const all=()=>file.stages.slice(0,host.unlocked+1).flatMap(s=>s.exhibits)
 const find=(id:number)=>all().find(e=>e.id===id)!
 const title=(e:Exhibit)=>num(e.id)+' · '+e.title
 let page:Mode='desk',from:Mode='desk',id=0,swap=0,thread=false,anchor=0,filter='all',search='',choosing=false
 let clean:(()=>void)[]=[],boardScroll=0,disposing=false
 function tidy(){for(const f of clean)f();clean=[]}
 let timer=0
 function toast(message:string){
   const box=ui.querySelector('.toast')!
   box.textContent=message
   clearTimeout(timer);timer=window.setTimeout(()=>box.textContent='',2500)
 }
 function top(){
   return `<header class="bar"><div class="identity">${solo('leave','Case shelf','back')}${seal}<div><small>ISLAND TASK FORCE</small><b>${esc(file.name)}</b></div></div>
     <div class="case-id">${esc(file.island)}　 /　 ${file.number}</div>
     ${button('filter','Index','index','index-btn','aria-pressed="'+choosing+'"')}</header>`
 }
 function mission(){
   return `<div class="mission"><div class="envmark">${String.fromCharCode(65+host.unlocked)}</div><div class="hunt">${esc(file.stages[host.unlocked].hunt)}</div></div>`
 }
 function nav(){
   return `<nav class="toolbelt" aria-label="Work area">${['desk','board','compare','notes'].map((k,i)=>
    button(k,['Desk','Board','Compare','Notebook'][i],k,'','aria-pressed="'+(page===k)+'"')).join('')}</nav>`
 }
 function tile(e:Exhibit){
   const k=e.id,tilt=[-3,2,-1,4,-3,2,3,-4,1,-2,3,-1][(k-1)%12]
   const pin=d.pins.includes(k),read=d.seen.includes(k)
   const picking=page==='pick'
   return `<button class="paper-card ${e.kind} ${read?'seen':''} ${pin?'pinned':''}" data-card="${k}" data-action="card:${k}" aria-label="${esc(title(e))}" style="--angle:${tilt}deg;--delay:${Math.min(8,k%11)*38}ms" ${thread?'aria-pressed="'+(anchor===k)+'"':''}>
    <div class="miniature">
      <div class="artifact">${paper(file,e,'front',d.highlights[k+'-front'],true)}</div>
      ${pin?'<i class="tack"></i>':k%3===1?'<i class="tape"></i>':k%3===2?'<i class="clip"></i>':''}
    </div>
    <span class="caption"><b>${num(k)}</b>${esc(e.title)}${read?icon('check'):''}</span>
    ${picking&&d.compare.includes(k)?'<span class="flag">In view</span>':''}
   </button>`
 }
 function filters(){
   return `<div class="filters"><input type="search" placeholder="Title or number" aria-label="Find exhibit" value="${esc(search)}"><select aria-label="Filter exhibits">
   ${[['all','All files'],['new','Unread'],['pins','Pinned'],['marked','Marked'],...file.stages.slice(0,host.unlocked+1).map((_,i)=>['group'+i,'Packet '+String.fromCharCode(65+i)])].map(([id,name])=>`<option value="${id}" ${filter===id?'selected':''}>${name}</option>`).join('')}</select>
   ${solo('clear','Clear filters','close')}</div>`
 }
 const filterDocs=(e:Exhibit)=>{
   if(!title(e).toLowerCase().includes(search.toLowerCase()))return false
   switch(filter){
    case 'new':return !d.seen.includes(e.id)
    case 'pins':return d.pins.includes(e.id)
    case 'marked':return ['front','back'].some(side=>d.highlights[e.id+'-'+side]?.length)
    case 'all':return true
    default:return file.stages[+filter.slice(5)].exhibits.includes(e)
   }
 }
 function spread(){
   const list=page==='board'?d.pins.map(find):all().filter(filterDocs)
   const empty=page==='board'?`<div class="empty">${icon('pin')}<h2>Pin two records</h2><p>Open a document and tap Pin.</p>${button('desk','To the desk','desk','gold')}</div>`:
    `<div class="empty">No matches${button('clear','Show all','index')}</div>`
   return `<div class="spread">${list.map(tile).join('')}${page==='board'?'<svg class="thread-lines" aria-hidden="true"></svg>':''}</div>${list.length?'':empty}`
 }
 function wires(){
   const grid=ui.querySelector<HTMLElement>('.spread')!,svg=grid.querySelector('svg.thread-lines')!
   const draw=()=>{
    const base=grid.getBoundingClientRect()
    const p=(k:number)=>{
      const pin=grid.querySelector('[data-card="'+k+'"] .tack')!.getBoundingClientRect()
      return [pin.x+pin.width/2-base.x,pin.y+pin.height/2-base.y]
    }
    svg.innerHTML=d.threads.map(([a,b])=>{
      const [x,y]=p(a),[u,v]=p(b)
      return `<path d="M${x} ${y} Q${(x+u)/2+3} ${(y+v)/2+17} ${u} ${v}"/>`
    }).join('')
   }
   const ro=new ResizeObserver(draw)
   ro.observe(grid);clean.push(()=>ro.disconnect())
   draw()
 }
 function board(){
   return `<div class="connectbar">${button('thread','Red string','thread','',`aria-pressed="${thread}"`)}
     <span>${thread?anchor?'Choose the second pin':'Choose the first pin':d.threads.length+' links'}</span>
     ${solo('undoLink','Undo last link','undo',d.threads.length?'':'disabled')}</div>`
 }
 function notes(){
   return `<div class="workpad"><div class="notebook"><h2>${esc(file.name)}</h2><textarea aria-label="Case notes" maxlength="16000" placeholder="What doesn’t add up?"></textarea><div class="tiny">FIELD NOTES　/　${file.number}</div></div></div>`
 }
 function readHead(){
   return `<header class="bar">${button('return','Back','back','back')}<b>${esc(title(find(id)))}</b>${solo('prev','Previous file','prev')+solo('next','Next file','right')}</header>`
 }
 function inspect(){
   const pinned=d.pins.includes(id)
   return `<div class="reader">${viewport()}${tools()}</div><div class="file-actions">
     ${button('pin',pinned?'Unpin':'Pin','pin','',`aria-pressed="${pinned}"`)+button('pair','Compare','compare')+button('notes','Notes','notes')}
   </div>`
 }
 function compare(){
   return `<div class="pairview">${[0,1].map(n=>{
    const doc=find(d.compare[n])
    return `<div class="reader" data-pair="${n}">${doc?`<div class="swapbar"><b>${esc(title(doc))}</b>${button('pick:'+n,'Swap','index')}</div>${viewport()}${tools()}`:
      `<button class="placeholder" data-action="pick:${n}">${icon('plus')}Choose file ${n+1}</button>`}</div>`
   }).join('')}</div>`
 }
 function readMark(k:number){if(!d.seen.includes(k)){d.seen.push(k);save()}}
 function show(mode:Mode=page,slide=false){
   tidy()
   const prev=ui.querySelector('.surface')
   if(prev&&page==='desk')d.scroll=prev.scrollTop
   if(prev&&page==='board')boardScroll=prev.scrollTop
   page=mode
   if(page!=='board'){thread=false;anchor=0}
   const picking=page==='pick',searching=choosing&&page==='desk'
   const scene=page==='read'?readHead()+inspect():
   (picking?`<header class="bar">${button('compare','Cancel','back')}<b>Choose file ${swap+1}</b></header>`:top())+
   (page==='desk'?mission():page==='board'?board():'')+
   (searching||picking?filters():'')+
   (page==='notes'?notes():page==='compare'?compare():`<div class="surface ${slide?'deal':''}">${spread()}</div>`)+
   (picking?'':nav())
   ui.className='workspace page-'+page
   ui.innerHTML=scene+'<div class="toast" role="status"></div>'
   if(page==='notes'){
     const text=ui.querySelector('textarea')!;text.value=d.notes
     text.oninput=()=>{d.notes=text.value;save()}
   }
   if(page==='read')clean.push(reader(ui.querySelector('.reader')!,file,find(id),d,save))
   if(page==='compare'){
     ui.querySelectorAll<HTMLElement>('.reader').forEach((el,n)=>{
       if(d.compare[n])clean.push(reader(el,file,find(d.compare[n]),d,save))
     })
   }
   if(page==='board')wires()
   if(picking||searching){
     const searchBox=ui.querySelector('input')!,filterBox=ui.querySelector('select')!
     const redraw=()=>{
       const surface=ui.querySelector('.surface')!
       surface.innerHTML=spread();surface.scrollTop=0
     }
     searchBox.oninput=()=>{search=searchBox.value;redraw()}
     filterBox.onchange=()=>{filter=filterBox.value;redraw()}
   }
   const area=ui.querySelector('.surface')
   if(area){
     area.scrollTop=page==='desk'?d.scroll:page==='board'?boardScroll:0
     if(page==='desk')area.onscroll=()=>{d.scroll=area.scrollTop}
   }
 }
 function toggle(k:number){
   if(!anchor||anchor===k){anchor=anchor?0:k;show();return}
   const add=toggleThread(d,anchor,k);anchor=0;save();show()
   toast(add?'Linked':'String removed')
 }
 function action(code:string){
   const [cmd,val]=code.split(':'),k=+val
   switch(cmd){
    case 'leave': dispose();host.leave();return
    case 'desk':case 'board':case 'compare':case 'notes':show(cmd);return
    case 'return':show(from);return
    case 'filter':choosing=!choosing;if(!choosing){search='';filter='all'}show('desk');return
    case 'clear':search='';filter='all';choosing=false;show();return
    case 'pin':{
      changePin(d,id);save()
      const el=ui.querySelector<HTMLButtonElement>('[data-action="pin"]')!,pinned=d.pins.includes(id)
      el.setAttribute('aria-pressed',String(pinned))
      el.querySelector('span')!.textContent=pinned?'Unpin':'Pin'
      el.setAttribute('aria-label',pinned?'Unpin':'Pin')
      toast(pinned?'Pinned to board':'Pin removed');return
    }
    case 'pair':d.compare=[id];save();swap=1;search='';filter='all';show('pick');return
    case 'pick':swap=k;search='';filter='all';show('pick');return
    case 'next':case 'prev':{
      const docs=from==='board'?d.pins:all().map(x=>x.id)
      if(!docs.length)return show('desk')
      id=docs[(docs.indexOf(id)+docs.length+(cmd==='next'?1:-1))%docs.length]
      readMark(id);show();return
    }
    case 'thread':thread=!thread;anchor=0;show();return
    case 'undoLink':d.threads.pop();save();show();return
    case 'card':
      if(page==='pick'){
        if(d.compare[1-swap]===k){toast('Pick a different file');return}
        d.compare[swap]=k;readMark(k);filter='all';search='';save();show('compare');return
      }
      if(thread){toggle(k);return}
      from=page;id=k;readMark(k);show('read');return
   }
 }
 ui.onclick=e=>{
   const code=(e.target as Element).closest<HTMLElement>('[data-action]')?.dataset.action
   if(code)action(code)
 }
 const keydown=(e:KeyboardEvent)=>{
   if(e.key==='Escape')action(page==='read'?'return':page==='pick'?'compare':page!=='desk'?'desk':choosing?'clear':'leave')
 }
 window.addEventListener('keydown',keydown)
 function dispose(){
   if(disposing)return
   disposing=true
   window.removeEventListener('keydown',keydown)
   clearTimeout(timer);tidy();ui.onclick=null;save()
 }
 show('desk',true)
 return dispose
}
