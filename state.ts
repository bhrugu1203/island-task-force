import {z} from 'zod'
import raw from './cases.json'
const label=z.string().trim().min(1)
const count=z.int().nonnegative()
const episode=z.strictObject({id:z.string().regex(/^[a-z0-9-]+$/),episode:count.positive(),title:label,location:label,start:count.max(1439),deadline:count.positive(),brief:label,objective:label})
export const cases=z.array(episode).nonempty().refine(xs=>['id','episode'].every(k=>new Set(xs.map(x=>x[k as 'id'|'episode'])).size===xs.length),'Duplicate case').parse(raw)
const schema=z.object({injuries:count.default(0),escape:z.string().default(''),after:z.string().default(''),command:z.object({turn:count,contact:count,risk:count,call:z.string(),report:z.string(),used:z.array(label)}).default({turn:0,contact:3,risk:1,call:'',report:'',used:[]}),out:z.boolean().default(false),runs:z.array(z.boolean()).length(3).default([false,false,false]),review:z.boolean().default(false),reason:z.array(z.string()).default(["",""]),solved:count.default(0),thread:z.array(label).default([]),base:count.max(7).default(0),operation:count.default(0),interviews:z.record(label,z.object({stress:count,honesty:count,rights:label,line:label,asked:z.boolean(),caught:z.boolean()})).default({}),history:z.array(label).default([]),seals:z.record(label,label).default({}),orders:z.array(label).default([]),conflicts:z.array(label).default([]),claims:z.record(label,count).default({}),grid:z.record(label,z.array(z.string())).default({}),focus:label.default('nora'),notice:z.string().default(''),theory:z.string().default(''),filing:z.string().default(''),ref:z.boolean().default(false),route:z.boolean().default(false),pen:count.default(0),marks:z.array(z.object({x:z.number(),y:z.number(),kind:count})).default([]),queue:z.array(label).default([]),reports:z.array(label).default([]),agent:count.max(3).default(0),version:z.literal(1),id:label.refine(id=>cases.some(c=>c.id===id)),elapsed:count,clues:z.array(label),credibility:count.max(100),scene:z.enum(['brief','hq'])})
export type State=z.infer<typeof schema>
export const fresh=():State=>schema.parse({queue:[],reports:[],agent:0,version:1,id:cases[0].id,elapsed:0,clues:[],credibility:100,scene:'brief'})
const key=(i:number)=>'itf.v1.'+z.int().min(1).max(3).parse(i)
export function read(i:number){
 try{const s=localStorage.getItem(key(i));return s===null?null:schema.parse(JSON.parse(s))}
 catch{return 'unavailable' as const}
}
export function save(i:number,s:State){localStorage.setItem(key(i),JSON.stringify(schema.parse(s)))}
