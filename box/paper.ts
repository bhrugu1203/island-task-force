import {likeness} from '../ink'
import {printLabels} from './find'
import {type Exhibit, type Side, type Stroke, type CaseFile,num,esc} from './model'
import {place,photo,plan,rect,txt,line,path,group,many,circle,ink,coral,ivory} from './plates'

const fonts:Record<string,string>={head:'bold Georgia,serif',code:'bold "Courier New",monospace',plain:'Arial,sans-serif',hand:'italic Georgia,serif',news:'Georgia,serif'}
let brush:CanvasRenderingContext2D|null
function width(text:string,size:number,style:string){
  brush??=document.createElement('canvas').getContext('2d')
  if(!brush)return text.length*size*.58
  const family=fonts[style]??fonts.plain
  brush.font=family.replace(/^((?:bold |italic )?)/,'$1'+size+'px ')
  return brush.measureText(text).width
}
function fit(x:number,y:number,w:number,text:string,size:number,c=ink,style='head',center=false){
  size=Math.min(size,w*size/Math.max(1,width(text,size,style)))
  return txt(x+(center?w/2:0),y,text,size,c,style,center?'middle':'start')
}
function wrap(text:string,w:number,size:number,style:string){
  const lines:string[]=[]
  for(const para of text.split('\n')){
    let row=''
    for(const word of para.split(' ')){
      const extended=row?row+' '+word:word
      if(row&&width(extended,size,style)>w){lines.push(row);row=word}
      else row=extended
    }
    lines.push(row)
  }
  return lines
}
function block(x:number,y:number,w:number,h:number,text:string,size=19,style='plain',c=ink){
  let rows=wrap(text,w,size,style)
  while(rows.length*size*1.3>h&&size>11){size-=.5;rows=wrap(text,w,size,style)}
  return rows.map((v,i)=>txt(x,y+size*(1+i*1.3),v,size,c,style)).join('')
}
function portrait(n:number,x:number,y:number,w:number){
  return likeness(n).replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w*184/150}" `)
}
export function stamp(x:number,y:number,text:string,angle=-6,w=120){
  return group(`translate(${x} ${y}) rotate(${angle})`,
    line(`M0 0h${w}v35H0ZM4 4h${w-8}v27H4Z`,coral,1.4)+fit(7,24,w-14,text.toUpperCase(),19,coral,'code',true))
}
const bars=(x:number,y:number,n:number)=>group(`translate(${x} ${y})`,many(44,i=>rect(3*i,0,1+(i*i+n*i)%3,22)))
const bicycle=group('translate(16 12)',line('M2 27a9 9 0 1 0 18 0 9 9 0 1 0-18 0M30 27a9 9 0 1 0 18 0 9 9 0 1 0-18 0M11 27l8-15 6 15H11L18 12h16L25 27M39 27L32 6h7M17 12l-2-5h-4m4 0h5',ivory,2.6))
const transitIcon=(van:boolean)=>group('translate(21 14)',van?
  path('M0 5H32L45 17V29H0ZM5 10V18H19V10ZM23 10V18H38L30 10Z',ivory)+circle(11,30,6,ink)+circle(11,30,3,ivory)+circle(35,30,6,ink)+circle(35,30,3,ivory):
  path('M0 19L4 17 12 21 19 14 8 3 12 1 28 9 38 2Q45 0 42 7L32 16 40 32 37 36 25 24 17 30 19 39 16 42 10 30Z',ivory))
const signature=(x:number,y:number,w:number,name:string,seed:number)=>{
 const stroke=`M4 11Q30 ${9+seed%5} ${Math.min(w-10,name.length*9)} 5l-17 4 24 -2`
 return group(`translate(${x} ${y}) rotate(${seed%4-3})`,
  fit(0,0,w,name,23,'#29445c','hand')+line(stroke,'#29445c99',1.1))
}
const stock:Record<string,string>={interview:'#dfd1aa',press:'#e3ddc8',photo:'#ffffec',log:'#e5ecd8',letter:'#ffebbb',ticket:'#ffedc0',receipt:'#fffceb',medical:'#e8efea',map:'#f0e2bc',report:'#fff4d9'}
export function markSvg(strokes:Stroke[]){
  return strokes.filter(s=>s.length).map(s=>`<polyline points="${s.map(p=>p.x+','+p.y).join(' ')}"/>`).join('')
}
export function paper(file:CaseFile,d:Exhibit,side:Side,strokes:Stroke[]=[],thumb=false){
  const id=num(d.id),src=d.source.toUpperCase(),kind=d.kind,back=side==='back'
  const title=d.title,rows=d.rows??[]
  const ratio=kind==='receipt'&&!back?286:360
  const offset=(360-ratio)/2
  const ticket=kind==='ticket'
  const base=rect(offset,0,ratio,480,back?'#f4e9cb':stock[kind]||'#fff3d8')
  const fold=kind==='letter'||kind==='ticket'||kind==='press'||back?
    path('M0 241L360 236V246L0 268Z','#a57c4420')+line('M0 239L360 234','#fff8eabb',2)+line('M0 241L360 236','#65411d24',1):''
  const footer=line('M24 438H336',ink,1)+txt(24,458,file.number+'   /   '+id,13)+txt(336,458,file.date,13,ink,'code','end')
  const heading=fit(24,40,kind==='medical'?245:311,src,15,coral,'code')+line('M24 53H336')+fit(24,94,312,title,33)
  let face=''
  if(back){
    face=txt(22,37,'ARCHIVE   /   REVERSE',15,coral)+fit(22,84,316,title,30)+
       many(10,i=>line('M22 '+(132+i*27)+'h316','#56675055',1))+
       block(24,107,305,232,d.back,21,'hand','#233f59')+bars(24,391,d.id)+stamp(188,395,'FILED · '+id,-6,136)+footer
  }else if(kind==='photo'){
    face=rect(13,13,334,290)+place(photo(d),16,16,328,284)+
      (d.caption?rect(23,268,Math.min(310,14+d.caption.length*10.3),24,'#172529dd')+fit(30,286,294,d.caption,17,ivory,'code'):'')+
      fit(20,339,320,title,28,ink,'hand')+block(20,350,320,90,d.body,18,'plain')+fit(20,460,315,src+' / '+id,14,coral,'code')
  }else if(kind==='interview'){
    face=rect(0,0,360,55,ink)+txt(20,36,'STATEMENT',21,ivory)+txt(335,36,'F–'+id,20,ivory,'code','end')+
      group('rotate(-3 92 150)',rect(28,78,121,146,'#59412944')+rect(24,73,121,146,'#fffbea')+portrait(d.portrait??3,29,78,111))+
      fit(165,118,177,title,24)+fit(165,147,177,d.source,16,ink,'code')+line('M165 162H336',ink,1.3)+
      fit(165,186,170,d.stamp||'ON RECORD',15,coral,'code')+line('M24 237H336')+
      block(23,251,313,171,d.body,20,'news')+footer
  }else if(kind==='press'){
    face=fit(14,49,332,d.source,36,ink,'head',true)+line('M14 58H346M14 63H346')+
      fit(15,103,330,title,29,ink,'head',true)+place(photo(d),16,116,328,133)+
      fit(16,270,325,file.island.toUpperCase()+'  /  LOCAL NEWS',13,ink,'code')+
      block(17,281,325,149,d.body,18,'news')+footer
  }else if(kind==='map'||kind==='chart'){
    face=heading+place(plan(d),19,107,322,237,'0 0 400 300','none')+block(23,353,313,80,d.body,17)+footer
  }else if(kind==='letter'){
    face=many(15,i=>line('M0 '+(44+28*i)+'h360','#53778655',1))+line('M29 0V480','#a7715b70',1)+
      fit(45,37,280,d.source,18,coral,'code')+fit(45,94,283,title,27,ink,'hand')+
      block(44,118,283,252,d.body,21,'hand','#294458')+(d.sign?signature(128,412,193,d.sign,d.id):'')+
      txt(332,461,id,15,coral,'code','end')
  }else if(kind==='phone'){
    face=rect(0,0,360,51,ink)+fit(18,32,202,d.source,17,ivory,'code')+
      fit(231,32,108,file.number+' • '+id,12,ivory,'code',true)+
      `<rect x="25" y="65" width="310" height="388" rx="18" fill="#213537" />`+
      rect(34,92,292,335,'#eef0d9')+rect(143,78,70,4,'#75817b')+circle(180,440,9,'#61726e')+
      fit(47,123,267,title,24)+line('M47 134H308',ink,1)+
      fit(47,158,150,rows[0][0],18,ink,'code')+fit(226,158,86,rows[0][1],18,coral,'code',true)+
      rect(46,174,266,58,'#305654')+line('M55 193H72M55 202H72M55 211H66',ivory,3)+
      many(40,i=>{const h=5+(i*i*13+d.id)%35;return rect(84+i*4,203-h/2,2,h,ivory)})+
      fit(249,208,54,rows[1][1],14,ivory,'code')+block(48,246,263,166,d.body,18)
  }else if(rows.length){
    const receipt=kind==='receipt'
    const x=offset+19,w=ratio-38,h=Math.min(44,198/rows.length)
    const color=ticket?'#164851':ink
    face=(ticket?rect(0,0,360,63,color)+(d.image==='bike'?bicycle:d.image==='cargo'?group('translate(24 15)',path('M0 19H42L35 33H6ZM8 16V4H17V0H25V4H35V16Z',ivory)):d.image==='event'?group('translate(40 31)',many(6,i=>group(`rotate(${i*60})`,path('M0-3Q-13-22 0-23Q12-21 0-3Z',ivory)))):transitIcon(d.image==='van'))+
      rect(0,415,360,65,'#e2b14e55')+many(34,j=>line(`M${j*11} 415h6`,ink,.9))+
      fit(72,41,270,d.source,24,ivory,'head',true)+
      fit(166,449,153,file.number,13,color,'code',true):
      fit(x,43,w,d.source,25,ink,'head',true))+
      line(`M${x} 61h${w}`,color)+fit(x,94,w,title,21,color,'code',true)+
      rows.map(([a,b],j)=>{
        const y=117+j*h
        return (j%2||receipt?'':rect(x-6,y-3,w+12,h,color+'13'))+
          fit(x,y+h*.65,w*.37,a,16,color,'code')+
          fit(x+w*.39,y+h*.65,w*.61,b,18,color,receipt?'code':'plain')+
          (d.circle===j?group(`translate(${x-8} ${y+3}) rotate(-4)`,line('M80 21Q65 40 15 33Q-3 29 2 17Q12-1 61 2Q88 5 79 22Q72 35 19 32',coral,2.2)):'')
      }).join('')+line(`M${x} 318h${w}`,color,1)+block(x,326,w,81,d.body,17,receipt?'code':'plain')+
      (d.sign?signature(x,445,w*.84,d.sign,d.id):bars(x,426,d.id))+
      (!ticket&&kind==='log'?fit(207,449,108,file.date,14,ink,'code',true):'')+
      txt(355-offset-15,456,id,15,coral,'code','end')
  }else{
    const badge=kind==='medical'?path('M293 14h12v10h10v12h-10v10h-12v-10h-10v-12h10Z',coral):''
    face=heading+badge+line('M24 110H336',ink,.9)+block(24,125,311,226,d.body,19)+
      (d.stamp?stamp(198,380,d.stamp,-6,132):'')+
      (d.sign?signature(24,407,160,d.sign,d.id):'')+footer
  }
  const wear=d.id%4===0&&kind!=='photo'?`<g opacity=".12">${many(6,j=>`<circle cx="${319+j%2}" cy="${335+j%3}" r="${62+j*.8}" stroke="#884725" stroke-width="${.8+j%2}" fill="none" stroke-dasharray="${67+j} 10 27 5"/>`)}</g>`:''
  let label=''
  if(!thumb){
    label=back?d.back:[title,d.source,d.caption,d.alt,...rows.flat(),d.body,d.stamp,d.sign].filter(Boolean).join(' • ')
    if(!back){
      const plain=(s:string)=>s.toLowerCase().replace(/[^\p{Letter}\d]+/gu,' ').trim()
      const spoken=plain(label)
      const more=printLabels(d).filter(word=>word.length>1&&!spoken.includes(plain(word)))
      if(more.length)label+=' • '+[...new Set(more)].join(' • ')
    }
  }
  return `<svg class="sheet" viewBox="0 0 360 480" xmlns="http://www.w3.org/2000/svg" ${thumb?'aria-hidden="true"':'role="img" aria-label="'+esc(label)+'"'}>${base}${face}${fold}${wear}<g class="marks">${markSvg(strokes)}</g></svg>`
}
