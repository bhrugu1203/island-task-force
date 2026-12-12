// Poster drawn at logical 1600 x 900
export function coast(c:CanvasRenderingContext2D,l:ReturnType<typeof import("./sky").light>){
let seed=452
const r=()=> (seed=seed*16807%2147483647)/2147483647
function path(color:string,p:string){c.fillStyle=color;c.fill(new Path2D(p))}
function rect(color:string,...a:[number,number,number,number]){c.fillStyle=color;c.fillRect(...a)}
function grad(y:number,h:number,colors:string[]){
 const g=c.createLinearGradient(0,y,0,y+h)
 colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));c.fillStyle=g;c.fillRect(0,y,1600,h)
}
grad(0,600,l.sky)
const glow=c.createRadialGradient(1140,420,100,1140,420,520)
glow.addColorStop(0,l.glow);glow.addColorStop(1,'#ff603000');c.fillStyle=glow;c.fillRect(0,0,1600,600)
c.beginPath();c.arc(1140,l.y,l.night?48:154,0,7);c.fillStyle='#fff5bf';c.fill()
for(let i=0;i<68;i++){
 const x=r()*1700,y=70+r()*435,w=25+r()*275
 c.save();c.translate(x,y);c.scale(w/200,.1+r()*.65)
 path(y<300?'#ffbc8440':'#ff8b4566','M-140 0Q-80 -7 -56 -6Q-36 -28 10 -17Q39 -50 98 -12L200 0Z');c.restore()
}
for(let j=0;j<3;j++){
 let p='M0 600'
 for(let x=0;x<=1600;x+=4){
 let y=540-110*Math.exp(-(((x-450)/330)**2))-Math.max(0,1-Math.abs(x-1430-j*80)/400)*(160-j*36)+Math.sin(x/61)*13+Math.sin(x/19)*4+r()*7+j*21
 p+='L'+x+' '+y
 }
 path(['#af5151','#693c50','#203143'][j],p+'V620H0Z')
}
for(let j=0;j<3;j++)for(let x=0;x<1060-j*50;){
 const w=8+r()*34,y=590-(18+r()*155)*(1-j*.23)*Math.min(1,(1080-x)/210)
 const color=['#794354','#363348','#102534'][j]
 rect(color,x,y,w,610-y);rect(color,x+w*.15,y-6,w*.6,7)
 rect(l.night?'#fe329f':'#ff9759',x+w-3,y,3,590-y)
 for(let a=x+3;a<x+w-4;a+=5)for(let b=y+5;b<586;b+=8)if(r()<.45)rect(l.night?(r()<.5?'#68ffff':'#ff5ec2'):r()<.5?'#ffce78':'#ef7164',a,b,3,3)
 x+=w+r()*10
}
grad(590,310,[l.night?'#57256a':l.glow,'#297882','#064757','#031d2e'])
for(let i=0;i<6600;i++){
 let x=r()*1600,d=r()**2*310
 rect(Math.abs(x-1140)<r()*(55+d*.84)?(l.night?'#ea45be':l.glow):(r()<.3?'#70e5d451':'#061d395e'),x,590+d,2+r()*(8+d*.13),.5+d*.006)
}
const dark='#041825'
function palm(x:number,y:number,s:number){
 c.save();c.translate(x,y);c.scale(s,s)
 path(dark,'M-8 0Q-120 280 -90 800H-24Q-95 300 10 0Z')
 for(let i=0;i<13;i++){
 c.save();c.scale(i%2?1:-1,1);c.rotate(-1.15+i*.17)
 const l=170+r()*190
 for(let t=0;t<1;t+=.013){
 let u=l*t,v=l*(t*t*.78-t*.63),h=(18+r()*52)*Math.sin(t*3.14)**.55
 path(dark,`M${u-4} ${v+4}l6 -9q${h*.45} 3 ${h*.74} ${h}Z`)
 }
 c.restore()
 }
 c.restore()
}
palm(1540,508,.63);palm(1510,167,1.22);palm(75,48,1.6);palm(90,562,.7)
path(dark,'M1050 900L1290 826L1360 820L1490 776L1600 732V900Z')
for(let i=0;i<580;i++){
 let x=1140+r()*460,y=905-(x-1100)*.3
 path(dark,`M${x} ${y}q-20 -40 ${r()*110-55} -${r()*75}l10 80Z`)
}
rect(l.tint,0,0,1600,900)
// Air unit
c.save();c.translate(1060,338);c.rotate(-.16)
path(dark,'M-112 23Q-108 1 -65 -22L-10 -29L-22 -42H48L67 -24L182 -30L200 -61H212L207 -14L222 -4H194L176 -17L64 -3Q46 31 9 36H-90Q-119 33 -112 23 M1 -36V-64H8V-36 M-185 -62L5 -66L192 -62L5 -60Z')
path('#ffb750','M-101 12L-63 -17L-51 -17L-56 10Z M-50 10L-44 -18L-20 -19L-17 8Z M-8 -18H14V4H-8Z')
c.strokeStyle=dark;c.lineWidth=4;c.stroke(new Path2D('M-61 31L-70 50M12 31L19 50M-101 44Q-97 51 -88 50H51M186 -45L219 -7M182 -10L220 -43'))
rect('#ff3045',196,-64,12,5);c.restore()
}
