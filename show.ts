import episodes from './season.json'
import team from './team.json'
import {head,prop,repeat,path,line,circle,group,van} from './panels'
import './show.css'
const dark='#13232d',paper='#ffe6b1',red='#cc4a30'
export const films=['cold','end','ride','insert','boat','flight'] as const
type Film=typeof films[number]
const label=(x:number,y:number,t:string,c=dark,size=24)=>`<text x="${x}" y="${y}" font-size="${size}" font-family="monospace" font-weight="900" fill="${c}">${t}</text>`
const frame=(art:string)=>`<svg class="cel" viewBox="0 0 640 500" preserveAspectRatio="xMidYMid slice">${art}</svg>`
const moving=(c:string,v:string)=>`<g class="${c}">${v}</g>`
const cutout=(n:number)=>head(n).replace(/<rect[^>]+\/>\s*<path[^>]+\/>/,'')
const front=(n:number,x:number,y:number,z:number)=>group('translate('+x+' '+y+') scale('+z+')',cutout(n).replace('<svg ','<svg width="150" height="184" '))
const sea=path('M0 221H640V500H0Z','#266571')+moving('surf',repeat(108,j=>line('M'+(j*109%690-45)+' '+(223+j*37%270)+'l'+(20+j%57)+' -3',j%4?'#91b9a9':paper,1+j%4)))
const rock=path('M-50 503V329L109 287L235 372L260 540ZM404 507L440 350L508 287L663 322V510Z',dark)+path('M-15 362L112 294L200 363L96 334ZM443 371L509 294L585 312L495 324Z','#496062')
const ship=path('M191 242L222 296H408L462 242Z',dark)+path('M240 242V188H369V215H388V242Z','#e1cb9d')+line('M251 202H351',dark,15)+line('M299 188V80M262 113H332M197 241L299 80L449 241',dark,4)+path('M299 78L353 94L299 104Z',red)
const skyline=repeat(12,j=>group('translate('+j*58+' '+(106+j*47%93)+')',path('M0 0H57V142H0Z',dark)+repeat(8,l=>path('M'+(l%2*24+6)+' '+(Math.floor(l/2)*25+10)+'h16v12h-16Z',l%3?'#5b7977':paper))))
const vehicle=(type:string)=>type==='boat'?moving('cruise',ship):type==='ride'?moving('cruise',group('translate(196 240) scale(1.28)',van.replace('#d1c59e','#20313b'))):moving('cruise',type==='flight'?path('M140 174L246 162L179 83H211L317 156L432 153Q527 177 421 184L321 188L211 252H179L238 187L137 185L111 131H127Z',dark):path('M127 139L251 165L302 118H374Q479 154 427 209L315 208L263 182L125 149L106 115H119Z',dark)+line('M340 130V87M117 87H530M285 229H426M309 229V200M391 229V200',dark,7)+path('M363 132L396 134L431 168H364Z','#96c1bd'))
const coast=(i:number,evening=false)=>path('M0 0H640V500H0Z',evening?'#d77549':['#a4babb','#db9866','#718896','#bc7958'][i])+circle(376,150,74,paper)+repeat(18,j=>line('M'+(j*73%700-80)+' '+(j*71%176)+'l'+(j*89%154+20)+' -4','#fff3cd70',j%6+1))+moving('distant',path('M-20 45L87 83L121 65L192 118L238 113L295 169L334 155L432 203L552 216L664 183V280H-20Z','#425863')+repeat(20,j=>path('M'+j*17+' '+(86+j*5)+'l-60 138 88 -110Z','#283f48aa')))+(i===1?skyline:'')+sea+(i===2?moving('surf',ship):'')+(i===3?path('M90 234L287 120L351 124L535 231Z',dark)+path('M290 123L347 128L388 182L324 144L331 176Z',red):'')
const rain=moving('rainfall',repeat(126,j=>line('M'+(j*121%712)+' '+(j*43%620-100)+'l-12 38','#ecf2db99',1.5)))
const object=(kind:string,x:number,y:number,width:number)=>prop(kind).replace('<svg ',`<svg x="${x}" y="${y}" width="${width}" height="${width}" `)
const fingers=path('M660 411L484 305L409 300L382 262L322 249Q310 223 345 225L407 234L435 212L491 226L540 258L668 293Z','#bc7757')+line('M394 268L431 254L475 282M421 282L468 299M487 309L407 303',dark,4)
const close=(i:number)=>[
 path('M0 0H640V250H0Z','#4b7078')+sea+rock+group('rotate(-13 310 329)',object('camera',201,211,226))+moving('reach',fingers),
 path('M0 0H640V500H0Z','#997957')+line('M197 0L180 324M455 0L498 344',dark,18)+repeat(2,j=>group('translate('+(193+j*116)+' 257) rotate(-17)',path('M0 0L27 15L61 94L115 133L107 151L42 128L17 50L8 116H1Z',red)))+path('M0 0H640V156L492 114L363 164L199 112L0 159Z',paper),
 path('M0 0H640V500H0Z','#789a9e')+repeat(35,j=>path('M'+(j*137%682-44)+' '+(j*67%489)+'l68 -29 8 67 -54 23Z','#d2e3d5'))+group('rotate(-18 320 240)',path('M229 84H410V369H229Z',red)+label(256,153,'12 → 4',paper,33)+repeat(8,j=>line('M246 '+(199+j*18)+'h143',paper,4)))+moving('reach',fingers),
 path('M0 0H640V500H0Z',dark)+path('M217 25H442V355H217Z','#455c65')+label(246,140,'M–4',paper,56)+label(243,248,'ERASE',red,49)+moving('reach',fingers)
][i]
const insert=(i:number)=>i===0?path('M0 0H640V500H0Z','#536e70')+group('rotate(-14 320 250)',path('M100 201H521V409H100Z','#5e382d')+path('M160 110H443V346H160Z',paper)+label(223,175,'DEED',dark,55)+repeat(6,j=>line('M188 '+(198+j*16)+'h220',dark,3))+path('M109 272L524 228V408H109Z','#834631')+line('M115 287L495 247V386H117',paper,2))+moving('reach',fingers):path('M0 0H640V500H0Z','#874735')+group('rotate(9 320 260)',object(i===1?'phone':'file',143,47,358)+label(251,280,['','09:00','M–4','04'][i],dark,46))
const stamp=['North Shore · 07:15','Wailea · 19:25','Kaunakakai · 18:00','Hilo · 08:00']
const line1=['His wallet’s here. Where’s the camera?','June left her shoes.','Check the count again.','They’re wiping the files.']
const cliff=['Maui. Same account.','That red boat. I’ve seen it before.','Hilo wants the files back.','Save a seat for Asha.']
type Shot=[string,string?,string?,string?]
function edit(kind:Film,i:number):Shot[]{
 if(kind==='cold')return [
 [coast(i)+rock+rain,stamp[i],'','sweep'],[insert(i),'',line1[i],'advance'],[close(i),'','','snap'],
 ...team.map((a,j):Shot=>[coast((j+i)%4)+front(j,154,35,2.64),'',a.name,j%2?'sweep':'advance']),
 [coast(i,true)+rock,'','', 'slam']]
 if(kind==='end')return [[coast(i,true),'Honolulu · 18:30','','sweep'],[coast(0,true)+repeat(4,j=>front(j,155+j*77,247-j%2*14,.7))+path('M0 354H640V500H0Z',dark)+line('M0 361H640',paper,4)+repeat(4,j=>circle(208+j*76,370,12,paper)),'','Dinner’s on me.'],[coast(1,true)+front(1,95,-20,3),'',cliff[i],'advance'],[i===3?coast(0,true)+rock:insert(i+1),'','','snap']]
 return [[coast(0)+rain,'Oʻahu','','sweep'],[coast(0)+vehicle(kind),'','', 'advance'],[coast(1)+front(kind==='ride'?3:0,114,18,2.8),'',kind==='ride'?'Seat belts. Coffee’s hot.':'We’re almost there.'],[coast(kind==='ride'?0:2,true)+vehicle(kind)+rock,'','','sweep']]
}
let ac:AudioContext|undefined
function score(){
 try{
 const a=ac??=new AudioContext();void a.resume()
 const master=a.createGain();master.gain.value=.36;master.connect(a.destination)
 const tone=(hz:number,end:number,d:number,delay=0,v=.18)=>{
 const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+delay
 o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+d)
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.024);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g).connect(master);o.start(t);o.stop(t+d)}
 const buf=a.createBuffer(1,a.sampleRate*3,a.sampleRate),samples=buf.getChannelData(0)
 for(let j=0;j<samples.length;j++)samples[j]=Math.random()*2-1
 const noise=a.createBufferSource(),filter=a.createBiquadFilter(),vol=a.createGain()
 noise.buffer=buf;noise.loop=true;filter.frequency.value=950;vol.gain.value=.2;noise.connect(filter).connect(vol).connect(master);noise.start()
 for(let n=0;n<6;n++){const t=a.currentTime+n*3;filter.frequency.setValueAtTime(430,t);filter.frequency.linearRampToValueAtTime(1950,t+1);filter.frequency.linearRampToValueAtTime(430,t+3)}
 tone(67,49,17,0,.35);tone(1180,721,.46,.38,.055);tone(1310,806,.38,.92,.04)
 return (shot:string,j:number)=>{
 if(shot==='stop'){master.gain.setTargetAtTime(0,a.currentTime,.015);noise.stop(a.currentTime+.1);return}
 tone(146,42,.33,0,.4)
 if(j===1)for(let x=0;x<12;x++)tone(300+x%4*68,187+x%3*99,.07,x*.083,.085)
 if(shot==='snap'||shot==='slam')[147,220,294,392,370].forEach((n,k)=>tone(n,n*.99,.91,k*.09,.27))
 else if(j>2)[147,220,330,294].forEach((n,k)=>tone(n*(j%2?1:1.25),n,.52,k*.32))
 }
 }catch{return ()=>{}}
}
export function play(kind:Film,ui:HTMLElement,done:(skipped?:boolean)=>void,i=0){
 const cuts=edit(kind,i),sound=score()
 let timer=0,j=0,finished=false
 ui.className='cinema';ui.scrollTop=0
 ui.innerHTML='<div role="img" class="screening"></div><button class="skipfilm">Skip ▸</button>'
 const screen=ui.firstElementChild!
 const end=(skipped=false)=>{if(finished)return;finished=true;clearTimeout(timer);sound('stop',0);ui.replaceChildren();done(skipped)}
 const cut=()=>{
 if(j===cuts.length){end();return}
 const [art,where,words,move='advance']=cuts[j]
 screen.setAttribute("aria-label",kind+" "+(i+1)+" · "+(j+1)+"/"+cuts.length);screen.innerHTML=`<div class="panelmotion ${move}">${frame(art)}</div>${where?'<div class="slug">'+where+'</div>':''}${words?'<div class="subline">'+words+'</div>':''}${move==='slam'?'<div class="slamtitle">ISLAND<br>TASK FORCE<div>'+episodes[i].title+'</div></div>':''}`
 sound(move,j++);timer=window.setTimeout(cut,move==='slam'?2320:1800)
 }
 ui.querySelector('button')!.onclick=e=>{e.stopPropagation();end(true)}
 cut()
}
