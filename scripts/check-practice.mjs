import {build} from 'esbuild'
import assert from 'node:assert/strict'
const {outputFiles}=await build({
 stdin:{contents:"export * from './box/lesson';export * from './box/proof';export * from './box/dispatch';export * from './box/library'",resolveDir:process.cwd()},
 bundle:true,platform:'node',format:'esm',loader:{'.css':'empty'},write:false
})
globalThis.localStorage={getItem:()=>null,setItem:()=>{throw Error('Practice must never save')}}
const {beginCase,submit,training,lessonLine,lessonStep,boxes,dispatchFile,grade}=
 await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'))
const p=beginCase(),season=beginCase()
assert.match(dispatchFile(boxes[0]),/You’re the detective/)
assert.doesNotMatch(dispatchFile(boxes[0]),/06:58|07:12|Dean|Iris/)
assert.match(lessonLine('desk',p,0),/Koa/)
for(const order of [[1,2],[2,1]]){
 p.desk.seen=[order[0]]
 assert.match(lessonLine('read',p,order[0]),order[0]===1?/return slip/:/log/)
 p.desk.seen.push(order[1])
 assert.match(lessonLine('read',p,order[1]),/Pick your answer/)
}
assert.match(lessonStep('read',true),/3\/3/)
p.answers=[0]
p.attached=[1]
assert.match(submit(training,p),/at least two/)
p.attached=[2,1]
assert.match(submit(training,p),/K-14/)
p.answers=[1]
assert.equal(submit(training,p),'')
assert.deepEqual(p.proved,[[2,1]])
assert.equal(grade(season).points,100)
assert(!season.proved.length&&!season.hints.length)
console.log('Passed first dispatch, both practice reading orders and wrong-answer recovery.')
