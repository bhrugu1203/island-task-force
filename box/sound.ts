import {read,write} from './model'
let audio:AudioContext|undefined
let enabled=read('itf.boxes.audio',true)
export const soundOn=()=>enabled
export function toggleSound(){enabled=!enabled;write('itf.boxes.audio',enabled);if(!enabled)void audio?.suspend();else fx('paper')}
export function fx(event:'paper'|'stamp'|'tear'|'pin'|'thread'|'miss'|'chime'|'rain'|'wash'|'sting'|'door'|'box'){
 if(!enabled)return
 try {
  const a=audio??=new AudioContext()
  if(a.state==='suspended')void a.resume()
  const t=a.currentTime
  const tone=(freq:number,end:number,d:number,v:number,wait=0)=>{
    const o=a.createOscillator(),amp=a.createGain()
    o.frequency.setValueAtTime(freq,t+wait);o.frequency.exponentialRampToValueAtTime(end,t+wait+d)
    amp.gain.setValueAtTime(.001,t+wait);amp.gain.linearRampToValueAtTime(v,t+wait+.009);amp.gain.exponentialRampToValueAtTime(.0001,t+wait+d)
    o.connect(amp).connect(a.destination)
    o.start(t+wait);o.stop(t+wait+d)
  }
  const rasp=(freq:number,d:number,v:number,wait=0)=>{
    const n=Math.ceil(a.sampleRate*d),buf=a.createBuffer(1,n,a.sampleRate)
    const channel=buf.getChannelData(0)
    for(let i=0;i<n;i++)channel[i]=(Math.random()*2-1)*Math.pow(Math.sin(Math.PI*i/n),.6)
    const noise=a.createBufferSource(),filter=a.createBiquadFilter(),amp=a.createGain()
    noise.buffer=buf;filter.type='bandpass'
    filter.frequency.setValueAtTime(freq,t+wait);filter.frequency.exponentialRampToValueAtTime(freq*.4,t+wait+d)
    amp.gain.value=v
    noise.connect(filter).connect(amp).connect(a.destination);noise.start(t+wait)
  }
  switch(event){
    case 'paper':rasp(3800,.1,.08);rasp(2900,.13,.056,.07);break
    case 'rain':rasp(2800,1.85,.12);rasp(6100,1.4,.056,.15);tone(94,59,1.8,.05);break
    case 'wash':rasp(720,1.7,.148);rasp(1300,1.45,.09,.25);tone(111,77,1.9,.052);break
    case 'sting':tone(110,73,1.4,.13);tone(165,147,1.2,.072,.04);tone(391,369,.75,.065,.1);break
    case 'door':rasp(420,.22,.38,.44);tone(148,42,.3,.25,.5);tone(879,440,.064,.07,.81);break
    case 'stamp':tone(158,48,.26,.25);rasp(900,.095,.54);tone(229,88,.09,.08,.08);break
    case 'tear':for(let j=0;j<16;j++)rasp(1900+600*Math.sin(j*4),.032,.25,.022*j);break
    case 'pin':tone(740,280,.085,.09);rasp(1350,.052,.11);break
    case 'thread':tone(390,320,.4,.08);tone(782,640,.28,.036);break
    case 'miss':tone(142,108,.27,.065);break
    case 'box':rasp(1100,.33,.25);tone(105,46,.35,.19,.11);break
    case 'chime':[196,294,330,392,493.88,587].forEach((hz,i)=>tone(hz,hz*.997,.8,.065,i*.097))
  }
 }catch{/* Browsers may disallow playback until a gesture. The visual result still appears. */}
}
