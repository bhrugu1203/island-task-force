import {esc} from './model'

export const ink='#203337', coral='#ab412b', ivory='#fff0cc'
export const many=(n:number,cb:(i:number)=>string)=>Array.from({length:n},(_,j)=>cb(j)).join('')
export const group=(t:string,parts:string)=>`<g transform="${t}">${parts}</g>`
export const path=(d:string,fill=ink)=>`<path d="${d}" fill="${fill}"/>`
export const line=(d:string,c=ink,w=1.8)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
export const circle=(x:number,y:number,r:number,c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
export const rect=(x:number,y:number,w:number,h:number,c=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
export const txt=(x:number,y:number,s:string,size=14,c=ink,cls='code',anchor='start')=>
  `<text class="${cls}" text-anchor="${anchor}" font-size="${size}" x="${x}" y="${y}" fill="${c}">${esc(s)}</text>`
export const place=(art:string,x:number,y:number,w:number,h:number,vb='0 0 400 300',aspect='xMidYMid slice')=>
  `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" preserveAspectRatio="${aspect}">${art}</svg>`

export const strokeFill=(d:string,fill:string,c=ink,w=2)=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`
export const opacity=(a:number,svg:string)=>`<g opacity="${a}">${svg}</g>`
export const print=(x:number,y:number,s:string,size=16,c=ink)=>txt(x,y,s,size,c,'code','middle')
export const ripples=(top:number,deep:number,bright=ivory,dark='#163840')=>many(58,i=>{
 const x=(i*139+17)%400,y=top+(i*i*19+i*7)%deep
 return line(`M${x} ${y}l${8+i%19} -1m4 1h${2+i%10}`,i%3?bright:dark,1+i%3*.45)
})
export const hatched=(x:number,y:number,size:number,bars:number,color=ink)=>many(bars,i=>line(`M${x+5*i} ${y}l${-size} ${size}`,color,1.2))
export const sky=(upper='#9bb5b7',lower='#e6c8a0')=>
 rect(0,0,400,300,upper)+path('M0 42L64 38 86 45 109 46 134 61 211 65 225 69 330 64 347 58 400 58V171H0Z',lower)+
 path('M0 11L70 10 103 26 151 30 157 35 211 41 123 41 74 28 0 25ZM400 24L340 28 311 39 245 42 226 49 400 48Z','#46555d4d')+
 path('M293 69l33-7 74-1v8ZM34 56l71-3 16 7H18ZM199 75l48-4 34 5Z','#fff5d280')
export const ridge=(base:number)=>group(`translate(0 ${base-120})`,
 path('M0 48L48 57 56 65 71 68 93 62 122 84 140 72 182 81 205 73 226 80 236 95 252 89 300 110 363 103 400 87V125H0Z','#576e6b')+
 path('M0 51L43 62 60 86 72 78 104 102 98 72 149 106 143 79 176 91 185 102 205 76 221 107 247 115 251 95 287 112 348 110 400 94 400 121H0Z','#394b49')+
 many(14,i=>line(`M${i*17} ${80+i%3*9}l${21-i} ${31-i%3*9}`,'#22393b7a',1.7)))
export const palm=(x:number,y:number,scale=1,color=ink)=>group(`translate(${x} ${y}) scale(${scale})`,
 path('M-6 0Q13-85 0-135L5-135Q19-50 4 2Z',color)+
 many(8,i=>group(`rotate(${i*39-43} 1 -129) scale(${1-i%3*.13} 1)`,path('M2 -129Q19-165 69-132Q51-139 43-136L38-141L38-136L32-137L32-142L30-137L23-136L24-141L20-135Z',color))))
export const grainPlate=(seed:number)=>{
 // Batch grain scratches into two paths so small cards stay cheap.
 return many(2,j=>line(many(104,i=>`M${(i*63+seed*13+j*6)%400} ${(i*47+seed*11+Math.floor(i/8)*19+j*4)%300}l${1+(i%5)} -1`),j?'#14232644':'#fffbdd70',.85))
}
export const tinyPerson=(x:number,y:number,size:number,shirt:string,skin='#b87551')=>group(`translate(${x} ${y}) scale(${size})`,
  path('M-8 -52l-6 17 -10 26 -10 6 3 4 13-3L0-30 17-5 17 1h18l-2-5-9-4-10-42Z')+
  path('M-3 -80l-16 20 -9-3 -4 4 17 8 12-12 11-12 17 21 5-1 -11-23Z',skin)+
  strokeFill('M-16-75L-3-85H6L21-78 14-44 -12-47Z',shirt)+path('M-10 -78l8 26 12 3 -21-2Z','#192b3188')+
  circle(0,-92,10,skin)+path('M-12-93Q-5-114 12-99L9-86 3-96Z'))
