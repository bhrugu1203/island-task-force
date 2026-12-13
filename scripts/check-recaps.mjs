import {build} from 'esbuild'
import assert from 'node:assert/strict'

globalThis.localStorage={getItem:()=>null}
globalThis.document={createElement:()=>({getContext:()=>null})}
const {outputFiles}=await build({
 stdin:{contents:"export * from './box/connections';export * from './box/envelopes'; export * from './box/daily'; export * from './box/proof';export * from './box/library';export * from './box/model'",resolveDir:process.cwd()},
 bundle:true,platform:'node',format:'esm',loader:{'.css':'empty'},write:false
})
const {caseSlip,caseSummary,resultView,boxes,beginCase,esc,makeDaily,connections,credits,validSources,reveal}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'))
let checked=0,chains=0
for(const file of [...boxes,...['13','14','15','16','17','18','19'].map(n=>makeDaily('2026-12-'+n))]){
  const p=beginCase()
  for(const [i,stage] of file.stages.entries()){
    const before=JSON.stringify(p)
    const slip=caseSlip(file,stage)
    const summary=caseSummary(file,p)
    assert.equal(before,JSON.stringify(p))
    assert.ok((stage.recap+' '+stage.seek).split(/\s+/).length<=25)
    assert.ok(slip.includes(esc(stage.recap))&&slip.includes(esc(stage.seek)))
    assert.ok(summary.includes(esc(file.background))&&summary.includes(esc(stage.seek)))
    assert.ok(slip.includes('href="#recap"')&&slip.includes('data-action="recap"'))
    if(file.subject){
      for(const value of [file.subject.name,file.subject.location,file.subject.inquiry,file.date,file.number])assert.ok(summary.includes(esc(value)))
      assert.ok(slip.includes('contact-print'))
    }else assert.ok(slip.includes(file.date))
    if(i)assert.ok(summary.includes(esc(stage.recap)))
    assert.equal((summary.match(/<li>/g)||[]).length,i)
    for(const [j,record] of file.stages.entries()){
      assert.equal(summary.includes(esc(record.reveal)),j<i)
      assert.ok(!summary.includes(esc(record.hints[2])))
      assert.equal(summary.includes(esc(record.link.reason)),j<i)
      if(j>=i)assert.equal(summary.includes(esc(record.link.title)),false)
    }
    assert.doesNotMatch(slip+summary,/<button|<input|<select/)
    assert.equal((summary.match(/data-action="source:/g)||[]).length,p.proved.flat().length)
    const groups=stage.routes[0]
    const all=groups.flat()
    for(let x=0;x<all.length;x++)for(let y=x+1;y<all.length;y++){
      const pair=[all[x],all[y]]
      for(const proof of [pair,...all.slice(y+1).map(id=>[...pair,id])]){
        if(!validSources(stage,proof))continue
        const shuffled=[...proof].reverse()
        const trial={...p,proved:[...p.proved,shuffled],pending:true}
        const seal=reveal(file,trial)
        assert.equal((seal.match(/class="proof-print"/g)||[]).length,proof.length)
        assert.match(seal,/data-action="openSeal"/)
        assert.doesNotMatch(seal,/data-action="source:/)
        const markup=connections(file,trial,i,true)
        const ordered=credits(stage,shuffled)
        assert.deepEqual(shuffled,[...proof].reverse())
        assert.deepEqual(ordered.map(c=>c.id).sort((a,b)=>a-b),[...proof].sort((a,b)=>a-b))
        for(const {id,index,tag} of ordered){
          assert.ok(groups[index].includes(id))
          assert.ok(seal.includes(esc(tag)))
          assert.ok(markup.includes('data-action="source:'+id+'"'))
        }
        for(const group of groups)assert.ok(ordered.some(item=>group.includes(item.id)))
        assert.equal((markup.match(/data-action="source:/g)||[]).length,proof.length)
        assert.ok(!markup.includes('undefined'))
        chains++
      }
    }
    p.proved.push(stage.routes[0].map(g=>g[0]))
    checked++
  }
  const report=resultView(file,p,'')
  assert.ok(file.stages.every(s=>report.includes(esc(s.reveal))))
  assert.ok(!report.includes('−0')&&report.includes('100 / 100'))
  const marked=resultView(file,{...p,hints:[1],wrong:1},'')
  assert.ok(marked.includes('91 / 100')&&marked.includes('Hints −5')&&marked.includes('Guesses −4'))
  assert.ok(!marked.includes('Time −')&&!marked.includes('1 hints'))
  for(const id of p.proved.flat())assert.ok(report.includes('href="#file-'+id+'"'))
}
console.log('Passed',checked,'spoiler-safe packet briefs and',chains,'visual chains with exact citations and no reveal in advance.')
