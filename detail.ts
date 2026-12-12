import type {State} from './state'
import items from './shore.json'
import {light} from './sky'
export const names=[['Waiʻanae',8,155],['Haleʻiwa',67,74],['Pearl City',125,166],['Kāneʻohe',256,158],['Kailua',286,180],['Kahala',272,235],['Makapuʻu',307,210],['Diamond Head',260,252],['✈ HNL',160,211],['⚓ Harbor',162,224],['≋ Pipeline',83,32],['≋ Sunset',133,16],['H-1',113,202],['H-2',149,130],['H-3',210,164]]
export const roads=`<g fill="none" stroke="#ffe8ac" stroke-width="1.4"><path d="M97 190Q153 221 166 178L184 184L209 206L246 227L277 227M166 178L158 146L147 122L148 108M184 184Q218 153 254 163L274 146"/><path id="kame" stroke-width=".8" d="M148 108L111 74L149 33L179 18L206 54L211 82L233 118L252 161"/></g>
 <g font-size="6" stroke-width="1.6" stroke="#123339" paint-order="stroke" fill="#fff8d4">${names.map(([n,x,y])=>`<text x="${x}" y="${y}">${n}</text>`).join('')}
 <text><textPath href="#kame" startOffset="61%">Kamehameha Hwy</textPath></text>
 <text transform="translate(54 90) rotate(53)">WAIʻANAE RANGE</text><text transform="translate(181 75) rotate(58)">KOʻOLAU RANGE</text></g>`
export function district(s:State,site:boolean){
 const rows=['Nimitz Hwy','N King St','Hotel St','Pauahi St','Beretania St']
 const cols=['River St','Kekaulike St','Maunakea St','Smith St','Nuʻuanu Ave','Bethel St','Fort St']
 const blocks=cols.map((n,i)=>`<g transform="translate(${i*51+14} 0)">
 ${i===6?'':rows.slice(1).map((_,j)=>`<g transform="translate(5 ${j*49+24})"><g style="filter:drop-shadow(2px 3px 0 #041c30)" stroke="#8db9ac" stroke-width=".5" fill="${['#42807b','#437184','#7b9079','#276073'][(i+j)%4]}">${['<path d="M0 0H37V10H13V33H0Z"/><rect x="19" y="15" width="19" height="18"/>','<rect width="15" height="36"/><rect x="20" width="18" height="16"/><rect x="20" y="22" width="18" height="13"/>','<path d="M0 0H11V22H27V0H37V34H0Z"/>','<rect x="2" y="2" width="33" height="30" rx="6"/><rect x="11" y="8" width="16" height="13" fill="#123031"/>','<path d="M0 0H35V13H0ZM0 19H25V35H0Z"/>'][(i*3+j)%5]}</g></g>`).join('')}
 <text transform="translate(2 176) rotate(-90)">${n}</text></g>`).join('')
 const city=`<rect width="350" height="217" fill="#102f40"/>${blocks}${rows.map((n,i)=>`<text x="181" y="${218-i*49}">${n}</text>`).join('')}<path fill="#629292" d="M42 218v18h8v-18h20v13h7v-13h34v29h12v-29h69v12h9v-12Z"/>
 <g fill="#ffdd8a" stroke="#081927" stroke-width="2" paint-order="stroke"><text x="43" y="102">● Chinatown Market</text><text x="218" y="231">● Aloha Tower</text><text x="267" y="142">● ʻIolani Palace</text><text x="92" y="256">Pier 17</text></g><text x="14" y="243">HONOLULU HARBOR</text><text x="35" y="11">CHINATOWN</text><path class="reef" stroke="#ff9566" stroke-width="2" fill="none" stroke-dasharray="4 2" d="M14 215V115H218V19"/>`
 const plan=`<defs><linearGradient id="sandTop" x2=".4" y2="1"><stop stop-color="#ca8c54"/><stop offset=".6" stop-color="#f9d88d"/><stop offset="1" stop-color="#bd774e"/></linearGradient><filter id="grain"><feTurbulence baseFrequency=".6" numOctaves="3"/></filter></defs>
 <path fill="#52aba6" d="M0 80Q128 9 350 15V260H0Z"/><path fill="url(#sandTop)" d="M0 168Q113 64 350 46V260H0Z"/>
 ${[0,1,2,3].map(i=>`<path class="reef" transform="translate(0 -${i*16})" fill="none" stroke="#edfdf5" stroke-opacity="${1-i*.23}" stroke-width="${4-i}" stroke-dasharray="20 2 12 3" d="M0 168Q113 64 350 46"/>`).join('')}
 <rect width="350" height="260" opacity=".28" filter="url(#grain)"/>
 <g transform="translate(265 44) rotate(-10)"><path fill="#34213e77" d="M0 40L37 96H86L55 15Z"/><rect width="56" height="46" fill="#813933" stroke="#ffdc93" stroke-width="3"/><path fill="#f87242" d="M0 0H56L44 23H11Z"/><text x="18" y="33">Tower</text></g>
 ${Array.from({length:16},(_,i)=>`<ellipse cx="${136+i*9}" cy="${227-i*8+i%2*10}" rx="2" ry="4" fill="#77412b99" transform="rotate(38 ${136+i*9} ${227-i*8+i%2*10})"/>`).join('')}
 ${s.clues.map((id,i)=>{const a=items.find(a=>a.id===id)!;return `<g transform="translate(${a.x*.31} ${a.y*.41})"><circle r="8" fill="#151b2f"/><text x="-2" y="3">${i+1}</text></g>`}).join('')}
 <polyline fill="none" stroke="#fff" stroke-dasharray="3 2" points="${s.marks.filter(m=>m.kind<2).map(m=>m.x+","+m.y).join(" ")}"/>
 ${s.marks.map(m=>`<text x="${m.x}" y="${m.y}" font-size="14" stroke="black" stroke-width="1" paint-order="stroke">${['↘ IN','↗ OUT','⠿','×'][m.kind]}</text>`).join('')}`
 return `<svg viewBox="0 0 350 260" class="${site?'plan':''}" style="background:#0b6679" fill="#e8fffa"><g font-size="7">${site?plan:city}</g><rect width="350" height="260" fill="${light(s).tint}" pointer-events="none" opacity=".55"/></svg>${site?`<div>${s.marks.length} marks · ${['Entry','Exit','Footprints','Point'][s.pen]}</div><div class="tabs"><button data-id="pen">Change mark</button><button data-id="undo">Undo</button></div><p>${s.clues.map((id,i)=>1+i+' '+items.find(x=>x.id===id)?.name).join(' · ')}</p>`:'<p>Downtown Honolulu · Chinatown street study · illustrative blocks and alleys</p>'}`
}
