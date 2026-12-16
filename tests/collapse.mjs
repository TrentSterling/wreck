import assert from 'node:assert/strict'
import {cityPlan} from '../docs/city.js'
import {Simulation,init} from '../docs/simulation.js'
import {Collapse} from '../docs/collapse.js'
import {Vector3} from '../docs/three.core.js'

await init()
const plan=cityPlan()
const {id:h,x,z,facing}=plan.sites.find(s=>s.kind==='tower')
const [lo,hi]=plan.lots[h]
const tower=plan.nodes.slice(lo,hi)
const front=p=>(p.z-z)*facing>4
const column=tower.find(p=>p.role==='frame'&&front(p)&&p.y<2&&Math.abs((p.x-x)*facing+1.7)<.01)
const floor=tower.find(p=>p.role==='floor'&&p.mat==='concrete'&&p.y<4)
function fixture(){
 const s=new Simulation(plan,[],[x,.87,z+12*facing])
 // Exercise the same worker hook, in isolation from other environmental damage.
 s.features=s.collapse=new Collapse(s)
 return s
}
{
 const s=fixture(),c=s.collapse
 for(let i=0;i<plan.lots.length;i++)c.assess(i)
 assert.equal(s.strain.size,0,'no spontaneous failure at rest across the whole city')
 assert.equal(s.graph.seats[floor.id],2,'deck bears on inner column and outer beam')
 assert(s.hitMember(column.id,new Vector3().copy(column),100,.1))
 assert.equal(s.destroyed,1,'the lintel should hold briefly after the column fails')
 const beam=[...s.strain.keys()].find(i=>s.n[i].role==='frame'&&s.n[i].w>3)
 assert.notEqual(beam,undefined)
 const initial=s.n[beam].y
 assert(s.events.some(e=>e[0]==='creak'))
 for(let i=0;i<8;i++)s.step()
 assert(!s.graph.gone[beam])
 assert(s.colliders[beam].translation().y<initial)
 assert(s.changes.some(([op,id,d])=>op==='sag'&&id===beam&&d[1]<0&&Math.abs(d[4])>.001))
 let first=Infinity,highest=0
 for(let i=0;i<160;i++){
  s.step()
  if(c.failures)first=Math.min(first,s.tick)
  for(const id of s.strain.keys())highest=Math.max(highest,s.n[id].y)
 }
 assert(first>10&&first<=70,'visible bending should precede failure')
 assert(c.failures>=3&&highest>6,'the damage should reach another storey')
 assert(s.graph.gone[beam])
 assert(s.events.some(e=>e[0]==='rumble'))
 assert(!plan.nodes.some(p=>p.lot!==h&&s.graph.gone[p.id]))
 for(const g of s.bodies.values())assert(Number.isFinite(g.rb.translation().y))
 console.log('Column loss',c.snapshot(),'highest affected member',highest.toFixed(1))
 s.dispose()
}
{
 const s=fixture(),c=s.collapse,id=floor.id,pt=new Vector3().copy(floor)
 c.impact(id,pt,12000,1000)
 s.step()
 assert.equal(c.impacts,0,'a heavy resting object cannot drive damage')
 c.impact(id,pt,120000,1000)
 c.impact(id,pt,730000,1000)
 c.impact(id,pt,610000,1000)
 assert.equal(s.graph.hp[id],s.graph.capacity[id],'contact callbacks only queue damage')
 s.step()
 assert.equal(c.impacts,1,'one hard impact per contact manifold')
 assert(s.graph.gone[id]&&s.strain.size>0,'hard impact breaks the floor and stresses the next level')
 assert(s.events.some(e=>e[0]==='rumble'))
 console.log('Floor impact',c.snapshot())
 s.dispose()
}
