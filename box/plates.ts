import {type Exhibit,esc} from './model'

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
export const walker=(x:number,y:number,size:number,shirt:string,bag=false)=>group(`translate(${x} ${y}) scale(${size})`,
  path('M-8 -52l-6 17 -10 26 -10 6 3 4 13-3L0-30 17-5 17 1h18l-2-5-9-4-10-42Z')+
  path('M-3 -80l-16 20 -9-3 -4 4 17 8 12-12 11-12 17 21 5-1 -11-23Z','#8f5638')+
  path('M-16-75L-3-85H6L21-78 14-44 -12-47Z',shirt)+path('M-10 -78l8 26 12 3 -21-2Z','#192b3188')+
  circle(0,-92,10,'#b87551')+path('M-12-93Q-5-114 12-99L9-86 3-96Z')+
  (bag?rect(18,-54,23,19,'#fac54e')+line('M17-50h24M27-54v-4',ink,2):''))
export const pier=rect(0,0,400,300,'#afc2bb')+circle(312,53,33,'#fcd899')+
  path('M0 57L45 31 113 92 170 73 194 98 238 106 271 134H0Z','#597476')+
  path('M0 98L57 67 91 89 93 75 150 135H0Z')+rect(0,132,400,168,'#36757e')+
  many(60,i=>line(`M${i*37%400} ${137+i*23%125}h${i%27+6}`,i%2?ivory:'#16474d',1.2))+
  path('M267 135L390 141 360 158H283Z',coral)+rect(306,119,47,19,ivory)+line('M326 120V44M294 76H346M277 132L326 52 373 140')+
  path('M0 164L156 171 406 255V300H0Z','#b48e6c')+
  many(11,i=>line(`M0 ${170+i*i*1.5}l420 ${64+i*9}`,'#664c3c',1))+
  path('M0 48L151 68V188L0 200Z','#aa4b36')+
  path('M0 32L172 60 177 78 0 51Z')+path('M12 86L121 91V184L12 190Z','#677770')+
  many(11,i=>line(`M12 ${90+i*9}h109`,ink,2))+txt(18,78,'PHOTO • 6',14,ivory)+
  line('M157 0L160 188M353 302V185M296 221V169M238 207V153',ink,7)+
  line('M157 6Q266 117 421 8M238 158Q268 199 296 173Q320 213 355 193Q380 233 419 210')+
  path('M126 283L197 229 261 232 235 242Z','#4e493e88')+walker(225,236,1.17,'#ee6b56',true)
export function photo(_d:Exhibit){return pier}
export function plan(_d:Exhibit){
 return rect(0,0,400,300,'#c0d8d0')+many(18,i=>line(`M${i*24} 0v300M0 ${i*24}h400`,'#46847d55',1))+
  path('M0 0H100V118H283V207H100V300H0ZM400 300V188H326V300Z','#d9c899')+
  line('M0 66H50V287M50 162H260',ivory,17)+line('M0 66H50V287M50 162H260',ink,1)+
  rect(103,120,55,35,coral)+rect(339,225,45,26)+circle(146,150,5)+
  line('M146 150L178 79H233M362 242L308 260H249')+
  txt(145,67,'Photo kiosk',19)+txt(115,190,'PIER 6',16)+txt(204,282,'Dry store',17)+
  path('M341 24l10 40 -10-9 -10 9Z')+txt(337,82,'N',15)
}
