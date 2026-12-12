import episodes from './season.json'
import {head,kind,prop} from './panels'
export const facts=[
['Iris out • Relief late','Ben → Adrian / B9','Room 511 • A/C fixed','I. Shaw → Reef gate','New stop • Unknown voice','Iris → Adrian / №31','Adrian • Upper gate / №31','Path flooded 05:35','Dean opens stand','Nora • Deed only','“I saw Iris print 31.”','“Iris told me. Reef gate.”','Two voices • No ID','Iris Shaw + Reef fee','“I paid Iris. Stop change.”'],
['Front door 19:40','Garden gate 19:25','Kai • Piano until 20:03','“Owen read the revision.”','Owen • Blue copy / −4 min','Nia • Front door','June leaves • No bags','Moss Consulting → Owen','Nia • Front / 12 min','ID • June’s aunt','“Owen booked the bell room.”','“Bells. I smell coffee.”','Pāʻia • Bell + coffee','Moss Consulting → Owen','Owen • Pāʻia mill'],
['Cole • 12 cases','Tom • Red / 4 fish crates','Noel closes office','Asha → Noel • Mismatch','“Noel signed the change.”','Noel • Records room','ID • Noel’s brother','Asha → County','Noel Reed • 4 approved','“I paid Noel. Twelve to four.”','Red dye • Buyer only','Wharf clock −6 min','“I let Noel in. 18:20.”','M-4 → Noel • Edit fee','M-4 → Hilo foundation'],
['Chair until countersigned','“Mira chaired April’s vote.”','Mira • June renewal','Silas • Mail / ±4 km','“Mira released all three.”','Mira • 3 batches approved','Eli • After van','Mira • Shelter','Road restricted','Jo • Pouch 04','04 → Hilo','Mandate • Duplicate only','04 • Sealed','Mira • Final balance','Trust → Mira / Personal']]
export const quotes=[
['I handled the deed. No ride.','My brother used my card. Okay?','Thirty was mine. Then I clocked out.','Adrian bought my camera. Kept the strap.','His AC died. I moved him.'],
['The blue one came later.','I played till eight. Ask anybody.','Front door. Nobody called me.','Blue sheet? Never saw it.','Looked like June. Maybe her aunt.'],
['Locked up at six. Never went back.','Weights were off. I kept a copy.','Red’s my color. Ask the buyers.','From there? Could’ve been his brother.','I signed for twelve. Twelve.'],
['I deliver. I don’t approve.','I stepped down in March.','The copy’s on the county van.','I got there after the van left.','I prepared them. Only she could pay.']]
function eSign(i:number,k:number){
 return ['OʻAHU','MAUI','PORT','HILO'][i]+' / '+String(k+1).padStart(2,'0')
}
export function exhibit(i:number,k:number){
 const [time,name]=episodes[i].sites[Math.floor(k/3)][1+k%3].split(' · '),type=kind(i,k)
 const seal=type==='file'||type==='paper'?'<div class="inkseal">'+(k===7&&i===0?'05:35':eSign(i,k))+'</div>':''
 const visual=type==='camera'?`<div class="still">${head([k===6?25:6,k===4?12:k===2?10:24,14,20][i])}<div class="stub">${i===0?'31':i===1&&k===4?'19:25':'◉'}</div></div>`:type==='phone'?`<div class="signalbars">${Array.from({length:26},(_,j)=>'<em style="height:'+(10+j*j*17%79)+'%"></em>').join('')}</div>`:type==='ticket'&&/ticket|passenger/i.test(name)?'<div class="boarding">⚓<hr>BOARDING<br>PASS</div>':i===0&&k===1?prop('camera'):i===0&&k===3?'<div class="signature">I. Shaw<hr>№ 31</div>':prop(type)
 return `<div class="proof ${type}"><div>${name}</div><time>${time}</time>${visual}${seal}<div class="fact">${facts[i][k]}</div><div class="barcode"></div></div>`
}
