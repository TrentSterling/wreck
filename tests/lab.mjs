import assert from 'node:assert/strict'
import {cityPlan} from '../docs/city.js'
import {Simulation,init} from '../docs/simulation.js'
import {Features} from '../docs/features.js'
import {Vector3 as V} from '../docs/three.core.js'
await init()
const plan=cityPlan(),site=plan.sites.find(q=>q.lab),{x:X,z:Z}=site
assert.equal(site.id,65)
const s=new Simulation(plan,[],[X,.94,Z+10.35])
new Features(s,[])
function advance(n){while(n--){s.step();s.changes.length=s.events.length=0}}
try{
 s.collapse.assess(site.id)
 assert.equal(s.strain.size,0)
 assert(s.graph.dist.every(x=>x))
 const samples=[[-2.55,6.8,'concrete'],[2.55,6.8,'plaster'],[5.46,6.04,'glass'],[-1.65,-2.28,'concrete']]
 for(const [i,pair] of [['brick','metal'],['wood','concrete'],['roof','fabric'],['concrete','paint']].entries()){
  for(const k of [-1,1])samples.push([k*3.7,1.94-3.3*i,pair[(k+1)/2],k])
 }
 for(const [x,z,mat,k] of samples){
  s.travel(X+x,Z+z);advance(28)
  const o=new V().copy(s.player.translation());o.y+=.795
  const hit=s.cast(o,k?new V(k,0,0):new V(0,0,-1),3.35,false,true)
  assert.equal(s.n[hit?.id]?.mat,mat)
 }
 s.travel(X,Z+10.35);advance(25)
 s.input.move=[0,-5.3];advance(144)
 assert(s.player.translation().z<Z-1.86)
 s.input.move=[0,0]
 const tower=plan.nodes.filter(p=>p.lot===site.id&&p.role==='frame'&&p.mat==='concrete'&&p.y<2)
 assert.equal(tower.length,4)
 const deck=plan.nodes.find(p=>p.lot===site.id&&p.role==='floor'&&p.mat==='concrete')
 for(const p of tower.filter(p=>p.z>Z-6))s.hitMember(p.id,new V().copy(p),1000,1)
 advance(150)
 assert(s.graph.gone[deck.id])
 console.log('Lab routes, material casts, two-column collapse passed')
}finally{s.dispose()}
