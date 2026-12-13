import {deskApp} from './desk'
import {read,write} from './model'
import {beginCase} from './proof'
import {materials} from './textures'
import packet from './cases/black.json'

const ui=document.querySelector('main')!
materials()
const key='itf.box.black.2'
const progress=read(key,beginCase())
function open(){
  deskApp(ui,{file:packet,progress,save:()=>write(key,progress),leave:home})
}
function home(){
  ui.className='workspace'
  ui.innerHTML='<div class="empty"><h2>Black Sand</h2><button class="gold">Open case box</button></div>'
  ui.querySelector('button')!.onclick=open
}
home()
