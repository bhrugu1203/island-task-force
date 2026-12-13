import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {readFileSync} from 'node:fs'

const bundle=await build({
  stdin:{contents:"export * from './box/proof'; export * from './box/model'",resolveDir:process.cwd()},
  bundle:true,platform:'node',format:'esm',write:false
})
const {beginCase,submit,grade,validate,validSources,toggleThread,changePin}=
  await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].text).toString('base64'))
const stage={fields:[{options:['yes','no'],correct:0}],routes:[[[1,2],[3,4]]],misses:['evidence','answer']}
for(const set of [[1,3],[4,2],[4,1],[2,3,4],[2,1,4]]){
  assert.equal(validate(stage,[0],set),'')
  assert.equal(validate(stage,[1],set),'answer')
  assert.ok(validate(stage,[],set))
}
for(const set of [[],[1],[1,1],[1,2],[3,4],[2,4,5],[1,2,3,4]])assert.ok(validate(stage,[0],set))
const dual={...stage,routes:[[[1],[2,3],[4,5]],[[6],[7]]]}
assert.ok(validSources(dual,[1,2,5]))
assert.ok(!validSources(dual,[1,2]))
assert.ok(!validSources(dual,[1,4,7]))
assert.ok(!validSources(dual,[1,6,7]))
assert.ok(validSources(dual,[7,6]))
assert.ok(!validSources({...stage,routes:[[[1],[1],[2,3]]]},[1,2,3]))

const file={stages:[stage,stage]}
const test=beginCase()
test.answers=[1];test.attached=[1]
assert.ok(submit(file,test))
assert.equal(test.wrong,0)
test.attached=[1,3];assert.equal(submit(file,test),'answer')
assert.equal(test.wrong,1)
test.answers=[0];assert.equal(submit(file,test),'')
assert.ok(test.pending)
assert.ok(submit(file,test))
assert.deepEqual(test.proved,[[1,3]])
assert.deepEqual(test.attached,[])
assert.deepEqual(test.answers,[])
assert.equal(grade(test).letter,'A')
test.hints=[1,2]
assert.equal(grade(test).help,21)
assert.equal(grade(test).letter,'B')
test.hints=[3,3]
assert.equal(grade(test).letter,'C')
assert.equal(grade({...test,elapsed:12*60e3},true).delay,2)
assert.equal(grade({...test,elapsed:90*60e3}).delay,3)
assert.equal(grade(beginCase()).letter,'S')
const {desk}=test
for(const i of [3,4,5])changePin(desk,i)
toggleThread(desk,3,4);toggleThread(desk,4,5)
assert.equal(desk.threads.length,2)
changePin(desk,4)
assert.equal(desk.threads.length,0)
assert.deepEqual(desk.pins,[3,5])
console.log('Passed proof, guesses, seal, rating, and pin invariants.')

let sets=0,accepted=0
for(const arg of process.argv.slice(2)){
 const data=JSON.parse(readFileSync(arg,'utf8')),p=beginCase(),seen=new Set()
 for(const s of data.stages){
   for(const e of s.exhibits){assert.ok(!seen.has(e.id));seen.add(e.id)}
   const solution=s.fields.map(f=>f.correct)
   const paths=[]
   for(const groups of s.routes){
     const candidates=groups.reduce((r,g)=>r.flatMap(ids=>g.filter(id=>!ids.includes(id)).map(id=>[...ids,id])),[[]])
     for(const ids of candidates){
        assert.ok(ids.every(id=>seen.has(id)),s.hunt+' requires hidden files')
        assert.equal(validate(s,solution,ids),'',s.hunt+' '+ids)
        for(const [j,f] of s.fields.entries()){
          const wrong=solution.slice();wrong[j]=(f.correct+1)%f.options.length
          assert.ok(validate(s,wrong,ids))
        }
        paths.push({ids,allowed:new Set(groups.flat())})
     }
   }
   assert.ok(paths.length)
   // Check every pair and triple a player can attach, including papers from prior envelopes.
   // Derive expectations from the enumerated minimum proofs, independently of the validator.
   function verifySet(chosen){
     const expected=paths.some(({ids,allowed})=>ids.every(k=>chosen.includes(k))&&chosen.every(k=>allowed.has(k)))
     for(const order of [chosen,chosen.slice().reverse()]){
       assert.equal(validSources(s,order),expected,s.hunt+' '+order)
     }
     sets++
     if(expected)accepted++
   }
   const available=[...seen]
   for(let a=0;a<available.length;a++)for(let b=a+1;b<available.length;b++){
     const pair=[available[a],available[b]]
     verifySet(pair)
     for(let c=b+1;c<available.length;c++)verifySet([...pair,available[c]])
   }
   p.answers=solution;p.attached=paths[0].ids
   assert.equal(submit(data,p),'')
   assert.ok(p.pending);p.pending=false
   console.log(data.name,s.hunt,paths.length,'minimum proof combinations')
 }
 assert.equal(p.proved.length,data.stages.length)
 assert.equal(grade(p).letter,'S')
}
if(sets)console.log('Checked',sets,'distinct attachment sets in both orders,',accepted,'supported including corroboration.')
