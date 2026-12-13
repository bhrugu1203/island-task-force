import type {Exhibit,Stage} from './model'
type Copy=Omit<Exhibit,'id'>
type Day={
 town:string,lot:string,ix:number,names:string[],roll:(n:number)=>number,shuffle:<T>(list:readonly T[])=>T[],
 doc:(kind:string,title:string,source:string,body:string,back:string,props?:Partial<Copy>)=>Copy,
 interview:(who:number,role:string,speech:string,back:string)=>Copy,signature:(n:number)=>string
}
type Story=Pick<Stage,'recap'|'seek'|'hunt'|'link'|'brief'>&{
 name:string,background:string,label:string,solution:string,why:string,nudge:string,options:string[],items:Copy[]
}

// Each story supplies two records per fact at [0,5], [3,8], [2,7] before the date shuffle.
export function newMystery(version:number,day:Day):Story{
 switch(version){
   case 3:return watermark(day)
   case 4:return oneTurn(day)
   case 5:return deadAir(day)
   case 6:return mirrorFinish(day)
   default:throw new Error('Unknown Daily edition')
 }
}

function watermark({town,lot,ix,roll,doc,interview,signature}:Day):Story{
 const base=54+roll(9)*2,high=base+24
 const readings=[base,high,high,base]
 const height=readings[ix]+' cm',flood=ix<2,trend=flood?'rising':'falling'
 const start=5+roll(4),minute=['00','15','30','45'][roll(4)]
 const options=readings.map((_,i)=>String(start+i*2).padStart(2,'0')+':'+minute)
 const table=readings.map((value,i)=>[options[i],value+' cm • '+(i<2?'rising':'falling')])
 const solution=options[ix]
 return {
   name:'Watermark',hunt:'Which inspection saw the yellow crate go overboard?',label:'Wharf check',
   recap:'A yellow crate went overboard during a wharf check. The camera lost its clock.',
   seek:'The water level and its direction.',
   background:`Four inspections took place at ${town}. A yellow crate slipped into the water during one of them. It came back intact. The wharf crew needs the time of the splash for its report.`,
   brief:'Match the splash to a reading and a rising or falling tide.',options,solution,
   why:`The tide was ${trend} at ${height}. Only the ${solution} inspection fits both observations.`,
   nudge:'The water reaches the same mark twice. Which way is it moving?',
   link:{title:'The waterline',reason:'The other matching height was on the opposite tide. The movement separates the two readings.',
     tags:[height,trend,solution]},
   items:[
    doc('photo','Wharf still','Berth camera',`Yellow crate ${lot} hits the water. The staff reads ${height} at the splash. Time display blank.`,'The wharf staff measures the water above a local zero.',{image:'watermark',panel:[String(readings[ix]),lot],caption:'BERTH  2    --:--'}),
    interview(4,'Fish seller','I called when the orange bin rolled off my cart. Never saw a yellow one go in.','The orange bin landed on the dry end of the pier.'),
    doc('log','Wharf checks','Harbor office','Observed staff readings during today’s four inspections. Local time.','Readings taken beside the same berth. No clock correction.',{rows:table}),
    interview(5,'Dockhand',flood?'I marked the waterline at the splash. Minutes later the tide covered my chalk.':'I marked the waterline at the splash. Minutes later the tide dropped below it.','Calm inside the harbor. I watched long enough to rule out a passing wake.'),
    doc('log','Old shift','Yesterday’s checks','Yesterday only. Filed in the same binder.','The wharf office files each pair of shifts together.',{rows:table.map(([time],i)=>[time,table[(i+1)%4][1]])}),
    doc('letter','Scale operator','Packing station',`When the yellow crate hit, I looked straight at the tide staff. Wrote ${height} on my glove. My watch was at home.`,'The operator stood across the water from the camera.',{sign:signature(6)}),
    doc('photo','Waiting load','Receiving desk','An unopened carton on a dry pallet. This delivery came in before the first inspection.','It never left the intake counter.',{image:'dailyParcel',caption:'INDOOR   RECEIVING'}),
    doc('log','Harbor notebook','Assistant’s log','Four checks today. Centimetres above staff zero, recorded from the opposite pier.','The assistant kept a separate handwritten log.',{rows:table.map(([time,value])=>[time,value.replace('rising','up').replace('falling','down')]),sign:signature(7)}),
    doc('report','Film review','Wharf survey',`The water around the yellow crate was ${trend}. A separate wide shot shows the trend for six minutes on either side of the splash.`,'This recording had no reliable time signal.',{stamp:'REVIEWED'}),
    doc('receipt','Rain gauge','Weather station','Rain collected overnight. This gauge sits on the roof.','The wharf staff is graduated in centimetres.',{rows:[['Rain',readings[ix]+' mm'],['Period','Overnight'],['Unit','Millimetres']]})
   ]
 }
}

function oneTurn({town,lot,ix,roll,shuffle,doc,interview,signature}:Day):Story{
 const compass=['North','East','South','West']
 const shops=shuffle(['Flower stall','Print shop','Bakery','Record shop'])
 const entry=ix,heading=(entry+2)%4,side=roll(2)?'right':'left',exit=(heading+(side==='right'?1:3))%4
 const origin=compass[entry],solution=shops[exit]
 const key=compass.map((d,i)=>[d,shops[i]])
 return {
   name:'One Turn',hunt:'Which shop received the missing film tin?',label:'Drop-off',
   recap:'A red bicycle delivered the film tin. The courier turned once at the market crossing.',
   seek:'The approach, the turn and the shops.',
   background:`A photographer in ${town} sent tin ${lot} to the market for collection. The courier left it at a shop and lost the receipt. Four lanes meet at one crossing. Each ends at a single shop.`,
   brief:'Start at the entry gate and turn from the rider’s point of view.',
   options:shuffle(shops),solution,
   why:`The rider headed ${compass[heading].toLowerCase()}, then turned ${side}. The ${compass[exit].toLowerCase()} lane ends at the ${solution.toLowerCase()}.`,
   nudge:'Face the center from the gate before turning.',
   link:{title:'The courier’s turn',reason:`Entering from the ${origin.toLowerCase()} means riding toward the ${compass[heading].toLowerCase()}. The turn is relative to that heading.`,
     tags:[origin+' gate','Turn '+side,compass[exit]+' lane']},
   items:[
    doc('photo','Entry camera','Market gate',`The red bike comes in from the ${origin.toLowerCase()} gate, heading toward the crossing. Tin ${lot} sits in the rack.`,'The painted arrow on the roadway points toward the center.',{image:'entryBike',panel:[origin,lot],caption:'MARKET   INBOUND'}),
    interview(4,'Vendor','I waved at the blue bike. That basket was full of flowers.','The blue bicycle belonged to the morning florist.'),
    doc('map','Market crossing','Today’s street plan','One shop at each end. North is up. Entry gates face the crossing.','The stalls moved after the winter market.',{image:'marketPlan',panel:shops,alt:key.map(row=>row.join(' ')).join('. ')}),
    interview(5,'Shuttle passenger',`I was behind the red bike. One ${side} turn, then straight to the shop.`,'I lost sight of the bicycle behind a delivery cart.'),
    doc('log','Former shops','Last month','Expired. Several shops swapped stalls after the lease renewals.','The market manager kept the old list for rent checks.',{rows:key.map(([d],i)=>[d,shops[(i+1)%4]])}),
    doc('ticket','Dispatch copy','Market courier','Ride toward the center from the named gate. Single tin in the rear rack.','The destination copy is missing.',{image:'bike',rows:[['Tin',lot],['Bicycle','Red'],['Entry',origin+' gate'],['Route','Inbound']]}),
    doc('photo','Afternoon load','Market store','Boxes of ledgers at a different counter after the courier went home.','All film tins are round.',{image:'dailyScale',caption:'LEDGERS   OFFICE'}),
    doc('log','Shop permits','Today’s tenants','One permit per lane. Shops are at the far ends, beyond the gates.','Registers opened after all four owners signed in.',{rows:key,sign:signature(6)}),
    doc('letter','Courier’s note','End of shift',`I had the red bike today. At the crossing I turned to my ${side}. I left the film at the shop at the end. I wish I’d kept the slip.`,'The courier rode back by a separate service road.',{sign:signature(7)}),
    doc('receipt','Earlier run','Print delivery','Morning stock. A different courier signed for this trip.','For the blue bicycle.',{rows:[['Item','Flowers'],['Route','Z04'],['Stop',shops[(exit+1)%4]],['Ride','Blue']]})
   ]
 }
}

function deadAir({town,ix,names,shuffle,doc,interview,signature}:Day):Story{
 const order=shuffle(names),[a,b,c,d]=order,set=String(ix+1),solution=order[ix]
 const alternate=order.map((_,i)=>[String(i+1),order[(i+2)%4]])
 return {
   name:'Dead Air',hunt:'Whose performance went silent on the recording?',label:'Backup needed',
   recap:'Four singers played one set each. The festival recording lost one entire set.',
   seek:'The gap and the actual running order.',
   background:`The outdoor stage in ${town} recorded four solo sets. Each singer has a backup, but the sound engineer cannot remember who was on during the gap. The printed program changed at the last minute.`,
   brief:'Rebuild all four sets, then match the gap to one singer.',
   options:names,solution,
   why:`${solution} performed set ${set}. That is the gap in the live recording.`,
   nudge:'Make two pairs. Which pair had to play first?',
   link:{title:'The missing set',reason:`The order was ${order.join(' → ')}.`,
     tags:['Set '+set,a.split(' ')[0]+' → '+b.split(' ')[0],c.split(' ')[0]+' → '+d.split(' ')[0]]},
   items:[
    doc('photo','Sound desk','Live recorder',`The fault light marks set ${set}. The other three sets recorded normally. The screen stores no names.`,'Each singer did one complete set. Numbers run in performance order.',{image:'soundDesk',panel:[set],caption:'LIVE   /   MAIN STAGE'}),
    interview(4,'Sound technician',`${names[(names.indexOf(solution)+1)%4]} had a bad microphone at rehearsal. We replaced it before opening.`,'The morning test was on another recorder.'),
    doc('letter','Stage manager','Live running notes',`${c} went on after ${a} had finished. Then ${d} followed ${c} immediately, without another act in between.`,'I watched from the side curtain.',{sign:signature(5)}),
    interview(6,'Cue runner',`${a} sang immediately before ${b}. I carried the same stand straight across for them.`,'The stand stayed upright during the change.'),
    doc('log','Draft program','Earlier lineup','Cancelled before the gates opened. The stage manager ran a different order.','The printers could not collect all the old leaflets.',{rows:alternate}),
    doc('report','Engineer’s log','Backup recorder',ix?`Exactly ${ix} complete set${ix===1?'':'s'} recorded before the only gap. The next set was silent from start to finish.`:'The first singer’s entire set was silent. The next three came through clearly.','This log was reconstructed from the separate backup feed.',{stamp:'AUDIO'}),
    doc('photo','Rehearsal','Morning call','Stage shoes left by a dancer. The evening concert featured singers only.','A dance class booked the morning session.',{image:'shoes',caption:'09:12   REHEARSAL'}),
    doc('log','Stagehand sheet','Actual changes','Direct means the singers went on back to back. A later act need not be directly next.','Time columns were removed when the stage crew made this copy.',{rows:[['Earlier',a],['Later',c],['Direct pair',c],['Followed by',d]],sign:signature(7)}),
    doc('letter','Changeover','Monitor crew',`I moved the stand as soon as ${a} stepped down. ${b} was the very next singer to go on.`,'The running order on the door was an old version.',{sign:signature(8)}),
    doc('receipt','Spare mic','Festival hire','Numbers identify individual microphones. The live feed came from the mixer.','All four microphones were returned.',{rows:[['Unit','Mic '+set],['Test','Passed'],['Charge','$14.00']]})
   ]
 }
}

function mirrorFinish({town,ix,roll,shuffle,doc,interview,signature,lot}:Day):Story{
 const pairs=[['Star','Ring'],['Ring','Star'],['Kite','Dot'],['Dot','Kite']]
 const clubs=shuffle(['Blue Canoe','Reef Club','Koa Crew','Sun Club'])
 const mirrored=!!roll(2),bay=roll(2)?'A':'B',other=bay==='A'?'B':'A'
 const visible=pairs[mirrored?ix^1:ix],solution=clubs[ix]
 const route=mirrored?'Mirror':'Direct'
 const read=(pair:string[])=>pair.join(' + ')
 const registry=pairs.map((p,i)=>[read(p),clubs[i]])
 const description=visible.map(s=>s.toLowerCase()).join(' then a ')
 return {
   name:'Mirror Finish',hunt:'Which club owns the unclaimed paddle bag?',label:'Club',
   recap:'A bag lost its club patch. Two marks survive in the race photographs.',
   seek:'The marks, camera angle and club register.',
   background:`A paddle bag from bay ${bay} at the ${town} regatta has lost its sewn patch. Race crews used the same bag color. The marks on the original patch must be read from left to right, facing the bag.`,
   brief:'Restore the order of the marks, then identify the club.',
   options:shuffle(clubs),solution,
   why:`${solution} uses a ${pairs[ix].join(' then a ').toLowerCase()} on its patch.`,
   nudge:'Check whether the print shows the true left and right.',
   link:{title:'The club patch',reason:mirrored?'The camera faced a mirror. Swap left and right before looking up the club.':'The camera faced the bag directly. Keep the printed order when checking the register.',
     tags:[read(visible),route,solution]},
   items:[
    doc('photo','Race print','Bay '+bay+' • check-in',`Bag ${lot} in bay ${bay}. From left to right the print shows a ${description}. The patch has no lettering.`,'The triangular stitch always points up.',{image:'raceBadge',panel:visible,caption:'BAY '+bay+'   /   PRINT'}),
    interview(4,'Bag carrier','The blue one? We ordered the same blue for every crew this year.','All four bag orders came from the same supplier.'),
    doc('log','Club register','Race committee','Current patch marks, read left to right on the actual bag. Order matters.','The committee checked every patch at entry.',{rows:registry}),
    doc('log','Camera log','Check-in rigs','The mirror rig swaps left and right. Direct shots keep the original order.','No later editing. Every frame in a bay used the same fixed camera.',{rows:[['Bay '+bay,route],['Bay '+other,mirrored?'Direct':'Mirror'],['Prints','Unedited']]}),
    doc('log','Retired patches','Last season','Previous season only. New patches issued for this race.','Retained to settle returns from last year.',{rows:pairs.map((p,i)=>[read(p),clubs[(i+1)%4]])}),
    doc('letter','Artist’s sketch','Race illustrator',`I copied the second print of bag ${lot} in bay ${bay}. Across the print, left to right, I drew a ${description}. Both marks were clear.`,'Copied exactly as shown. The artist did not see the original bag.',{sign:signature(5)}),
    doc('photo','Practice bag','Morning practice','A practice bag from the other bay. Its owner had already collected it before check-in.','This picture is from a handheld camera.',{image:'raceBadge',panel:pairs[(ix+2)%4],caption:'PRACTICE   /   '+other}),
    doc('log','Sewing book','Patch maker','Finished club patches this season. Read across the real badge from the left.','The stitcher counted one set per club.',{rows:registry.slice().reverse().map(([marks,club])=>[club,marks]),sign:signature(6)}),
    doc('report','Banner check','Finish judge',`The banner says RACE. In the bay ${bay} prints the letters read ${mirrored?'E C A R in reverse':'R A C E in normal order'}. The same camera covered the bags and banner.`,'The judge checked the lettering in two other frames.',{stamp:'CHECKED'}),
    doc('receipt','Claim check','Return desk','Blue paddle bag collected from the other check-in bay.','The claim tag was signed off after practice.',{rows:[['Bay',other],['Bag','X02'],['Club',clubs[(ix+1)%4]],['Status','Collected']]})
   ]
 }
}
