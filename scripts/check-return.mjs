import {build} from 'esbuild'
import assert from 'node:assert/strict'

const {outputFiles}=await build({
 stdin:{contents:"export * from './box/place';export * from './box/find';export * from './box/paper';export * from './box/library';export * from './box/proof';export * from './box/daily'",resolveDir:process.cwd()},
 bundle:true,platform:'node',format:'esm',write:false
})
const {boxes,restore,matches,markSearch,printLabels,paper,nextInPacket,beginCase,unfinished,session,loadSeason,makeDaily}=
 await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'))
const storage=new Map()
globalThis.localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}

const old=beginCase()
old.proved=[[1,2]]
old.answers=[2,1]
old.attached=[5,14]
const season={cases:{black:{run:old}}}
assert.equal(unfinished(season),0)
assert.equal(restore(boxes[0],old).view,'attach')
assert.equal(restore(boxes[0],{...old,answers:[2]}).view,'answer')
assert.equal(restore(boxes[0],{...old,answers:[]}).view,'desk')
const a=session(season,boxes[0])
assert.equal(restore(boxes[0],loadSeason().cases.black.run).view,'attach')
const mark={stage:1,view:'read',file:14,back:true,proof:true,offset:370}
a.progress.desk.place=mark
a.save()
assert.deepEqual(restore(boxes[0],loadSeason().cases.black.run),mark)
for(const bad of [{...mark,file:31},{...mark,file:-1},{...mark,stage:2}]){
 const copy=structuredClone(old)
 copy.desk.place=bad
 assert.equal(restore(boxes[0],copy).view,'desk')
}
assert.equal(restore(boxes[0],{...old,pending:true}).view,'desk')
a.progress.proved.push([5,14,16],[27,30,34])
a.save()
assert.equal(unfinished(loadSeason()),undefined)
const winds=session(loadSeason(),boxes[1])
assert.equal(unfinished(loadSeason()),1)
const replay=session(loadSeason(),boxes[0],true)
winds.save()
assert.equal(unfinished(loadSeason()),0)
assert.ok(loadSeason().cases.black.best)
replay.progress.proved=structuredClone(a.progress.proved)
replay.save()
assert.equal(unfinished(loadSeason()),1)

// A bookmark is local navigation. An actual change to a theory is protected.
const b=session(loadSeason(),boxes[1])
b.progress.desk.place={stage:0,view:'answer'}
assert.equal(b.save(),true)
winds.progress.answers=[0]
assert.equal(winds.save(),true)
assert.equal(b.save(),'changed')

const first=boxes[0].stages[1].exhibits[0]
for(const term of ['haleiwa','Haleʻiwa','S4 6J','#5','#05','ticket','05:08'])assert.ok(matches(first,term),term)
assert.equal(matches({...first,back:'notyet'},'notyet'),false)
assert.equal(matches(first,'#15'),false)

const all=(box,id)=>boxes[box].stages.flatMap(s=>s.exhibits).find(e=>e.id===id)
const map=all(1,3)
for(const term of ['service court','kitchen','beach path','GARDEN k27'])assert.ok(matches(map,term),term)
assert.ok(!matches(map,'private-text'))
assert.ok(matches(all(0,2),'0712'))
assert.ok(matches(all(2,16),'I211'))
assert.ok(matches(all(3,25),'82400 m4'))
assert.ok(matches(all(3,35),'MOLOKAI'))
assert.equal(matches(all(0,25),'violet'),false) // reverse only
assert.equal(matches(all(0,1),'B9'),false)
assert.equal(matches(map,'stroke'),false)
assert.equal(matches(map,'hotelMap'),false)
globalThis.document={createElement:()=>({getContext:()=>null})}
const lettering='<text class="head">Haleʻiwa &amp; M-4 at 07:12</text>'
assert.equal(markSearch(lettering,'#04'),lettering)
assert.equal(markSearch(lettering,'  '),lettering)
assert.equal(markSearch(lettering,'Haleiwa M4 0712'),
   '<text class="head"><tspan class="found">Haleʻiwa</tspan> &amp; <tspan class="found">M-4</tspan> at <tspan class="found">07:12</tspan></text>')
assert.equal(markSearch(lettering,'<unsafe>'),lettering)
const drive=paper(boxes[1],map,'front')
assert.ok(drive.includes('KITCHEN')&&drive.match(/aria-label="[^"]*BEACH PATH/))
assert.equal(markSearch(drive,'service court').replace(/<tspan class="found">|<\/tspan>/g,''),drive)
assert.ok(markSearch(drive,'court').includes('<tspan class="found">COURT</tspan>'))
const week=Array.from({length:7},(_,i)=>makeDaily('2026-12-'+(i+13)))
let count=0
for(const file of [...boxes,...week])for(const stage of file.stages)for(const d of stage.exhibits){
  for(const label of printLabels(d)){
    if(!/[\p{Letter}\d]/u.test(label))continue
    assert.ok(matches(d,label),d.title+' '+label)
    count++
  }
}
assert.ok(count>100)
console.log('Passed',count,'illustration labels and transient search marks on front faces.')
for(const file of [...boxes,makeDaily('2026-12-12')]){
 const p=beginCase()
 for(const [i,stage] of file.stages.entries()){
   const ids=stage.exhibits.map(e=>e.id)
   for(const [index,id] of ids.entries()){
     const mark={stage:i,view:'read',file:id,proof:false}
     p.desk.place=mark
     assert.deepEqual(restore(file,p),mark)
     assert.equal(nextInPacket(stage,id,ids.slice(0,index+1))?.id,ids[index+1])
     assert.equal(nextInPacket(stage,id,ids),undefined)
     assert.equal(nextInPacket(stage,id,[id]).id,ids[(index+1)%ids.length])
   }
   p.proved.push(stage.routes[0].map(g=>g[0]))
 }
}
console.log('Passed old drafts, packet boundaries, two-sided resume, active replay, cross-tab saves, and front-only search.')
