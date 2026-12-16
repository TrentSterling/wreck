import {cityPlan} from '../docs/city.js'
import {streetPlan} from '../docs/blueprint.js'
import {Simulation,init} from '../docs/simulation.js'
import {Vector3} from '../docs/three.core.js'
import assert from 'node:assert/strict'
await init()
const v=(...args)=>new Vector3(...args)
const plan=process.argv.includes('street')?streetPlan():cityPlan()
for(let pass=0;pass<3;pass++){
 const sim=new Simulation(plan,[],[0,.87,16])
 for(let i=0;i<24;i++)sim.step()
 const start=performance.now()
 for(const x of [-15,0,15,3.6,-3.6])sim.explode(v(x,Math.abs(x)===3.6?2:1.6,4.3))
 const spawn=performance.now()-start,count=sim.bodies.size
 const t=[],world=[]
 for(let i=0;i<90;i++){
  const begin=performance.now()
  sim.step()
  t.push(performance.now()-begin);world.push(sim.physics)
 }
 for(const g of sim.bodies.values())assert(Number.isFinite(g.rb.translation().y))
 t.sort((a,b)=>a-b);world.sort((a,b)=>a-b)
 console.log({pass,count,shards:sim.n.length-sim.base,light:sim.trails,spawn:spawn.toFixed(1),p50:t[44].toFixed(1),p95:t[85].toFixed(1),physics95:world[85].toFixed(1),end:sim.bodies.size})
 sim.dispose()
}
