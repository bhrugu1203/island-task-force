import {cases,type State} from './state'
export function light(s:State){
 const m=(cases.find(c=>c.id===s.id)!.start+s.elapsed)%1440
 const clock=[Math.floor(m/60),m%60].map(v=>String(v).padStart(2,'0')).join(':')
 const i=m<330||m>=1140?3:m<630?0:m<960?1:2
 return {clock,i,night:i===3,sky:[
 ['#52697a','#8dabb3','#c8bdac','#d3c9b2'],
 ['#456579','#70969e','#aac1be','#dedbc9'],
 ['#06374b','#567378','#ba8871','#d59a69','#e0c58f'],
 ['#030b2a','#131945','#323849','#605156']][i],
 tint:['#61b7ff25','#00bffa1a','#ff833100','#07144088'][i],
 glow:['#ffe4ad','#c5faff','#ffaf48','#565db0'][i],y:[360,154,417,225][i]}
}
