import {Features} from './features.js'
import {Simulation,init} from './simulation.js'
import {Vector3} from './three.core.js'
import {cityPlan} from './city.js'
import {packFaces} from './transfer.js'
const plan=cityPlan()
let pending=0
let sim, paused=true,slow=false, clock=0,acc=0,epoch=0,free=[],windowStart=0,steps=0,hz=0,scan=false
const dt=1000/60
self.addEventListener('unhandledrejection',e=>postMessage({error:String(e.reason)}))
const ready=init()
function update(){
 if(!sim||paused)return
 const now=performance.now()
 acc=Math.min(70,acc+(now-clock)*(slow?.25:1));clock=now
 let stepsNow=0,started=performance.now()
 while(acc>=dt&&stepsNow<3){sim.step();stepsNow++;steps++;acc-=dt;if(performance.now()-started>12)break}
 if(!stepsNow)return
 if(now-windowStart>500){hz=steps*1000/(now-windowStart);windowStart=now;steps=0}
 // Coalesce poses while the renderer is busy, keeping every topology change.
 if(pending<2||sim.changes.length>4000)send()
}
function send(){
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
 postMessage({epoch,buf,j,tick:sim.tick,extras:sim.features.snapshot(),polygons,focus:scan?sim.inspect():null,changes:sim.changes,events:sim.events,eye:[t.x,t.y+.795,t.z],
  stats:[sim.destroyed,sim.graph.broken,sim.bodies.size,active,sim.physics||0,hz,sim.scan.mode,sim.fractures,sim.n.length-sim.base,sim.rims.size,sim.resident.size,sim.trails,sim.masonry.active.size,sim.masonry.released,sim.damage.scarCount,sim.damage.splits,sim.cutVolume,sim.cutError,sim.rejectedCuts,sim.masonry.bonded,sim.masonry.skipped],
  held:target?[target.x,target.y,target.z]:null,rockets:sim.rockets.map(r=>r.p.toArray())},polygons?[buf.buffer,polygons.buffer]:[buf.buffer])
 sim.changes=[];sim.events=[]
}
self.onmessage=async({data:d})=>{
 await ready
 if(d.init){
  hz=0;pending=0;
  sim?.dispose();epoch=d.epoch;sim=new Simulation(plan,d.boxes,d.spawn);new Features(sim,d.scenery);paused=true;acc=0;send();return
 }
 if(d.buf){if(d.epoch===epoch)pending=Math.max(0,pending-1);if(free.length<3)free.push(d.buf);return}
 if(!sim||epoch!==d.epoch)return
 if(d.releaseBall)sim.damage.dropBall()
 if(d.action)sim.features.act(d.action,new Vector3(...(d.origin||[0,0,0])),new Vector3(...(d.dir||[0,0,-1])),d.args)
 if(d.travel){sim.features.act('exit');sim.features.act('cancel');sim.travel(...d.travel);send()}
 if(d.look)sim.input.dir=d.look
 if(d.scan!==undefined){scan=d.scan;if(paused)send()}
 if(d.pause!==undefined){paused=d.pause;clock=windowStart=performance.now();steps=0;if(paused&&sim.changes.length)send()}
 if(d.slow!==undefined)slow=d.slow
 if(d.drop)sim.held=null
 if(d.input){if(sim.input.jump)d.input.jump=true;sim.input=d.input}
 if(d.distance)sim.holdDist=Math.max(2,Math.min(12,sim.holdDist+d.distance))
 if(d.fire!==undefined)sim.fire(d.fire,new Vector3(...d.origin),new Vector3(...d.dir),d.xray,d.loose)
}
setInterval(update,6)
