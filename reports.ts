import docs from './reports.json'
import type {State} from './state'
export function reports(s:State){
 return `<div class="papers">${docs.map(([no,title,text],i)=>{
 const ok=i<4||i===4&&s.orders.includes('transit')||i===5&&s.reports.includes('frame')&&s.orders.includes('phone')||i===6&&s.orders.includes('phone')
 return ok?`<details><summary>${no} · ${title}</summary><article class="printout"><b>ITF-01-007B · ${no}</b><pre>${text}</pre></article></details>`:''
 }).join('')}</div>`
}
