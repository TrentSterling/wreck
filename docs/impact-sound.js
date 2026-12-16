// Pre-render resonant strikes and the staggered, quieter secondary contacts
// into stereo buffers. A shower of fragments has the cost of one sample.
// Rows are [frequency, decay seconds, amplitude] for the leading impact.
const presets={
 glass:[[1340,.028,.38],[3017,.12,.62],[4156,.14,.35],[5890,.092,.39],[7765,.083,.2]],
 metal:[[157,.115,.54],[314,.085,.26],[478,.29,.63],[719,.28,.43],[1191,.21,.3],[2137,.14,.21],[3334,.11,.15]],
 brick:[[223,.033,.46],[418,.047,.45],[743,.023,.56],[1245,.013,.4],[2380,.013,.21]],
 concrete:[[108,.051,.73],[206,.035,.55],[372,.023,.48],[713,.013,.38],[1634,.008,.28]],
 wood:[[142,.042,.5],[262,.055,.7],[471,.032,.48],[818,.022,.37],[1840,.009,.14]],
 roof:[[184,.044,.46],[317,.024,.5],[661,.018,.31],[2451,.007,.18]]
}
const rate=24000
// AudioBuffer can be populated before the first user gesture. Only playback
// and creating the live AudioContext need to wait for the Play button.
const samples={}
export async function bakeImpacts(camera,rand,yieldFrame){
 if(!globalThis.AudioBuffer)return
 const bank=impactSound({createBuffer:(numberOfChannels,length,sampleRate)=>
  new AudioBuffer({numberOfChannels,length,sampleRate})},null,camera,rand)
 for(const key of Object.keys(presets)){
  for(let i=0;i<2;i++)samples[key+i]=bank(key,i)
  await yieldFrame()
 }
}
export function impactSound(ctx,destination,camera,rand){
 const cache={},deadlines={}
 const right=camera.position.clone(),offset=right.clone(),forward=right.clone()
 function render(key,variant){
  const glass=key==='glass',steel=key==='metal',timber=key==='wood'
  const length=steel?1.61:glass?1.43:timber?.95:1.16
  const sample=ctx.createBuffer(2,Math.ceil(rate*length),rate)
  const l=sample.getChannelData(0),r=sample.getChannelData(1)
  // Two-pole recursion lets long, inharmonic partials ring at different
  // rates without evaluating an oscillator per sample or per live brick.
  function mode(start,hz,decay,amp,pan){
   const k=Math.exp(-1/(rate*decay)),w=6.283185*Math.min(hz,rate*.43)/rate
   const a=2*k*Math.cos(w),b=-k*k
   let prev=-Math.sin(w)*amp,now=0
   const end=Math.min(l.length-1,start+Math.ceil(5*rate*decay))
   for(let i=start;i<end;i++){
    const next=a*now+b*prev
    l[i]+=next*(1-pan);r[i]+=next*(1+pan)
    prev=now;now=next
   }
  }
  function grit(start,span,vol,pan,cut){
   let low=0
   const n=Math.round(rate*span),end=Math.min(start+n,l.length)
   for(let i=start;i<end;i++){
    const x=rand(-1,1),t=(i-start)/n
    low+=cut*(x-low)
    const v=(glass||timber?x-low:low)*vol*(1-t)*(1-t)
    l[i]+=v*(1-pan);r[i]+=v*(1+pan)
   }
  }
  const modes=presets[key],bend=variant?.88:1.04
  for(const [hz,tau,g] of modes)mode(0,hz*bend,tau,g,rand(-.09,.09))
  grit(1,.024,1.05,0,.58)
  // Compression arrives before the material opens up. Dense masonry gives
  // a low double knock, timber a rip, and glazing a short high crack.
  if(key==='concrete'||key==='brick'){
   mode(173,72*bend,.084,.63,0)
   mode(611,119*bend,.052,.34,-.04)
   grit(291,.087,.9,.06,.26)
  }else if(steel){
   // Two close bending modes beat against one another as sheet relaxes.
   // Staggered impulses mimic a crease popping through its yield point.
   mode(241,197*bend,.22,.44,-.16)
   mode(261,202*bend,.19,.46,.16)
   for(let i=0;i<5;i++){
    const at=480+i*i*116
    mode(at,(588-i*67)*bend,.024,.37-i*.046,.08)
    grit(at,.023,.41-i*.062,-.12,.6)
   }
  }else if(timber){
   for(let i=0;i<6;i++)grit(70+i*i*41,.019,.89-i*.11,rand(-.41,.41),.17)
  }else if(glass){
   grit(4,.053,1.28,.03,.29)
   mode(12,718*bend,.019,.51,0)
  }
  // Wood breaks in close pairs. Stone loses speed in short, accelerating
  // bounce sequences. Glass scatters into much higher ringing partials.
  const hits=glass?44:steel?8:timber?27:38
  for(let j=0;j<hits;j++){
   const t=(j+rand())/hits,flight=timber?t**1.85*.68:t**1.4*.92
   const at=Math.round((.008+flight)*rate),pan=rand(-.67,.67)
   const amp=(1-.68*t)*rand(.14,.44)
   if(timber){
    const freq=rand(492,2920)
    mode(at,freq,.006,amp,pan)
    grit(at,.015,.85*amp,pan,.23)
    grit(at+Math.floor(rand(76,301)),.009,amp*.57,pan,.28)
   }else if(glass||steel){
    const hz=glass?rand(1640,7200):rand(340,870)
    mode(at,hz,rand(.019,.083),amp*.47,pan)
    mode(at,hz*1.73,.029,amp*.28,pan)
    grit(at,.017,amp*.8,pan,.54)
   }else{
    const hz=rand(337,1825)*(key==='concrete'?.64:1)
    let beat=at
    for(let k=0;k<3;k++){
     const volume=amp*.58**k
     mode(beat,hz,.009,volume,pan)
     grit(beat,.035,volume*1.6,pan,.35)
     beat+=Math.floor(rate*rand(.042,.106)*.49**k)
    }
   }
  }
  // Early reflections give the first transient width without a convolution.
  let peak=.01
  for(let i=l.length-1;i>=0;i--){
   if(i>1171){l[i]+=.108*r[i-1171];r[i]+=.087*l[i-791]}
   peak=Math.max(peak,Math.abs(l[i]),Math.abs(r[i]))
  }
  const gain=.95/peak
  for(let i=0;i<l.length;i++){l[i]*=gain;r[i]*=gain}
  return sample
 }
 if(destination===null)return render
 Object.assign(cache,samples)
 // Compatibility path for contexts lacking the standalone constructor.
 for(const key of Object.keys(presets))for(let v=0;v<2;v++)cache[key+v]??=render(key,v)
 let next=0,nextFront=0,voices=0,serial=0
 function strike(pos,mat,power,front=false){
  const key=mat==='paint'||mat==='siding'?'wood':mat==='plaster'?'concrete':mat
  // Keep two voices free for the player's strikes during a collapse.
  if(!presets[key]||power<.15||voices>=(front?18:16))return
  const now=ctx.currentTime
  if(front?now<nextFront:now<(deadlines[key]||0)||now<next)return
  offset.subVectors(pos,camera.position)
  const range=offset.length()
  if(range>85)return
  if(front)nextFront=now+.042
  deadlines[key]=now+.093;next=now+.041
  const variant=serial++%2,id=key+variant
  const sample=cache[id]
  const source=ctx.createBufferSource(),gain=ctx.createGain(),pan=ctx.createStereoPanner?.()
  source.buffer=sample;source.playbackRate.value=rand(.9,1.14)*(front?1:1.06-.16*power)
  gain.gain.value=(front?.9:.46)*Math.min(1.1,.21+power*.79)/(1+range*.057)
  // Cut the debris tail on taps while preserving the initial attack.
  // A hammer tap on intact metal should still sustain the sheet resonance.
  const when=ctx.currentTime+Math.max(0,range-3)*.0029
  const strength=Math.min(1,power)
  if(strength<.78){
   const release=key==='metal'?.21:key==='glass'?.12:.064
   gain.gain.setTargetAtTime(0,when+release,.026+strength*strength*.32)
  }
  offset.normalize()
  forward.set(0,0,-1).applyQuaternion(camera.quaternion)
  const behind=Math.max(0,-offset.dot(forward))
  const cutoff=14500/(1+.039*range+2.3*behind)
  let lowpass
  if(cutoff<11000){
   lowpass=ctx.createBiquadFilter();lowpass.type='lowpass'
   lowpass.frequency.value=cutoff;lowpass.Q.value=.01
   source.connect(lowpass).connect(gain)
  }else source.connect(gain)
  if(pan){
   right.set(1,0,0).applyQuaternion(camera.quaternion)
   pan.pan.value=.91*offset.dot(right)
   gain.connect(pan).connect(destination)
  }else gain.connect(destination)
  voices++
  source.onended=()=>{voices--;source.disconnect?.();lowpass?.disconnect();gain.disconnect?.();pan?.disconnect?.()}
  source.start(when)
 }
 return strike
}
