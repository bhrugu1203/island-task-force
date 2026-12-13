import {build} from 'esbuild'
import assert from 'node:assert/strict'
const {outputFiles}=await build({
 stdin:{contents:"export * from './box/tray';export * from './box/proof';export * from './box/library';export * from './box/daily'",resolveDir:process.cwd()},
 bundle:true,platform:'node',format:'esm',loader:{'.css':'empty'},write:false
})
const {boxes,beginCase,submit,unchanged,submittedFeedback,minimum,makeDaily,proofBar,proofActions,inspectButtons}=
 await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'))

let filings=0
for(const f of [...boxes,...['13','14','15','16','17','18','19'].map(n=>makeDaily('2026-12-'+n))]){
 const p=beginCase()
 for(const stage of f.stages){
   const find=k=>stage.exhibits.find(d=>d.id===k)
   const starting=p.wrong
   const solution=stage.fields.map(q=>q.correct)
   const [a,b,c]=stage.routes[0]
   p.answers=solution.slice()
   assert.ok(proofActions(stage,p).includes('disabled'))
   for(let n=0;n<minimum(stage);n++){
     p.attached=stage.routes[0].slice(0,n).map(g=>g[0])
     assert.ok(submit(f,p))
     assert.equal(p.wrong,starting)
     const markup=proofBar(stage,p,find)
     assert.equal((markup.match(/class="slot open"/g)||[]).length,minimum(stage)-n)
     assert.equal((markup.match(/class="slot filled"/g)||[]).length,n)
   }
   p.attached=[a[0],a[1],...(c?[c[0]]:[])]
   assert.ok(submit(f,p).includes('repeat'))
   assert.equal(p.wrong,starting+1)
   assert.ok(unchanged(p))
   assert.match(proofActions(stage,p),/disabled/)
   assert.match(proofBar(stage,p,find),/Swap a file/)
   const restored=JSON.parse(JSON.stringify(p))
   restored.attached.reverse()
   assert.equal(submit(f,restored),submittedFeedback(stage,p))
   assert.equal(restored.wrong,starting+1)
   assert.deepEqual(p.answers,solution)
   p.attached=[a[0],b[0],...(c?[c[0]]:[])]
   assert.ok(!unchanged(p))
   assert.equal(submittedFeedback(stage,p),'')
   p.answers[0]=(solution[0]+1)%stage.fields[0].options.length
   assert.equal(submit(f,p),stage.misses[1])
   assert.equal(p.wrong,starting+2)
   assert.match(proofActions(stage,p),/Edit answer/)
   assert.match(inspectButtons(a[0],p),/Remove /)
   if(c)assert.match(inspectButtons(a[1],p),/disabled/)
   p.answers=solution.slice()
   assert.equal(submit(f,p),'')
   assert.equal(p.rejected,undefined)
   assert.deepEqual(p.proved.at(-1),[a[0],b[0],...(c?[c[0]]:[])])
   p.pending=false
   filings++
 }
}
console.log('Passed',filings,'drafts, repeat-guess guards, duplicate facts, visible slots and corrected filings.')
