import scenes from './pursuits.json'
import {record} from './casework'
import type {State} from './state'
import './run.css'
export const stage=(s:State)=>s.runs.findIndex(x=>!x)
export function leads(s:State){
 const i=stage(s)
 if(i<0)return '<p>Harbor inventory secured · all pursuits cleared.</p>'
 return `<p>${scenes[i].source} · <b>${scenes[i].name}</b></p><button data-id="run-${i}">Pursuit · ${scenes[i].target} →</button>`
}
function vehicle(i:number,color:string){
 if(i===2)return `<path fill="#e0faf9" d="M-22 40Q-33 -9 0 -45Q32 -11 22 40Z"/><path fill="${color}" d="M-15 32L0 -31L15 32Z"/><rect x="-11" y="-8" width="22" height="16" fill="#172b39"/><path fill="#d4ffffaa" d="M-24 14L-42 80L-18 48L0 65L24 51L41 84L21 12Z"/>`
 if(i===1)return `<g stroke="#12283f" stroke-width="9"><path d="M-7 8L-12 34M8 7L12 31" stroke-dasharray="18 8"><animate attributeName="stroke-dashoffset" values="0;13;0" dur=".34s" repeatCount="indefinite"/></path></g><rect x="-22" y="-9" width="44" height="28" rx="12" fill="${color}"/><circle cy="-5" r="13" fill="#361e27"/>`
 return `<rect x="-27" y="-42" width="54" height="84" rx="10" fill="${color}" stroke="#b2cfda" stroke-width="2"/><path fill="#163040" d="M-22 -26H22L18 -9H-18ZM-20 13H20L23 25H-23Z"/><path stroke="#ff373b" stroke-width="6" d="M-23 36H-9M9 36H23"/><path stroke="#ffe7ab" stroke-width="4" d="M-21 -39H-8M8 -39H21"/>`
}
let cancel=()=>{}
export function pursuit(ui:HTMLElement,s:State,i:number,finish:(win:boolean)=>void){
 cancel()
 const scene=scenes[i],step=s.agent===3?1950:1650
 const x=(lane:number)=>150+lane*150
 let lane=1,hits=0,round=0,target=0,start=0,frame=0,live=false
 const paint=['#272e3b','#462c42','#07657a'][i]
 ui.className='race'
 ui.innerHTML=`<div class="circuit"><header>${scene.name}<span>0 / 8</span></header>
 <svg viewBox="0 0 600 520" aria-label="${scene.name} pursuit">
 <defs><pattern id="flow" width="600" height="130" patternUnits="userSpaceOnUse">
 <rect width="600" height="130" fill="${paint}"/>
 ${i===0?'<path stroke="#fbe19e" stroke-width="4" d="M76 0V130M524 0V130"/><path stroke="#fff9" stroke-width="3" d="M225 0V67M375 0V67"/>':i===1?'<path stroke="#d9867955" stroke-width="3" d="M0 1H600M0 66H600M300 0V130"/><path fill="#eb1969" d="M0 0H80V60H0ZM520 60H600V125H520Z"/>':'<path fill="none" stroke="#85ffff6b" stroke-width="4" d="M25 33Q90 5 160 33T300 33T460 33T600 33M0 90Q120 58 230 90T440 90T650 90"/>'}
 ${[0,1].map(side=>`<g transform="translate(${side*600} 0) scale(${side?-1:1} 1)">${i===0?'<path fill="#185252" d="M0 0H40L63 63L39 130H0Z"/><circle cx="42" cy="46" r="28" fill="#22634c"/>':i===1?'<rect width="56" height="130" fill="#111e36"/><rect x="7" y="8" width="38" height="81" fill="#277488"/><circle cx="65" cy="102" r="15" fill="#ff8353"/>':'<path fill="#d08a51" d="M0 0H63V30H0Z"/><circle cx="67" cy="49" r="8" fill="#ffba72"/>'}</g>`).join('')}
 <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="0 130" dur="${i===1?.68:.29}s" repeatCount="indefinite"/></pattern></defs>
 <rect width="600" height="520" fill="url(#flow)"/>
 <g class="runner">${vehicle(i,i===1?'#ff4d44':'#3c8bff')}<path fill="#ffb253" d="M-15 -69H15L0 -53Z"/></g>
 <g class="unit">${vehicle(i,'#081925')}<path stroke="#4be9ff" stroke-width="6" d="M-13 4H13"/></g>
 </svg><progress max="1" value="1"></progress><div class="steer">${[0,1,2].map(j=>`<button data-lane="${j}">${['← Left','Center','Right →'][j]}</button>`).join('')}</div>
 <p>${scene.line}</p><button class="goRace">Start pursuit</button><button class="leaveRace">Back to map</button></div>`
 const $=(selector:string)=>ui.querySelector<HTMLElement>(selector)!
 const move=(n:number)=>{lane=n;$('.unit').style.transform='translate('+x(lane)+'px,420px)'}
 const key=(e:KeyboardEvent)=>{if(e.key==='ArrowLeft')move(0);if(e.key==='ArrowRight')move(2);if(e.key==='ArrowUp'||e.key==='ArrowDown')move(1)}
 window.addEventListener('keydown',key)
 cancel=()=>{cancelAnimationFrame(frame);window.removeEventListener('keydown',key);live=false}
 move(1)
 const next=()=>{
 target=(target+1+Math.floor(Math.random()*2))%3
 $('.runner').style.transform='translate('+x(target)+'px,100px)'
 }
 next()
 function tick(now:number){
 if(!live)return
 if(document.hidden)start=now
 const t=(now-start)/step
 ;(ui.querySelector('progress')!).value=1-t
 if(t>=1){
 if(lane===target)hits++
 round++
 $('header span').textContent=hits+' / 8'
 if(round===8){
 cancel()
 const win=hits>=5
 s.elapsed+=win?20:60
 s.runs[i]=win
 const outcome=win?scene.result:'Contact lost. Dispatch picks up a new lead one hour later.'
 record(s,scene.name+' • '+outcome);if(win&&i===2)record(s,'Harbor inventory • signed transfer into records')
 $('p').textContent=outcome
 $('.leaveRace').textContent='Return to map'
 finish(win);return
 }
 start=now;next()
 }
 frame=requestAnimationFrame(tick)
 }
 $('p').textContent+=' Match their lane before the clock empties. Hold contact 5 of 8 times.'
 $('.goRace').onclick=()=>{live=true;start=performance.now();$('.goRace').hidden=true;$('.goRace').style.display='none';frame=requestAnimationFrame(tick)}
 $('.leaveRace').dataset.id='map';$('.leaveRace').onclick=()=>cancel()
 ui.querySelectorAll<HTMLButtonElement>('[data-lane]').forEach(b=>b.onclick=()=>move(Number(b.dataset.lane)))
}
