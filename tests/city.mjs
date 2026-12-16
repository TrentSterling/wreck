import assert from 'node:assert/strict'
import {cityPlan} from '../docs/city.js'
import {Simulation,init} from '../docs/simulation.js'
import {packFaces,unpackFaces} from '../docs/transfer.js'
import {Structure} from '../docs/structure.js'
import {Vector3} from '../docs/three.core.js'
const v=(...args)=>new Vector3(...args)
const plan=cityPlan()
assert.equal(plan.sites.length,150)
assert.equal(new Set(plan.sites.map(s=>s.address)).size,150)
const a=new Structure(plan)
assert(a.dist.every(d=>d>0),'all lots supported')
for(let h=0;h<3;h++)for(let s of [-1,1]){
 const face=plan.nodes.find(n=>n.lot===h&&n.y>4&&n.z===s*(h?4.205:4.206))
 assert(face)
 let support
 a.each(face.id,v=>{if(plan.nodes[v].mat==='siding')support=v})
 assert(support)
 a.isolate(support);a.gone[support]=1
 const pieces=a.detach(h)
 assert(pieces.some(ids=>ids.includes(face.id)&&ids.length===(h?12:7)))
}
console.log('All six attic fixtures released with the siding behind them.')
await init()
const sim=new Simulation(plan,[],[4.25,.86,17.35])
console.log(plan.nodes.length,'members',plan.edges.length/2,'joints',sim.resident.size,'resident lots')
const impacts=[]
for(const kind of new Set(plan.sites.map(s=>s.kind))){
 const site=plan.sites.find(s=>s.kind===kind),{x,z,facing,id}=site
 sim.travel(x+2.1,z+facing*15.3)
 assert(sim.resident.has(id));const dir=v(0,0,-facing)
 const hit=sim.cast(v(x+(kind==='gantry'?-4:2.1),2.8,z+facing*12),dir,20)
 assert(hit?.id!=null,kind+' no hit')
 assert.equal(sim.n[hit.id].lot,id)
 sim.explode(hit.point)
 for(let i=0;i<3;i++)sim.step()
 const slab=packFaces(sim.changes)
 if(slab){
  const frame=structuredClone({slab,changes:sim.changes},{transfer:[slab.buffer]})
  unpackFaces(frame.changes,frame.slab)
  for(const [op,p] of frame.changes)if(op==='extra'){
   assert(p.faces.length>=4)
   for(const f of p.faces)assert(f.xyz.length>=9&&f.xyz.every(Number.isFinite))
  }
 }
 sim.changes=[];sim.events=[]
 const [start,end]=plan.lots[id]
 const gone=Array.from(sim.graph.gone.subarray(start,end)).reduce((a,b)=>a+b,0)
 assert(gone>0);console.log(kind,'lost',gone,'of',end-start)
 impacts.push(id)
}
sim.travel(135,128)
for(let i=0;i<370;i++){sim.step();sim.changes=[];sim.events=[]}
assert(sim.resident.size<35)
for(const h of impacts){
 const s=plan.sites[h]
 sim.travel(s.x,s.z+15*s.facing)
 const [start,end]=plan.lots[h]
 for(let i=start;i<end;i++)if(sim.graph.gone[i])assert(!sim.colliders[i]||sim.owners[i],'static member came back')
}
console.log('Return travel preserved damage in all building families')
sim.dispose()
