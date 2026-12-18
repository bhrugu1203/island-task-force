import {deskApp,practice} from './desk'
import {briefing} from './dispatch'
import {boxes,session,loadSeason,defaultBox,available,unfinished} from './library'
import {title,caseShelf} from './hq'
import {button} from './icons'
import {materials} from './textures'
import {dailySession,hawaiiDay,sharedDay} from './daily'
import {showShare} from './share'
import {arrest} from './arrest'
import {fx} from './sound'

const ui=document.querySelector('main')!
const season=loadSeason()
materials()
function home(){
 if(location.search)history.replaceState(null,'',location.pathname)
 const saved=loadSeason()
 Object.assign(season.cases,saved.cases)
 if(saved.current)season.current=saved.current
 const resume=unfinished(season)
 const started=!!season.cases.black
 title(ui,()=>shelf(resume),()=>daily(hawaiiDay()),
   ()=>started?practice(ui,home,'Back to title'):assignment(home),resume===undefined?undefined:{
   file:boxes[resume],progress:season.cases[boxes[resume].id].run,open:()=>open(resume)
 },started)
}
function shelf(focus?:number){
 Object.assign(season.cases,loadSeason().cases)
 if(location.search)history.replaceState(null,'',location.pathname)
 caseShelf(ui,season,home,open,focus??defaultBox(season))
}
function assignment(back:()=>void){
 const begin=()=>open(0,false,true)
 briefing(ui,boxes[0],back,()=>practice(ui,begin,'Start Black Sand'),begin)
}
function open(index:number,replay=false,briefed=false){
 Object.assign(season.cases,loadSeason().cases)
 if(!available(season,index))return
 if(index===0&&!briefed&&!season.cases.black){
   fx('paper');assignment(()=>shelf(0));return
 }
 fx('box')
 const host=session(season,boxes[index],replay)
 deskApp(ui,{...host,leave:()=>shelf(index),ending:done=>arrest(ui,host.file,index,done),
   reportButtons:()=>button('desk','Review desk','desk','outline')+
    (index+1<boxes.length?button('result-next','Next box','next','gold'):button('result-daily','Daily case','clock','gold')),
   reportAction:code=>code==='result-daily'?daily(hawaiiDay()):open(index+1)})
}
function daily(day:string){
 if(!location.search)history.replaceState(null,'',location.pathname+'?daily='+day)
 fx('box')
 const host=dailySession(day)
 const view=()=>deskApp(ui,{...host,leave:()=>shelf(),
   reportButtons:()=>button('desk','Review','desk','outline')+button('result-share','Share result','copy','gold'),
   reportAction:()=>showShare(ui,host.file,host.progress,view)})
 view()
}
const requested=sharedDay(new URLSearchParams(location.search).get('daily'))
if(requested)daily(requested)
else home()
