import {type CaseFile,esc} from './model'
import {button} from './icons'
import {group as g,ink as I,ivory as W,coral as R,path as p,line as l,rect as r,circle as c,
       strokeFill as s,print as f,many,sky,ridge,ripples,palm,opacity,hatched,grainPlate} from './draw'
import {bust} from './wailea'
import {fx} from './sound'
import './arrest.css'

const layer=(cls:string,art:string)=>`<g class="${cls}">${art}</g>`
const slate='#334953',amber='#df9646',tan='#c29e72',paper='#ecd7ab'
const scenes=[
 {location:'Haleʻiwa',time:'06:42',officer:1,sky:['#74898c','#d7bc93'],rain:true,sign:'REEF GEAR',item:'B9',line:'You got the camera working?',parting:'The tide turns.'},
 {location:'Wailea',time:'19:18',officer:0,sky:['#434563','#ca765c'],rain:false,sign:'MESSENGER',item:'D37',line:'Tell June I’m sorry.',parting:'The last guests leave.'},
 {location:'Kaunakakai',time:'17:23',officer:3,sky:['#8daab0','#e8be7d'],rain:false,sign:'WHARF OFFICE',item:'W9',line:'Can I call my boy?',parting:'Three pumps go home.'},
 {location:'Hilo',time:'07:02',officer:2,sky:['#8a9995','#bfd4ca'],rain:true,sign:'MERIDIAN',item:'715',line:'I want my lawyer.',parting:'The original stays in the vault.'}
]
const sedan=s('M-119 44L-114 10 -94 5 -73-30 42-31 76-1 116 12 123 55 -117 55Z','#18262e')+
  p('M-99 6L-69-24H-3V5ZM4 4L4-24H37L65 3Z','#718584')+
  p('M-83 5L-68-22 -21-21 -54 3ZM20-21h17L57-1H40Z','#a5bcb0')+
  l('M-98 22L75 17 105 20M-1 6V48M-74 10V42','#657674',2)+
  r(94,19,24,10,'#efd18c')+r(-115,13,12,20,R)+
  [-69,76].map(x=>c(x,52,23,'#111d22')+c(x,52,13,'#70807b')+c(x,52,6,I)).join('')+
  l('M-29-33H18',I,7)+layer('roof-light',l('M-25-34H4','#98c0cd',4))
const foliage=g('translate(0 62)',palm(57,118,1.43)+palm(429,97,1.6)+palm(258,109,.72))
const rainfall=layer('rain',many(78,i=>l(`M${i*131%590-26} ${i*31%500-145}l-12 36`,'#e7eed286',i%3*.45+.8)))
const reflection=many(47,i=>l(`M${i*173%480} ${295+i*61%72}l${8+i%19} -2`,i%3?'#11151f55':'#f1e9be55',1.6))
function exterior(k:number){
 const office=scenes[k]
 const background=g('scale(1.2)',sky(office.sky[0],office.sky[1])+ridge(143))
 const sign=r(122,102,233,43,I)+f(239,131,office.sign,24,W)
 switch(k){
   case 0:return background+foliage+
     s('M78 99L270 76 397 103V256H78Z','#9c8468')+r(128,150,221,98,steel)+
     many(12,i=>l(`M128 ${153+i*8}h223`,I,1.8))+sign+
     g('rotate(9 103 195)',s('M87 269Q77 94 103 74Q133 112 119 270Z','#ddbc76')+l('M102 93V266',R,3))+
     l('M20 63Q245 14 485 56',I,4)
   case 1:return background+many(7,i=>r(17+i*64,31+i*19%53,58,222,'#6f5a52')+
     many(3,j=>r(23+i*64,88+j*41,34,22,(j+i)%3?'#f4c984':'#454357')))+
     s('M76 106L405 104 440 150H32Z','#77342d')+sign+
     l('M85 145V258M393 144V239',I,12)+palm(32,249,1.3)+palm(441,239,1.7)
   case 2:return background+r(0,148,480,160,'#307888')+ripples(147,84)+
     l('M35 161V15M0 47L130 171M0 78L44 29M350 150V7M330 11H420',I,4)+
     s('M60 144L424 162 403 208 102 211Z',slate)+l('M80 163L408 182',R,9)+
     s('M95 116H371V251H95Z',tan)+sign+many(4,i=>r(114+i*60,156,55,60,I))+
     p('M40 245H480V285H12Z',tan)
   default:return background+foliage+s('M48 78L258 48 422 86V266H48Z','#bab19c')+
     p('M12 91L249 32 449 80 444 107 25 112Z','#384240')+
     many(8,i=>r(63+i*44,143,39,101,i%2?slate:I))+sign+hatched(120,154,23,16,'#cccab444')+
     l('M0 27Q114 95 470 5M0 32Q235 116 462 20',I,2.5)
 }
}
const steel='#617574'
const street=(k:number)=>exterior(k)+p('M0 247L480 220V360H0Z',k===1?I:'#616860')+
  l('M-10 252L504 226','#dbb46b',6)+reflection+
  layer('arrival',g('translate(250 242) scale(1.32)',sedan))+
  layer('post',s('M394-6L415-12 400 365H375Z','#243437')+l('M409 35V221',steel,3))
const badge=g('translate(15 26) rotate(-7)',
  s('M0 0H132V152H0Z','#191e22',I,5)+r(9,10,114,131,'#323e3d')+
  s('M26 26Q63 40 106 26L101 85Q92 115 68 126Q36 106 30 82Z','#deb266',W,2)+
  c(66,70,28,I)+c(66,70,23,'#bd7f38')+
  many(5,i=>g(`rotate(${i*72} 66 70)`,p('M66 68Q52 54 65 50Q80 53 66 68Z',W)))+
  f(65,104,'STATE',11))
const hand=s('M-1 310L57 238 63 180 94 156 112 166 103 190 159 188 159 267 105 266 71 359H0Z','#b2754b')+
  badge+s('M31 290L55 201 67 160Q88 134 91 160L78 188 94 178Q109 174 101 193L86 211 80 253Z','#b57955')+
  l('M87 174L77 198M58 227L65 202M81 203L88 194','#744434',2)
function arrestCall(k:number){
 const op=scenes[k]
 return exterior(k)+r(-5,0,498,360,'#2632388c')+
   layer('reveal-agent',g('translate(114 0)',bust(op.officer,0,0,304,true)))+
   layer('show-badge',g('translate(85 144) scale(.8)',hand))
}
function reaction(k:number,n:number){
 const shutters=r(0,0,480,360,[steel,'#79524a','#486667','#6a665b'][k])+
    many(8,i=>p(`M0 ${i*50}l480 -40v25L0 ${i*50+35}Z`,'#19282d68'))+
    l('M55 0V360M421 0V360',I,18)
 const product=k===0?g('translate(1 43) rotate(-5)',r(24,8,166,113,'#ce8640')+c(85,62,39)+c(85,62,27,slate)+c(77,57,7,W)+tape('B9')):
   g('translate(53 28) rotate(-11)',s('M0 0H171V192H0Z',paper)+f(91,37,k===3?'CREDIT':'COPY',22)+
    l('M14 49H156')+f(86,102,scenes[k].item,41,R)+l('M25 118H153M28 136H139M20 144H150',I,2))
 return shutters+layer('suspect-close',bust(n,83,-55,341))+
  p('M0 285L470 224 480 360H0Z','#10242552')+
  layer('evidence-close',g('translate(41 180) scale(.78)',product))
}
function tape(name:string){return f(149,96,name,24,W)}
function custody(k:number,n:number){
 return exterior(k)+
  p('M-10 102L60 23 489 16V360H-10Z','#11232b')+
  p('M58 56L420 44 440 282 25 266Z','#516165')+
  layer('seat',bust(n,130,59,210,true))+
  layer('door',p('M0 270L480 252V359H0Z','#25343a')+
   p('M54 57L414 48 426 253 42 268Z','#34576a66')+
   l('M34 272L55 54 433 45 443 264M0 300L480 282','#889594',5)+r(304,293,106,16,I)+
   p('M0 260L116 55H199L95 265ZM298 256L389 49H411L327 254Z','#d7ddbe38'))+
  layer('reflected',p('M0 54L140 40 40 360H0Z','#91b7cb3d')+
    l('M29 42Q252 147 456 91','#e7e3c848',3))
}
function panel(file:CaseFile,index:number,shot:number){
 const conf=scenes[index]
 const suspect=file.stages.flatMap(s=>s.exhibits).find(e=>e.portrait===file.accused)!.title
 const frames=[()=>street(index),()=>arrestCall(index),()=>reaction(index,file.accused!),()=>custody(index,file.accused!)]
 const lines=['',suspect+'. You’re under arrest.',conf.line,conf.parting]
 const labels=['Unit arrives','Arrest','Statement','In custody']
 const caption=lines[shot]
 const art=frames[shot]()
 return `<div class="arrest-panel angle-${shot}" aria-live="polite">
    <svg viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" class="film sheet" role="img" aria-label="${labels[shot]} in ${conf.location}">
      <g class="dolly">${art}</g>${conf.rain&&shot!==2?rainfall:''}${grainPlate(shot+index)}
    </svg>
    <div class="slug">${conf.location} · ${conf.time}</div>
    ${caption?`<div class="dialogue">${esc(caption)}</div>`:''}
   </div>`
}
export function arrest(ui:HTMLElement,file:CaseFile,index:number,done:()=>void){
 let shot=0,timer=0,finished=false
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 ui.className='cinema'
 ui.innerHTML=`<div class="film-wrap"><div class="film-bar"><b>${esc(file.name)}</b>${button('skip','Skip','next')}</div>
  <div class="projection"></div><div class="frames" aria-hidden="true">${many(4,()=>'<i></i>')}</div></div>`
 const display=ui.querySelector('.projection')!
 const key=(e:KeyboardEvent)=>{if(e.key==='Escape')end()}
 function end(){
   if(finished)return
   finished=true;clearTimeout(timer)
   window.removeEventListener('keydown',key)
   ui.onclick=null;fx('stamp');done()
 }
 function cut(){
   if(shot>3){end();return}
   display.innerHTML=panel(file,index,shot)
   ui.querySelectorAll('.frames i')[shot].classList.add('passed')
   if(shot===0)fx(scenes[index].rain?'rain':'wash')
   if(shot===1)fx('sting')
   if(shot===2)fx('paper')
   if(shot===3)fx('door')
   timer=window.setTimeout(cut,(reduce?[1250,2200,2100,1600]:[2050,2400,2300,1950])[shot++])
 }
 window.addEventListener('keydown',key)
 ui.onclick=e=>{if((e.target as Element).closest('[data-action="skip"]'))end()}
 cut()
}
