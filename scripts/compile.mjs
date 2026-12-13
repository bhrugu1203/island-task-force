import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'

// REDESIGN.md is the editable master. Never ship the manuscript as a page.
const source=readFileSync('REDESIGN.md','utf8')
const verify=process.argv.includes('--check')
const known=new Set()
if(!verify)mkdirSync('box/cases',{recursive:true})
for(const [,block] of source.matchAll(/^```case\n([\s\S]+?)^```/gm)){
 let file,stage,count=0,longest=0
 const stages=[]
 for(const row of block.trim().split('\n')){
   if(!row.trim())continue
   const [label,...cells]=row.split('|').map(cell=>cell.trim())
   if(label==='BOX'){
     const [id,name,island,date,number,portrait]=cells
     assert.ok(!file&&!known.has(id)&&/^[a-z]+$/.test(id))
     known.add(id)
     file={id,name,island,date,number,accused:+portrait,stages}
   }else if(label==='SUBJECT'){
     const [name,location,inquiry,print]=cells
     assert.ok(file&&!stages.length&&name&&location&&inquiry&&['adrian','june','cargo','archive'].includes(print))
     file.subject={name,location,inquiry,print}
   }else if(label==='CASE'){
     assert.ok(file&&!stages.length&&cells.length===1&&cells[0].split(/\s+/).length<=65)
     file.background=cells[0]
   }else if(label==='HUNT'){
     const [index,hunt,brief]=cells
     assert.ok(+index>=0&&+index<=3&&hunt.split(/\s+/).length<15)
     stage={partner:+index,hunt,brief,fields:[],routes:[],exhibits:[]}
     stages.push(stage)
   }else if(label==='RECAP'){
     assert.ok(stage&&cells.length===2&&cells.join(' ').split(/\s+/).length<=25,row)
     ;[stage.recap,stage.seek]=cells
   }else if(label==='PICK'){
     const [label,...options]=cells,correct=options.findIndex(s=>s.startsWith('*'))
     assert.equal(options.filter(t=>t.startsWith('*')).length,1)
     options[correct]=options[correct].slice(1)
     assert.equal(new Set(options).size,options.length)
     stage.fields.push({label,options,correct})
   }else if(label==='PROOF'){
     stage.routes.push(cells.map(s=>s.split(',').map(Number)))
   }else if(label==='HINT')stage.hints=cells
   else if(label==='MISS')stage.misses=cells
   else if(label==='OPEN')stage.reveal=cells[0]
   else if(label==='LINK'){
     const [title,reason,...tags]=cells
     assert.ok(title.length<=26&&reason.split(/\s+/).length<=22&&tags.every(t=>t.length>0&&t.length<=16),row)
     stage.link={title,reason,tags}
   }
   else if(label==='FINAL')file.finale=cells[0]
   else if(label==='NEXT')file.teaser=cells[0]
   else {
     assert.ok(/^\d\d$/.test(label),label)
     const [kind,title,source,body,back,attrs]=cells
     const d={id:+label,kind,title,source,body,back}
     assert.equal(d.id,++count)
     assert.ok([4,5,6].includes(cells.length)&&title&&body&&source&&back,'Check '+row)
     for(const pair of (attrs||'').split('~').filter(Boolean)){
       const [key,value]=pair.split('=')
       assert.ok(value&&['portrait','image','alt','sign','stamp','rows','caption','circle'].includes(key),pair)
       if(key==='rows'){
         d.rows=value.split(' / ').map(s=>s.split('>'))
         assert.ok(d.rows.length<=6&&d.rows.every(r=>r.length===2&&r.every(Boolean)),label)
       }else d[key]=['portrait','circle'].includes(key)?Number(value):value
     }
     if(['map','press','chart','photo'].includes(kind))assert.ok(d.image,title)
     if(kind==='interview')assert.ok(d.portrait>=4,title)
     if(['log','ticket','receipt'].includes(kind))assert.ok(d.rows,title)
     if(d.circle!==undefined)assert.ok(d.rows?.[d.circle],title)
     const words=[title,source,body,back,d.sign,d.stamp,d.caption,...d.rows?.flat()??[]].filter(Boolean).join(' ').split(/\s+/).length
     longest=Math.max(longest,words)
     assert.ok(words<=80,'Too long: '+title+' ('+words+')')
     stage.exhibits.push(d)
   }
 }
 const all=stages.flatMap(s=>s.exhibits)
 const bios=all.filter(e=>e.kind==='interview')
 assert.ok(bios.length>=4&&bios.length<=6)
 assert.ok(bios.some(b=>b.portrait===file.accused))
 assert.ok(file.subject&&file.background&&file.teaser&&file.finale&&stages.length===3&&count>=30&&count<=40)
 for(const s of stages){
    assert.ok(s.recap&&s.seek&&s.fields.length&&s.routes.length&&s.reveal&&s.hints.length===3&&s.misses.length===2)
    for(const r of s.routes){
      assert.ok([2,3].includes(r.length))
      assert.equal(s.link.tags.length,r.length,s.hunt)
      for(const sources of r)assert.ok(new Set(sources).size>=2,'Needs a second source in '+s.hunt)
    }
 }
 const path='box/cases/'+file.id+'.json'
 const data=JSON.stringify(file,null,2)+'\n'
 if(verify)assert.equal(data===readFileSync(path,'utf8'),true,'Regenerate '+path)
 else writeFileSync(path,data)
 console.log(file.name,'•',stages.map(s=>s.exhibits.length).join(' + '),'=',count,'files •',longest,'words max incl. back')
}
assert.ok(known.size,'No author sheets found')
