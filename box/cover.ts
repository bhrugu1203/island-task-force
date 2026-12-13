const ink='#152932',cream='#f7e8c6'
export const repeat=(n:number,f:(j:number)=>string)=>Array.from({length:n},(_,j)=>f(j)).join('')
export const path=(d:string,fill=ink)=>`<path fill="${fill}" d="${d}"/>`
export const line=(d:string,c=ink,w=2)=>`<path fill="none" stroke="${c}" stroke-width="${w}" d="${d}"/>`
export const circle=(x:number,y:number,r:number,c:string)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
export const group=(t:string,v:string)=>`<g transform="${t}">${v}</g>`
const palm=path('M-9 210Q10 60 0 0Q29 67 14 210Z')+repeat(10,j=>group('rotate('+(j*32-155)+') scale('+(j%3*.18+.68)+')',path('M0 1Q48 -45 120 11L91 2L102 9L78 -2L87 5L64 -3L68 1Q32 -9 0 5')))
const tower=path('M0 187L15 76H30L13 187M101 187L87 73H98L115 187M-7 90V78H116V90Z')+line('M18 90L101 173M94 86L10 163M30 75L46 184M53 76L68 181',ink,5)+repeat(6,j=>line('M'+(31+j*2)+' '+(95+j*15)+'h24',ink,3))+path('M9 16H99V78H9Z','#b94730')+path('M4 18L0 8L104 0L111 12ZM12 20L95 15V43H12Z')+line('M36 19V43M71 19V43M15 65H54M22 70H45M77 51H90M82 56H92',cream,2)+path('M58 48h8v8h8v8h-8v8h-8v-8h-8v-8h8Z',cream)+line('M110 80V-42M109 -42L142 -36L109 -25',ink,3)+path('M111 -42L143 -36L111 -25','#eeb34f')
export function cover(){
 const night=false,beach=false,mode='cover'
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
 ${group('translate(32 114) scale(.89)',tower)}
 ${group('translate(4 5) rotate(13) scale(1.3)',palm)}${group('translate(382 48) rotate(-22) scale(.82)',palm)}
 ${repeat(14,j=>group('translate('+(j<6?j*20:232+(j-6)*24)+' '+(530-j*23%26)+')',path('M-40 40L-33 5L-17 -13L15 -18L33 10L56 40Z')+path('M-30 7L-18 -11L15 -16L-5 -7Z','#59635c')))}
 </svg>`
}
