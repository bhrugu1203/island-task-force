import scenes from './pursuits.json'
import type {State} from './state'
import {district} from './detail'
import {light} from './sky'
import {environment} from './command'
import team from './team.json'
import './run.css'
export const stage=(s:State)=>s.runs.findIndex(x=>!x)
export function leads(s:State){
 const i=stage(s)
 if(s.escape)return '<p>Contact lost · follow the passenger lead through the state atlas.</p>'
 if(i<0)return '<p>Harbor inventory secured · all pursuits cleared.</p>'
 return `<p>${scenes[i].source} · ${scenes[i].name}</p>${s.escape?'<p>Unverified departure · '+s.escape+'</p>':''}<button data-id="run-${i}">Command · ${scenes[i].target} →</button>`
}
function chart(s:State,i:number){
 const a=scenes[i],q=s.command,t=q.turn
 const [x,y]=a.route[t+1], [tx,ty]=a.route[t+2]
 const angle=(Math.atan2(tx-x,y-ty)*180/Math.PI+360)%360
 const blocks=Array.from({length:11},(_,j)=>`<g transform="translate(${j*34} 0)"><path fill="#3f6966" d="M0 7H27V33H0Z"/><path fill="#b68456" d="M2 60H24V${72+j%3*18}H2Z"/><path stroke="#ffe39a" stroke-width="2" d="M0 61H26"/>${[0,1,2].map(n=>`<rect x="${n*8+2}" y="65" width="6" height="13" fill="${['#437789','#b74a36','#967a48'][(j+n)%3]}"/>`).join('')}</g>`).join('')
 const roofs=Array.from({length:36},(_,j)=>`<rect x="${j*19%344}" y="${7+j%3*9}" width="${4+j%8}" height="5" fill="${['#99bbae','#779296','#d3bba0'][j%3]}" stroke="#152d38" stroke-width=".7"/>`).join('')
 const sea=`<rect width="350" height="260" fill="url(#sea)"/><g class="swell">${Array.from({length:310},(_,j)=>`<path stroke="#81efee60" stroke-width=".7" d="M${j*71%350} ${j*j*41%260}q4 -2 9 0"/>`).join('')}</g><path fill="#193641" d="M0 0H350V56H0ZM0 172H50V222H166V260H0ZM350 95H292V156H350Z"/>${blocks}${roofs}<path stroke="#d5b179" stroke-width="6" d="M0 43H350M0 190H110M0 205H80M300 136H350"/><text x="12" y="47">NIMITZ HWY</text><text x="13" y="125">PIER 17</text><text x="237" y="186">MAIN CHANNEL</text><text x="21" y="238">SAND ISLAND</text><path fill="#a6ccd5" d="M125 81l9 3v29l-5 9 -5 -9Z M248 95h10v34l-5 8 -5 -8Z M287 185l22 -7 3 7 -22 8Z"/><g stroke="#24393a" stroke-width=".7" fill="#658989"><path d="M125 91l8 -2 1 20 -8 3ZM248 101l10 1 -2 22 -7 3Z"/><path d="M125 92l8 9 -7 9m123 -8 7 9 -7 14" fill="none"/></g><path stroke="#ffbd75" stroke-width="1" stroke-dasharray="1 6" d="M161 177L276 235M230 140L318 211"/><path d="M201 139l-8 39 16 -5Z" fill="#e7d298"/>`
 const ridge=`<rect width="350" height="260" fill="#295443"/>${Array.from({length:38},(_,j)=>`<path fill="none" stroke="#c0d89277" stroke-width=".8" d="M-20 ${j*10}Q110 ${j*7} 151 ${j*8-55}T370 ${j*10-130}"/>`).join('')}<path id="h3" d="M75 270L126 191Q149 170 165 157L198 123L271 53L352 13" stroke="#b2ab86" stroke-width="24" fill="none"/><use href="#h3" stroke="#102030"/><path fill="none" stroke="#233842" stroke-width="20" d="M75 270L126 191Q149 170 165 157L198 123L271 53L352 13"/><path stroke="#fff8bc" stroke-dasharray="5 3" fill="none" d="M75 270L126 191L165 157L198 123L271 53L352 13"/><text x="10" y="75">KOʻOLAU RIDGE</text><text x="230" y="176">H-3 / WINDWARD</text>`
 const base=i===1?district(s,false).split('</svg>')[0].split('<g font-size="7">')[1]:i===2?sea:ridge
 return `<svg viewBox="0 0 350 260" aria-label="${a.name} · heading ${Math.round(angle)} degrees">
 <defs><radialGradient id="sea"><stop stop-color="#167d88"/><stop offset="1" stop-color="#042439"/></radialGradient><filter id="grainMap"><feTurbulence baseFrequency=".4" numOctaves="3"/></filter></defs>
 <g font-size="7" fill="#fff3cc">${base}</g>
 <rect width="350" height="260" opacity=".13" filter="url(#grainMap)"/><rect width="350" height="260" fill="${light(s).tint}" opacity=".7"/>
 <polyline fill="none" points="${a.route.slice(0,t+2).join(' ')}" stroke="#ffbf6a" stroke-width="2" stroke-dasharray="3 2"/>
 <g transform="translate(${x} ${y})"><circle r="18" class="heat" fill="#ff5d4144" stroke="coral"/><g transform="rotate(${angle})"><path d="M0 -21L-4 -13H4Z" fill="white"/><path d="${i===2?'M0 -12Q8 -4 6 10H-6Q-8 -4 0 -12Z':i===0?'M-6 -10H6V10H-6Z':'M0 -7L7 5H-7Z'}" fill="#fb6630" stroke="#fff" stroke-width="1.5"/></g></g>
 <rect x="235" y="5" width="109" height="18" rx="3" fill="#031520df"/><text x="242" y="17" fill="white" font-size="9">HDG ${String(Math.round(angle)).padStart(3,'0')}° &nbsp; N ↑</text></svg>`
}
export function pursuit(s:State){
 if(s.after)return `<h3>After action</h3><p>${s.after}</p><button data-id="map">Return to map</button>`
 const i=stage(s),a=scenes[i],q=s.command,w=environment(s)
 const updates=[['','The bus clears the ramp. A traffic unit reports a second blue van.','The driver slows near a queue of commuters.'],['','A vendor points toward the river. The crowd is spilling into the road.','The courier stops running as a tour group steps off the curb.'],['','The pilot boat is turning. A passenger has moved onto the open deck.','A ferry crosses the outer basin. The skipper acknowledges the harbor call.']]
 const options=[['agency',a.support],['air','Air overwatch'],['hold','Hold for civilians'],['follow',a.close],['relay','Request fresh sighting']]
 return `<div class="command"><small>${a.name} · ${q.turn+1}/3</small>${chart(s,i)}
 <strong>${w.weather} / ${w.night?'Night':'Day'} · ${i===2?w.rough?'Rough sea':'Calm sea':w.traffic?'Heavy traffic':'Light traffic'}</strong>
 <p>${q.report||a.line} ${updates[i][q.turn]}</p><div>${team[s.agent].name} · Contact ${q.contact} / 7 · Civilian risk ${q.risk} / 4</div>
 <div class="tabs">${options.filter(([id])=>!q.used.includes(id)).map(([id,n])=>`<button data-id="call-${id}">${n}</button>`).join('')}</div><p>Three calls. Keep contact without reaching four risk. Conditions and your lead affect each call.</p></div>`
}
