import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
 const page=await b.newPage({viewport:{width:390,height:844}})
 await page.goto(process.env.GAME_URL||'http://localhost:5173')
 const tap=async name=>{
  await page.getByRole('button',{name}).click({timeout:4000})
  const text=await page.locator('main').innerText()
  assert.ok((text.match(/[\p{L}\p{N}]+/gu)||[]).length<=25,text)
 }
 for(const action of [/start season/i,/skip/i,/camera b9/i,/interview/i,/ask iris/i,/hotel dispatch/i,/carbon/i,/search/i,/loading bay/i,/connect/i,/^iris$/i,/loading bay/i,/^link/i,/connect/i,/^iris$/i,/carbon/i,/^link/i,/honolulu/i,/certified/i,/connect/i,/^iris$/i,/certified/i,/^link/i,/review/i,/ticket issued/i,/route instruction/i,/iris shaw/i,/^refer/i,/preserve/i,/skip/i])await tap(action)
 assert.match(await page.locator('main').innerText(),/Trade Winds/)
 await page.reload();await tap(/continue/i)
 assert.match(await page.locator('main').innerText(),/Trade Winds/)
}finally{await b.close()}
