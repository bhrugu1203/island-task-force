import {likeness} from '../ink'
import {cover} from './cover'
import {seal,icon,button,solo} from './icons'
import {shore} from './shore'
import {wailea} from './wailea'
import {wharf} from './wharf'
import {hilo} from './hilo'
import {num} from './model'
import {boxes,available,cleared,defaultBox,type Season} from './library'
import {grade,letter} from './proof'
import {fx,soundOn,toggleSound} from './sound'
import './hq.css'

const command=(e:MouseEvent)=>(e.target as Element).closest<HTMLElement>('[data-action]')?.dataset.action
const speaker=()=>solo('sound',soundOn()?'Mute sound':'Enable sound',soundOn()?'sound':'mute')
export function title(ui:HTMLElement,shelf:()=>void,daily:()=>void){
  ui.className='front-cover'
  ui.onchange=null
  ui.innerHTML=`<div class="poster-wrap">
    <div class="edition">${seal} Hawaiʻi　/　Cold case unit</div>
    <div class="poster">${cover()}
      <h1 class="masthead">ISLAND<span>TASK FORCE</span></h1>
      <div class="cast">${[0,1,2,3].map(n=>likeness(n)).join('')}</div>
    </div>
    <div class="title-actions">${button('shelf','Case shelf','desk','gold')}
      <div>${button('daily','Daily Mini-Case','clock')}${speaker()}</div>
    </div>
  </div>`
  ui.onclick=e=>{
    const action=command(e)
    if(action==='sound'){toggleSound();ui.querySelector('.solo')!.outerHTML=speaker()}
    if(action==='shelf'){fx('paper');shelf()}
    if(action==='daily')daily()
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
       slot?.run?'Envelope '+letter(Math.min(slot.run.proved.length,2)):'Sealed'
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
