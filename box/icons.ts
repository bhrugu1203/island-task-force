import {esc} from './model'
const paths:Record<string,string>={
  back:'M10 5l-7 7 7 7M4 12h17',
  next:'M14 5l7 7-7 7M20 12H3',
  prev:'M15 5l-7 7 7 7',
  right:'M9 5l7 7-7 7',
  close:'M5 5l14 14M19 5L5 19',
  plus:'M4 12h16M12 4v16',
  minus:'M4 12h16',
  reset:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  desk:'M3 5h8l3 3h7v11H3zM4 10h16',
  board:'M3 4h18v16H3zM6 7h4v5H6zM14 12h4v5h-4zM10 9l4 5',
  notes:'M5 3h15v18H5zM9 3v18M3 7h3M3 12h3M3 17h3M12 7h5M12 11h4',
  compare:'M2 5h8v14H2zM14 5h8v14h-8z',
  pin:'M8 3h8l-1 8 3 3v1H6v-1l3-3zM12 15v7M6 3h12',
  search:'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
  flip:'M7 3h10v7M17 16v5H7v-6M8 9Q2 9 2 12q0 3 10 3t10-3q0-2-2-2M6 6l3 3-3 3',
  highlight:'M4 15L17 2l5 5L9 20zM5 16l-3 5 6-2M8 11l5 5M12 22h10',
  undo:'M8 5L3 10l5 5M4 10h10q7 0 7 6t-7 5',
  thread:'M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM21 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM9 6h6q5 0 5 3t-5 3H9q-5 0-5 3t5 3h6',
  check:'M3 12l6 6L21 5',
  index:'M9 6h12M9 12h12M9 18h12M3 6h2M3 12h2M3 18h2',
  hint:'M8 18h8m-7 3h6M8 15q0-2-2-4a7 7 0 1 1 12 0q-2 2-2 4Z',
  envelope:'M2 5h20v14H2zM2 6l10 8L22 6M3 18l6-6M21 18l-6-6',
  attach:'M8 13l8-8c4-4 10 1 5 6l-9 9c-6 6-14-2-8-8L14 2M8 13c-3 3 0 6 3 3l7-7',
  sound:'M3 8h4l5-5v18l-5-5H3ZM15 8q5 4 0 8M18 5q8 7 0 14',
  mute:'M3 8h4l5-5v18l-5-5H3ZM16 9l6 6m0-6-6 6',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  copy:'M8 8h13v13H8zM5 16H3V3h13v2',
  more:'M5 12h1m5 0h1m5 0h1',
  play:'M6 3l14 9-14 9z',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v7l4 2'
}
export const icon=(name:string)=>name?`<svg viewBox="0 0 24 24" aria-hidden="true" class="glyph"><path d="${paths[name]}" /></svg>`:''
export const button=(id:string,label:string,symbol='',cls='',extra='')=>
  `<button data-action="${esc(id)}" class="${cls}" aria-label="${esc(label)}" ${extra}>${icon(symbol)}<span>${esc(label)}</span></button>`
export const solo=(id:string,label:string,symbol:string,extra='')=>button(id,label,symbol,'solo',`title="${esc(label)}" ${extra}`)
export const seal=`<svg viewBox="0 0 60 60" class="seal" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="30" cy="30" r="25" fill="none" stroke="currentColor" stroke-dasharray="1.6 2.7" stroke-width="2.1"/>${[0,72,144,216,288].map(a=>`<path transform="rotate(${a} 30 30)" fill="currentColor" d="M30 28Q12 12 31 10Q45 12 32 25L31 17Z"/>`).join('')}<circle fill="currentColor" cx="30" cy="30" r="3"/></svg>`
