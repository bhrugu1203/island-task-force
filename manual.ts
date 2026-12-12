import './manual.css'
const tips:Record<string,string>={
 scene:'The records desk can request signed copies. You can also visit the beach for physical evidence. Start with the dispatcher’s records.',
 connect:'Read the finding above the two lists. Select a person and a record that directly supports the finding. You can tap their cards below.',
 submit:'Verify the sources requested in Lab. Review what each record establishes before naming the subject.',
 overview:'Read the open lead and follow the underlined tab. Scene holds records and the optional beach search. The clock advances when you act.',
 field:'Sweep the lens across the sand. Tap a glint, then switch tools if needed. Tap the officer name to rotate leads.',
 'book-custody':'Sign a tag for each find before lab transfer. An unsigned transfer can weaken a filing.',
 lab:'Choose the limits of each supporting source. The physical lab below runs separate tests for signed items.',
 'book-warrants':'Choose the record you need and two different grounds connecting it to this case. Read the judge’s response.',
 talk:'Start voluntary or establish grounds for arrest. In custody, record Miranda and a waiver before questioning. Ask before challenging a claim.',
 'book-facts':'Save a theory in your own words. Read the source entries before you decide what they mean.',
 'book-timeline':'Select a claim, then its stated time. Compare a separate record and flag a conflict. Check the clock source.',
 wall:'Join three cards by dragging or tapping. For each string, select what the documents actually establish.',
 command:'Three calls, no reflex timer. Read the conditions and balance keeping contact against civilian exposure.',
 people:'Start with a voluntary account. Check each claim against another source. Follow-up interviews are below the witness cards.'
}
const key='itf.manual.1'
function seen(){try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}}
function write(v:object){try{localStorage.setItem(key,JSON.stringify(v))}catch{}}
export function manual(){
 return `<h3>Field manual</h3><div class="reference"><div><strong>Controls</strong><p>Click or tap to select. Tab and Enter activate buttons. Sweep the lens with the pointer. Drag strings and claims, or tap each endpoint. Decisions spend game minutes. Save & exit returns to the title.</p></div>
 <div><strong>Case language</strong><p>Probable cause · facts supporting a reasonable belief. Custodial · under arrest or equivalent restraint. Miranda · rights warning before custodial questioning. Chain of custody · documented handling. Corroboration · independent support.</p></div></div>
 <button data-id="guide-reset">Replay partner tips</button>${Object.entries(tips).map(([k,t])=>`<details><summary>${k.replace('book-','').toUpperCase()}</summary>${t}</details>`).join('')}`
}
export function coach(screen:string,ui:HTMLElement){
 const k=screen.startsWith('talk-')?'talk':screen,known=seen()
 if(!tips[k]||known.all||known[k])return
 const el=document.createElement('div');el.className='coach'
 el.innerHTML=`<b>KOA / FIELD TIP</b> ${tips[k]}<div><button>Got it</button><button>Skip tips</button></div>`
 el.onclick=e=>{const b=(e.target as Element).closest('button');if(!b)return;e.stopPropagation();write({...known,[b===el.querySelector('button')?k:'all']:true});el.remove()}
 ui.prepend(el)
}
export function resetTips(){write({})}
