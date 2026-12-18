import {likeness} from '../ink'
import {cover} from './cover'
import {seal,icon,button} from './icons'
import {shore} from './shore'
import {wailea} from './wailea'
import {wharf} from './wharf'
import {hilo} from './hilo'
import {num,type CaseFile} from './model'
import {boxes,available,cleared,defaultBox,type Season} from './library'
import {grade,letter,type Progress} from './proof'
import {fx} from './sound'
import './hq.css'

const command=(e:MouseEvent)=>(e.target as Element).closest<HTMLElement>('[data-action]')?.dataset.action
type Continue={file:CaseFile,progress:Progress,open:()=>void}
function bookmark({file,progress:p}:Continue){
  const number=letter(p.proved.length-Number(p.pending))
  const place=p.desk.place
  const detail=p.pending?'Verified':place?.view==='read'&&place.file?'File '+num(place.file):
    p.attached.length?p.attached.length+' attached':p.answers.length?'Draft':'In progress'
  return `<button class="gold continue" data-action="resume" aria-label="Resume ${file.name}">
   ${icon('play')}<span>Resume ${file.name}<small>Envelope ${number}　·　${detail}</small></span>
   <i aria-hidden="true">${number}</i></button>`
}
export function title(ui:HTMLElement,shelf:()=>void,daily:()=>void,first:()=>void,resume?:Continue,started=false){
  ui.className='front-cover'
  ui.onchange=null
  ui.innerHTML=`<div class="poster-wrap">
    <div class="edition">${seal} Hawaiʻi　/　Cold case unit</div>
    <div class="poster">${cover()}
      <h1 class="masthead">ISLAND<span>TASK FORCE</span></h1>
      <div class="cast">${[0,1,2,3].map(n=>likeness(n)).join('')}</div>
    </div>
    <div class="title-actions">${resume?bookmark(resume):started?button('shelf','Case shelf','desk','gold'):
      `<button class="gold first-assignment" data-action="first" aria-label="Start Black Sand">${icon('play')}<span>Start Black Sand<small>Briefing &amp; tutorial</small></span></button>`}
      <div>${started&&!resume?button('first','How to play','play'):button('shelf','Case shelf','desk')}${button('daily','Daily case','clock')}</div>
    </div>
  </div>`
  ui.onclick=e=>{
    const action=command(e)
    if(action==='first'){fx('paper');first()}
    if(action==='shelf'){fx('paper');shelf()}
    if(action==='daily')daily()
    if(action==='resume')resume?.open()
  }
}
const prints=[shore.steps,wailea.shoes,wharf.oldBoat,hilo.ash]
export function caseShelf(ui:HTMLElement,season:Season,back:()=>void,start:(i:number,replay:boolean)=>void,focus=defaultBox(season)){
 let chosen=focus
 ui.className='workspace archive'
 function actions(){
   const f=boxes[chosen],run=season.cases[f.id]?.run,finished=cleared(f,run)
   return button('title','Title','back')+(finished?button('again','Replay','reset'):'')+
     button('open',finished?'View report':run?'Resume case':'Open case box',finished?'check':'desk','gold')
 }
 ui.innerHTML=`<div class="archive-head">${seal}<h1>Case shelf</h1><div>${boxes.filter(f=>season.cases[f.id]?.best).length} / 4</div></div>
 <div class="archive-scroll"><div class="shelving" role="radiogroup" aria-label="Case">
 ${boxes.map((f,i)=>{
    const slot=season.cases[f.id],locked=!available(season,i)
    const state=locked?'Finish '+boxes[i-1].name:slot?.best&&cleared(f,slot.run)?'Solved':
       slot?.run?'Envelope '+letter(slot.run.proved.length-Number(slot.run.pending))+(slot.run.pending?' • Verified':''):'Sealed'
    const mark=slot?.best?grade(slot.best).letter:''
    return `<label class="spine box-${i}${locked?' closed':''}">
     <input type="radio" name="box" value="${i}" aria-label="${f.name} • ${state}${mark?' • '+mark:''}" ${locked?'disabled':''} ${chosen===i?'checked':''}>
     <span class="print"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${prints[i]}</svg></span>
     <span class="lid">
      <small>${num(i+1)}　/　${f.island}</small>
      <strong>${f.name}</strong>
      <span class="box-state">${locked?icon('lock'):slot?.best?icon('check'):''}${state}</span>
     </span>
     <span class="clasp">${mark?'<b>'+mark+'</b>':locked?icon('lock'):seal}</span>
    </label>`
  }).join('')}</div></div>
  <div class="shelf-actions">${actions()}</div>`
 ui.onchange=e=>{
   const input=e.target as HTMLInputElement
   if(input.name!=='box')return
   const index=Number(input.value)
   if(!available(season,index))return
   chosen=index;fx('pin')
   ui.querySelector('.shelf-actions')!.innerHTML=actions()
 }
 ui.onclick=e=>{
   const action=command(e)
   if(action==='title'){fx('paper');back()}
   if(action==='open'||action==='again')start(chosen,action==='again')
 }
 ui.querySelector('.spine:has(input:checked)')?.scrollIntoView({block:'nearest'})
}
