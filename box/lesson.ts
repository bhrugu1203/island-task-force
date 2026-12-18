import {type CaseFile} from './model'
import {type Progress} from './proof'

export const training:CaseFile={
 id:'practice',name:'Radio check',number:'TR-07',island:'Oʻahu',date:'12 FEB 2019',
 background:'A crew returned a radio to the wrong dock.',
 stages:[{
  hunt:'Where was Unit 7’s radio returned?',brief:'Match the radio tag on both slips.',partner:1,
  recap:'A patrol boat is missing a radio.',seek:'The tag number and the return pier.',
  fields:[{label:'Return location',options:['Pier 6','Pier 2'],correct:1}],
  routes:[[[1],[2]]],hints:[],
  misses:['Check both slips.','That’s the other radio. Follow K-14.'],
  reveal:'You proved it. Each answer with proof opens a new envelope.',
  link:{title:'Radio found',reason:'The tag on both slips is K-14.',tags:['Unit 7 • K-14','K-14 • Pier 2']},
  exhibits:[
   {id:1,kind:'log',source:'Honolulu Harbor',title:'Dispatch log',body:'Each crew took one radio. Match the tag when it comes back.',back:'Equipment cage, morning shift.',rows:[['Unit 6','Radio K-41'],['Unit 7','Radio K-14']],circle:1,sign:'P. Tam'},
   {id:2,kind:'receipt',source:'Harbor patrol',title:'Return slip',body:'Both radios were dropped off before noon.',back:'Checked by the duty officer.',rows:[['K-14','Pier 2'],['K-41','Pier 6']],sign:'L. Perez'}
  ]
 }]
}

// No timeouts. Each line stays for the action it explains.
export function lessonStep(page:string,proof=false){
 if(page==='attach'||proof)return '3/3 · Attach proof'
 if(page==='answer')return '2/3 · Pick'
 return '1/3 · Look'
}
export function lessonLine(page:string,p:Progress,id:number,proof=false){
 if(page==='answer')return p.answers.length?'Now show me the two slips that prove it.':'Tap the pier that took Unit 7’s radio.'
 if(page==='attach')return ['Tap the checkboxes on both slips.','Good. Check the other slip too.','Both attached. Submit your proof.'][p.attached.length]
 if(proof)return p.attached.includes(id)?'It’s attached. Head back to Proof.':'You can also attach a file from here.'
 if(page==='read')return p.desk.seen.length===2?'Where did K-14 end up? Pick your answer.':
    id===1?'Unit 7 took K-14. Find that tag on the return slip.':'Check which radio Unit 7 took in the log.'
 if(p.desk.seen.length===2)return 'Both files open. Ready to pick a pier?'
 if(p.desk.seen.length===1)return 'Read the other slip and match the tag.'
 return 'I’m Koa. Let’s practice. Find Unit 7’s radio tag.'
}
