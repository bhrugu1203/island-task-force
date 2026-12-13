import {deskApp} from './desk'
import {read,write,emptyDesk} from './model'
import {materials} from './textures'
import packet from './packet.json'

const ui=document.querySelector('main')!
materials()
const key='itf.kit.training'
const desk=read(key,emptyDesk())
function open(){
  deskApp(ui,{file:packet,desk,unlocked:0,save:()=>write(key,desk),leave:home})
}
function home(){
  ui.className='workspace'
  ui.innerHTML='<div class="empty"><h2>Field training</h2><button class="gold">Open case box</button></div>'
  ui.querySelector('button')!.onclick=open
}
home()
