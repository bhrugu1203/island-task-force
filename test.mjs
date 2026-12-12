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
await click('begin');await click('difficulty:1')
await p.getByText('Skip ▸').click()
await click('scene');await click('record:0');await click('exit')
await p.reload();await click('begin')
assert.match(await p.innerText('main'),/1 records?/)
console.log('Season save resumed')
}finally{await b.close()}
