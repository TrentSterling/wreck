import {kernelStats} from './kernel.js?v=60'
import {Features} from './features.js?v=61'
import {Simulation,init} from './simulation.js?v=61'
import {Vector3} from './three.core.js'
import {cityPlan} from './city.js?v=60'
import {packFaces,transfers} from './transfer.js?v=55'
// Let the WASM compiler get started while the JS thread lays out the city.
// Exercise the cold Rapier contact, dent, plug and transfer paths in an
// isolated world while the main thread loads. Never touch the live city.
const ready=init().then(()=>{
 const floor={id:0,mat:'concrete',role:'foundation',core:true,lot:0,x:0,y:-.1,z:0,w:2,h:.2,d:2}
 const post={...floor,id:1,role:'frame',w:.506,h:3.7,d:.506,y:1.85,tier:1}
 const probe=new Simulation({nodes:[floor,post],edges:[0,1],lots:[[0,2]]},[],[0,.94,2])
 try{
  for(let i=0;i<2;i++){
   probe.fire(0,new Vector3(0,1.65,2),new Vector3(0,0,-1))
   packFaces(probe.changes);probe.changes.length=0
   probe.step()
  }
 }finally{probe.dispose()}
})
const planStart=performance.now(),plan=cityPlan(),planMs=performance.now()-planStart
let pending=0,timer=null,dirty=false,initMs=0,batchMs=0,snapshotMs=0,stalls=0
const maxPending=2,maxChanges=2048,maxEvents=512
let hammerMs=0
let sim, paused=true,slow=false, clock=0,acc=0,epoch=0,free=[],windowStart=0,steps=0,hz=0,scan=false
const dt=1000/60
self.addEventListener('unhandledrejection',e=>postMessage({error:String(e.reason)}))
// Returned pose buffers are acknowledgements. Never put a third frame
// in the renderer queue, even when a slow GPU is handling a large collapse.
function schedule(){
 if(!sim||paused||timer!==null)return
 if(pending>=maxPending&&(sim.changes.length>=maxChanges||sim.events.length>=maxEvents)){
  stalls++
  return // the next acknowledgement restarts the clock
 }
 const wait=(dt-acc)/(slow?.25:1)-(performance.now()-clock)
 timer=setTimeout(update,Math.max(1,Math.ceil(wait)))
}
function cancel(){
 if(timer!==null)clearTimeout(timer)
 timer=null
}
function update(){
 timer=null
 if(!sim||paused)return
 const now=performance.now()
 acc=Math.min(70,acc+(now-clock)*(slow?.25:1));clock=now
 let stepsNow=0,started=performance.now()
 while(acc>=dt&&stepsNow<3){
  sim.step();stepsNow++;steps++;acc-=dt
  if(performance.now()-started>12||sim.changes.length>=maxChanges||sim.events.length>=maxEvents)break
 }
 if(!stepsNow){schedule();return}
 batchMs=performance.now()-started
 if(now-windowStart>500){hz=steps*1000/(now-windowStart);windowStart=now;steps=0}
 // Coalesce poses while the renderer is busy, keeping every topology change.
 send()
 schedule()
}
function send(){
 if(pending>=maxPending){dirty=true;return}
 dirty=false
 const start=performance.now()
 const t=sim.player.translation(),n=sim.bodies.size*8
 let buf=free.pop()
 if(!buf||buf.length<n)buf=new Float32Array(Math.max(1024,Math.ceil(n*1.5)))
 let j=0,active=0
 for(const g of sim.bodies.values()){
  const sleep=g.frozen||g.rb.isSleeping()
  if(sleep&&g.sleep)continue
  g.sleep=sleep;if(!sleep)active++
  const t=g.rb.translation(),q=g.rb.rotation()
  buf[j++]=g.id;buf[j++]=t.x;buf[j++]=t.y;buf[j++]=t.z;buf[j++]=q.x;buf[j++]=q.y;buf[j++]=q.z;buf[j++]=q.w
 }
 const target=sim.held?.rb.translation()
 const polygons=packFaces(sim.changes)
 pending++
 postMessage({epoch,workerStats:[planMs,initMs,batchMs,snapshotMs,stalls,kernelStats(),hammerMs],buf,j,tick:sim.tick,extras:sim.features.snapshot(),polygons,focus:scan?sim.inspect():null,changes:sim.changes,events:sim.events,eye:[t.x,t.y+.795,t.z],
  stats:[sim.destroyed,sim.graph.broken,sim.bodies.size,active,sim.physics||0,hz,sim.scan.mode,sim.fractures,sim.n.length-sim.base,sim.rims.size,sim.resident.size,sim.trails,sim.masonry.active.size,sim.masonry.released,sim.damage.scarCount,sim.damage.splits,sim.cutVolume,sim.cutError,sim.rejectedCuts,sim.masonry.bonded,sim.masonry.skipped],
  held:target?[target.x,target.y,target.z]:null,rockets:sim.rockets.map(r=>r.p.toArray())},transfers(buf,polygons,sim.changes))
 snapshotMs=performance.now()-start
 sim.changes.length=sim.events.length=0
}
self.onmessage=async({data:d})=>{
 await ready
 if(d.init){
  cancel()
  const start=performance.now()
  hammerMs=hz=pending=stalls=batchMs=snapshotMs=steps=0
  dirty=false
  sim?.dispose();epoch=d.epoch;sim=new Simulation(plan,d.boxes,d.spawn);new Features(sim,d.scenery);paused=true;acc=0;initMs=performance.now()-start;send();return
 }
 if(d.buf){
  if(d.epoch!==epoch)return
  pending=Math.max(0,pending-1)
  if(free.length<maxPending)free.push(d.buf)
  if(dirty)send()
  schedule()
  return
 }
 if(!sim||epoch!==d.epoch)return
 if(d.releaseBall)sim.damage.dropBall()
 if(d.action)sim.features.act(d.action,new Vector3(...(d.origin||[0,0,0])),new Vector3(...(d.dir||[0,0,-1])),d.args)
 if(d.travel){sim.features.act('exit');sim.features.act('cancel');sim.travel(...d.travel);send()}
 if(d.look)sim.input.dir=d.look
 if(d.scan!==undefined){scan=d.scan;if(paused&&scan)send()}
 if(d.pause!==undefined){paused=d.pause;clock=windowStart=performance.now();steps=0;if(paused){cancel();if(sim.changes.length||sim.events.length)send()}}
 if(d.slow!==undefined)slow=d.slow
 if(d.drop)sim.held=null
 if(d.input){if(sim.input.jump)d.input.jump=true;sim.input=d.input}
 if(d.distance)sim.holdDist=Math.max(2,Math.min(12,sim.holdDist+d.distance))
 if(d.fire!==undefined){
  const start=performance.now()
  sim.fire(d.fire,new Vector3(...d.origin),new Vector3(...d.dir),d.xray,d.loose)
  if(d.fire===0)hammerMs=performance.now()-start
 }
 if(d.pause!==undefined||d.slow!==undefined){cancel();schedule()}
}
