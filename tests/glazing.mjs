import assert from 'node:assert/strict'
import {Vector3} from '../docs/three.core.js'
import {Simulation,init} from '../docs/simulation.js'
import {cityPlan} from '../docs/city.js'
import {shedGlazing} from '../docs/glazing.js'
import {packFaces,unpackFaces} from '../docs/transfer.js'

await init()
const plan=cityPlan(),tower=plan.sites.find(s=>s.kind==='tower')
const panes=plan.nodes.filter(p=>p.lot===tower.id&&p.mat==='glass'&&p.h>2&&p.w>3)
assert(panes.length>8)
const s=new Simulation(plan,[],[tower.x,.91,tower.z+9*tower.facing])
const target=panes[0],point=new Vector3().copy(target)
const kick={p:point,force:12}
assert.equal(shedGlazing(s,plan.nodes.find(p=>p.mat==='concrete').id,kick),false)
const [start,end]=plan.lots[tower.id]
const ids=[]
for(let i=start;i<end;i++)if(s.n[i].mat==='glass'&&Math.max(s.n[i].w,s.n[i].h,s.n[i].d)>=.72)ids.push(i)
for(const id of ids){
 s.graph.gone[id]=1
 assert(s.looseRim(id,kick))
 assert(!s.colliders[id]&&!s.owners[id]&&s.removed.has(id))
}
const extra=s.changes.filter(c=>c[0]==='extra').map(c=>c[1])
assert(extra.length>=30&&extra.length<=50)
assert(extra.every(p=>p.mat==='glass'&&p.faces.some(f=>f.cut)))
assert(s.bodies.size<=14)
assert(s.changes.filter(c=>c[0]==='drift').length>20)
const buffer=packFaces(s.changes)
unpackFaces(s.changes,buffer)
assert(extra.every(p=>p.faces.length>=4))
assert(s.events.some(([op])=>op==='hit'))
console.log('Tower glazing',ids.length,'panes →',extra.length,'angular fragments,',s.bodies.size,'rigid bodies')
for(let i=0;i<30;i++)s.step()
for(const g of s.bodies.values())assert(Number.isFinite(g.rb.translation().y))
s.dispose()

// Strike through one face, verify a physical aperture with a live outline,
// then detach the frame and check every remaining tooth leaves it.
const demo=new Simulation(plan,[],[tower.x,.91,tower.z+9*tower.facing])
const eye=point.clone().add(new Vector3(.14,.24,-.7)),dir=new Vector3(0,0,1)
assert.equal(demo.cast(eye,dir,.8)?.id,target.id)
demo.fire(0,eye,dir,false)
demo.step()
const rim=demo.rims.get(target.id)
assert.equal(rim?.size,12)
assert([...rim].every(id=>demo.colliders[id]?.isValid()))
function onRim(origin){
 return demo.world.castRay({origin,dir},.81,true,undefined,undefined,demo.cap,undefined,c=>rim.has(demo.byHandle.get(c.handle)))
}
assert(!onRim(eye))
assert(onRim(eye.clone().add(new Vector3(.9,0,0)))||onRim(eye.clone().add(new Vector3(-.9,0,0))))
const fallen=new Set(rim)
demo.breakStatic(target.id,{p:point,force:2},true)
assert(!demo.rims.has(target.id))
assert(demo.glazing.falling.size>0)
for(const i of fallen)assert(!demo.colliders[i]||demo.owners[i])
for(let j=0;j<20;j++)demo.step()
assert.equal(demo.glazing.falling.size,0)
for(const c of demo.changes)if(c[0]==='drift'||c[0]==='body'){
 for(const i of c[c[0]==='drift'?1:2])fallen.delete(i)
}
assert.equal(fallen.size,0)
console.log('Hammer aperture and staged release passed')
demo.dispose()
