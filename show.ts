import episodes from './season.json'
import {shore} from './field'
import {light} from './sky'
import {fresh} from './state'
import script from './show.json'
import team from './team.json'
import {portrait} from './hq'
import './show.css'
let timer=0
let music:AudioContext|undefined
function theme(){
 try{
 music??=new AudioContext()
 void music.resume()
 const t=music.currentTime
 ;[147,220,294,330,349,330,294,220,196,247,294,392,440,392,330,294,147].forEach((v,i)=>{
 const sound=music!.createOscillator(),g=music!.createGain()
 const start=t+i*.205
 sound.type=i%4?'triangle':'sawtooth';sound.frequency.value=v
 g.gain.setValueAtTime(i%4?.12:.045,start);g.gain.exponentialRampToValueAtTime(.0001,start+.32)
 sound.connect(g).connect(music!.destination);sound.start(start);sound.stop(start+.33)
 })
 }catch{}
}
export function play(kind:keyof typeof script,ui:HTMLElement,done:()=>void,episode=-1){
 clearTimeout(timer)
 const opening=kind==='cold'
 const extra=episodes[episode];const shots=extra?extra.open.map(t=>[extra.place,t,extra.art]):[...script[kind]]
 if(opening)shots.push(['Oʻahu','North Shore','surf'],['Maui','Kahului','heli'],['Hawaiʻi Island','Kīlauea','lava'],...team.map((a,i)=>[a.role,a.name,String(i)]),['Season 01 · Episode 0'+(episode+1||1),extra?.title??'Black Sand','title'])
 ui.className='cinema'
 let i=0
 function finish(){clearTimeout(timer);music?.suspend().catch(()=>{});done()}
 function cut(){
 if(i>=shots.length){finish();return}
 const [location,copy,scene]=shots[i++]
 if(opening&&i===(extra?4:5))theme()
 const card=Number(scene)
 ui.innerHTML=`<div class="shot ${scene==='title'?'titlecard':scene}" style="--length:${opening&&i<=4?6:3}s">
 ${scene==='surf'||scene==='sand'?'<div class="shoreShot">'+shore(light({...fresh(),elapsed:780}))+'</div>':''}
 ${Number.isInteger(card)?portrait(card):''}
 ${scene==='team'?'<div class="cast">'+team.map((_,j)=>portrait(j)).join('')+'</div>':''}
 ${scene==='suv'?'<svg class="cars" viewBox="0 0 700 150">'+[0,330].map(x=>`<g transform="translate(${x} 0)"><path fill="#061220" stroke="#648796" stroke-width="2" d="M12 110V47L35 16H193L239 61L297 72L312 116H12Z"/><path fill="#30526a" d="M33 55L46 23H148V56ZM155 23H191L226 55H155Z"/><path stroke="#ffddb1" stroke-width="8" d="M286 84H302"/><circle cx="68" cy="112" r="29"/><circle cx="242" cy="112" r="29"/><rect x="107" y="9" width="55" height="6" fill="#39ddff"/></g>`).join('')+'</svg>':''}
 ${scene==='title'?'<h1>ISLAND<br>TASK FORCE</h1>':''}
 <div class="caption"><small>${location}</small><p>${copy}</p></div></div><button type="button">Skip ▸</button>`
 ui.querySelector('button')!.onclick=finish
 timer=window.setTimeout(cut,opening?(i<=(extra?3:4)?7500:scene==='title'?3100:780):3600)
 }
 cut()
}
