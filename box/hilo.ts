import {ink as I,coral as R,ivory as W,group as g,circle as c,rect as r,path as p,strokeFill as s,line as l,txt as t,print as f,many,sky,ridge,hatched,palm,opacity} from './draw'
import {bust} from './wailea'

const rust='#ad5a39',earth='#956745',moss='#496b59',steel='#68736d',tan='#ddc296'
const office=sky('#98afb0','#dac9a5')+ridge(128)+
   s('M0 101H52L117 63 262 70 304 109 406 109V247H0Z','#ad9c78')+
   p('M0 96H43L102 54 266 60 320 99H403V119L0 114Z')+
   many(6,i=>r(i*67,122,57,95,i%3?steel:'#273737')+
    l(`M${32+i*67} 122v103M${i*67} 156h58`,tan,3))+
   r(110,76,144,29,tan)+f(182,98,'MERIDIAN',22)+
   r(0,226,400,74,'#524c40')+l('M0 237L401 246M84 227L13 299M302 229L340 309','#ae9e7d',4)
const ash=office+palm(51,233,1.2)+palm(341,208,.9)+
   p('M0 10Q94 0 119 26Q198-18 219 25L264 32 400 29V0H0Z','#505453')+
   r(0,0,400,300,'#65605955')+
   g('translate(98 132)',s('M0 87V4H143V31H186L211 67V92H2Z',W)+
   p('M153 41H177L196 62H153Z',I)+c(35,94,18)+c(173,94,18)+c(35,94,9,steel)+c(173,94,9,steel)+t(41,56,'RECORDS',18,R))+
   many(96,i=>l(`M${i*51%400} ${i*83%300}l-3 5`,'#f6ebd380',1.35))
const leaf=(x:number,y:number,k:number,split=false)=>g(`translate(${x} ${y}) scale(${k})`,
 p('M0 0C-72-37-32-70 10-101C28-71 65-26 0 0Z',moss)+
 l('M0 8L8-86M5-34L23-54M5-54L-17-70M2-25L-19-46',W,2)+
 (split?p('M8-99L-6-54 8-52 -7-8 23-62 10-64 16-92Z',W):''))
const pouch=r(0,0,400,300,'#754e37')+many(6,i=>l(`M0 ${i*58}h400`,'#382e22',5))+
  g('translate(17 61) rotate(-12 50 90)',s('M0 0H128V201H0Z',steel)+r(25,24,98,121,W)+leaf(75,101,.61)+f(75,132,'40',25))+
  g('translate(133 8) rotate(4 121 140)',
  s('M22 13L215 7 240 217 200 264 21 259 4 197Z','#87958f',I,3)+
  p('M19 23L223 11 194 85 29 85Z','#b1b9a9')+
  l('M24 31L208 19M27 97L26 216 204 236 221 200','#35473d',3)+
  r(42,53,153,143,W)+leaf(89,153,.83,true)+f(153,136,'04',38)+
  l('M3 193L223 185',I,5)+l('M3 192L224 184',tan,2)+c(190,185,15,R)+
  r(52,201,136,37,'#f2be58')+f(120,228,'VAN R',24))
const hiloMap=r(0,0,400,300,'#bcd3ac')+p('M230 0V25L263 69 302 61 298 20 400 12V300H337L328 244 310 191 315 135 273 105 228 97 209 61Z','#528990')+
  many(16,i=>l(`M${i*12} 21q-5 75 30 118t88 123`,'#58703e42',1.25))+
  l('M257 249L188 152 82 52M187 153L79 176M188 152L231 112',I,9)+
  l('M257 249L188 152 82 52M187 153L79 176M188 152L231 112',W,6)+
  c(82,52,8,R)+c(79,176,8,R)+c(231,112,8,R)+c(257,249,9,I)+
  f(95,33,'Hilo Records',18)+f(91,207,'Public annex',18)+t(243,115,'Trust office',18)+
  f(218,284,'Puna store',20)+t(309,41,'Bay',19,W,'hand')+t(143,132,'19',18)
const meeting=office+g('translate(89 8) rotate(-2)',bust(27,0,0,183))+
  s('M213 181L232 174 254 141 253 129 263 125 277 137 273 150 241 210 207 222Z','#a76647')+
  c(274,154,13,I)+c(274,154,9,W)+l('M281 162L311 196M302 184l-8 11M307 191l-10 10','#e6af40',6)+
  s('M0 213L400 230V300H0Z',moss)+r(54,239,210,46,W)+f(158,267,'DAVID LANE',23)+leaf(323,284,.5)
const hall=r(0,0,400,300,'#8d7562')+many(17,i=>l(`M${i*25} 0v183`,'#544437',3))+
  s('M60 34H336V155H60Z',W)+leaf(114,125,.69)+t(153,88,'MERIDIAN',26)+t(155,119,'BOARD • 04',20)+
  many(3,i=>g(`translate(${27+i*117} 134)`,s('M0 91V15Q47-18 105 15V91Z','#5b5046')+r(0,74,106,15,I)))+
  s('M0 192H400V300H0Z',earth)+g('translate(115 174)',p('M0 0H164L179 41H-13Z',W)+f(81,28,'CHAIR',21))
const bankBag=r(0,0,400,300,'#42726f')+p('M0 62L249 6 351 275 0 293Z','#356663')+
  g('translate(25 34) rotate(-5)',s('M0 0H242V123H0Z',tan)+s('M0 0H242L121 61Z','#bb976b')+
    t(45,101,'DEPOT 751',22))+
  g('translate(147 121) rotate(8)',s('M0 0H222V122H0Z','#e8d3ad')+
    s('M31-57H172V87H31Z',W)+t(43,-26,'715',24,R)+
    many(5,i=>l(`M42 ${i*12-12}h116`,steel,2))+
    s('M0 0L117 68 222 0V123H0Z','#d5ac74')+t(52,100,'CREDIT',19))+
    opacity(.2,p('M0 220L213 0H300L0 284Z',W))
const grantMap=r(0,0,400,300,'#78a5a5')+
  many(8,i=>l(`M0 ${i*43}H400M${i*53} 0V300`,'#345a605c'))+
  s('M31 50L48 44 68 60 76 60 94 83 82 92 56 76 40 75Z',tan)+
  s('M119 92L181 100 187 107 125 108Z',tan)+
  s('M193 114L207 109 217 130 251 129 269 147 258 171 231 164 209 145 195 142Z',tan)+
  s('M262 177L316 193 355 231 344 241 320 246 288 285 267 259 251 219Z',tan)+
  l('M73 80L244 154 166 104 339 228',R,2.5)+
  c(73,80,5,I)+c(244,154,5,I)+c(166,104,5,I)+c(339,228,5,I)+
  t(22,31,'Oʻahu',19)+t(113,82,'Molokaʻi',19)+t(256,144,'Maui',19)+t(278,228,'Hilo',17)+
  r(14,194,196,78,W)+t(26,225,'M-4 / AUDIT',21)+t(26,252,'Document route',18)+hatched(147,203,9,11)
export const hilo:Record<string,string>={ash,pouch,hiloMap,meeting,hall,bankBag,grantMap}
