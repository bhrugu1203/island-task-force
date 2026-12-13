import {circle as c,rect as r,path as p,strokeFill as s,line as l,many,group as g,print as f,txt as t,ink as I,ivory as W,coral as R,hatched,sky,ridge,palm,opacity} from './draw'
import {likeness} from '../ink'
const gold='#d9a64e',sea='#396963',cream='#f1ddb7',slate='#435967'
export const bust=(n:number,x:number,y:number,w:number,upset=false)=>likeness(n,0,false,upset,true)
 .replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w*184/150}" `)
const sail=(x:number,y:number,k=1)=>g(`translate(${x} ${y}) scale(${k})`,
  s('M0 32L21 0V32ZM25 5L38 32H25ZM0 36H40L32 43H8Z','#dbdfd4',I,1.8)+l('M18 10L12 28M8 38h17','white',2))
const hotel=sky('#4d5e76','#c28a71')+ridge(148)+
  p('M0 0H103L109 211H0ZM313 35L407 0V220L309 212Z','#353d48')+
  many(3,i=>many(3,j=>r(i*27+18,j*45+19,17,32,(i+j)%2?gold:'#614b45')+
    r(i*28+329,j*49+59,17,26,j%3===i?cream:'#36434b')))+
  palm(109,226,.76)+palm(285,197,.89)+r(0,202,400,98,'#614c40')+
  l('M0 20Q215 126 400 21',I,2)+many(14,i=>c(9+28*i,33+45*Math.sin(i*Math.PI/13),3,cream))
const sailGirl=hotel+g('translate(106 3) rotate(-3)',
  bust(16,0,0,182)+s('M-34 309L-7 193 58 168 97 221 123 169 189 190 219 310Z',sea)+
  p('M13 194L60 175 38 209 26 314 -10 312Z','#193d3d')+l('M62 175l28 70 40-69',gold,3)+sail(136,181,1))
const vanDoor=hotel+p('M0 36H145V280H0Z',slate)+
  r(43,48,80,65,cream)+f(83,98,'C',53)+l('M132 0V282',I,8)+
  s('M183 302V39Q204 16 235 16L398 22V300Z','#c29b6c')+
  r(206,46,127,199,I)+p('M220 55H325V156H266L241 117Z','#556063')+
  p('M332 71L391 64V162L332 164Z','#4b5e5e')+
  s('M272 171H369V218H272Z',W)+f(321,204,'K27',31)+
  s('M130 63L155 44 192 56 206 79 200 112 184 122 186 155 147 153 158 111 131 97Z','#c68561')+
  p('M128 111Q102 55 150 37Q188 24 211 77L195 90 168 73 161 96 174 124 141 146 124 139Z')+
  s('M109 151L142 129 187 139 222 157 205 224 233 300H86L117 214Z',sea)+
  s('M208 154L220 157 247 185 274 135 274 123 290 114 294 122 284 148 257 208 229 205 201 176Z','#c78866')+
  l('M208 155l-6 28M124 142l4 101',gold,4)+sail(163,146,.73)+
  s('M87 226L162 206 186 290H80Z','#82563a')+l('M101 222Q107 191 134 213',I,5)+
  opacity(.22,many(40,i=>r(0,8*i,400,1,I)))
const hotelMap=r(0,0,400,300,'#ddd2b0')+r(0,0,67,300,'#82b5ad')+l('M73 0L81 67 73 111 63 186 73 300',W,13)+
   p('M104 74H293V247H104Z','#8faca0')+r(125,95,142,58,'#f5e6b9')+r(125,166,142,60,'#f5e6b9')+
   l('M98 69H299V251H98V70M112 159H287',I,4)+l('M99 174H63M219 70V40M296 148H353M189 248V271',R,6)+
   s('M315 32H368V259H315Z',W)+g('rotate(90 345 145)',f(345,145,'A • MAIN DRIVE',18))+
   f(195,126,'BALLROOM',21)+f(195,204,'KITCHEN',21)+
   f(201,30,'B • GARDEN',20)+f(188,288,'C • SERVICE COURT',20,R)+
   g('rotate(-90 36 154)',f(36,154,'BEACH PATH',18,I))+c(188,249,7,R)+c(219,69,7,R)
const fan=(x:number,y:number,shade:string)=>g(`translate(${x} ${y})`,
 many(4,i=>g(`rotate(${90*i+16})`,s('M5 7L25 22 51 24Q78 17 71 -2L30 -2 5 -5Z',shade)))+c(0,0,17,I)+c(0,0,11,gold)+c(3,-3,4,W))
const fans=r(0,0,400,300,I)+['Net Loft','Ice Store','Print Shed','Ticket Hall'].map((name,j)=>
  g(`translate(${26+j%2*177} ${7+Math.floor(j/2)*126})`,r(0,0,172,121,'#c8b596')+
    l('M0 23H171M34 0V118M142 0V118','#89755d',4)+
    (j===3?r(44,19,85,60,W)+many(6,i=>r(49,25+i*8,75,5,I)):
    g('translate(86 47) scale(.66)',fan(0,0,j===2?'#fff7db':'#3468a0')))+
    r(0,94,172,27,'#293537')+f(86,113,name,17,W))).join('')
const bellMap=r(0,0,400,300,'#b9d1bf')+many(20,i=>l(`M0 ${15*i}H400M${20*i} 0V300`,'#6686764d',1))+
  ['Ice Store','Net Loft','Ticket Hall','Print Shed'].map((name,j)=>g(`translate(${19+j%2*190} ${13+Math.floor(j/2)*140})`,
   s('M0 0H165V119H0Z',W)+r(0,0,165,42,I)+f(83,27,name,19,W)+
   (!j?f(82,91,'I',44,R):j===2?f(82,87,'—',36):f(83,91,'II',44,R)))).join('')+
   l('M183 111h26M101 132v22M302 132v22M184 176h24',I,3)
const shoe=(x:number,y:number,k:number)=>g(`translate(${x} ${y}) rotate(${k})`,
 s('M3 33L39 11Q69 46 117 39L152 41Q180 46 163 65L87 74 45 47 35 59 35 101 21 101 19 61Z',gold,I,3)+
 p('M5 31L41 12Q85 49 142 39Q103 58 77 51Z','#764737')+
 l('M46 38L87 63 157 56',W,3)+hatched(51,51,8,4,'#6f4928'))
const shoes=r(0,0,400,300,'#56392e')+many(8,i=>l(`M-42 ${i*48}l490 -123`,'#946548',3))+
   s('M0 0H398V72L305 90V199L282 196V96L44 122V242H20V124H0Z','#1d2a30')+
   p('M0 45L396 0V51L0 100Z',W)+many(21,i=>l(`M${19*i} ${43-i*2}v54`,I,i%3?3:8))+
   shoe(165,97,11)+shoe(47,153,-7)+s('M101 155H151V205H101Z',R)+f(126,190,'8',28,W)+
   p('M237 218L329 200 340 238 252 257Z',W)+l('M252 221l59-11M255 226l57-10',I)
const demand=r(0,0,400,300,slate)+g('translate(44 46) rotate(-5 140 100)',
  s('M0 0H313V210H0Z','#f2cf95')+r(0,0,313,40,'#8b392b')+t(14,26,'HALL MESSENGER   D37',21,W)+
  many(5,i=>l(`M15 ${84+i*27}H300`,'#74664f70',1))+
  t(20,80,'June Aki’s return',26,I,'hand')+t(24,113,'$40,000 by midnight',24,I,'hand')+
  t(40,168,'settlement   418',27,I,'hand')+l('M164 177l95-3',R,2.5))
const annex=hotel+r(0,0,400,300,'#19374460')+g('translate(205 0) rotate(9)',bust(11,-80,5,177,true))+
   s('M0 210L400 178V300H0Z','#b57e53')+p('M153 225L267 195 304 214 198 248Z',W)+
   s('M103 193L112 166 166 212 186 211 201 218 193 229 168 231 138 222Z','#ba7a4b')+
   l('M164 180l28 48',I,5)+
   s('M299 130H370V223H299Z',I)+r(306,138,57,34,'#94c8aa')+f(334,161,'D37',22)+
   opacity(.16,many(55,i=>r(0,i*6,400,1,I)))
export const wailea:Record<string,string>={sailGirl,hotelMap,vanDoor,fans,bellMap,shoes,demand,annex}
