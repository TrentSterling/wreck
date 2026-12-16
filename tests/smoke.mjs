import {Simulation,init} from '../docs/simulation.js'
import {streetPlan} from '../docs/blueprint.js'
import {Vector3} from '../docs/three.core.js'
import assert from 'node:assert/strict'
await init()
const v=(...x)=>new Vector3(...x)
const plan=streetPlan()
let time=performance.now()
const sim=new Simulation(plan,[],[0,.87,16])
console.log('init',performance.now()-time,plan.nodes.length,plan.edges.length/2,sim.scan.mode)
assert(sim.graph.dist.every(d=>d>0))
for(let i=0;i<12;i++)sim.step()
console.log('hero hit',sim.cast(v(0,1.6,16),v(0,0,-1),40))
for(const pt of [[0,1.6,4.3],[-3.4,2,4.3],[3.4,2,4.3]]){
 let t=performance.now();sim.explode(v(...pt));console.log('damage ms',performance.now()-t,'affected',sim.destroyed,'bodies',sim.bodies.size,'broken',sim.graph.broken,'strain',sim.strain.size)
 let samples=[]
 for(let i=0;i<120;i++){sim.step();samples.push(sim.physics)}
 console.log('p95',samples.sort((a,b)=>a-b)[113],'bodies',sim.bodies.size,'compound',Math.max(...Array.from(sim.bodies.values(),g=>g.ids.length)),'roof still static',plan.nodes.filter(p=>p.lot===1&&p.role==='roof'&&p.z>3.9&&!sim.graph.gone[p.id]).length)
 assert([...sim.bodies.values()].every(g=>Number.isFinite(g.rb.translation().y)))
}
assert(!sim.n.some(p=>p.lot!==1&&sim.graph.gone[p.id]))
sim.dispose()
