import {paper,markSvg} from './paper'
import {markSearch} from './find'
import {fx} from './sound'
import {type CaseFile,type Exhibit,type Point,type Stroke,type Side, type Desk} from './model'

type Mode='move'|'lens'|'highlight'
const clamp=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,v))
export const viewport=()=>'<div class="viewport" tabindex="0" aria-label="Document. Pinch or use plus and minus to zoom. Drag to pan."><div class="piece"></div><i class="pan-rail" aria-hidden="true" hidden></i><div class="glass" hidden aria-hidden="true"><div></div></div></div>'
export const mid=(a:Point,b:Point)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2})
export const dist=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y)
export function focusPoint(center:Point,scale:number,old:Point,now:Point,ratio:number) {
  return {x:now.x+(center.x-old.x)*ratio/scale,y:now.y+(center.y-old.y)*ratio/scale}
}
export function reader(root:HTMLElement,file:CaseFile,d:Exhibit,memo:Desk,save:()=>void,turn?:(delta:number)=>void,onFlip?:(back:boolean)=>void,reverse=false,search=''){
  const view=root.querySelector<HTMLElement>('.viewport')!
  const item=view.querySelector<HTMLElement>('.piece')!
  const rail=view.querySelector<HTMLElement>('.pan-rail')!
  const glass=view.querySelector<HTMLElement>('.glass')!
  const under=glass.firstElementChild as HTMLElement
  if(d.kind==='receipt')item.classList.add('receipt')
  const indicator=root.querySelector<HTMLElement>('.side-indicator')!
  let mode:Mode='move',side:Side=reverse?'back':'front',scale=1,x=0,y=0,w=0,h=0,sw=0
  let drawing:Stroke|null=null,lastTap=0,down:Point|null=null
  const pointers=new Map<number,Point>()
  const key=()=>d.id+'-'+side
  const strokes=()=>memo.highlights[key()]??[]
  const at=(e:PointerEvent|WheelEvent)=>{
    const r=view.getBoundingClientRect()
    return {x:e.clientX-r.left,y:e.clientY-r.top}
  }
  function coord(p:Point){
    const f=360/(sw*scale)
    return {x:Math.round(clamp((p.x-x)*f+180,0,360)),y:Math.round(clamp((p.y-y)*f+240,0,480))}
  }
  function update(){
    const ix=Math.max(0,(sw*scale-w)/2),iy=Math.max(0,(sw*scale*4/3-h)/2)
    x=clamp(x,w/2-ix,w/2+ix);y=clamp(y,h/2-iy,h/2+iy)
    item.style.width=under.style.width=sw+'px'
    item.style.transform=`translate3d(${x-sw/2}px,${y-sw*2/3}px,0) scale(${scale})`
    const browsing=turn&&side==='front'&&mode==='move'&&scale===1
    const browseText=matchMedia('(pointer:coarse), (max-width:760px)').matches?'← Swipe →':'← → Browse'
    const status=browsing?browseText:[side==='back'?'Reverse':'Front',Math.round(scale*100)+'%',mode==='move'?'':mode==='lens'?'Lens':'Marker'].filter(Boolean).join(' · ')
    if(indicator.textContent!==status)indicator.textContent=status
    view.dataset.mode=mode
    rail.hidden=iy<1
    if(iy>=1){
       const total=h+2*iy
       rail.style.height=h*h/total+'px'
       rail.style.top=(total/2-y)*h/total+'px'
    }
  }
  function fit(whole=false){
    w=view.clientWidth;h=view.clientHeight
    // In a sideways phone viewport, fitting a full sheet can leave six-pixel type.
    // Start at the top of a readable sheet. A vertical swipe follows the paper.
    const compact=!whole&&(h<244||matchMedia('(orientation:landscape) and (max-height:550px)').matches)
    const shortWidth=compact?Math.min(w-22,348):0
    sw=Math.max(1,shortWidth,Math.min(w-12,(h-16)*.75,660))
    scale=1;x=w/2;y=Math.max(h/2,sw*2/3);glass.hidden=true;update()
  }
  function drawPage(){
    item.innerHTML=markSearch(paper(file,d,side,strokes()),side==='front'?search:'')
    under.innerHTML=item.innerHTML
    under.className='underlay'
    item.dataset.side=side
    fx('paper')
    fit()
  }
  function zoom(value:number,from={x:w/2,y:h/2},to=from){
    const target=clamp(value,1,5)
    const pt=focusPoint({x,y},scale,from,to,target)
    x=pt.x;y=pt.y;scale=target;glass.hidden=true;update()
  }
  function lens(p:Point){
    glass.hidden=false
    const r=glass.clientWidth/2,z=scale*2.15
    const lx=clamp(p.x,r+4,w-r-4),ly=clamp(p.y-60,r+4,h-r-4)
    glass.style.left=lx+'px';glass.style.top=ly+'px'
    under.style.transform=`translate(${r-sw/2+(x-p.x)*2.15}px,${r-sw*2/3+(y-p.y)*2.15}px) scale(${z})`
  }
  function marks(){
    item.querySelector('.marks')!.innerHTML=markSvg(drawing?[...strokes(),drawing]:strokes())
  }
  function finish(){
    if(!drawing)return
    if(drawing.length===1)drawing.push({x:Math.min(360,drawing[0].x+16),y:drawing[0].y})
    memo.highlights[key()]=[...strokes().slice(-79),drawing]
    drawing=null;save();marks();under.innerHTML=item.innerHTML;update()
  }
  function use(which:string){
    glass.hidden=true
    if(which==='minus'||which==='plus')zoom(scale*(which==='plus'?1.42:1/1.42))
    if(which==='fit')fit(true)
    if(which==='flip'){
      side=side==='front'?'back':'front'
      if(side==='back'&&!memo.turned.includes(d.id))memo.turned.push(d.id)
      onFlip?.(side==='back');save()
      drawPage()
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)item.animate([{scale:'0.06 1'},{scale:'1 1'}],{duration:240,easing:'ease-out'})
    }
    if(which==='highlight'||which==='lens'){
      mode=mode===which?'move':which
      if(mode==='lens')lens({x:w/2,y:h/2})
    }
    if(which==='undo'){
      strokes().pop();save();marks();under.innerHTML=item.innerHTML
    }
    update()
  }
  view.onpointerdown=e=>{
    if(e.button!==0)return
    e.preventDefault()
    view.setPointerCapture(e.pointerId)
    const p=at(e)
    pointers.set(e.pointerId,p)
    if(pointers.size>1){drawing=null;marks();glass.hidden=true;down=null;return}
    down=p
    if(mode==='highlight')drawing=[coord(p)]
    if(mode==='lens')lens(p)
  }
  view.onpointermove=e=>{
    const p=at(e),old=pointers.get(e.pointerId)
    if(!old){if(mode==='lens'&&e.pointerType==='mouse'&&!pointers.size)lens(p);return}
    pointers.set(e.pointerId,p)
    if(pointers.size===2){
      const other=[...pointers.entries()].find(([id])=>id!==e.pointerId)![1]
      zoom(scale*dist(p,other)/Math.max(1,dist(old,other)),mid(old,other),mid(p,other))
    }else if(pointers.size===1){
      if(drawing){
        const q=coord(p)
        if(drawing.length<600&&dist(q,drawing[drawing.length-1])>=1){drawing.push(q);marks()}
      }else if(mode==='move'){x+=p.x-old.x;y+=p.y-old.y;update()}
      else if(mode==='lens')lens(p)
    }
  }
  view.onpointerup=e=>{
    if(mode==='move'&&down&&scale===1&&turn){
      const end=at(e),dx=end.x-down.x,dy=end.y-down.y
      if(Math.abs(dx)>Math.max(50,Math.abs(dy)*1.8)){
        pointers.delete(e.pointerId);down=null;turn(dx<0?1:-1);return
      }
    }
    if(mode==='move'&&down&&dist(down,at(e))<6){
      if(performance.now()-lastTap<325&&lastTap>0){zoom(scale>1?1:2.1,at(e));lastTap=0}
      else lastTap=performance.now()
    }
    pointers.delete(e.pointerId);down=null;finish()
  }
  view.onlostpointercapture=view.onpointercancel=e=>{pointers.delete(e.pointerId);finish()}
  view.onwheel=e=>{
    e.preventDefault()
    if(scale===1&&!rail.hidden&&!e.ctrlKey){y-=e.deltaY;update();return}
    zoom(scale*Math.exp(-e.deltaY*.002),at(e))
  }
  view.onkeydown=e=>{
    const k=e.key
    if(k==='+'||k==='=')use('plus')
    if(k==='-')use('minus')
    if(k==='0')fit()
    if(k.startsWith('Arrow')){
      e.preventDefault()
      if(turn&&mode==='move'&&scale===1&&(k==='ArrowLeft'||k==='ArrowRight')){turn(k==='ArrowLeft'?-1:1);return}
      x+=k==='ArrowLeft'?45:k==='ArrowRight'?-45:0;y+=k==='ArrowUp'?45:k==='ArrowDown'?-45:0;update()
    }
  }
  drawPage()
  const observer=new ResizeObserver(()=>fit())
  observer.observe(view)
  return {dispose:()=>observer.disconnect(), use, mode:()=>mode}
}
