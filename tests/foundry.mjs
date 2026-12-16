import assert from 'node:assert/strict'
import {cityPlan} from '../docs/city.js'
import {Structure} from '../docs/structure.js'
import R from '../docs/rapier.mjs'
import {Quaternion,Euler} from '../docs/three.core.js'

const plan=cityPlan(),site=plan.sites.find(s=>s.kind==='foundry')
const [lo,hi]=plan.lots[site.id],members=plan.nodes.slice(lo,hi),graph=new Structure(plan)
assert(members.length<1400)
assert(graph.dist.subarray(lo,hi).every(d=>d>0))
assert.equal(graph.detach(site.id).length,0)
// A bay still has a path to its neighbour if it loses one pier. Pulling
// all four must also release the overhang's boards, flashing and lights.
const piers=members.filter(p=>p.mat==='concrete'&&p.h>5&&p.z>site.z+4)
const canopy=members.filter(p=>p.z>site.z+4.6&&p.y>3&&p.y<4)
assert.equal(piers.length,4)
assert(canopy.filter(p=>p.mat==='wood').length>=36)
assert(canopy.some(p=>p.mat==='paint'))
for(const p of piers){graph.isolate(p.id);graph.gone[p.id]=1}
graph.detach(site.id)
for(const p of canopy)assert(graph.gone[p.id],'orphaned canopy member '+p.id)
assert(members.some(p=>p.y>7&&!graph.gone[p.id]),'rest of the roof still has support')
for(const p of members){
 assert(p.x-p.w/2>=site.x-6.81&&p.x+p.w/2<=site.x+6.81)
 assert(p.z-p.d/2>=site.z-7.01&&p.z+p.d/2<=site.z+7.01)
}
await R.init()
const w=new R.World({x:0,y:-12,z:0})
const shapes=new Map()
for(const p of members){
 const q=new Quaternion().setFromEuler(new Euler(p.rx,0,p.rz))
 const c=w.createCollider(R.ColliderDesc.cuboid(.497*p.w,.497*p.h,.497*p.d).setRotation(q).setTranslation(p.x,p.y,p.z))
 shapes.set(c.handle,p)
}
w.step()
for(const z of [-1.1,2.5]){
 const hit=sign=>w.castRay(new R.Ray({x:site.x+6.25-sign*1.9,y:1.62,z:site.z+z},{x:sign,y:0,z:0}),2.2,true)
 const inner=shapes.get(hit(1).collider.handle)
 assert.equal(inner.mat,'concrete')
 assert.equal(inner.role,'skin')
 assert.equal(shapes.get(hit(-1).collider.handle),inner,'wall must be accessible from both sides')
}
for(const [x,y,m] of [[-4.2,1.65,'metal'],[2.15,1.65,'concrete'],[4.2,.66,'brick'],[4.2,1.77,'glass'],[-5.32,.49,'wood'],[0,1.65,'brick']]){
 const origin={x:x+site.x,y,z:site.z+12}
 const hit=w.castRay(new R.Ray(origin,{x:0,y:0,z:-1}),30,true)
 const p=shapes.get(hit.collider.handle)
 const z=origin.z-hit.timeOfImpact
 console.log(m,origin.x,y,z.toFixed(3),p.role)
 assert.equal(p.mat,m)
 if(x===0)assert(z<site.z-6)
}
const body=w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(site.x-3.75,1.02,site.z+2.64))
const cap=w.createCollider(R.ColliderDesc.capsule(.53,.29),body)
const k=w.createCharacterController(.023)
k.enableAutostep(.32,.16,false);k.enableSnapToGround(.25)
w.step()
for(let i=0;i<112;i++){
 k.computeColliderMovement(cap,{x:0,y:-.012,z:-.088})
 const d=k.computedMovement(),p=body.translation()
 body.setNextKinematicTranslation({x:p.x+d.x,y:p.y+d.y,z:p.z+d.z})
 w.step()
}
const end=body.translation()
console.log('Gallery reached',end.y.toFixed(2),end.z.toFixed(2))
assert(end.z<site.z-4.25&&end.y>4.2)
w.free()
console.log('Foundry ready',members.length,'members')
