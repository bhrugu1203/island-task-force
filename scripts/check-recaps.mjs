import {build} from 'esbuild'
import assert from 'node:assert/strict'

globalThis.localStorage={getItem:()=>null}
const {outputFiles}=await build({
 stdin:{contents:"export * from './box/envelopes'; export * from './box/daily'; export * from './box/proof';export * from './box/library';export * from './box/model'",resolveDir:process.cwd()},
 bundle:true,platform:'node',format:'esm',loader:{'.css':'empty'},write:false
})
const {caseSlip,caseSummary,resultView,boxes,beginCase,esc,makeDaily}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'))
let checked=0
for(const file of [...boxes,...['01','02','03'].map(n=>makeDaily('2026-12-'+n))]){
  const p=beginCase()
  for(const [i,stage] of file.stages.entries()){
    const before=JSON.stringify(p)
    const slip=caseSlip(file,stage)
    const summary=caseSummary(file,p)
    assert.equal(before,JSON.stringify(p))
    assert.ok((stage.recap+' '+stage.seek).split(/\s+/).length<=25)
    assert.ok(slip.includes(esc(stage.recap))&&slip.includes(esc(stage.seek)))
    assert.ok(summary.includes(esc(file.background))&&summary.includes(esc(stage.seek)))
    assert.equal((summary.match(/<li>/g)||[]).length,i)
    for(const [j,record] of file.stages.entries()){
      assert.equal(summary.includes(esc(record.reveal)),j<i)
      assert.ok(!summary.includes(esc(record.hints[2])))
    }
    assert.doesNotMatch(slip+summary,/<button|<input|<select/)
    p.proved.push(stage.routes[0].map(g=>g[0]))
    checked++
  }
  const report=resultView(file,p,'')
  assert.ok(file.stages.every(s=>report.includes(esc(s.reveal))))
  for(const id of p.proved.flat())assert.ok(report.includes('href="#file-'+id+'"'))
}
console.log('Passed',checked,'spoiler-safe packet briefs, free recaps and cited closing reports.')
