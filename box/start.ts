import {deskApp} from './desk'
import {boxes,session,loadSeason,defaultBox,available} from './library'
import {button} from './icons'
import {materials} from './textures'
import {fx} from './sound'
const ui=document.querySelector('main')!
const season=loadSeason()
materials()
function open(index:number){
 if(!available(season,index))return
 fx('box')
 const host=session(season,boxes[index])
 deskApp(ui,{...host,leave:home,
   reportButtons:()=>button('desk','Review desk','desk','outline')+(index<3?button('result-next','Next box','next','gold'):''),
   reportAction:()=>open(index+1)})
}
function home(){
 ui.className='workspace'
 const index=defaultBox(season)
 ui.innerHTML=`<div class="empty"><h2>Cold case shelf</h2><select aria-label="Choose a case">${boxes.map((f,i)=>
   `<option value="${i}" ${i===index?'selected':''} ${available(season,i)?'':'disabled'}>${f.name}${available(season,i)?'':' • Locked'}</option>`).join('')}</select>
   ${button('open','Open case box','desk','gold')}</div>`
 ui.querySelector('button')!.onclick=()=>open(+ui.querySelector('select')!.value)
}
home()
