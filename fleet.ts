import islands from './islands.json'
import {record} from './casework'
import type {State} from './state'
const modes=['Task-force helicopter','Coast Guard boat','Flight']
export function duration(s:State,to:number,mode:number){
 const hubs=[[21.32,-157.92],[21.98,-159.34],[21.9,-160.1],[21.15,-157.1],[20.79,-156.95],[20.9,-156.43],[20.5,-156.6],[19.72,-155.05]]
 const a=hubs[s.base],b=hubs[to]
 const km=Math.hypot((a[0]-b[0])*111,(a[1]-b[1])*104)
 return Math.ceil(([25,45,100][mode]+km/[3.3,.68,8][mode])/5)*5
}
export function travel(s:State,to:number,mode:number){
 if(to===s.base||[2,6].includes(to)||!islands[to]||!modes[mode])return
 const cost=duration(s,to,mode)
 s.elapsed+=cost;s.base=to
 record(s,modes[mode]+' • '+islands[to].name+' / '+cost+' min')
}
export function dispatch(s:State,to:number){
 const name=islands[to].name
 if([2,6].includes(to))return '<p>Remote survey only · no dispatch</p>'
 if(s.base===to){
 let next=''
 if(to===5&&s.escape)return s.orders.includes('transit')?'<button data-id="locate">Coordinate Maui follow-up · 60m</button>':'<p>Travel records required for identification.</p>'
 if(to===5&&s.orders.includes('transit')&&!s.operation)next=!s.orders.includes('warehouse')?'<p>Warehouse sealed pending search order.</p>':s.runs[2]&&s.solved===3?'<button data-id="maui">Kahului · Investigate cargo →</button>':'<p>Pending evidence clearance · Harbor inventory and three deductions required.</p>'
 if(to===7&&s.operation===1)next=s.filing.includes('accepts')?'<button data-id="finale">Hilo · Confront Vale →</button>':'<p>Awaiting an accepted fraud filing.</p>'
 return '<p>● Team on location · '+name+'</p>'+next
 }
 return `<p>${islands[s.base].name} → ${name} · est. incl. transfer</p><div class="tabs">${modes.map((m,i)=>`<button data-id="fly-${to}-${i}">${m} · ${duration(s,to,i)}m</button>`).join('')}</div>`
}
export const chainTabs='<button data-id="chain">State</button>'
export function statewide(s:State){
 const pos=[[144,99],[76,14],[12,69],[200,60],[154,123],[264,88],[188,151],[271,224]]
 const a=islands[s.base].center
 return `<div class="atlas"><small>HAWAIʻI / STATE OPERATIONS</small>
 <svg viewBox="0 0 350 236" class="ocean" aria-label="Hawaiian island chain">
 <defs><radialGradient id="jade"><stop stop-color="#134c3a"/><stop offset=".58" stop-color="#719443"/><stop offset="1" stop-color="#eed18d"/></radialGradient></defs>
 <g class="swell" stroke="#9ae8ff55">${Array.from({length:290},(_,i)=>`<path stroke-width=".48" d="M${i*87%350} ${(i*i*41)%236}q4 -1 7 0"/>`).join('')}</g>
 <g fill="#b7edef" font-size="5" letter-spacing=".6"><text x="84" y="50">Kauaʻi Channel</text><text x="163" y="70">Kaʻiwi</text><text x="221" y="83">Pailolo</text><text x="254" y="127">ʻAlenuihāhā</text><text x="42" y="174" font-size="9" letter-spacing="3">PACIFIC OCEAN</text></g>
 ${islands.map((v,i)=>`<g data-region="${i}" style="cursor:pointer"><path d="${v.chain}" fill="none" stroke="#53dbcb55" stroke-width="5"/><path d="${v.chain}" fill="url(#jade)" stroke="#ecf4bf" stroke-width=".55"/><path d="M${v.center}L${pos[i]}" stroke="#fff" stroke-width=".45"/><text x="${pos[i][0]}" y="${pos[i][1]}" fill="white" font-size="8" text-anchor="middle" stroke="#042238" stroke-width="2" paint-order="stroke">${v.name}</text></g>`).join('')}
 <circle cx="${a[0]}" cy="${a[1]}" class="pulse" r="6" fill="none" stroke="coral"/><circle cx="${a[0]}" cy="${a[1]}" r="3" fill="coral"/>
 </svg><div class="tabs">${islands.map((v,i)=>`<button data-id="region-${i}">${v.name}</button>`).join('')}</div><p>Unit location · ${islands[s.base].name}</p>
 <button data-id="book-warrants">Request travel records →</button>${s.orders.includes('transit')?'<p>Passenger alert · Silas Vale left Honolulu for Kahului. Harbor and ferry records in notebook.</p>':''}</div>`
}
