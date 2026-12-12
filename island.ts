import {leads,stage} from './run'
import islands from './islands.json'
import {chainTabs,dispatch} from './fleet'
import {roster} from './interview'
import places from './locations.json'
import {openSite} from './lab'
import type {State} from './state'
import {light} from './sky'
import './island.css'
import coast from './coast.json'
import {district,roads} from './detail'
export const drive=(s:State)=>{const h=Number(light(s).clock.slice(0,2));return s.route?95+((h>=16&&h<19)?12:0):65+((h>=7&&h<9||h>=16&&h<19)?25:0)}
export function island(s:State,level=0,index=0){
 const v=islands[index]
 const l=light(s)
 const tabs='<div class="tabs">'+chainTabs+'<button data-id="map">Oʻahu</button><button data-id="city">＋ Honolulu</button><button data-id="site">＋ Site plan</button></div>'
 if(level)return '<div class="atlas">'+tabs+district(s,level===2)+'</div>'
 let seed=23
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 function ridge(x:number,y:number,d:number,h:number,n:number){
 return Array.from({length:n},(_,k)=>{
 const a=x+d*k+rand()*6,b=y+h*k
 const w=14+rand()*23
 return `<path fill="#123938" d="M${a} ${b}l${w} 17 -11 3 7 14 -36 -14Z"/><path fill="url(#rock)" d="M${a} ${b}l-9 5 -${w} 41 21 -17 -13 25 27 -30Z"/><path stroke="#e2df8766" fill="none" d="M${a-23} ${b+36}l15 -24 8 -12 6 6"/>`
 }).join('')
 }
 return `<div class="atlas">${tabs}<svg viewBox="-8 -4 364 264" aria-label="${v.name} travel map">
 <defs><path id="land" d="${index?v.outline:coast}"/><clipPath id="edge"><use href="#land"/></clipPath>
 <radialGradient id="lagoon"><stop stop-color="#198c98"/><stop offset="1" stop-color="#032337"/></radialGradient>
 <linearGradient id="rock" x2="1" y2=".3"><stop stop-color="#254a3d"/><stop offset=".72" stop-color="#86a952"/><stop offset="1" stop-color="#fae89a"/></linearGradient>
 <filter id="rough"><feTurbulence baseFrequency=".18" numOctaves="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="6"/></filter>
 </defs><rect x="-8" y="-4" width="364" height="264" fill="url(#lagoon)"/>
 <g filter="url(#rough)"><use href="#land" stroke="#2fc0b777" stroke-width="17"/><use href="#land" fill="#689752" stroke="#ffe5ac" stroke-width="3"/>
 <g clip-path="url(#edge)">${index?ridge(70,90,8,2,24)+ridge(200,55,-4,7,18):ridge(168,13,6,9,22)+ridge(34,66,5,8,15)}
 ${Array.from({length:1800},()=>`<circle fill="${rand()>.5?'#fff2':'#001e2633'}" cx="${rand()*320}" cy="${rand()*245}" r="${rand()*1.6}"/>`).join('')}</g></g>
 <use href="#land" class="reef" fill="none" stroke="#b3ffff" stroke-dasharray="6 3 2 4" transform="translate(-7 -6) scale(1.045)"/>
 <rect x="-8" y="-4" width="364" height="264" fill="${l.tint}"/>
 <g class="swell">${Array.from({length:210},()=>{let x=rand()*360,y=rand()*260;return y>x*.85+64||x>y*.85+195?`<path stroke="#9deaff66" stroke-width=".7" d="M${x} ${y}q3 -1 7 0"/>`:''}).join('')}</g>
 ${index?`<text x="12" y="19" font-size="12" fill="white">${v.name}</text>${v.sites.map(p=>`<g transform="translate(${p.x} ${p.y})"><circle class="pulse" r="4" fill="none" stroke="#fff"/><circle r="3" fill="coral" stroke="white"/><text x="${p.x>190?-6:6}" text-anchor="${p.x>190?'end':'start'}" stroke="#001d32" stroke-width="2.5" paint-order="stroke" fill="#fff" y="3">${p.name}</text></g>`).join('')}`:` ${roads}${s.clues.length&&stage(s)>=0?`<circle class="heat" cx="${[212,222,216][stage(s)]}" cy="${[163,215,222][stage(s)]}" r="18" fill="#ff332c66" stroke="#ff7166"/>`:''}<path id="road" d="${s.route?'M224 218L190 184L250 161L226 109L206 55L180 19L129 50':'M224 218L185 184L166 178L148 108L111 74L129 50'}" stroke="#ffc475" fill="none" stroke-width="1.8" stroke-dasharray="4 2"/>
 <circle r="3" fill="#fff"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#road"/></animateMotion></circle>
 <g fill="#c5f5f5" font-size="8" letter-spacing="2"><text x="20" y="218">PACIFIC</text><text x="25" y="230">OCEAN</text><text x="298" y="27">N</text><path d="M301 31l-5 16 5-4 5 4Z"/></g>
 ${places.map((p,i)=>{const on=openSite(s,i);return `<g transform="translate(${p.x} ${p.y})">${on?`<circle class="pulse" r="6" fill="none" stroke="#fff7cf"/><circle r="4" stroke="white" fill="${i?'coral':'cyan'}"/>`:'<circle r="14" fill="#acc3ce" style="filter:blur(5px)"/><text x="-3" y="4" fill="#022535">?</text>'}<text x="${i===0?-8:i===2?-16:7}" y="${[22,-6,-10,10][i]}" text-anchor="${i===0||i===2?'end':'start'}" stroke="#022435" stroke-width="3" paint-order="stroke" fill="white">${on?p.name:'Locked'}</text></g>`}).join('')}
`}
 </svg>${index===1?'<button data-id="daily:cold">Archive marker · 1987</button>':index===4?'<button data-id="daily:side">Harbor notice · Missing cargo</button>':""}${dispatch(s,index)}${index||s.base?'' :`<div>Honolulu HQ → North Shore <b>${drive(s)} min</b></div><button data-id="route">${s.route?"H-3 / Kamehameha Hwy":"H-1 / H-2"} · Switch route</button><button data-id="field">Search beach →</button>${s.clues.length?leads(s):""}${roster(s)}
 ${places.slice(2).map((p,j)=>openSite(s,j+2)?`<p>${p.name} · ${p.detail}</p>`:'').join('')}`}</div>`
}
