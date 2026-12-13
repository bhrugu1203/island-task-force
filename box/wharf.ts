import {ink as I,coral as R,ivory as W,group as g,circle as c,rect as r,path as p,strokeFill as s,line as l,txt as t,print as f,many,sky,ridge,hatched,ripples,opacity} from './draw'
import {bust} from './wailea'
const salt='#a9d3c1',ocean='#467980',shell='#d3b689',steel='#586967',amber='#dc9b42'
const harbor=sky('#798a97','#d9ba99')+ridge(112)+r(0,112,400,188,ocean)+ripples(117,183)+
   p('M0 105H65L85 140H0ZM400 108H334L317 132H400Z','#354244')+
   l('M16 113L87 31 35 38V108M383 114L343 78 375 80V114',I,4)
const ring=(x:number,y:number,k=1)=>g(`translate(${x} ${y}) scale(${k})`,
  c(0,0,44,I)+c(0,0,41,W)+c(0,0,21,I)+c(0,0,18,steel)+
  many(4,i=>g(`rotate(${i*90+28})`,p('M-9-40H9V-20H-9Z',R))))
const hull=harbor+s('M32 82L375 48 326 207Q219 248 78 236Z','#384450',I,4)+
   p('M40 105L361 73 356 93 43 121Z','#d9b985')+p('M79 225Q205 234 329 188L326 207Q209 247 79 235Z',R)+
   l('M61 71L165 59V29L283 23V57M305 58V5',I,5)+
   ring(132,110,.91)+g('translate(98 163) rotate(-6)',r(0,0,89,41,I)+f(44,31,'D82',33,W))+
   s('M177 53L345 31 362 51 338 154 290 162 278 175 248 171 204 186 184 137Z','#428273')+
   p('M190 73L224 175 199 162ZM249 49L270 127 244 112 228 180 217 139ZM344 32L313 141 281 164Z','#2c5853')+
   l('M172 58L236 90 302 88 385 54M172 81L244 137 338 115',W,2.6)+
   p('M262 227L400 182V300H236Z',shell)+l('M266 234L399 191',I,4)+
   s('M279 202H350V245H279Z',I)+f(314,234,'E2',30,W)+
   l('M338 264Q358 290 382 249T333 261Q312 242 287 273T179 252','#d9bb86',6)
const oldBoat=harbor+s('M75 135L333 111 306 180 136 188Z','#956448')+
   p('M89 146L311 129 304 166 129 172Z',W)+g('rotate(-4 200 150)',f(206,159,'FAIR RETURN',21))+
   s('M136 123V64H235V119Z',shell)+r(145,74,36,32,I)+r(188,74,39,32,I)+
   l('M269 119V22M230 52L268 28 328 109M155 69L266 28',I,3)+ring(280,106,.5)+
   l('M76 139Q183 226 336 112',I,2)+
   many(16,i=>c(85+i*16,144+37*Math.sin(i/14*Math.PI),4,i%2?amber:R))+
   opacity(.32,r(0,0,400,300,'#b69267'))
const wharfMap=r(0,0,400,300,'#8cb8b1')+opacity(.45,ripples(6,127))+
  s('M0 153H62V63H103V154H238V39H275V153H307V61H350V153H400V300H0Z',shell)+
  many(11,i=>l(`M240 ${48+i*9}h34M308 ${63+i*8}h40M62 ${69+i*7}h41`,'#925f3c7d'))+
  f(83,49,'W1',22)+f(258,28,'E1',22)+f(329,44,'E2',22,R)+
  l('M37 187H360M247 185L266 298',I,19)+l('M37 187H360M247 185L266 298',W,14)+
  r(20,214,162,57,steel)+f(101,249,'Waiting room',18,W)+
  s('M302 206H370V279H302Z','#f3db9c')+f(336,249,'Office',16)+
  l('M386 134L337 78 319 142Z',R,2.5)+c(385,135,6,R)+t(110,118,'Camera →',17,R)
const iceSlip=r(0,0,400,300,'#518184')+many(22,i=>g(`translate(${i*81%400} ${i*43%300}) rotate(${i*37})`,
  s('M-24-12L12-25 21 11 1 20 -27 13Z','#a1cbc8','#cce2cf',1)+p('M-22-9L8-21 4-8 -18 6Z','#e2f1dc')))+
  g('translate(79 18) rotate(6)',s('M0 0H238V209H0Z',W)+t(22,37,'ICE • I-211',25)+l('M18 48H216')+
   t(22,79,'C2 / COLD SHED',20)+t(22,117,'$18.00',23)+t(50,175,'Tom Lau',36,R,'hand')+l('M22 180L202 160',R,2))
const channel=r(0,0,400,300,'#b4cfc3')+many(14,i=>l(`M20 ${20+i*18}H377M${26+i*26} 15V251`,'#34696265',1))+
  p('M24 78Q132 45 212 90T374 81V248H24Z',ocean)+l('M24 78Q132 45 212 90T374 81',I,3)+
  l('M23 215H379',W,3)+t(43,199,'MINIMUM LEVEL',20,W)+
  l('M246 62V247',R,2.5)+c(246,101,8,R)+f(244,49,'17:50',24,R)+
  t(27,279,'16:00',19)+t(314,279,'19:00',19)
const crate=(x:number,y:number,label:string)=>g(`translate(${x} ${y})`,
 s('M0 13L23 1H136L111 15Z','#e3c79c')+s('M0 13H111V94H0Z','#bb905d')+
 s('M111 13L136 1V77L111 94Z','#81664b')+
 many(4,i=>l(`M3 ${27+i*17}H108`,'#574a3560'))+
 l('M15 15V92M96 15V92',I,6)+r(24,25,62,34,W)+f(55,50,label,23)+f(55,83,'M-4',18,'#6e342a'))
const crane=harbor+g('translate(18 18) rotate(-3)',l('M285 0V66M236 174L286 54 353 172',I,6)+
   crate(223,142,'Q52')+s('M20 37H229V165H20Z',amber,I,5)+
   r(29,50,189,71,I)+f(123,99,'560 kg',41,salt)+t(44,150,'TARED   •   B',20)+c(199,143,11,R))+
   l('M25 0V289M231 0V94',I,8)
const counterfoil=r(0,0,400,300,'#726d60')+many(6,i=>r(13+i*65,8,51,120,'#8a8676'))+
   l('M0 142H400M44 0V219',I,5)+g('translate(108 -13) rotate(5)',bust(15,0,0,190,true))+
   s('M0 186L400 194V300H0Z','#976344')+
   p('M120 190L248 195 270 242 97 233Z','#d38e6c')+l('M187 195L180 236',I,2)+
   s('M135 181L144 172 174 200 190 197 194 208 170 218 136 206Z','#ae6949')+l('M153 165L188 208',I,4)+
   s('M260 180H361V241H260Z',W)+f(311,221,'W9',32,R)+
   opacity(.2,many(48,i=>l(`M0 ${6*i}H400`,I,.7)))
const crates=r(0,0,400,300,steel)+many(10,i=>r(i*45,0,6,300,'#9f9c86'))+
   s('M0 211H399V300H0Z','#bc9e6d')+crate(198,150,'308')+crate(75,150,'307')+crate(126,58,'306')+
   l('M62 249H337M62 260H337','#673f23',6)+hatched(309,264,27,17)
export const grid=(rows:string[][])=>r(0,0,400,300,'#eedbb7')+
   many(16,i=>l(`M${i*26} 0V300M0 ${i*20}H400`,'#705a3144',.95))+
   l('M0 147H400M201 24V300',I,29)+l('M0 147H400M201 24V300',W,23)+
   rows.map(([k,name],i)=>g(`translate(${23+i%2*199} ${25+Math.floor(i/2)*145})`,
     s('M0 0H152V92H0Z',i%2?'#bdd1b0':'#bfcbca')+r(35,4,82,42,I)+f(76,34,k,25,W)+f(76,74,name,17))).join('')
const depotMap=grid([['C2','Cold shed'],['3C','West store'],['2C','Old ice plant'],['C3','Repair yard']])
export const wharf:Record<string,string>={wharfMap,hull,oldBoat,iceSlip,channel,crane,counterfoil,crates,depotMap}
