const skins=['#c99170','#97593e','#e0ae81','#794635','#ce8962','#a46543','#ddac90','#af6743']
const shirts=['#304753','#475e53','#b36246','#293b48','#bf985a','#486879']
const hair=[
'M31 92Q7 34 54 23Q96 -8 119 40Q147 54 116 109L110 58L85 40Q72 61 31 68Z',
'M31 85Q12 75 21 56Q8 38 32 31Q34 9 61 19Q78 2 95 21Q120 7 120 37Q144 45 119 82L105 55L91 58L82 45L63 56L38 51Z',
'M19 132Q2 21 66 19Q134 5 126 140L106 121L109 64L79 41L85 60L39 62L42 139Z',
'M27 82Q9 30 71 22Q131 18 119 81L106 57L86 47L39 57Z',
'M21 119Q-1 76 25 42Q40 11 84 21Q127 18 122 77L110 95L102 50Q55 80 39 66L40 118Z',
'M30 78L22 41L33 45L39 21L58 30L96 10L89 23L117 28L127 69L113 73L105 52L70 44L42 57Z']
// Keep a witness recognizable across the interview print, camera and closing scene.
const cuts:Record<number,string>={
  10:'M16 132Q-4 98 19 82Q0 18 58 22Q90-6 120 28Q142 62 120 85L113 70Q96 44 83 46L64 57 69 44 40 60 34 112Z',
  11:'M28 81L22 48 35 21 60 13 96 22 116 16 124 50 115 77 104 42 89 38 53 43 41 59Z',
  12:'M14 153Q-1 28 50 22Q87-2 119 35Q150 66 121 148L107 120 108 63 69 42 65 61 40 72 40 115Z',
  13:'M29 78Q-1 13 50 27Q68 5 86 20Q104 13 110 34Q138 32 114 78L98 44Q76 56 56 40L42 66Z',
  15:'M26 74L18 49 26 51 25 37 43 25 64 23 89 29 105 27 123 44 117 75 103 51 89 47 75 50 41 44Z',
  16:'M8 158Q24 130 12 86Q6 19 60 19Q134-3 131 87L142 142 113 119 112 72Q86 63 69 39Q60 61 37 67L38 116Z',
  17:'M30 83Q4 44 45 30L54 47 95 41 105 34Q127 47 117 83L99 50 54 56 44 62Z',
  18:'M32 127Q4 125 14 67Q7 31 42 24Q66 7 83 19Q118 10 129 49L133 103 111 91 104 62 80 48 40 58Z',
  19:'M29 80Q7 63 23 38Q56 7 103 23L127 53 114 81 109 59 94 43 46 41 37 60Z',
  20:'M12 111L24 47Q27 17 56 18Q77 3 109 20Q134 23 137 112L110 126 109 68 91 50 34 61 36 121Z',
  22:'M30 93Q11 72 23 42Q-3-2 59 14Q114 6 130 58L113 103 105 51Q55 62 38 47Z',
  23:'M32 87L18 52 42 29 54 35 68 21 104 23 133 55 113 71 107 54 47 45Z',
  24:'M11 127Q6 61 24 30Q58-8 111 28Q145 57 131 133L109 118 110 69Q72 59 66 33Q63 49 37 68L43 118Z',
  25:'M28 87Q10 52 41 34L39 49Q14 59 28 87ZM112 77L101 35Q141 48 112 77Z',
  26:'M18 132L24 61Q5 27 46 17Q94-2 128 43L146 155 111 134 109 65 78 47 40 69 42 127Z',
  27:'M30 86Q7 37 56 26Q85 14 111 36L122 70 113 79 99 46 70 40 47 49Z',
  28:'M10 96Q1 16 78 17Q124 6 136 59L119 110 109 70 88 44 47 60 32 79 36 113Z'
}
const wardrobe:Record<number,string>={10:'#93543b',11:'#414850',12:'#355751',15:'#285060',16:'#396963',18:'#996531',24:'#814733',25:'#344041',26:'#707754',27:'#4e6571',28:'#924d4a'}
export function likeness(n:number,stress=0,tell=false,angry=false,cutout=false){
 const i=n%6,w=[0,10,-5,8,-3,4][i],skin=['#c68d6d','#965135','#e2ad87','#754431'][n]??skins[(n*3)%8],ink='#202329',b=angry?9:0
 const jaw=['L99 130L81 138L63 134L40 114','L108 126Q80 149 44 123','Q85 146 72 141L45 118','L111 124L91 136L55 130L33 117','Q94 142 67 135L48 121','L102 135L63 137L36 109'][i]
 const details=Array.from({length:16},(_,j)=>i===1||i===5?`<path d="M${52+j*3} ${118+j%4*2}l-1 4"/>`:`<circle cx="${43+j*13%60}" cy="${89+j*5%9}" r=".55"/>`).join('')
 return `<svg viewBox="0 0 150 184" class="likeness ${tell?'tell':''}" aria-hidden="true">${cutout?'':`<rect width="150" height="184" fill="${['#bea370','#92aaa4','#c7baa1','#c78563'][n%4]}"/>
 <path fill="#faf1ce52" d="M0 0H62L0 142ZM82 184L150 28V184Z"/>`}
 <g stroke="${ink}" stroke-width="1.7" stroke-linejoin="round" class="breathe">
 <path fill="${skin}" d="M51 112L47 149L15 183H139L103 139L98 108Z"/>
 <path fill="#45262988" stroke="none" d="M48 119L68 156L101 134V107Z"/>
 <path fill="${wardrobe[n]??shirts[i]}" d="M-15 201L${9-w} 158L47 139L77 ${i===5?148:174}L103 138L${140+w} 156L168 200Z"/>
 <path fill="none" d="M37 144L48 166L56 159L69 185M112 142L102 165L90 158L79 181"/>
 ${i===1||i===4?'<path fill="#efdc9b" d="M16 166q26 -18 10 8q29 8 0 5q-19 19 -8 -1q-25 -8 -2 -12M126 152q8 16 12 1q-1 19 -8 14q-15 8 -12 -2Z"/>':n===3?'<path fill="#cfad63" d="M111 161h16v11l-8 7 -8 -7Z"/>':''}
 <g transform="translate(${-w/2} 0) skewX(${n%3-1}) scale(${1+w/150} 1)">
 <path fill="${skin}" d="M33 70Q12 60 26 93L34 98L40 113L74 120L112 104Q139 78 121 68L110 81Z"/>
 <path fill="${skin}" d="M31 74Q22 21 75 26Q119 21 118 71L114 108${jaw}L34 90Z"/>
 <path stroke="none" fill="#53273555" d="M99 43L76 70L81 97L98 108L86 128L71 136L100 128L113 103L117 60Z"/>
 <path fill="${[4,24,25,27].includes(n)?'#63554e':n===10?'#67372d':ink}" d="${cuts[n]??['M34 95Q0 93 19 50Q-3 4 47 19Q102 -10 124 58L116 87L99 49Q58 73 39 63Z',hair[1],hair[2],'M27 78Q10 22 71 21Q117 19 120 76L103 48L96 49L91 41L46 42L39 56Z'][n]??hair[i]}"/>
 ${n===1?'<path fill="#382c27" stroke="none" d="M32 82L48 108L68 104L90 103L110 95L115 82L108 122Q79 163 40 120Z"/><path fill="#ad684c" d="M54 110L74 107L96 110L87 123L65 123Z"/>':n===3?'<path stroke="#9a9485" stroke-width="6" d="M29 58L32 80M115 56L115 74"/><path d="M49 109L73 100L96 104L101 113L73 107L46 117Z"/>':''}
 ${n===24?'<path d="M32 71Q33 41 54 32M92 25Q110 37 119 65" stroke="#d1b693" stroke-width="4" fill="none"/><path stroke-width="1" fill="none" d="M45 91l13 4M87 94l17-5M83 104l10 12M61 103l-5 14"/><circle cx="31" cy="102" r="5" fill="#edd996"/><circle cx="117" cy="102" r="5" fill="#edd996"/>':''}
 ${n===15||n===25?'<path fill="#352b27" d="M42 114L65 100 78 104 93 99 106 113 78 108 68 106Z"/>':''}
 ${n===11||n===19||n===27?'<g fill="#b2bfbe3a" stroke-width="2.8"><circle cx="54" cy="82" r="16"/><circle cx="96" cy="80" r="15"/><path d="M69 80l12-1M38 79l-9-4M111 76l6-3"/></g>':''}
 <path fill="none" stroke-width="3.8" d="M39 73Q52 ${62+i} 66 ${70+b}M81 ${68+b}Q100 ${61+i} 109 69"/>
 <g class="eyes"><path fill="#efe5ce" d="M42 80Q56 ${70+i*.6} 66 81Q54 ${89-i*.35} 42 80M83 79Q94 70 106 78Q99 85 83 79"/>
 <circle cx="${54+n%4}" cy="80" r="2.7"/><circle cx="${94+n%3}" cy="78" r="2.8"/><path stroke="none" fill="#fff0d2" d="M53 78h1.6v1.5h-1.6zM93 76h1.6v1.5h-1.6z"/></g>
 <path fill="none" d="M72 77L${64+i*2} ${97+i}L78 101L83 98M${56-i} 112Q71 ${stress>50?103:[6,10,12,16,18,22,26].includes(n)?124:118-i} 91 ${107+i}M65 118L79 119"/>
 <g stroke-width=".8">${i===4||i===3?'<path fill="none" d="M45 87q9 6 16 0M88 86l14 -1M59 100l-9 15M91 98l8 15M49 59l40 -5"/>':details}</g>
 ${i===2||(n>0&&n%7===0)?'<path stroke-width="3" fill="#98b8bd26" d="M35 73L68 74Q70 97 48 92Q36 91 35 73H80Q77 96 100 90Q112 88 112 71L80 73Z"/>':''}
 ${i===0?'<path stroke="#f6d2ae" d="M99 62L94 76"/>':'<circle cx="98" cy="99" r="1"/>'}
 ${stress>40?'<path fill="#ece4c9" stroke="none" class="sweat" d="M38 90q8 14 0 13q-6 0 0 -13"/>':''}</g></g></svg>`
}
export function street(hour:number){
 const night=hour<6||hour>=19
 return `<svg viewBox="0 0 1200 330" class="street" preserveAspectRatio="xMidYMid slice">
 <rect width="1200" height="330" fill="${night?'#313c4a':'#abb9b8'}"/>
 <path fill="#57726c" d="M0 117L170 47L226 68L263 42L336 91L473 27L502 47L565 24L704 111L795 63L895 83L963 55L1200 80V210H0Z"/>
 <path fill="#474947" d="M0 200H1200V330H0Z"/>
 ${['S. KING ST','MARKET','LAUNDRY','FISH CO.','N. HOTEL ST'].map((t,i)=>`<g transform="translate(${i*245-14} ${i%2?36:65})" stroke="#222b2f" stroke-width="3"><path fill="${['#ad926f','#a5957a','#86938c','#c4a371','#917965'][i]}" d="M0 0H249V${200-i%2*-28}H0Z"/>
 ${Array.from({length:6},(_,j)=>`<path fill="${night&&j%3?'#dab672':'#344448'}" d="M${j*39+11} 15h30v38h-30Z"/>`).join('')}
 <path fill="#293537" d="M11 109H235V211H11Z"/><path fill="#813e30" d="M-6 59L240 63L253 106H-12Z"/>
 <text x="14" y="92" stroke="none" fill="#e5d5ac" font-family="monospace" font-size="25">${t}</text><path fill="none" d="M46 110V207M99 110V209M150 110V201M193 110V205"/>
 <path fill="#938d7e" d="M0 195L254 189L266 219L1 222Z"/></g>`).join('')}
 <path stroke="#242329" stroke-width="8" d="M201 0L216 280M835 0L832 247"/>
 <path fill="none" stroke="#242329" stroke-width="2" d="M0 20Q178 65 201 12Q501 115 835 12Q998 84 1200 21M0 39Q223 9 322 61T840 20L1200 90"/>
 <g transform="translate(668 184)" stroke="#172326" stroke-width="4"><path fill="#d5c5a2" d="M0 85V31H107V0H179L207 43L258 55V88Z"/><path fill="#344347" d="M120 8H174L196 40H120Z"/><circle cx="42" cy="88" r="24"/><circle cx="210" cy="88" r="24"/></g>
 ${Array.from({length:180},(_,i)=>`<path stroke="#23252a55" stroke-width="2" d="M${i*151%1200} ${i*i%314}l${i%14} 2"/>`).join('')}
 ${[6,7,13,17].includes(hour)?'<rect width="1200" height="330" fill="#30465233"/>'+Array.from({length:240},(_,j)=>`<path stroke="#dfe3de77" d="M${j*229%1200} ${j*j*17%330}l-5 15"/>`).join(''):''}
 </svg>`
}
