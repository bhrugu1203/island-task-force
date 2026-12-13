import {newMystery} from './dailyStories'
import {type CaseFile,type Exhibit,type Question,num} from './model'
import {beginCase,guardSave} from './proof'
import {read,write} from './model'

export function hawaiiDay(d=new Date()){
 const parts=new Intl.DateTimeFormat('en-US',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Pacific/Honolulu'}).formatToParts(d)
 return ['year','month','day'].map(k=>parts.find(p=>p.type===k)!.value).join('-')
}
export function sharedDay(key:string|null,today=hawaiiDay()){
 if(!key||!/^\d{4}-\d{2}-\d{2}$/.test(key)||key>today||key<'2020-01-01')return
 const stamp=Date.parse(key+'T12:00:00Z')
 return isFinite(stamp)&&hawaiiDay(new Date(stamp))===key?key:undefined
}
export const publicRoot='https://bhrugu1203.github.io/island-task-force/'
const cast=[
 ['Joan Rye',8],['Rik Pike',23],['Bea Moss',14],['Sam Oki',17],['Lani Wood',18],['Kei Cruz',12],
 ['Drew Moss',27],['Nora Ng',26],['Kip Hall',19],['Lea Han',20],['Mak Lou',13],['Ann Bird',28]
] as const
const locations=[['Oʻahu','Kaimukī'],['Kauaʻi','Hanalei'],['Lānaʻi','Lānaʻi City'],['Maui','Kīhei'],['Hawaiʻi Island','Hilo'],['Molokaʻi','Kaunakakai']]
const months='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')
const harbors=['Honolulu Harbor','Hanalei Bay','Mānele Harbor','Kahului Harbor','Hilo Bay','Kaunakakai Wharf']
const launch=Date.UTC(2026,11,13)/86400000
const week=[3,4,5,6,1,2,0]
export function edition(day:string){
 const n=Date.parse(day)/86400000
 return n<launch?n%3:week[(n-launch)%week.length]
}
type Copy=Omit<Exhibit,'id'>
type Props=Partial<Pick<Exhibit,'sign'|'rows'|'stamp'|'caption'|'image'|'portrait'|'panel'|'alt'>>
function doc(kind:string,title:string,source:string,body:string,back:string,props:Props={}):Copy{
 return {kind,title,source,body,back,...props}
}
const clock=(minutes:number)=>num(Math.floor(minutes/60))+':'+num(minutes%60)
export function makeDaily(day=hawaiiDay()):CaseFile{
 // Derive everything from the HST date. Do not let device locale reorder the packet.
 let seed=0x745a3b29
 for(const ch of day)seed=Math.imul(seed^ch.charCodeAt(0),16777619)
 function roll(n:number){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
 function shuffle<T>(input:readonly T[]):T[]{
   const out=input.slice()
   for(let k=out.length-1;k>0;k--){
     const i=roll(k+1);[out[i],out[k]]=[out[k],out[i]]
   }
   return out
 }
 const [year,month,date]=day.split('-')
 const version=edition(day)
 const site=roll(locations.length)
 const [island,town]=locations[site]
 const people=shuffle(cast),names=people.slice(0,4).map(person=>String(person[0]))
 const ix=roll(4),other=(ix+1)%4
 const interview=(who:number,role:string,speech:string,back:string)=>doc('interview',people[who][0],role,'“'+speech+'”',back,{portrait:people[who][1]})
 const printed=day.split('-').join('').slice(2)
 let recap='',seek='',background=''
 let link:CaseFile['stages'][number]['link']
 let name='',hunt='',brief='',why='',nudge='',label='',solution='',options=names,items:Copy[]=[]
 const lot=String.fromCharCode(65+roll(16))+(20+roll(70))
 if(version===0){
   const start=60*(9+roll(9)),difference=3+roll(4)
   const delta=ix===0?difference:ix===3?-difference:roll(2)?difference:-difference
   const times=names.map((_,i)=>clock(start+i*10)),end=clock(start+40)
   const actual=start+10*ix+(delta>0?10-roll(difference-1)-1:1+roll(difference-1)),stamp=clock(actual+delta)
   const duty=names.map((n,i)=>[times[i],n])
   name='After Hours'
   recap='An archive parcel was accepted at the returns counter. Nobody signed for it.'
   seek='The pickup time and the volunteer on duty.'
   background=`The ${town} archive received parcel ${lot}. Several volunteers worked the counter in short shifts. The pickup slip has a time but no name. Reconstruct the handover before the parcel goes into storage.`
   hunt='Which volunteer collected the archive parcel?'
   label='Volunteer';brief='Match the pickup, the clock error and the active shift.'
   solution=names[ix]
   why=`The display was ${Math.abs(delta)} minutes ${delta<0?'slow':'fast'}. At ${clock(actual)}, ${solution} alone held the counter.`
   link={title:'The handover',reason:`Correct the shop time to ${clock(actual)} before looking at the shift list.`,
     tags:[stamp+' shop',Math.abs(delta)+' min '+(delta<0?'slow':'fast'),solution]}
   nudge='Only one clock was wrong. Work out which way it drifted.'
   items=[
    doc('photo','Counter camera',town+' • returns',`Archive parcel ${lot} changes hands. Camera and till use the same shop clock. The volunteer is out of frame.`,'The public clock above the doorway runs separately.',{image:'dailyParcel',caption:stamp+'   RETURNS'}),
    interview(other,'Volunteer','I carried a box before the counter opened. It had postcards in it.','The postcards were for the window display. The parcel in question came in later.'),
    doc('log','Today’s shifts','Archive counter',`One volunteer at a time. Start times are local. Last shift ends at ${end}.`,'A handover takes effect at the minute printed here.',{rows:duty}),
    doc('log','Clock test','Station clock check','Both comparisons were made today. The gap stayed constant.','One master display drives both the till and the shop camera.',{rows:[['Local','08:00'],['Shop',clock(480+delta)],['Local','19:00'],['Shop',clock(1140+delta)]]}),
    doc('ticket','Previous rota','Last week • archive','Expired seven days ago. Same counter, different shifts.','The union circulated a new list after the market moved.',{image:'event',rows:names.map((_,i)=>[times[i],names[(i+1)%4]])}),
    doc('receipt','Pickup slip','Returns till','The counter volunteer accepted the archive box. Printed on shop time.','No traveling employee collected this parcel. The volunteer stayed at the counter.',{rows:[['Item',lot],['Taken',stamp],['Status','Received'],['Type','Archive']]}),
    interview(5,'Delivery rider',`I thought I saw ${names[other]} on the steps. I was across the street.`,'From there the returns counter is hidden behind a poster.'),
    doc('letter','Shift check','Floor supervisor',duty.map(([s,n])=>n+' from '+s+'.').join(' ')+` One at a time until ${end}. I used local time.`,'Names recorded during the shift walk. No relief substitutions.',{sign:people[6][0]}),
    doc('report','Repair note','Maintenance',`The shop clock ran ${Math.abs(delta)} minutes ${delta>0?'fast':'slow'} all day. Both the camera and the till followed it. Reset after closing.`,'The municipal reference was independent of the shop system.',{stamp:'RESET',sign:'M. Yim'}),
    doc('receipt','Other shop','Market postcards','Separate till, wall clock correct. Window stock delivered.','This is the shop across the road.',{rows:[['Time',times[other]],['Type','Postcards'],['Paid','$16.45']]})
   ]
 }else if(version===1){
   const ribbons=shuffle(['indigo','gold','green','coral']),pins=shuffle(['star','moon','shell','leaf'])
   const colors=names.map((_,i)=>ribbons[Math.floor(i/2)]),marks=names.map((_,i)=>pins[i%2])
   const order=colors[ix]+' ribbon and '+marks[ix]+' pin',matinee=colors[other]+' ribbon and '+marks[other]+' pin'
   recap='One boxed lei was left by the stage door after the evening show.'
   seek='A performer whose costume matches the order.'
   background=`A florist found order ${lot} by the stage door in ${town}. The tag describes a costume instead of naming the performer. The cast wore different outfits for the matinee and evening shows.`
   name='Lost Lei';hunt='Which performer should receive the missing lei?'
   label='Performer';brief='Match the evening order to both costume lists.'
   solution=names[ix];why=`Only ${solution} wears the ${order} in the evening show.`
   link={title:'The evening cast',reason:'The ribbon fits two performers. Only one also wore the right pin at the evening show.',
     tags:['Order '+lot,colors[ix]+' ribbon',marks[ix]+' pin']}
   nudge='The ribbon alone fits two people. Check their pins.'
   items=[
    doc('ticket','Evening order',town+' • flowers','Found unopened by the stage door. Deliver to the matching performer.','The florist copied each costume onto a paper tag.',{image:'event',rows:[['Show','Evening'],['Order',lot],['Ribbon',colors[ix]],['Pin',marks[ix]]]}),
    interview(5,'Driver',`I nearly handed it to ${names[other]}. That’s whose bag I had at noon.`,'He delivered lunch before the evening team arrived.'),
    doc('log','Pin register','Evening wardrobe','Pins were issued and worn by the listed performers.','The matinee had different jewelry.',{rows:names.map((n,i)=>[marks[i],n])}),
    doc('log','Ribbon register','Evening wardrobe','Each ribbon was sewn to the matching costume.','The florist used the same color names printed here.',{rows:names.map((n,i)=>[colors[i],n])}),
    doc('receipt','Matinee order','Noon • flowers',`This morning’s order used a ${matinee}.`,'Collected at noon before the evening flowers were cut.',{rows:[['Show','Matinee'],['Status','Collected'],['Time','12:00']]}),
    doc('letter','Florist’s note','Closing check',`One evening lei left in its box. I tied on a ${order}. The driver had gone home by then.`,'All matinee orders were delivered. No substitutions after the dress rehearsal.',{sign:people[7][0]}),
    doc('photo','Rehearsal','Stage crew • morning','Gold dance shoes by the piano. The morning cast had already changed by lunch.','The picture was filed with the wrong program.',{image:'shoes',caption:'10:15   STAGE'}),
    doc('letter','Dresser’s check','Evening cast',names.map((n,i)=>n+' wore a '+marks[i]+' pin.').join(' '),'I counted pins during the interval. None changed hands.',{sign:people[8][0]}),
    doc('log','Ribbon invoice','Studio supply','Ribbon colors by wearer. One evening order only.','The costume maker initialed each length before collection.',{rows:shuffle(names.map((n,i)=>[colors[i],n]))}),
    doc('report','Cabinet check','Theater office','Empty spare cabinet. The stage door box was the only delivery still unclaimed after curtain.','Delivery checks were recorded before the cast left.',{stamp:'CLOSED'})
   ]
 }else if(version===2){
   recap='A school sent drawings to the gallery. The crate arrived lighter than expected.'
   seek='The original count and the actual load.'
   background=`Students in ${town} packed bundles of drawings for an exhibit. The gallery flagged crate ${lot} when it came off the truck. The club wants the shortage checked against its shipping records.`
   name='Short Stack';hunt='How many art bundles went missing in transit?'
   label='Missing bundles';brief='Account for the start count, gross weight and empty crate.'
   const missing=1+ix,qty=8+roll(8),unit=2+roll(6),tare=1+roll(8)
   const gross=(qty-missing)*unit+tare
   const weight=(v:number)=>v+' kg'
   options=shuffle(['1','2','3','4']);solution=String(missing)
   link={title:'The empty crate',reason:`Only ${qty-missing} bundles arrived. Subtract that from the original ${qty} to find the shortage of ${missing}.`,
     tags:[qty+' sent',gross+' kg gross',tare+' kg empty']}
   nudge='The scale includes the crate. Find what it weighs empty.'
   why=`(${gross} − ${tare}) ÷ ${unit} gives ${qty-missing} on arrival. The original count was ${qty}.`
   items=[
    doc('log','Departure count',town+' • art club','One sealed crate of drawing bundles. All the same size.','No loose supplies were packed inside.',{rows:[['Crate',lot],['Bundles',String(qty)],['Packed','08:40'],['Closed','08:45']]}),
    doc('receipt','Other shipment','Club books','Sketchbooks for a different order.','The driver delivered both crates today.',{rows:[['Crate','Z11'],['Units','12'],['Time','09:20']]}),
    doc('report','Packing weights','Art club supply',`Empty crate ${lot} weighs ${weight(tare)}. Each packed bundle weighs ${weight(unit)}. No other items shipped inside.`,'The club used a kitchen scale for each wrapped bundle.',{stamp:'WEIGHED'}),
    doc('photo','Arrival scale','Gallery • intake',`Crate ${lot} at delivery. Gross weight includes the crate. Only wrapped art bundles inside.`,'The platform was empty at zero.',{image:'dailyScale',caption:weight(gross)+'   GROSS'}),
    interview(5,'Volunteer','I brought the cart out after they weighed it. The wheels still squeak.','The cart was never on the platform.'),
    doc('letter','Packing note','Teacher’s notebook',`I put ${qty} bundles in crate ${lot} before our morning class. Counted twice. The children had made a spare set too, but it stayed here.`,'The teacher kept the spare work on the studio wall.',{sign:people[7][0]}),
    doc('receipt','Cart hire','Gallery equipment','Return by five. Cart delivered after the weighing.','The gallery charges by the day.',{rows:[['Time','11:10'],['Cart','9 kg'],['Fee','$6.00']]}),
    doc('log','Supply invoice','Box maker',`Packing specifications for ${lot}. One reusable crate, identical wrapped bundles.`,'The designer approved these weights before the order was assembled.',{rows:[['Empty',weight(tare)],['Per bundle',weight(unit)],['Filler','None']]}),
    doc('receipt','Receiving bay','Second scale','Loaded crate as received. No missing contents added before this weighing.','The check took place on the indoor scale.',{rows:[['Crate',lot],['Gross',weight(gross)],['Checked','11:03']]}),
    doc('receipt','Packing deposit','Art club','Refundable price per empty box.','The price does not depend on the weight.',{rows:[['Crate',lot],['Deposit','$10.00'],['Status','Paid']]})
   ]
 }else{
   const story=newMystery(version,{town:version===3?harbors[site]:town,lot,ix,names,roll,shuffle,doc,interview,
     signature:n=>people[n][0]})
   ;({name,recap,seek,background,hunt,label,brief,solution,why,nudge,items,options,link}=story)
 }
 const order=shuffle(items.map((_,i)=>i))
 const exhibits=order.map((k,i)=>({...items[k],id:i+1}))
 const sources=[[0,5],[3,8],[2,7]].map(pair=>pair.map(v=>order.indexOf(v)+1))
 const refs=sources.map(g=>num(g[0])).join(', ')
 const fields:Question[]=[{label,options,correct:options.indexOf(solution)}]
 return {name,background,id:'daily-'+day,number:'D-'+printed,island,date:`${date} ${months[+month-1]} ${year}`,
   stages:[{partner:roll(4),hunt,brief,seek,recap,fields,link,exhibits,routes:[sources],reveal:why,
     misses:['Check that every part has its own record.','Read those three together once more.'],
     hints:[nudge,'Look at files '+refs+'.',solution+'. Attach '+refs+'.']}]}
}
export function dailySession(day:string){
 const file=makeDaily(day),key='itf.box.2.'+file.id
 const latest=()=>read<ReturnType<typeof beginCase>|undefined>(key,undefined)
 const progress=latest()??beginCase()
 return {file,progress,save:guardSave(progress,progress,latest,()=>write(key,progress))}
}
