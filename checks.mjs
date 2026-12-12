import assert from 'node:assert/strict'
import {build} from 'esbuild'
const {outputFiles:[{text}]}=await build({stdin:{contents:"export * from './interview';export * from './state';export * from './casework';export * from './sky';export * from './board';export * from './lab';export * from './fleet';export * from './field';export * from './command';export * from './season'",resolveDir:process.cwd()},bundle:true,platform:'node',format:'esm',write:false,loader:{'.css':'empty'}})
const {fresh,cross,notebook,act,light}=await import('data:text/javascript;base64,'+Buffer.from(text).toString('base64'))
for(const mode of ['warn','skip','counsel']){
 const s=fresh();s.reports=['ink','print'];s.clues=['witness','paper','case'];s.orders=['bank'];s.seals={witness:'sealed',paper:'sealed',case:'sealed'}
 const q=id=>cross(s,'nora',id,'wbank')
 q('open');q('arrest');q(mode==='skip'?'skip':'warn');q('ask')
 if(mode==='counsel'){for(let i=0;i<5;i++)q('intimidate');q('present');assert.equal(s.interviews.nora.line,'lawyer');continue}
 q('present')
 assert.equal(notebook(s,'facts').includes('I copied'),mode==='warn')
 const data=new FormData()
 for(const [k,v] of Object.entries({who:'nora',motive:'wbank',means:'statement-nora',opportunity:'witness',support1:'paper',support2:'print'}))data.set(k,v)
 act(s,'charge',data)
 assert.equal(s.filing.includes('accepts'),mode==='warn')
 s.filing='';s.seals.case='broken';act(s,'charge',data);assert.match(s.filing,/rejects/)
}
assert.deepEqual([0,120,840,1110].map(elapsed=>light({...fresh(),elapsed}).i),[2,3,0,1])
console.log('Interview, admissibility, filing, custody and lighting checks passed')
const {dispatch,travel,link,inspect,processLab}=await import('data:text/javascript;base64,'+Buffer.from(text).toString('base64'))
const run=fresh()
const action=(name,params={})=>{const fd=new FormData();for(const [k,v] of Object.entries(params))fd.set(k,v);act(run,name,fd)}
inspect('field',run)
for(const name of ['hit4','hit5','kit1','hit6','kit2','hit2','hit1','kit1','hit3','kit3','swap','swap','hit0','kit0','swap','swap','swap'])inspect(name,run)
assert.equal(run.clues.length,7)
for(const key of run.clues)action('seal-'+key)
processLab(run,'add-dump');processLab(run,'add-dna');assert.equal(run.queue.length,0)
action('reference');action('submit',{order:'phone',a:'paper',b:'wallet'})
for(const j of ['dump','print','ink','frame']){processLab(run,'add-'+j);processLab(run,'run')}
assert.equal(run.reports.length,4)
for(const order of ['bank','transit'])action('submit',{order,a:'print',b:'ink'})
action('submit',{order:'home',a:'wbank',b:'ink'})
for(const id of 'receipt dean exit deduce paper ink wbank deduce frame ink wtransit deduce'.split(' ')){if(id==='deduce')run.reason=['0','1'];link(run,id)}
assert.equal(run.solved,3)
action('charge',{who:'nora',motive:'wbank',means:'whome',opportunity:'witness',support1:'print',support2:'ink'})
assert.match(run.filing,/accepts/)
travel(run,5,0);assert.doesNotMatch(dispatch(run,5),/Investigate cargo/)
run.runs=[true,true,true];action('submit',{order:'warehouse',a:'inventory',b:'wtransit'});assert.match(dispatch(run,5),/Investigate cargo/)
run.operation=1;travel(run,7,2);assert.match(dispatch(run,7),/Confront Vale/)
assert.ok(run.elapsed<2880)
console.log('Black Sand integration passed, using simulated pursuit flags. Minutes:',run.elapsed)

const {call}=await import('data:text/javascript;base64,'+Buffer.from(text).toString('base64'))
const lost=fresh();for(const c of ['hold','air','relay'])call(lost,0,c)
assert.equal(lost.escape,'Maui')
const injury=fresh();injury.elapsed=130;injury.runs=[true,true,false]
for(const c of ['follow','air','hold']){if(!injury.injuries)call(injury,2,c)}
assert.equal(injury.injuries,1)
const free=fresh();free.clues=['witness'];cross(free,'dean','open');cross(free,'dean','arrest');assert.equal(free.interviews.dean.rights,'choice')
cross(free,'dean','free');cross(free,'dean','ask');assert.equal(free.interviews.dean.asked,true)
console.log('Escape, injury, arrest refusal and voluntary interview passed')
const wall=fresh()
for(const k of ['receipt','dean','exit','deduce'])link(wall,k)
assert.equal(wall.solved,0)
wall.reason=['3','2'];link(wall,'deduce')
assert.equal(wall.credibility,95)
for(const k of ['exit','dean','receipt'])link(wall,k)
wall.reason=['1','0'];link(wall,'deduce');assert.equal(wall.solved,1)
link(wall,'ink');assert.deepEqual(wall.thread,[])
console.log('Missing grounds, unsupported links, reverse links and missing report passed')
const {resolve,blank}=await import('data:text/javascript;base64,'+Buffer.from(text).toString('base64'))
const {default:episodes}=await import('./season.json',{with:{type:'json'}})
for(const [i,e] of episodes.entries()){
 for(const end of [0,1]){
 const p=blank()
 for(let j=0;j<20;j++)resolve(i,p,'read',j)
 for(const [who,key] of e.links)resolve(i,p,'test',who,key)
 resolve(i,p,'finish',end)
 assert.equal(p.end,Number(end===e.best))
 }
 console.log(e.title,'both endings passed')
}
