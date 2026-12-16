import assert from 'node:assert/strict'
import {init,Simulation} from '../docs/simulation.js'
import {cityPlan} from '../docs/city.js'
import {Features} from '../docs/features.js'
import {Vector3} from '../docs/three.core.js'

await init()
const plan=cityPlan(), site=plan.sites.find(f=>f.kind==='foundry')
const point=(x,y,z)=>new Vector3(site.x+x,y,site.z+z)
const forward=new Vector3(0,0,-1)
function step(sim,n){
 for(let t=0;t<n;t++){sim.events=[];sim.changes=[];sim.step()}
}
function at(x,z,test){
 const sim=new Simulation(plan,[],point(x,.86,z).toArray())
 try{
  new Features(sim,[])
  step(sim,2)
  test(sim,point(x,1.65,z))
 }finally{sim.dispose()}
}

// The actual input path through raycast, damage dispatch and renderer messages.
function scar(sim,eye,id,n){
 const before=sim.graph.hp[id]
 sim.fire(0,eye,forward)
 assert(sim.graph.hp[id]<before && sim.graph.hp[id]>0)
 assert.equal(sim.damage.hits.get(id)?.length,n)
 assert(sim.changes.some(([op,k,data])=>op==='scar' && k===id && data.length===n))
 assert(!sim.removed.has(id))
 if(sim.n[id].mat==='concrete'){
  assert(sim.changes.filter(c=>c[0]==='extra').length>=4)
  assert(sim.damage.surfaces.has(id))
 }else assert.equal(sim.bodies.size,0)
 step(sim,36)
}

at(2.15,6.84,(sim,eye)=>{
 const {id}=sim.cast(eye,forward,3.35)
 assert.equal(sim.n[id].mat,'concrete')
 for(let i=1;i<=3;i++)scar(sim,eye,id,i)
 sim.fire(0,eye,forward)
 assert(!sim.graph.gone[id] && sim.removed.has(id))
 assert(sim.rims.get(id)?.size>4)
 for(let attempt=0;attempt<3&&!sim.graph.gone[id];attempt++){
  step(sim,20)
  assert(!sim.cast(eye,forward,3.35,false,true),'strike must clear the entire concrete section at its center')
  sim.fire(0,eye,forward)
 }
 assert(sim.graph.gone[id]&&!sim.rims.has(id))
 assert(sim.fractures>0 && sim.bodies.size>0)
 assert(sim.n.slice(sim.base).some(p=>p.parent===id && p.faces))
})

at(-4.2,6.84,(sim,eye)=>{
 const {id}=sim.cast(eye,forward,3.35)
 assert.equal(sim.n[id].mat,'metal')
 scar(sim,eye,id,1)
 sim.fire(0,eye,forward)
 assert(sim.removed.has(id) && !sim.graph.gone[id])
 assert(sim.rims.get(id)?.size>1)
 assert(sim.bodies.size>0)
 step(sim,36)
 // Hammer queries ignore loose chips that can fall through the opening.
 const probe=dx=>sim.cast(eye.clone().add(new Vector3(dx,0,0)),forward,3.35,false,true)
 assert(!probe(0),'the perforation must go through the shutter collider')
 for(const dx of [-.215,.215]){
  const rim=sim.n[probe(dx)?.id]
  assert(rim?.anchored && rim.parent===id,'both edges must remain attached and hittable')
 }
})

at(-5.16,9.2,(sim,eye)=>{
 const aim=point(-5.16,.29,5.4).sub(eye).normalize()
 const {id}=sim.cast(eye,aim,22)
 assert.equal(sim.n[id].role,'prop')
 assert.equal(sim.n[id].mat,'wood')
 sim.input.dir=forward.toArray()
 sim.fire(2,eye,aim)
 const crate=sim.held
 assert(crate?.ids.includes(id) && crate.ids.length>1)
 const parts=[...crate.ids]
 const bonds=sim.graph.broken
 step(sim,35)
 const start=crate.rb.translation()
 assert(start.y>1)
 sim.input.move=[0,2.5]
 step(sim,56)
 sim.input.move=[0,0]
 step(sim,24)
 assert(crate.rb.translation().z>start.z+1)
 assert(sim.held===crate && parts.every(i=>sim.owners[i]===crate))
 assert.equal(sim.damage.splits,0)
 sim.fire(2,new Vector3().copy(sim.player.translation()).add(new Vector3(0,.795,0)),forward)
 assert(!sim.held && crate.rb.linvel().z < -10)
 assert.equal(sim.graph.broken,bonds)
 // No more inputs. The thrown crate hits the shutter and contact force breaks its joints.
 for(let i=0;i<75 && !sim.damage.splits;i++)step(sim,1)
 assert(sim.damage.splits>0 && sim.graph.broken>bonds)
 const owners=new Set(parts.map(i=>sim.owners[i]))
 assert(owners.size>1 && !sim.bodies.has(crate.id))
 for(const g of owners)assert(g && sim.bodies.get(g.id)===g && g.rb.isValid())
})

console.log('Foundry material response passed: concrete scars and fracture, steel dent and perforation, compound carry, throw and impact separation.')
