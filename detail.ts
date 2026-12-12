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
 ${i===6?'':rows.slice(1).map((_,j)=>`<g transform="translate(5 ${j*49+24})">${[0,1,2,3].map(k=>`<rect x="${k%2*22}" y="${Math.floor(k/2)*19}" width="${15+(i+j+k)%5}" height="16" fill="${k===2?'#497573':'#2b535d'}" stroke="#88afaa" stroke-width=".6"/>`).join('')}</g>`).join('')}
 <text transform="translate(2 176) rotate(-90)">${n}</text></g>`).join('')
 const city=`<rect width="350" height="217" fill="#102f40"/>${blocks}${rows.map((n,i)=>`<text x="181" y="${218-i*49}">${n}</text>`).join('')}<text x="14" y="243">HONOLULU HARBOR</text><text x="35" y="11">CHINATOWN</text><path class="reef" stroke="#ff9566" stroke-width="2" fill="none" stroke-dasharray="4 2" d="M14 215V115H218V19"/>`
 const plan=`<path fill="#bd905c" d="M0 190Q100 90 350 40V260H0Z"/><path fill="none" stroke="#bee" stroke-width="3" d="M0 190Q100 90 350 40"/>
 <rect x="264" y="40" width="60" height="54" fill="#633738"/><text x="276" y="70">Tower</text>
 ${s.clues.map((id,i)=>{const a=items.find(a=>a.id===id)!;return `<g transform="translate(${a.x*.31} ${a.y*.41})"><circle r="8" fill="#151b2f"/><text x="-2" y="3">${i+1}</text></g>`}).join('')}
 <polyline fill="none" stroke="#fff" stroke-dasharray="3 2" points="${s.marks.filter(m=>m.kind<2).map(m=>m.x+","+m.y).join(" ")}"/>
 ${s.marks.map(m=>`<text x="${m.x}" y="${m.y}" font-size="14" stroke="black" stroke-width="1" paint-order="stroke">${['↘ IN','↗ OUT','⠿','×'][m.kind]}</text>`).join('')}`
 return `<svg viewBox="0 0 350 260" class="${site?'plan':''}" style="background:#0b6679" fill="#e8fffa"><g font-size="7">${site?plan:city}</g><rect width="350" height="260" fill="${light(s).tint}" pointer-events="none" opacity=".55"/></svg>${site?`<div>${s.marks.length} marks · ${['Entry','Exit','Footprints','Point'][s.pen]}</div><div class="tabs"><button data-id="pen">Change mark</button><button data-id="undo">Undo</button></div><p>${s.clues.map((id,i)=>1+i+' '+items.find(x=>x.id===id)?.name).join(' · ')}</p>`:'<p>Downtown Honolulu · Chinatown street study · illustrative blocks and alleys</p>'}`
}
