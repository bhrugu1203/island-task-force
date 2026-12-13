import {build} from 'esbuild'
import assert from 'node:assert/strict'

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
const styles=new Set()
for(let day=0;day<1461;day++){
 const date=new Date(Date.UTC(2026,0,1+day)).toISOString().slice(0,10)
 const packet=makeDaily(date)
 assert.deepEqual(packet,makeDaily(date))
 assert.equal(packet.stages.length,1)
 const s=packet.stages[0],q=s.fields[0]
 assert.equal(s.exhibits.length,10)
 assert.equal(new Set(s.exhibits.map(e=>e.id)).size,10)
 assert.equal(new Set(q.options).size,4)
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
   const shifts=get('Today’s shifts').rows
   const at=t=>shifts.filter(([start])=>mins(start)<=t).at(-1)?.[1]
   assert.equal(at(pickup+mins(pair[0][1])-mins(pair[1][1])),correct)
   assert.notEqual(at(pickup),correct)
 }else if(packet.name==='Short Stack'){
   const initial=Number(get('Departure count').rows[1][1])
   const packed=parseInt(get('Receiving bay').rows[1][1])
   const [tare,unit]=get('Supply invoice').rows.map(row=>parseInt(row[1]))
   assert.equal(initial-(packed-tare)/unit,Number(correct))
 }else{
   const [, ,[,color],[,pin]]=get('Evening order').rows
   const match=(name,val)=>get(name).rows.filter(r=>r[0]===val).map(r=>r[1])
   const r=match('Ribbon register',color),p=match('Pin register',pin)
   assert.equal(r.length,2);assert.equal(p.length,2)
   assert.deepEqual(r.filter(i=>p.includes(i)),[correct])
 }
 if(!styles.has(packet.name)){
    for(const d of s.exhibits)for(const side of ['front','back'])
      assert.doesNotMatch(paper(packet,d,side),/NaN|undefined/)
    styles.add(packet.name)
 }
 const p=beginCase();p.desk.notes='Private text';p.proved=[[a[0],b[1],c[0]]]
 assert.equal(scoreText(packet,p),`Island Task Force • Daily Mini-Case\n${date} • Rank S • 00:00\n0 hints • 0 wrong\nhttps://bhrugu1203.github.io/island-task-force/?daily=${date}`)
}
assert.equal(styles.size,3)
console.log('Passed 1,461 deterministic daily puzzles reconstructed from displayed evidence, HST boundaries, dated links and spoiler checks.')
