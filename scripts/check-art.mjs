import {build} from 'esbuild'
import assert from 'node:assert/strict'
// Exercise every illustration, face and annotation without depending on a device's fonts.
const {outputFiles}=await build({
 stdin:{contents:"export * from './box/paper'; export * from './box/library'",resolveDir:process.cwd()},
 bundle:true,platform:'node',format:'esm',write:false
})
const {boxes,paper,session,available,defaultBox,loadSeason}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'))
globalThis.document={createElement:()=>({getContext:()=>null})}
const saves=new Map()
globalThis.localStorage={getItem:k=>saves.get(k),setItem:(k,v)=>saves.set(k,v)}
const season=loadSeason()
let pages=0
for(const [index,file] of boxes.entries()){
  assert.equal(defaultBox(season),index)
  assert.ok(available(season,index))
  if(index+1<boxes.length)assert.equal(available(season,index+1),false)
  const {progress:p,save}=session(season,file)
  for(const stage of file.stages){
    for(const e of stage.exhibits){
      for(const side of ['front','back']){
        const svg=paper(file,e,side,[[{x:1,y:12},{x:120,y:12}]])
        assert.ok(!/undefined|NaN|Infinity|<script|<image/.test(svg),file.name+' '+e.id)
        assert.ok(svg.includes('aria-label=')&&svg.includes('<polyline')&&svg.endsWith('</svg>'))
        for(const tag of ['svg','g','text']){
           assert.equal(svg.split(new RegExp('<'+tag+'[ >]')).length,svg.split('</'+tag+'>').length,e.title+' '+tag)
        }
        pages++
      }
    }
    p.proved.push(stage.routes[0].map(g=>g[0]))
  }
  p.pending=true;save()
  if(index+1<boxes.length)assert.equal(available(season,index+1),false)
  p.pending=false;save()
  assert.ok(loadSeason().cases[file.id].best)
}
const trial=session(season,boxes[0],true)
assert.equal(trial.progress.proved.length,0)
assert.equal(season.cases[boxes[0].id].best.proved.length,3)
assert.ok(available(loadSeason(),3))
console.log('Passed',pages,'two-sided render checks, sequential unlocks and isolated replay.')
