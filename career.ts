import './career.css'
const ranks=['Officer','Detective','Lieutenant']
const titles=['Black Sand','Trade Winds','Red Tide','Kīlauea']
const grades=['C','B','A','S']
const get=(k:string)=>localStorage.getItem('itf.medal.'+k)||''
export function medal(k:string,grade:string){
 if(grades.indexOf(grade)>grades.indexOf(get(k)))localStorage.setItem('itf.medal.'+k,grade)
}
export function level(){
 const count=titles.filter((_,i)=>get('ep'+i)&&get('ep'+i)!=='C').length
 return count>=3?2:count>=1?1:0
}
export function career(){
 const l=level()
 return `<small>PERSONNEL FILE · SEASON 01</small><h3>${ranks[l]}</h3><p>Close one episode for Detective and three for Lieutenant. Your highest grades stay on file.</p>
 ${titles.map((t,i)=>`<div class="grade">${t}<strong>${get('ep'+i)||'Open'}</strong></div>`).join('')}
 <p>Detective · Emi’s record filter and Koa’s source network. Lieutenant · faster record review with team support.</p>
 <strong>Team trust · ${titles.filter((_,i)=>['A','S'].includes(get('ep'+i))).length}/4</strong>
 ${['Koa brings shave ice to the night shift. “Three flavors, one rule. Nobody works through dinner.”','Emi finds the old board Koa signed as a rookie. He signs it again, this time for her daughter.','Mara hands Ellis the team keys. “Next briefing is yours.”','At sunrise the four leave their phones in the SUV. For one quiet hour the beach belongs to them.'].map((v,i)=>titles.filter((_,j)=>['A','S'].includes(get('ep'+j))).length>i?`<details><summary>Off duty · ${i+1}</summary>${v}</details>`:'').join('')}
 <button data-id="daily">Daily case</button>`
}
const names=['Amber','Piper','Cory','Jules','Inez','Evan','Rory','May']
const ports=['Līhuʻe','Hilo','Kaunakakai','Kahului','Honolulu','Lānaʻi City']
const date=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Pacific/Honolulu'}).format(new Date())
export function puzzle(key:string){
 let seed=Array.from(key).reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,13)
 const r=(n:number)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
 const people=[...names],who=Array.from({length:4},()=>people.splice(r(people.length),1)[0])
 const bad=r(4),offset=r(8)+2,base=360+r(620)
 const time=(n:number)=>[Math.floor(n/60),n%60].map(v=>String(v).padStart(2,'0')).join(':')
 const rows=who.map((name,i)=>{const start=base+i*11,end=start+9;return [name,time(start),time(end),time(start+offset+(bad===i?12:1+r(7)))]})
 return {rows,bad,offset,port:ports[r(ports.length)]}
}
export function daily(ui:HTMLElement,id:string){
 const [,type='day',answer]=id.split(':')
 const key=type==='day'?date():type
 const title=type==='day'?'Daily case':type==='cold'?'Cold file · Missing negative':'Side file · Lost cargo'
 const f=puzzle(key),k='itf.daily.'+key
 let score=localStorage.getItem(k)||''
 if(answer!==undefined&&!score){
 score=Number(answer)===f.bad?'Solved':'Reviewed'
 localStorage.setItem(k,score)
 }
 if(type==='cold')f.port='Līhuʻe · 1987'
 if(type==='side')f.port='Lānaʻi City'
 const share='Island Task Force • '+title+' • '+key+' • '+score
 ui.className='hub'
 ui.innerHTML=`<article class="episode"><button class="close" data-id="${type==='day'?'home':'map'}">← Back</button><small>${title} / ${key}</small><h3>${f.port}</h3>
 <p>${type==='cold'?'A developed negative from an old missing-person file shows a disputed sighting.':type==='side'?'A missing crate appeared in a delivery photograph.':''} Only one statement conflicts with its timestamp. Each person says their photograph was taken during their verified shift. The camera was ${f.offset} minutes fast. Which person needs a follow-up?</p>
 <strong>Name · shift in HST · camera time</strong>${f.rows.map((a,i)=>`<button data-id="daily:${type}:${i}" ${score?'disabled':''}>${a[0]} · ${a[1]}–${a[2]} · ${a[3]}</button>`).join('')}
 ${score?`<p>${f.rows[f.bad][0]}’s photo was taken three minutes after the shift ended.</p><div class="result">${share}</div><button data-id="copy-result">Copy spoiler-free result</button>`:''}</article>`
}
let sound:AudioContext|undefined
export function fxTone(kind:string){
 try{
 sound??=new AudioContext();void sound.resume()
 const ac=sound
 const tones=kind==='impact'?[164,246,329,493]:kind==='pin'?[245,490]:[460]
 tones.forEach((freq,i)=>{
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+.052*i
 o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*.62,t+.1)
 g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.0001,t+(kind==='tap'?.055:.33))
 o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.35)
 })
 }catch{}
}
export function panorama(i:number){
 const sky=['#ff9859','#fb7582','#89d4cc','#e75941'][i]
 return `<svg class="vista" viewBox="0 0 720 138" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#172840"/><stop offset="1" stop-color="${sky}"/></linearGradient></defs>
 <rect width="720" height="138" fill="url(#dusk)"/><circle cx="${530-i*75}" cy="68" r="39" fill="#ffe3a3"/>
 <path d="M0 73L75 40L120 57L168 28L261 72L370 86L470 88L574 57L620 29L720 70V108H0Z" fill="#542f48"/>
 <path d="M0 96L160 75L260 91L520 97L691 64L720 61V138H0Z" fill="#13293e"/>
 ${i===3?'<path fill="#ff8541" d="M552 87L634 68L612 89L677 115L573 92L603 77Z"/>':`<rect y="97" width="720" height="41" fill="#145066"/>${Array.from({length:180},(_,k)=>`<rect x="${(k*137)%711}" y="${97+k*k%41}" width="${3+k%21}" height="1" fill="${k%3?'#77cbc686':sky}"/>`).join('')}`}
 ${i===1?Array.from({length:16},(_,j)=>`<g transform="translate(${430+j*20} ${42+j*37%50})"><rect width="24" height="56" fill="#142139"/><path stroke="#ffbe87" stroke-width="3" stroke-dasharray="3 2" d="M3 7H21M3 14H21M3 21H21"/></g>`).join(''):''}
 ${i===2?'<path fill="#071723" d="M407 96H593L564 118H438ZM465 91V62H522V91ZM493 65V21H497V65Z"/>':''}
 ${[0,1,2].map(j=>`<g transform="translate(${j*65} ${15+j*20}) rotate(${j*17-25})"><path fill="#041926" d="M-6 0Q25 80 12 162H29Q36 57 3 0Z"/>${Array.from({length:9},(_,k)=>`<path fill="#051928" transform="rotate(${k*38})" d="M0 0Q26 -42 75 -20Q33 -21 0 6Z"/>`).join('')}</g>`).join('')}</svg>`
}
