// Seamless grain, flecks and press noise, generated once and reused by every page.
export function materials(){
  let seed=8117
  const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
  const tile=(name:string,w:number,h:number,paint:(ctx:CanvasRenderingContext2D)=>void)=>{
    const el=document.createElement('canvas')
    el.width=w;el.height=h
    const ctx=el.getContext('2d')
    if(!ctx)return
    paint(ctx)
    document.documentElement.style.setProperty('--'+name,'url('+el.toDataURL('image/jpeg',.86)+')')
  }
  tile('grain',256,256,c=>{
    const px=c.createImageData(256,256)
    for(let i=0;i<px.data.length;i+=4){
      const v=130+((rnd()+rnd())-1)*122
      px.data.set([v,v,v,255],i)
    }
    c.putImageData(px,0,0)
    for(let i=0;i<110;i++) {
      c.fillStyle=rnd()>.6?'#170b00':'#fff'
      c.fillRect(rnd()*256,rnd()*256,rnd()*6,.7)
    }
  })
  tile('wood',1072,600,c=>{
    const px=c.createImageData(1072,600),arr=px.data
    for(let x=0;x<1072;x++){
      const phase=x*Math.PI/536
      for(let y=0;y<600;y++){
        const t=y%150, plank=Math.floor(y/150)
        const a=y+.18*Math.sin(phase*24+y/6)+2*Math.sin(phase*4+plank+t*.06)+8*Math.cos(phase*2+plank+t*.023)
        const streak=4*Math.sin(a*.96)+2*Math.cos(4.1*a)+Math.sin(.31*a)*3+Math.sin(a*.12)*5
        const l=streak+5*Math.sin(phase+.032*a)+[6,-7,2,-3][plank]+(rnd()-.5)*14+(t<2?-44:t===2?29:0)
        const j=(y*1072+x)*4
        arr[j]=130+l;arr[j+1]=78+l*.75;arr[j+2]=49+l*.5;arr[j+3]=255
      }
    }
    c.putImageData(px,0,0)
    for(let i=0;i<1650;i++){
      c.strokeStyle=i%3?'#3d150c25':'#ffc98722';c.lineWidth=rnd()+.3
      const x=rnd()*1072,y=rnd()*600
      c.beginPath();c.moveTo(x,y);c.lineTo(x+110*rnd(),y+3*rnd()-1.5);c.stroke()
    }
  })
  tile('cork',384,384,c=>{
    c.fillStyle='#ac7148';c.fillRect(0,0,384,384)
    for(let i=0;i<18000;i++){
      const x=rnd()*384,y=rnd()*384
      c.fillStyle=['#69361d88','#e9b36966','#fcdd992a','#3b1d1077','#85472455'][i%5]
      c.beginPath();c.moveTo(x,y);c.lineTo(x+8*rnd()-4,y-rnd()*6);c.lineTo(x+7*rnd()-2,y+rnd()*6);c.fill()
    }
  })
}
