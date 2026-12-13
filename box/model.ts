export type Exhibit = {
  id: number
  kind: string
  title: string
  source: string
  body: string
  back: string
  image?: string
  panel?: string[]
  alt?: string
  circle?: number
  portrait?: number
  rows?: string[][]
  sign?: string
  stamp?: string
  caption?: string
}
export type Question = { label:string, options:string[], correct:number }
export type Stage = {
  recap: string
  seek: string
  hunt: string
  brief: string
  fields: Question[]
  // A route consists of two or three independent facts. Each fact can have multiple sources.
  routes: number[][][]
  hints: string[]
  misses: string[]
  reveal: string
  link: {title:string, reason:string, tags:string[]}
  partner: number
  exhibits: Exhibit[]
}
export type CaseFile = {
  id: string
  name: string
  island: string
  background: string
  subject?:{name:string,location:string,inquiry:string,print:string}
  date: string
  number: string
  stages: Stage[]
  teaser?: string
  finale?: string
  accused?: number
}
export type Side = 'front' | 'back'
export type Point = {x:number, y:number}
export type Stroke = Point[]
// Optional so players can return to a pre-bookmark season without a migration.
export type Bookmark={
  stage:number
  view:'desk'|'read'|'answer'|'attach'
  file?:number
  back?:boolean
  proof?:boolean
  offset?:number
}
export type Desk = {
  place?: Bookmark
  seen: number[]
  turned: number[]
  pins: number[]
  threads: number[][]
  highlights: Record<string,Stroke[]>
  compare: number[]
  notes: string
  scroll: number
}
export function emptyDesk(): Desk {
  return {seen:[], turned:[], pins:[], threads:[], highlights:{}, compare:[], notes:'',scroll:0}
}
export function changePin(d:Desk,n:number) {
  if (!d.pins.includes(n)) { d.pins.push(n); return }
  d.pins=d.pins.filter(k=>k!==n)
  d.threads=d.threads.filter(pair=>!pair.includes(n))
}
export function toggleThread(d:Desk,a:number,b:number) {
  if(a===b||![a,b].every(n=>d.pins.includes(n)))return
  const index=d.threads.findIndex(pair=>pair.includes(a)&&pair.includes(b))
  if(index<0)d.threads.push([a,b])
  else d.threads.splice(index,1)
  return index<0
}
export const num=(n:number)=>String(n).padStart(2,'0')
export const esc=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export function read<T>(key:string,initial:T):T {
  try {
    const data=localStorage.getItem(key)
    return data?JSON.parse(data):initial
  } catch { return initial }
}
export function write(key:string,value:unknown){
  try {localStorage.setItem(key,JSON.stringify(value));return true}
  catch {return false}
}
