import assert from 'node:assert/strict'
import {build} from 'esbuild'
const {outputFiles:[{text}]}=await build({stdin:{contents:"export * from './interview';export * from './state';export * from './casework';export * from './sky'",resolveDir:process.cwd()},bundle:true,platform:'node',format:'esm',write:false,loader:{'.css':'empty'}})
const {fresh,cross,notebook,act,light}=await import('data:text/javascript;base64,'+Buffer.from(text).toString('base64'))
for(const mode of ['warn','skip','counsel']){
 const s=fresh();s.reports=['ink','print'];s.clues=['witness','paper','case'];s.orders=['bank'];s.seals={witness:'sealed',paper:'sealed',case:'sealed'}
 const q=id=>cross(s,'nora',id,'wbank')
 q('open');q(mode==='skip'?'skip':'warn');q('ask')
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
