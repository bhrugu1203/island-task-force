import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1280,height:720}})
p.setDefaultTimeout(4000)
p.on('pageerror',console.error);p.on('console',m=>console.log(m.text()))
await p.goto('http://localhost:5173')
const click=id=>p.click('[data-id="'+id+'"]')
await p.waitForSelector('section')
const snap=async name=>{await p.waitForTimeout(800);await p.screenshot({path:name+'.jpg',quality:90})}
await snap('Island')
await click('fx');await click('fx');await click('files');await click('preview');await click('slots')
for(let i=1;i<=3;i++){await click('s'+i);if(i===1)await snap('Briefing');await click('exit');await click('slots')}
await p.reload();await click('slots')
assert.equal(await p.getByText(/Resume/).count(),3)
await click('s2');await p.getByText(/SAVE 02/).waitFor()
console.log('PASS')
}finally{await b.close()}
