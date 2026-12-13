import {ink,ivory,coral,circle as dot,strokeFill as shape,rect as box,group,path,line,many,print,opacity,sky,ridge,ripples,hatched} from './draw'

// Draw each variable plate from the same observations printed on its field slip.
// Keep clues inside the center 320 px. A photo crops the sides and overlays its caption.
const gold='#edb348',sea='#3f797b',foam='#c0e2cb',pine='#32544c'
function watermark([height,lot]:string[]){
 const value=Number(height)
 return sky('#b1c8c0','#f0d497')+ridge(101)+box(0,99,400,201,sea)+ripples(108,182,foam)+
  path('M139 85H402V105H142ZM158 105H171V141H158ZM273 104H284V126H273ZM339 105H354V137H339Z','#5b4b46')+
  line('M144 68H389M168 85V56M248 86V61M316 85V55M373 86V64',ink,4)+
  shape('M250 61L270 39 320 38 344 58V84H253Z','#bb7354')+path('M245 60L267 32H322L350 60Z',ink)+
  box(276,62,28,22,'#663e31')+box(313,63,18,12,'#98bab1')+
  path('M37 0H149L135 167H42Z','#614a37')+box(51,0,77,185,ivory)+
  many(20,i=>line(`M52 ${8*i+3}h${i%5===0?24:11}`,i%5===0?coral:ink,i%5===0?4:2))+
  many(4,i=>print(99,42+i*39,String(value+15-i*5),20))+
  path('M9 171Q64 158 111 164L153 155 180 183 27 193Z','#74b1a9')+
  line('M22 175Q56 158 96 163L137 159M33 194L79 188 114 195M65 217l47 1',foam,4)+

  group('translate(267 194) rotate(14)',
    shape('M-85-6L-35-55 91-39 44 1Z','#ffd879',ink,4)+
    many(5,i=>line(`M${-73+i*26} ${-9+i*2}l37-39`,'#ad712b',3))+
    shape('M-85-6L44 1V71L-85 45Z',gold,ink,4)+shape('M44 1L91-39V21L44 71Z','#a36334',ink,3)+
    line('M-80 5L37 11M-81 30L36 44M54 0l28-26M55 23l27-25','#7a482c',3)+
    box(-48,7,63,31,ivory)+print(-17,30,lot,25))+
  path('M135 207L170 220 197 216 219 230 251 218 295 238 320 210 347 214 378 195 407 216V310H130Z',sea)+
  line('M101 226L146 209 177 224 207 218 230 232 257 223 294 240 320 214 344 218 371 200M142 242l45-9 16 6 24-1 49 15',foam,5)+
  many(10,i=>dot(152+(i*71)%213,126+i*37%99,2+i%3,foam))+
  group('translate(122 111)',shape('M0 51L15 9V0H100V34H24Z',gold)+print(57,24,height+' cm',21))
}

const crossing=box(0,0,400,300,'#bdaf8e')+
 box(156,0,88,300,'#516265')+box(0,109,400,82,'#516265')+
 many(4,i=>group(`rotate(${90*i} 200 150)`,
    many(5,j=>box(164+j*15,88,10,13,'#e8dbb5'))+line('M200 32V48M200 57V71','#dabb66',3)))+
 many(4,i=>group(`translate(${i%2?400:0} ${i>1?300:0}) scale(${i%2?-1:1} ${i>1?-1:1})`,
    box(28,25,107,59,'#595550')+box(22,19,106,60,['#c06d4d','#93aa9c','#bd944d','#788b7d'][i])+
    hatched(50,27,25,15,'#fff0cc44')+line('M23 57H129M98 19V78','#5c4c40',2)+
    many(5,k=>box(33+k*16,78,16,11,k%2?ivory:coral))+dot(132,75,18,pine)+dot(126,67,14,'#708b55')+
    many(5,j=>line(`M${j*31} 93v14`,'#544b47aa',1.4))))+
 dot(200,150,24,'#d7c796')+dot(200,150,21,pine)+many(8,i=>group(`rotate(${45*i} 200 150)`,path('M200 150Q209 133 214 143Z','#84a867')))
const compass=group('translate(59 46)',dot(0,0,27,ivory)+dot(0,0,24,ink)+
  path('M0-20L-12 4L0 0 12 4Z',gold)+print(0,18,'N',19,ivory))

function marketPlan(shops:string[]){
 return crossing+opacity(.17,box(0,0,400,300,ivory))+
   many(4,i=>group(`translate(${[200,318,200,82][i]} ${[36,150,261,150][i]})`,
    box(-76,-26,151,60,'#33241466')+shape('M-78-29H75V30H-78Z',ivory,ink,2.4)+
    print(0,-6,['NORTH','EAST','SOUTH','WEST'][i],17,coral)+print(0,19,shops[i],19)))+
   compass
}
function entryBike([origin,lot]:string[]){
 const angle=['North','East','South','West'].indexOf(origin)*90
 const bike=group(`rotate(${angle} 200 150)`,
   path('M191 114H209V128H218L200 147 182 128H191Z',gold)+
   group('translate(200 67)',opacity(.28,box(-11,-39,41,88,ink))+
     line('M0-43V42',ink,7)+line('M0-35V34',coral,4)+
     shape('M-22-31H22V-10H-22Z',coral)+line('M-20-25H20M-20-18H20M0-31V-10',gold,2)+
     line('M-24 22H24M-25 13V26M25 13V26',ink,4)+line('M-9-2L-20 17M9-2L20 17','#bc8062',8)+
     shape('M-16-8Q0-17 17-8L12 14H-12Z','#b83226')+line('M-13-6H14',ivory,3)+
     dot(0,9,11,ink)+dot(0,9,9,'#de5738')+line('M-6 11H6','#f2cc93',3)))
 return crossing+bike+compass+box(257,25,107,46,ink)+print(310,43,'RED BIKE',16,ivory)+print(310,63,lot,20,gold)
}

function soundDesk([which]:string[]){
 return box(0,0,400,300,'#5b6662')+box(14,12,372,171,ink)+
   line('M13 184H388','#b3b79f',3)+print(200,39,'LIVE TAKE   /   FOUR SETS',19,ivory)+
   many(4,i=>{
     const fault=i===Number(which)-1
     return group(`translate(${70+i*87} 0)`,
       box(-38,52,76,121,'#102327')+print(0,76,'0'+(i+1),24,ivory)+
       many(5,j=>line(`M-33 ${87+j*11}h66`,'#98bbb13d'))+
       (fault?line('M-31 109H31','#f09d53',4):
         many(19,j=>{
          const n=3+(j*j*7+i*11)%21
          return line(`M${-27+j*3} ${109-n}v${n*2}`,'#89cdb3',2.2)
         }))+
       box(-34,141,68,24,fault?coral:'#376852')+print(0,159,fault?'SILENT':'OK',17,ivory)+
       dot(-20,209,15,'#111f23')+dot(-20,208,10,'#b2b6a6')+
       group(`rotate(${i*35-52} -20 208)`,box(-22,196,4,12,ink))+
       box(5,193,6,103,ink)+box(-4,221-i*8,25,27,ink)+box(-3,220-i*8,23,21,'#e1ca9e')+
       box(-3,228-i*8,23,4,coral)+many(5,j=>line(`M25 ${198+j*12}h7`,ivory,1.5)))
   })+line('M0 239Q137 323 201 268T410 252',ink,7)
}
function badgeMark(kind:string){
 if(kind==='Star')return path('M0-35L9-11 34-11 14 5 22 31 0 16-22 31-14 5-34-11-9-11Z')
 if(kind==='Kite')return shape('M0-35L24-6 0 35-24-6Z',ink)+line('M0-31V30M-22-6H22',ivory,2.5)
 if(kind==='Ring')return dot(0,0,29,ink)+dot(0,0,17,ivory)
 return dot(0,0,22,ink)
}
function raceBadge(marks:string[]){
 return sky('#8ca5a7','#ecd390')+ridge(84)+box(0,84,400,216,sea)+ripples(103,165)+
   path('M-2 186L406 142V305H-5Z','#b38662')+line('M0 274L400 212M0 233L399 179',ink,2)+
   line('M307 145Q354-4 200 18T93 132',ink,21)+line('M307 145Q354-4 200 18T93 132','#819795',9)+
   group('translate(200 161) rotate(-5)',
    shape('M-193-51L-139-94Q-70-109 120-92L170-55 192 62 161 94-163 88-194 47Z','#284c68',ink,5)+
    path('M-165-50L-109-72 95-64 154-46 181 58 160 73-167 58Z','#43768b')+
    path('M-188-28L-149 26-104 14-76 81-161 77-180 50ZM114 80L152-16 188 43 156 80Z','#1a3a47')+
    line('M-177-50Q-55-86 159-54',ink,8)+line('M-177-51Q-55-87 159-55','#eabb5e',3)+
    box(-147,-79,21,166,ink)+box(117,-79,21,166,ink)+
    shape('M-109-46H105V65H-109Z',ivory,'#a1a47f',3)+
    `<path d="M-103-39H99V58H-103Z" stroke="#a04d34" stroke-width="2" stroke-dasharray="7 5" fill="none"/>`+
    path('M-9-31L0-42 9-31Z',coral)+line('M0-20V42','#bf9879',1.4)+
    group('translate(-53 9)',badgeMark(marks[0]))+group('translate(49 9)',badgeMark(marks[1]))+
    line('M-135-74V81M128-74V81','#597682',3))
}
export const dailyArt:Record<string,(data:string[])=>string>={watermark,marketPlan,entryBike,soundDesk,raceBadge}

// Evidence in other rooms is deliberately mundane. A recycled label can create a false lead.
export const dryPallet=box(0,0,400,300,'#778b85')+
  box(0,0,143,164,'#9bc0b8')+ridge(84)+box(0,78,158,87,sea)+ripples(84,74)+
  line('M0 105L136 94M42 101V160M101 94V165',ink,6)+
  box(131,0,269,198,'#36464a')+box(148,0,252,149,'#646f6c')+
  many(15,n=>line(`M${152+n*18} 0v153`,'#283c3d',3))+
  path('M0 150L407 135V300H0Z','#978e7c')+
  path('M0 154L137 146 226 300H0Z','#d8bc8a')+
  line('M8 193L395 166M6 253L402 220M298 142L425 263','#5d5c51',2)+
  box(326,21,19,143,'#c48b43')+many(4,n=>path(`M326 ${33+n*34}l19-11v15l-19 11Z`,ink))+
  path('M55 253L232 283 379 237 275 190Z','#42382ba6')+
  group('translate(80 169) rotate(-4)',
   shape('M-16 65L53 5 270 12 219 77-16 76Z','#443d34')+
   many(6,n=>shape(`M${-16+40*n} 63l62-61h35l-56 63Z`,'#d3a05d'))+
   shape('M-16 62H220V75H-16Z','#b37a47')+many(3,n=>box(n*101-16,72,31,15,'#725339')))+
  shape('M89 77L156 38 317 49 256 90 256 219 90 211Z','#d2aa70',ink,3)+
  shape('M256 90L317 49 319 179 256 219Z','#8e613d',ink,3)+
  path('M89 77L155 38 317 49 256 90Z','#edc891')+
  line('M89 77L256 90M124 58L285 70','#68462c',2)+
  path('M154 82L221 42 246 44 181 85 181 123 175 118 168 123 154 120Z','#b88a57')+
  line('M167 118L167 84 233 43','#f8d6a4',2)+
  group('translate(108 131) rotate(3)',box(0,0,125,59,ivory)+print(62,24,'INTAKE',21)+
   many(25,n=>box(12+n*4,32,1+n%3,17,ink)))+
  many(2,n=>group(`translate(${276+n*23} ${143-n*14})`,path('M0 0V-29H-8L2-47 12-29H5V0Z',ink)))+
  line('M270 164L306 141',ink,4)+line('M98 203L244 211M100 100V118','#fae1b480',2)

const archiveBox=(x:number,y:number,angle:number,shade:string,mark:string)=>group(`translate(${x} ${y}) rotate(${angle})`,
  shape('M0 0L32-24H151V86L115 111H0Z',shade,ink,3)+
  path('M115 0L151-24V86L115 111Z','#4435247a')+
  shape('M-5-7L27-31H156V-11L120 15H-5Z','#d8c296',ink,2)+
  line('M-4-7H120L155-31M120-7V14',ink,2)+box(32,24,52,10,ink)+
  group('translate(9 45) rotate(-2)',box(0,0,97,49,ivory)+print(48,21,'LEDGERS',18)+
   line('M8 27H90','#796650',1.7)+print(49,43,mark,15,coral))+
  line('M123 27L144 12M123 37L144 22','#44352577',2))

export const ledgerBoxes=box(0,0,400,300,'#4b5c59')+
  box(0,0,141,172,'#91b1aa')+many(7,i=>path(`M0 ${i*20}l144-18v10L0 ${i*20+11}Z`,'#e7cf9e'))+
  line('M140 0V184M77 0V167M354 0V182M155 74H400',ink,7)+
  many(7,n=>group(`translate(${173+n*25} 9)`,
    shape('M0 0H21V61H0Z',['#8c4933',pine,'#ce904c'][n%3])+box(4,9,12,28,'#dacfb5')+dot(10,49,3,ink)))+
  path('M0 161L400 123V300H0Z','#886349')+
  line('M13 234L400 194M45 272L380 232M20 251L197 234M270 169L400 156','#51392b',2)+
  path('M27 220L275 276 392 255 324 126Z','#37261d77')+
  archiveBox(54,94,-4,'#ad936f','JAN–JUN')+archiveBox(180,138,4,'#bfa986','JUL–DEC')+
  group('translate(57 213) rotate(10)',shape('M0 0H92L103 54H7Z','#173a37')+
    line('M17 0L21 49M7 50H101','#c8a76a',3)+box(34,11,45,17,ivory))+
  line('M34 0L289 280M61 0L326 277','#ffdd8d22',14)

export function platformScale(reading:string){
 return box(0,0,400,300,'#9ca797')+many(7,i=>line(`M${i*74} 0V290`,'#273d384d',2))+
   path('M0 185L400 137V300H0Z','#7c6f5c')+shape('M39 187L90 148H320L361 188V259H39Z','#4b5c58',ink,4)+
   shape('M76 31H315V185H76Z','#c79a63',ink,3)+hatched(168,58,15,28,'#965e3b')+
   line('M132 31V185M282 31V185',ink,11)+line('M76 75H315M76 156H315','#86502d',2)+
   group('rotate(-3 195 109)',box(115,86,164,59,ivory)+print(195,124,'ART CLUB',26))+
   box(39,188,322,61,ink)+box(101,195,198,43,'#b3d4be')+print(200,228,reading,34)+
   dot(72,217,8,gold)+dot(329,217,10,coral)+line('M108 199H275','#e1f1e0',2)
}
