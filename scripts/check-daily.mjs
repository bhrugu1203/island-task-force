import {build} from 'esbuild'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

const {outputFiles}=await build({
  stdin:{contents:"export * from './box/daily';export * from './box/share';export * from './box/proof';export * from './box/paper'",resolveDir:process.cwd()},
  bundle:true,platform:'node',format:'esm',write:false
})
globalThis.localStorage={getItem:()=>null}
const {makeDaily,hawaiiDay,sharedDay,scoreText,validate,beginCase,paper}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'))
globalThis.document={createElement:()=>({getContext:()=>null})}
assert.equal(hawaiiDay(new Date('2028-03-01T09:59:59Z')),'2028-02-29')
assert.equal(hawaiiDay(new Date('2028-03-01T10:00:00Z')),'2028-03-01')
assert.equal(sharedDay('2026-02-29','2028-03-01'),undefined)
assert.equal(sharedDay('2028-02-29','2028-03-01'),'2028-02-29')
assert.ok(!sharedDay('2028-04-01','2028-03-01'))
const mins=time=>Number(time.split(':')[0])*60+Number(time.split(':')[1])
// A shared date must still contain the identical puzzle someone originally played.
const legacy=createHash('sha256')
let history=0
for(let stamp=Date.UTC(2020,0,1);stamp<Date.UTC(2026,11,13);stamp+=86400000){
  const puzzle=makeDaily(new Date(stamp).toISOString().slice(0,10))
  legacy.update(JSON.stringify(puzzle))
  history++
}
assert.equal(history,2538)
assert.equal(legacy.digest('hex'),'41f4369a1cc5c0f64c06d4d93b53b8ce62c5f11012a64e086ded62b334bdde43')
const permutations=arr=>!arr.length?[[]]:arr.flatMap((n,i)=>permutations(arr.filter((_,k)=>i!==k)).map(rest=>[n,...rest]))
const styles=new Set(),week=[],positions=new Map()
const shown=(doc)=>[doc.title,doc.source,doc.body,doc.caption,doc.sign,doc.stamp,...doc.rows?.flat()??[]].filter(Boolean).join(' ')
const directions=['North','East','South','West']
for(let day=0;day<1461;day++){
 const date=new Date(Date.UTC(2026,0,1+day)).toISOString().slice(0,10)
 const packet=makeDaily(date)
 assert.deepEqual(packet,makeDaily(date))
 assert.equal(packet.stages.length,1)
 const s=packet.stages[0],q=s.fields[0]
 assert.equal(s.exhibits.length,10)
 assert.equal(new Set(s.exhibits.map(e=>e.id)).size,10)
 assert.equal(new Set(q.options).size,4)
 assert.ok((s.recap+' '+s.seek).split(/\s+/).length<=25)
 assert.ok(s.link.tags.every(t=>t.length<=16))
 for(const ex of s.exhibits){
   assert.ok((shown(ex)+' '+ex.back).split(/\s+/).length<=80,ex.title)
   if(ex.panel)assert.doesNotMatch(paper(packet,ex,'front'),/NaN|undefined|Infinity/)
 }
 if(date>='2026-12-13'){
   week.push(packet.name)
   if(week.length>7)week.shift()
   assert.equal(week.length,new Set(week).size)
   if(!positions.has(packet.name))positions.set(packet.name,new Set())
   positions.get(packet.name).add(q.correct)
 }
 const correct=q.options[q.correct]
 assert.ok(correct)
 const [a,b,c]=s.routes[0]
 assert.equal(new Set([...a,...b,...c]).size,6)
 for(const i of a)for(const j of b)for(const k of c)
   assert.equal(validate(s,[q.correct],[i,j,k]),'')
 assert.ok(validate(s,[q.correct],[a[0],a[1],b[0]]))
 assert.ok(validate(s,[(q.correct+1)%4],[a[0],b[0],c[0]]))
 const get=name=>s.exhibits.find(e=>e.title===name)
 // Reconstruct each answer from exactly the values a player receives.
 if(packet.name==='After Hours'){
   const pickup=mins(get('Pickup slip').rows[1][1]),pair=get('Clock test').rows
   assert.equal(mins(get('Counter camera').caption.split(' ')[0]),pickup)
   const shifts=get('Today’s shifts').rows
   const at=t=>shifts.filter(([start])=>mins(start)<=t).at(-1)?.[1]
   assert.equal(at(pickup+mins(pair[0][1])-mins(pair[1][1])),correct)
   assert.notEqual(at(pickup),correct)
 }else if(packet.name==='Short Stack'){
   const initial=Number(get('Departure count').rows[1][1])
   const gross=get('Receiving bay').rows[1][1],packed=parseInt(gross)
   const still=get('Arrival scale')
   assert.equal(still.caption.trim().replace(/\s+/g,' '),gross+' GROSS')
   assert.ok(paper(packet,still,'front').includes('>'+gross+'</text>'),'The photographed scale must match the second weighing.')
   const [tare,unit]=get('Supply invoice').rows.map(row=>parseInt(row[1]))
   assert.equal(initial-(packed-tare)/unit,Number(correct))
 }else if(packet.name==='Lost Lei'){
   const [, ,[,color],[,pin]]=get('Evening order').rows
   const match=(name,val)=>get(name).rows.filter(r=>r[0]===val).map(r=>r[1])
   const r=match('Ribbon register',color),p=match('Pin register',pin)
   assert.equal(r.length,2);assert.equal(p.length,2)
   assert.deepEqual(r.filter(i=>p.includes(i)),[correct])
 }else if(packet.name==='Watermark'){
   const intake=paper(packet,get('Waiting load'),'front')
   assert.match(intake,/>INTAKE<\/text>/)
   assert.doesNotMatch(intake,/RETURNS/)
   const still=get('Wharf still'),height=still.body.match(/\d+ cm/)[0]
   assert.equal(still.panel[0]+' cm',height)
   assert.ok(get('Scale operator').body.includes(height))
   const tide=get('Film review').body.match(/rising|falling/)[0]
   const chalk=s.exhibits.find(e=>e.source==='Dockhand').body
   assert.equal(chalk.includes('covered')?'rising':'falling',tide)
   for(const t of ['Wharf checks','Harbor notebook']){
     const rows=get(t).rows.map(([time,observation])=>[time,observation.replace('up','rising').replace('down','falling')])
     assert.equal(rows.filter(([,v])=>v.includes(height)).length,2)
     assert.equal(rows.filter(([,v])=>v.includes(tide)).length,2)
     assert.deepEqual(rows.filter(([,v])=>v===height+' • '+tide).map(([t])=>t),[correct])
   }
 }else if(packet.name==='One Turn'){
   const boxes=paper(packet,get('Afternoon load'),'front')
   assert.match(boxes,/>LEDGERS<\/text>/)
   assert.doesNotMatch(boxes,/ART CLUB/)
   const origin=get('Dispatch copy').rows[2][1].split(' ')[0]
   assert.equal(get('Entry camera').panel[0],origin)
   assert.ok(get('Entry camera').body.includes('from the '+origin.toLowerCase()))
   const side=get('Courier’s note').body.match(/left|right/)[0]
   assert.ok(s.exhibits.find(e=>e.source==='Shuttle passenger').body.includes(side+' turn'))
   // Independently trace a rider entering from each arm of the crossing.
   const exit={North:{left:'East',right:'West'},East:{left:'South',right:'North'},
     South:{left:'West',right:'East'},West:{left:'North',right:'South'}}[origin][side]
   assert.equal(get('Market crossing').panel[directions.indexOf(exit)],correct)
   assert.equal(get('Shop permits').rows.find(([d])=>d===exit)[1],correct)
   assert.equal(new Set(get('Market crossing').panel).size,4)
 }else if(packet.name==='Dead Air'){
   const slot=Number(get('Sound desk').panel[0])-1
   assert.ok(get('Sound desk').body.includes('set '+(slot+1)))
   const backup=get('Engineer’s log').body
   assert.equal(backup.includes('first singer')?0:Number(backup.match(/\d+/)[0]),slot)
   const [aName,cName,repeat,dName]=get('Stagehand sheet').rows.map(([,n])=>n)
   assert.equal(repeat,cName)
   const [bName]=q.options.filter(n=>![aName,cName,dName].includes(n))
   const cue=s.exhibits.find(e=>e.source==='Cue runner').body
   assert.ok(cue.includes(aName+' sang immediately before '+bName))
   assert.ok(get('Changeover').body.includes(aName+' stepped down. '+bName))
   assert.ok(get('Stage manager').body.includes(cName+' went on after '+aName))
   assert.ok(get('Stage manager').body.includes(dName+' followed '+cName+' immediately'))
   const orders=permutations(q.options)
   const first=o=>o.indexOf(aName)+1===o.indexOf(bName)
   const second=o=>o.indexOf(aName)<o.indexOf(cName)&&o.indexOf(cName)+1===o.indexOf(dName)
   assert.ok(new Set(orders.filter(first).map(o=>o[slot])).size>1)
   assert.ok(new Set(orders.filter(second).map(o=>o[slot])).size>1)
   assert.deepEqual(orders.filter(first).filter(second).map(o=>o[slot]),[correct])
 }else if(packet.name==='Mirror Finish'){
   const camera=get('Race print'),visible=camera.panel,fromBay=camera.source.split(' • ')[0]
   assert.ok(get('Artist’s sketch').body.includes(visible.join(' then a ').toLowerCase()))
   assert.ok(camera.body.includes(visible.join(' then a ').toLowerCase()))
   const reverse=get('Camera log').rows.find(([key])=>key===fromBay)[1]==='Mirror'
   assert.equal(get('Banner check').body.includes('E C A R'),reverse)
   const marks=reverse?visible.slice().reverse():visible.slice()
   const record=get('Club register').rows
   assert.equal(record.find(([label])=>label===marks.join(' + '))[1],correct)
   assert.equal(get('Sewing book').rows.find(([club])=>club===correct)[1],marks.join(' + '))
   assert.notEqual(record.find(([label])=>label===marks.slice().reverse().join(' + '))[1],correct)
 }else assert.fail(packet.name)
 if(!styles.has(packet.name)){
    for(const d of s.exhibits)for(const side of ['front','back'])
      assert.doesNotMatch(paper(packet,d,side),/NaN|undefined/)
    styles.add(packet.name)
 }
 const p=beginCase();p.desk.notes='Private text';p.proved=[[a[0],b[1],c[0]]]
 assert.equal(scoreText(packet,p),`Island Task Force • Daily Mini-Case\n${date} • Rank S • 00:00\n0 hints • 0 wrong\nhttps://bhrugu1203.github.io/island-task-force/?daily=${date}`)
}
assert.equal(styles.size,7)
for(const [name,options] of positions)assert.equal(options.size,4,name)
console.log('Passed 2,538 identical historical Dailies and 1,461 independently solved dates across all 7 stories, rotation, HST and sharing.')
