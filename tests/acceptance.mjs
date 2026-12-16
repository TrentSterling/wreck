import {streetPlan} from '../docs/blueprint.js'
import {Simulation,init} from '../docs/simulation.js'
import {Structure} from '../docs/structure.js'
import {Vector3} from '../docs/three.core.js'
import assert from 'node:assert/strict'
await init()
const v=(...a)=>new Vector3(...a)
const plan=streetPlan(), g=new Structure(plan)
for(const p of plan.nodes)if(p.lot===1&&p.role==='frame'&&p.z>=3.9){g.isolate(p.id);g.gone[p.id]=1}
const detached=g.detach(1),largest=Math.max(...detached.map(a=>a.length))
assert(largest>20)
assert(!plan.nodes.some(p=>p.lot===1&&p.role==='roof'&&p.z>=3.9&&!g.gone[p.id]))
assert(!plan.nodes.some(p=>p.lot!==1&&g.gone[p.id]))
console.log('Front roof released, largest assembly',largest)
const starts=[],memory=[]
for(let k=0;k<20;k++){
 const start=performance.now()
 const s=new Simulation(streetPlan(),[],[0,.87,16])
 starts.push(performance.now()-start)
 assert(s.graph.dist.every(n=>n>0));assert.equal(s.bodies.size,0);assert.equal(s.graph.broken,0)
 s.explode(v(0,1.6,4.3));s.step();s.dispose();global.gc?.()
 memory.push(process.memoryUsage().heapUsed)
}
console.log('20 resets, p95 ms',starts.sort((a,b)=>a-b)[18].toFixed(2),'heap MB',memory.map(m=>Math.round(m/1e5)/10))
const s=new Simulation(plan,[],[0,.87,16])
for(let x of [-15,0,15])s.explode(v(x,1.6,4.3))
s.explode(v(3.6,2,4.3));s.explode(v(-3.6,2,4.3))
const ms=[]
for(let i=0;i<90;i++){
 const t=performance.now();s.step();ms.push(performance.now()-t)
 if(i%30===0)console.log('tick',i,'bodies',s.bodies.size,'active',Array.from(s.bodies.values()).filter(g=>!g.rb.isSleeping()).length)
}
console.log('full sim worker step p95 ms',ms.sort((a,b)=>a-b)[85])
s.dispose()
