import {likeness} from './ink'
import episodes from './season.json'
const ink='#152932',cream='#f7e8c6'
export const repeat=(n:number,f:(j:number)=>string)=>Array.from({length:n},(_,j)=>f(j)).join('')
export const path=(d:string,fill=ink)=>`<path fill="${fill}" d="${d}"/>`
export const line=(d:string,c=ink,w=2)=>`<path fill="none" stroke="${c}" stroke-width="${w}" d="${d}"/>`
export const circle=(x:number,y:number,r:number,c:string)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
export const group=(t:string,v:string)=>`<g transform="${t}">${v}</g>`
const palm=path('M-9 210Q10 60 0 0Q29 67 14 210Z')+repeat(10,j=>group('rotate('+(j*32-155)+') scale('+(j%3*.18+.68)+')',path('M0 1Q48 -45 120 11L91 2L102 9L78 -2L87 5L64 -3L68 1Q32 -9 0 5')))
const tower=path('M0 187L15 76H30L13 187M101 187L87 73H98L115 187M-7 90V78H116V90Z')+line('M18 90L101 173M94 86L10 163M30 75L46 184M53 76L68 181',ink,5)+repeat(6,j=>line('M'+(31+j*2)+' '+(95+j*15)+'h24',ink,3))+path('M9 16H99V78H9Z','#b94730')+path('M4 18L0 8L104 0L111 12ZM12 20L95 15V43H12Z')+line('M36 19V43M71 19V43M15 65H54M22 70H45M77 51H90M82 56H92',cream,2)+path('M58 48h8v8h8v8h-8v8h-8v-8h-8v-8h8Z',cream)+line('M110 80V-42M109 -42L142 -36L109 -25',ink,3)+path('M111 -42L143 -36L111 -25','#eeb34f')
export const van=path('M0 84V23L15 5H151L179 51L211 58L222 91H9Z')+path('M4 79V27L17 10H147L173 53L208 62L212 78Z','#d1c59e')+path('M12 49V27L20 16H85V49ZM91 49V16H144L164 49Z')+line('M52 16V50M117 16V50','#d1c59e',4)+line('M6 67H201','#b04732',6)+[43,175].map(x=>circle(x,87,22,ink)+circle(x,87,10,'#6e7974')+circle(x,87,5,ink)).join('')
const sheet=path('M-10 46Q70 63 243 55L279 37L235 25L24 24Z','#17272ab5')+path('M0 44L17 32Q20 6 42 8L58 15Q80 -8 107 5L142 18L175 13L202 24L239 22L255 39L263 47L205 42L154 49L72 45L45 51Z',ink)+path('M8 41L21 33Q27 5 54 19L61 22Q86 -6 112 11L142 22L176 16L201 28L235 25L254 43L189 37L151 46L74 41L47 47Z','#e6ddbe')+path('M27 42L61 22L49 44L85 18L69 39L92 32L126 41L110 21L151 45L171 25L167 39L191 31L207 39L228 30L247 41L185 38L149 46Z','#788987')+line('M18 38L38 29M89 6L69 36M96 15L121 37M193 29L177 36')
export function landscape(mode:string,night=false){
 const beach=mode==='shore',urban=mode==='street',port=mode==='port'
 const sky=night?'#405766':mode==='cover'?'#da7950':'#d9b582'
 return `<svg class="land" viewBox="0 0 400 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <rect width="400" height="540" fill="${sky}"/>
 ${circle(268,128,72,night?'#d8d3ac':'#f7d38b')}
 ${repeat(24,j=>line('M'+(j*193%510-100)+' '+(j*j*11%145+15)+'l'+(j*31%120+12)+' -2',cream+'66',j%4+1))}
 ${path('M0 70L36 96L55 92L122 138L147 142L164 134L209 157L235 156L274 179L322 182L400 213V244H0Z','#476166')}
 ${repeat(27,j=>path('M'+j*10+' '+(100+j*3.6)+'l-40 80 56 -70Z','#293e45aa'))}
 ${path('M0 126L45 136L72 162L98 155L167 197L245 205L276 219H0Z')}
 ${path('M0 215H400V540H0Z',night?'#254655':'#337a80')}
 ${repeat(158,j=>line('M'+(j*79%430-19)+' '+(216+j*j*7%167)+'l'+(j*11%52+3)+' -2',j%3?'#b2ddd088':ink+'99',j%3+1))}
 ${path('M0 265Q133 265 180 302T400 351V540H0Z','#a49377')}
 ${path('M0 267Q104 269 163 305T400 366V540H0Z',beach?'#73685e':'#b49470')}
 <g class="wash">${repeat(5,j=>line('M0 '+(254+j*4)+'Q111 '+(252+j*6)+' 189 '+(302+j*3)+'T430 '+(347+j*5),j%2?cream:'#a1c6b3',j+1))}</g>
 ${repeat(340,j=>line('M'+(j*107%400)+' '+(371+j*j*17%172)+'l'+(j%6+1)+' -1',j%3?ink+'66':cream+'88',1+j%2))}
 ${urban||port?path('M0 265L400 282V540H0Z','#626661')+line('M24 540L186 266M332 540L240 269','#dac291',6)+repeat(6,j=>group('translate('+j*75+' '+(110+j*41%70)+')',path('M0 0H78V151H0Z',j%2?'#405459':'#8e7058')+repeat(4,k=>path('M'+(k*17+6)+' 15h12v36h-12Z',night?'#dab665':ink))+path('M-5 60H75L85 89H-8Z','#a14130')+path('M6 94H68V151H6Z')))+line('M0 18Q202 160 400 26M0 54Q180 175 400 56')+line('M65 0L71 300M387 0L378 322',ink,8)+group('translate(84 220) scale(1.24)',van):group('translate(32 114) scale(.89)',tower)}
 ${port?group('translate(0 258)',path('M0 77H400V282H0Z','#235d6b')+path('M0 0H238L196 115H0Z')+path('M10 6H226L216 33H10Z','#b45037')+path('M0 -67H133L168 0H0Z','#d6c8a3')+line('M10 -44H136',ink,21)+line('M108 -64V-173M41 -145H167',ink,6)+path('M268 15H400V210H268Z','#ae855b')):''}
 ${beach?group('translate(54 345) rotate(6)',sheet)+group('translate(26 422) rotate(-14)',path('M0 0H34L43 41H-6Z','#f9b749')+path('M13 9H20V32H14V16L9 18Z')):''}
 ${group('translate(4 5) rotate(13) scale(1.3)',palm)}${group('translate(382 48) rotate(-22) scale(.82)',palm)}
 ${repeat(14,j=>group('translate('+(j<6?j*20:232+(j-6)*24)+' '+(530-j*23%26)+')',path('M-40 40L-33 5L-17 -13L15 -18L33 10L56 40Z')+path('M-30 7L-18 -11L15 -16L-5 -7Z','#59635c')))}
 </svg>`
}
export const head=(n:number,talk=false)=>likeness(n,talk?63:0,talk,talk&&n%2===0)
export function prop(type:string){
 let art=path('M20 12H88V95L80 89L72 95L64 89L56 95L48 89L40 95L32 89L20 95Z',cream)+line('M29 26H78M29 37H64M29 58H79M29 69H70M29 79H77',ink,4)+line('M26 47H74','#b04a30',5)
 if(type==='camera')art=path('M4 31H24L32 18H59L64 30H97V84H4Z',ink)+path('M8 37H93V68H8Z','#a2ae99')+circle(51,56,27,ink)+circle(51,56,20,'#506b74')+circle(51,56,13,ink)+circle(46,50,5,cream)+path('M72 39H89V47H72Z','#e85d39')
 if(type==='phone')art=path('M22 4H79V96H22Z')+path('M27 17H74V81H27Z','#7caaa0')+repeat(10,j=>line('M'+(31+j*4)+' 49v'+(j*13%39-19),cream,3))+circle(51,88,4,cream)
 if(type==='ticket')art=path('M1 22H99V78H1Z','#ffbe50')+line('M74 23V77M11 34H60M11 44H46M11 61H65',ink,4)
 if(type==='file')art=path('M2 19H41L49 28H98V85H2Z','#b77939')+path('M8 23H86V69H8Z',cream)+path('M0 44H100L90 89H6Z','#efad4f')+line('M21 62H65')
 return `<svg viewBox="0 0 100 100" aria-hidden="true">${art}</svg>`
}
export function kind(i:number,k:number){
 const name=episodes[i].sites[Math.floor(k/3)][1+k%3].split(' · ')[1]
 return /camera b9|video|film|still|garden camera/i.test(name)?'camera':/audio|call|mail|interview|radio|statement|GPS|delivery|caretaker/i.test(name)?'phone':/ticket|program|revision|receipt|carbon|passenger/i.test(name)?'ticket':/return|audit|sheet|roll|book|roster|log/i.test(name)?'file':'paper'
}
