import {esc,num,type Exhibit} from './model'
import {plan} from './plates'

// Only the lettering in our own drawn plates. Never index XML tags or attributes.
const textNodes=/<text\b[^>]*>([^<]*)<\/text>/g
const decode=(s:string)=>s.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&amp;','&')
const labels=new WeakMap<Exhibit,string[]>()
export function printLabels(e:Exhibit){
  if(!['photo','chart','map','press'].includes(e.kind))return []
  let words=labels.get(e)
  if(!words){
    words=Array.from(plan(e).matchAll(textNodes),m=>decode(m[1]))
    labels.set(e,words)
  }
  return words
}

// Keep printed characters intact in the reader, including Hawaiian diacritics.
const fold=(value:string)=>value.normalize('NFD').replace(/[\p{Mark}ʻ’',:‐‑–—-]/gu,'').toLowerCase()
const terms=(query:string)=>fold(query.trim()).split(/\s+/).filter(Boolean)
const fronts=new WeakMap<Exhibit,string>()
export function matches(e:Exhibit,query:string){
  if(!query.trim())return true
  if(/^#\d+$/.test(query.trim()))return +query.trim().slice(1)===e.id
  const words=terms(query)
  if(!words.length)return false
  let print=fronts.get(e)
  if(!print){
    print=fold([num(e.id),e.title,e.source,e.body,e.caption,e.sign,e.stamp,...e.rows?.flat()??[],...printLabels(e)].filter(Boolean).join(' '))
    fronts.set(e,print)
  }
  return words.every(word=>print.includes(word))
}

// Mark only the searched print. Single letters and exact file-number lookups stay quiet.
// Escape the original lettering. Never interpolate player input in SVG.
export function markSearch(svg:string,query:string){
  if(!query.trim()||/^#\d+$/.test(query.trim()))return svg
  const words=terms(query).filter(s=>s.length>=2)
  if(!words.length)return svg
  return svg.replace(textNodes,(node,encoded:string)=>{
    const raw=decode(encoded),normal=fold(raw)
    if(!words.some(w=>normal.includes(w)))return node
    const chars=Array.from(raw),indices:number[]=[],lit=new Set<number>()
    for(const [i,ch] of chars.entries())indices.push(...Array(fold(ch).length).fill(i))
    for(const word of words){
      let start=normal.indexOf(word)
      while(start>=0){
        for(let i=indices[start];i<=indices[start+word.length-1];i++)lit.add(i)
        start=normal.indexOf(word,start+word.length)
      }
    }
    const content=chars.map((ch,i)=>(lit.has(i)&&!lit.has(i-1)?'<tspan class="found">':'')+esc(ch)+
      (lit.has(i)&&!lit.has(i+1)?'</tspan>':'')).join('')
    return node.slice(0,node.indexOf('>')+1)+content+'</text>'
  })
}
