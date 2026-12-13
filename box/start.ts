import {deskApp} from './desk'
import {read,write} from './model'
import {beginCase} from './proof'
import {materials} from './textures'
import packet from './packet.json'

const ui=document.querySelector('main')!
materials()
const key='itf.kit.drill.3'
const progress=read(key,beginCase())
function open(){
  deskApp(ui,{file:packet,progress,save:()=>write(key,progress),leave:home})
}
function home(){
  ui.className='workspace'
  ui.innerHTML='<div class="empty"><h2>Field training</h2><button class="gold">Open case box</button></div>'
  ui.querySelector('button')!.onclick=open
}
home()
