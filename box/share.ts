import type {CaseFile} from './model'
import {button,icon} from './icons'
import {type Progress,grade,elapsed} from './proof'
import {publicRoot} from './daily'
import {fx} from './sound'

export function scoreText(file:CaseFile,p:Progress){
 const day=file.id.slice(6)
 const mark=grade(p,true).letter
 const count=p.hints[0]||0
 return `Island Task Force • Daily Mini-Case\n${day} • Rank ${mark} • ${elapsed(p.elapsed)}\n${count} hint${count===1?'':'s'} • ${p.wrong} wrong\n${publicRoot}?daily=${day}`
}
function drawCard(file:CaseFile,p:Progress){
 const canvas=document.createElement('canvas')
 canvas.width=1200;canvas.height=900
 canvas.setAttribute('role','img')
 canvas.setAttribute('aria-label',scoreText(file,p))
 const ctx=canvas.getContext('2d')!
 ctx.scale(2,2)
 const ink='#192f33',cream='#f6e7c5',coral='#9e402d',gold='#f5b94f'
 const fill=(color:string,x:number,y:number,w:number,h:number)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 const type=(s:string,x:number,y:number,size:number,color=ink,font='monospace',align:CanvasTextAlign='left')=>{
   ctx.fillStyle=color;ctx.font='bold '+size+'px '+font;ctx.textAlign=align;ctx.fillText(s,x,y)
 }
 const shape=(d:string,color:string)=>{ctx.fillStyle=color;ctx.fill(new Path2D(d))}
 fill(cream,0,0,600,450)
 fill(ink,0,0,600,94)
 type('ISLAND TASK FORCE',29,45,32,cream,'Arial')
 type('DAILY MINI-CASE    /    HAWAIʻI',31,73,15,gold)
 fill('#c97651',0,94,600,105)
 ctx.fillStyle='#ecce90';ctx.beginPath();ctx.arc(438,163,51,0,7);ctx.fill()
 shape('M0 111L62 102 128 125 167 118 350 188 432 196H0Z','#476564')
 shape('M0 122L97 156 137 139 223 181 258 201H0Z',ink)
 fill('#3e7977',0,190,600,55)
 for(let i=0;i<130;i++)fill(i%2?'#e7ddbe':'#224746',i*71%600,191+(i*29%52),10+i%21,1.5)
 shape('M0 198L174 211 446 246H0Z',ink)
 shape('M33 228Q76 151 65 122Q86 142 59 231ZM69 125Q32 94 0 124Q40 115 64 135Q12 122 7 168Q43 135 62 141Q38 161 43 188Q61 149 71 144Q124 187 126 180Q114 140 75 130Q119 110 160 142Q127 95 71 120Z',ink)
 type(file.date,29,293,24,coral)
 type(elapsed(p.elapsed),28,354,58,ink,'Georgia')
 const h=p.hints[0]||0
 type(`${h} HINT${h===1?'':'S'}  /  ${p.wrong} WRONG`,31,394,19)
 ctx.save();ctx.translate(463,328);ctx.rotate(-.16)
 ctx.strokeStyle=coral;ctx.lineWidth=5
 for(const rad of [66,73]){ctx.beginPath();ctx.arc(0,0,rad,0,7);ctx.stroke()}
 type(grade(p,true).letter,0,30,86,coral,'Georgia','center')
 ctx.restore()
 fill(ink,0,418,600,32)
 type('CASE CLOSED     •     PLAY THE SAME DATE',300,440,16,cream,'monospace','center')
 for(let i=0;i<5500;i++)fill(i%4?'#261d1613':'#fffbd325',(i*77773%5991)/10,(i*3991%4487)/10,1,1)
 return canvas
}

export function showShare(ui:HTMLElement,file:CaseFile,p:Progress,back:()=>void){
 const text=scoreText(file,p),canvas=drawCard(file,p),day=file.id.slice(6)
 const png=canvas.toDataURL('image/png')
 ui.className='workspace share-sheet'
 ui.innerHTML=`<header class="bar">${button('return','Report','back')}<b>Daily result</b></header>
 <div class="envelope-scroll"><div class="postcard"><div class="cardspace"></div>
 <p role="status">Spoiler-free · ${day}</p>
 <textarea aria-label="Result text" readonly hidden></textarea>
 <div class="share-actions">${button('copy','Copy result','copy','gold')}<a data-action="save" download="Island-Task-Force-${day}.png" href="${png}">${icon('download')}Save card</a></div></div></div>`
 const image=new Image(1200,900)
 image.alt=text;image.src=png
 ui.querySelector('.cardspace')!.append(image)
 const feedback=ui.querySelector('[role="status"]')!
 const field=ui.querySelector('textarea')!
 ui.onclick=async e=>{
   const action=(e.target as Element).closest<HTMLElement>('[data-action]')?.dataset.action
   if(!action)return
   fx('pin')
   if(action==='return'){back();return}
   if(action==='copy'){
     try{
       await navigator.clipboard.writeText(text)
       feedback.textContent='Score and puzzle link copied.'
     }catch{
       if(!field.isConnected)return
       field.hidden=false;field.value=text;field.focus();field.select()
       feedback.textContent='Select Copy to share the text.'
     }
   }
   if(action==='save'){
      feedback.textContent='You can also hold the image to save it.'
   }
 }
}
