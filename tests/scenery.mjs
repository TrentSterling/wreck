import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import R from '../docs/rapier.mjs'
import {buildStreet} from '../docs/street.js'
import {Scenery} from '../docs/scenery.js'
import {SceneryView} from '../docs/scenery-view.js'

// Only the bitmap paint operations are stubbed. All geometry, instance buffers,
// physics and snapshots follow exactly the browser path.
global.document={createElement(){
 return {getContext(){return new Proxy({
  canvas:this,createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  createRadialGradient:()=>({addColorStop(){}})
 },{get:(o,k)=>o[k]||(()=>{})})}}
}}
await R.init()
const scene=new T.Scene()
const desc=buildStreet(scene,()=>assert.fail('Fixed collider for breakable scenery'))
const view=new SceneryView(scene,desc)
const world=new R.World({x:0,y:-12,z:0})
world.createCollider(R.ColliderDesc.cuboid(200,.5,200).setTranslation(0,-.5,0))
const hazards=[]
const sim={world,byHandle:new Map(),events:[],hazards:{power:new Set(),act(k,p){hazards.push([k,p])}}}
const start=performance.now()
const s=new Scenery(sim,structuredClone(desc))
world.step()
console.log('scenery pieces',desc.length,'colliders',world.colliders.len(),'setup ms',Math.round(performance.now()-start))
const find=kind=>s.parts.find(p=>p.kind===kind&&p.parent<0&&Math.abs(p.x)<27&&Math.abs(p.z)<13)
const trunk=find('trunk'),tree=trunk.children[0],shrub=find('shrub')
view.screen(new T.Vector3(trunk.x,trunk.y,trunk.z),{position:[trunk.x,1,trunk.z-6]});assert(view.screened.includes(trunk.id));view.reset();assert.equal(view.screened.length,0)
const [ref]=view.refs(trunk.id),m=new T.Matrix4()
const read=()=>ref.mesh.getMatrixAt(ref.i,m)
const dir=new T.Vector3(.6,.1,-.8),empty=s.snapshot()
const c=trunk.colliders[0]
assert.ok(s.owns(c))
assert.ok(s.hit(c,trunk,dir,1))
assert.ok(!s.owns(c))
assert.equal(sim.events[0][0],'propHit')
assert.ok(s.pick(trunk.colliders[0]))
assert.ok(tree.rb&&tree.children.length>3&&tree.children.every(l=>l.rb))
for(let i=0;i<10;i++){s.step();world.step()}
const fell=s.snapshot()
view.update(fell,1/60)
read()
assert.ok(!ref.original.equals(m))
assert.ok(view.leaves.count)
view.update(empty,0)
read()
assert.ok(ref.original.equals(m))
assert.equal(view.leaves.count,0)
view.update(fell,0)
assert.ok(s.duplicate(shrub.colliders[0],dir))
view.update(s.snapshot(),0)
assert.ok([...view.copies.values()].some(m=>m.count>0))
const tile=find('tile')
s.blast(tile,1.12,170,12)
assert.ok(tile.rb&&tile.children[0].rb)
view.update(s.snapshot(),0)
assert.ok(view.slabs.every(m=>m.count>0))
for(const mesh of view.slabs){
 const norm=mesh.geometry.attributes.normal
 assert.ok(norm.getY(0)>.95)
}
const hydrant=find('hydrant'),pole=find('pole')
for(const part of [hydrant,pole])assert.ok(s.pick(part.colliders[0]))
assert.deepEqual(hazards.map(h=>h[0]),['water','blackout'])
for(let i=0;i<60;i++){s.wind(shrub,15,1);s.step();world.step()}
assert.ok(shrub.rb&&shrub.rb.translation().y>1)
const lamp=find('lamp')
sim.hazards.power.add(lamp.lot)
assert.ok(s.snapshot().dark.includes(lamp.id))
view.update(s.snapshot(),0)
assert.ok(view.dark.has(lamp.id))
assert.ok(lamp.rb||s.pick(lamp.colliders[0]))
assert.ok(s.snapshot().poses.every(Number.isFinite))
for(let i=0;i<520;i++){s.step();world.step()}
view.update(s.snapshot(),0)
assert.equal(view.leaves.count,0)
assert.ok(s.broken.has(shrub.id))
view.reset()
read()
assert.ok(ref.original.equals(m))
assert.equal(view.dark.size,0)
assert.ok(view.slabs.every(m=>m.count===0))
assert.ok([...view.copies.values()].every(m=>m.count===0))
assert.ok(s.loose.size<=176)
world.free()
console.log('Tree, shrub, wind, sign, paving, hydrant, pole, clone and replay passed')
