import {record} from './casework'
import {light} from './sky'
import items from './shore.json'
import team from './team.json'
import type {State} from './state'
import './field.css'
const tools=['Lens','UV light','Print kit','Phone kit']
const art:Record<string,string>={
witness:'<path fill="#193343" d="M-19 43L-9 -1L-28 18L-33 10L-16 -18Q0 -30 16 -18L33 17L26 20L12 1L19 43L9 43L0 15L-10 43Z"/><circle cy="-34" r="13" fill="#27313f"/><path fill="#ff9050" d="M-17 -16L13 -17L14 -5L-16 3Z"/>',
board:'<g transform="rotate(-23)"><path fill="#ffbc37" stroke="#ffe397" stroke-width="4" d="M0 -103Q50 -67 21 93L-23 93Q-45 -64 0 -103"/><path stroke="#d5592e" stroke-width="12" d="M0 -86V92"/><path stroke="#114354" stroke-width="12" d="M-28 21L28 0M-27 44L27 23"/></g>',
bottle:'<g transform="rotate(64)"><path fill="#136458" stroke="#a0bfb2" stroke-width="2" d="M-6 -42H6V-21L14 -10V38H-14V-10L-6 -21Z"/><path fill="#ebbc7f" d="M-14 -2H14V22H-14Z"/></g>',
phone:'<g transform="rotate(34)"><rect x="-25" y="-42" width="50" height="84" rx="6" fill="#102130" stroke="#e79974" stroke-width="3"/><path fill="#30718a" d="M-20 -34H20V32H-20Z"/><path stroke="#aff" fill="none" d="M-17 -34L0 4L-22 18M20 22L0 4L16 -31"/></g>',
wallet:'<g transform="rotate(18)"><rect x="-63" y="-34" width="126" height="69" rx="7" fill="#572f2b" stroke="#b37450" stroke-width="4"/><path stroke="#bb7552" d="M0 -34V33"/><rect x="-56" y="-17" width="50" height="33" fill="#eed7af"/><path stroke="#615054" stroke-width="4" d="M-50 -11V9M-39 -8H-13M-39 0H-21"/></g>',
paper:'<g transform="rotate(-13)"><path fill="#ffe3af" d="M-44 -35H32L47 29L-31 39Z"/><path stroke="#a5684c" stroke-width="3" d="M-32 -24H9M-29 -12H24M-26 -4H25M-23 4H5"/><circle cx="19" cy="15" r="10" fill="#b04b35"/></g>',
case:'<g transform="rotate(8)"><rect x="-87" y="-35" width="174" height="76" rx="6" fill="#2b2730" stroke="#986048" stroke-width="4"/><path stroke="#ba7b50" stroke-width="3" d="M-86 0H86"/><rect x="-15" y="-9" width="30" height="19" fill="#ebaf56"/></g>'}
export function shore(l:ReturnType<typeof light>){
 let seed=9
 const r=()=> (seed=seed*16807%2147483647)/2147483647
 const scatter=(n:number,f:()=>string)=>Array.from({length:n},f).join('')
 return `<svg viewBox="0 0 1120 600" aria-hidden="true"><defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="${l.sky[0]}"/><stop offset=".6" stop-color="${l.sky[2]}"/><stop offset="1" stop-color="${l.sky.at(-1)}"/></linearGradient>
 <linearGradient id="sand" x2=".4" y2="1"><stop stop-color="#ffbc79"/><stop offset=".6" stop-color="#ae6251"/><stop offset="1" stop-color="#503545"/></linearGradient>
 <linearGradient id="water" x2="0" y2="1"><stop stop-color="#154862"/><stop offset=".58" stop-color="#2d919b"/><stop offset="1" stop-color="#bae8c9"/></linearGradient></defs>
 <rect width="1120" height="600" fill="url(#sand)"/><rect width="1120" height="160" fill="url(#sky)"/>
 <circle cx="490" cy="${l.y*.31}" r="${l.night?24:67}" fill="#fff3b1"/>
 ${scatter(24,()=>`<ellipse fill="#ffbf9255" cx="${r()*1120}" cy="${r()*125}" rx="${r()*150}" ry="${r()*7}"/>`)}
 <path fill="#434059" d="M650 170L750 109L818 121L950 49L1000 63L1120 12V190Z"/>
 <path fill="#1c364a" d="M748 175L863 130L944 123L1030 74L1120 80V210Z"/>
 <path fill="url(#water)" d="M0 153H900Q818 227 556 239T0 415Z"/>
 ${scatter(480,()=>{let x=r()*816;return `<rect x="${x}" y="${154+r()*(x<560?82:30)}" width="${r()*45}" height="${r()*3}" fill="${Math.abs(x-490)<r()*97?'#ffdd95':'#a4e1d673'}"/>`})}
 <path stroke="#eef5da" stroke-width="10" fill="none" d="M0 415Q270 242 556 239T900 153M0 288Q69 255 205 251"/>
 <path fill="#163443" d="M868 233L922 98H943L885 233ZM994 235L949 98H970L1014 235ZM855 120H1020V134H855ZM875 53H997V114H875Z"/>
 <path fill="#e55736" d="M864 83H1007V117H864ZM836 53L904 20H977L1035 53Z"/>
 <path fill="#ffbd70" d="M868 56H1005V60H868ZM922 88H950V94H922Z"/>
 ${scatter(950,()=>{let x=r()*1120,y=250+r()*350;return y<420-x*.4?'':`<ellipse fill="${r()>.4?'#54263744':'#ffd19666'}" cx="${x}" cy="${y}" rx="${r()*5}" ry="${r()*2}"/>`})}
 <path fill="#251932a1" d="M851 222L1014 222L1110 373L902 344Z"/>
 <g class="tracks">${Array.from({length:9},(_,i)=>`<ellipse fill="#37192899" cx="${600+i*44}" cy="${482-i*21+i%2*20}" rx="8" ry="16" transform="rotate(55 ${600+i*44} ${482-i*21+i%2*20})"/>`).join('')}</g>
 ${items.map((a,i)=>`<g transform="translate(${a.x} ${a.y}) scale(${[1,1,.32,.45,.42,.53,.47][i]})" opacity="${i===6?.42:1}"><g style="clip-path:inset(0 0 ${[0,0,55,54,48,38,0][i]}% 0) fill-box">${art[a.id]}</g>${i>1?'<path fill="#fff6c8" d="M0 -36L3 -24L14 -22L3 -20L0 -10L-2 -20L-14 -22L-2 -24Z"/>':''}</g>`).join('')}
 <rect width="1120" height="600" fill="${l.tint}"/>
 </svg>`
}
const cache=new Map<number,string>()
export function log(s:State){return s.clues.map(id=>items.find(a=>a.id===id)).map(a=>a?`<details><summary>${a.kind} / ${a.name}</summary>${a.note}</details>`:'').join('')}
let tool=0, selected=-1, message=''
export function inspect(id:string,s:State){
 if(id==='field'){tool=0;selected=-1;message='Select an object to examine it. Each new find costs 15 minutes.'}
 if(id.startsWith('kit'))tool=Number(id.slice(3))
 if(id.startsWith('hit'))selected=Number(id.slice(3))
 if(id==='swap')s.agent=(s.agent+1)%team.length
 const a=items[selected]
 if(!a)return
 if(s.clues.includes(a.id))message=a.note
 else if(tool!==a.tool)message='Requires '+tools[a.tool]+'.'
 else if(a.agent>=0&&a.agent!==s.agent)message='Switch field lead to '+team[a.agent].name+'.'
 else{s.clues.push(a.id);s.elapsed+=15;record(s,"Collected #"+s.clues.length+" "+a.name);message=a.note}
}
export function field(s:State){
 const l=light(s),painting=cache.get(l.i)??shore(l);cache.set(l.i,painting)
 const a=items[selected]
 return `<div class="search"><header><button data-id="hq">← HQ</button> NORTH SHORE · ${l.clock} <span>${s.clues.length} / ${items.length}</span><button data-id="swap">↻ ${team[s.agent].name}</button></header>
 <div class="view kit${tool}">${painting}<div class="lens">${painting}</div>
 ${items.map((a,i)=>`<button aria-label="Inspect ${a.name}" data-id="hit${i}" style="left:${a.x/11.2}%;top:${a.y/6}%">${s.clues.includes(a.id)?'✓':''}</button>`).join('')}</div>
 <div class="kit">${tools.map((t,i)=>`<button data-id="kit${i}" aria-pressed="${i===tool}">${t}</button>`).join('')}</div>
 <div class="finding"><strong>${a?a.kind+' / '+a.name:'Scene search'}</strong>${message}${s.clues.length===items.length?' • Search complete.':''}</div><button data-id="book-custody">Custody log →</button></div>`
}
