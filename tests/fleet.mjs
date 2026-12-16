import assert from 'node:assert/strict'
import {cityPlan} from '../docs/city.js'
import {Simulation,init} from '../docs/simulation.js'
import R from '../docs/rapier.mjs'
import {Fleet} from '../docs/fleet.js'
import {FleetView} from '../docs/fleet-view.js'
import {Vector3,Scene} from '../docs/three.module.js'
await init()
const plan=cityPlan(),view=new FleetView(new Scene()),v=(...a)=>new Vector3(...a)
function render(f){
 const data=structuredClone(f.snapshot())
 view.update(data,1/60)
 for(const mesh of view.batches){
  assert(mesh.count<=mesh.instanceMatrix.count)
  if(mesh===view.contact)assert(mesh.count<=data.vehicles.length)
  else{
   const finish=mesh.geometry.attributes.fleetFinish
   assert.equal(finish.count,mesh.instanceMatrix.count)
   assert(finish.array.subarray(0,mesh.count*3).every(Number.isFinite))
  }
  assert(mesh.instanceMatrix.array.subarray(0,16*mesh.count).every(Number.isFinite))
 }
 return data
}
function run(s,n){for(let i=0;i<n;i++)s.step()}
for(const kind of ['car','truck','bus','dozer','excavator','crane']){
 const s=new Simulation(plan,[],[-3,.88,16]),f=s.fleet=s.features=new Fleet(s)
 const at=v(-3,1.7,16),dir=v(1,0,0)
 assert.equal(f.cars.length,18)
 assert(f.act('spawn',at,dir,{kind}))
 const vehicle=f.driving
 assert.equal(render(f).driving.kind,kind)
 const start=vehicle.rb.translation().x
 f.act('drive',at,dir,{throttle:1})
 run(s,62)
 const d=render(f).driving
 console.log(kind,'speed',d.speed,'movement',d.position[0]-start)
 assert(d.position[0]-start>1.3&&d.speed>=8)
 f.act('drive',at,dir,{arm:1,bucket:1,swing:1,steer:.8,brake:true})
 run(s,34);render(f)
 assert(vehicle.rb.translation().y>.25)
 if(vehicle.track||vehicle.bed)assert(vehicle.arm>.28&&vehicle.bucket>.35)
 if(vehicle.ball){
  const tip=vehicle.tip.clone().applyQuaternion(vehicle.rb.rotation()).add(vehicle.rb.translation())
  const p=v().copy(vehicle.ball.translation())
  assert(p.distanceTo(tip)<vehicle.length+.32)
  assert(p.distanceTo(tip)>.6)
 }
 assert(f.act('enter'));assert(!f.driving&&s.cap.isEnabled())
 assert(f.act('enter',s.player.translation(),dir,{}))
 assert(f.driving===vehicle)
 const c=vehicle.rb.collider(0)
 assert.equal(f.pick(c),vehicle.rb)
 if(!vehicle.track){
  const p=v().copy(vehicle.wheels[0].translation())
  f.hit(c,p,dir,1);f.hit(c,p,dir,1)
  assert(vehicle.loose.some(Boolean))
  assert(f.duplicate(c,dir))
  f.blast(p,3.9,156,14);run(s,8)
  assert(vehicle.dents.some(d=>d>0))
  f.wind(p,16,1)
 }
 render(f);s.dispose();view.reset()
}
{
 const s=new Simulation(plan,[],[0,.87,16]),f=s.fleet=s.features=new Fleet(s)
 const dir=v(0,0,-1)
 f.act('spawn',v(0,1,16),dir,{kind:'dozer'})
 f.act('drive',null,null,{throttle:1})
 run(s,135)
 console.log('Dozer destroyed',s.destroyed,'members')
 assert(s.destroyed>0)
 s.dispose()
}
{
 const s=new Simulation(plan,[],[0,.88,16]),f=s.fleet=s.features=new Fleet(s)
 const c=f.create('car',0,16,.48),chassis=c.rb.collider(0)
 const hit=v(.906,.281,-.347).applyQuaternion(c.rb.rotation()).add(c.rb.translation())
 const intact=render(f)
 const numGlass=()=>view.cache.get(c.id).body.filter(p=>p[3]===3).length
 assert.equal(numGlass(),6)
 f.hit(chassis,hit,v(-1,0,0))
 const stage=render(f),damaged=view.cache.get(c.id).bent.geometry
 assert(c.shattered&&numGlass()<6&&s.events.some(e=>e[0]==='propHit'&&e[2]==='glass'))
 assert.equal(c.peeled,0)
 assert(damaged.attributes.position.count>100&&damaged.attributes.position.array.every(Number.isFinite))
 const dent=damaged.attributes.position.array.slice()
 f.hit(chassis,hit,v(-1,0,0))
 const state=render(f),parts=state.parts
 assert(c.marks.length===1&&c.marks[0][5]>stage.vehicles.at(-1).marks[0][5])
 assert.equal(c.peeled,1<<6)
 assert(!c.loose.some(Boolean),'Side door strike should not shear the axle')
 assert.equal(parts.length,1)
 assert.notDeepEqual(dent,view.cache.get(c.id).bent.geometry.attributes.position.array)
 run(s,6)
 assert.notDeepEqual(f.snapshot().parts[0].pose,parts[0].pose)
 view.update(intact)
 assert(!view.cache.get(c.id).bent&&numGlass()===6)
 view.update(stage)
 assert.deepEqual(dent,view.cache.get(c.id).bent.geometry.attributes.position.array)
 view.update(state)
 f.discard(c);render(f)
 assert(!view.cache.has(c.id)&&!f.parts.length)
 view.reset();s.dispose()
}
{
 // The contact adapter works without the forward sweep or any direct damage call.
 const world=new R.World(v()),q=new R.EventQueue(true),f=new Fleet({world,events:[],emit(){}})
 const c=f.create('car',0,0,0)
 world.createCollider(R.ColliderDesc.cuboid(5,4,.1).setTranslation(0,.6,-4))
 c.rb.setLinvel(v(0,0,-28),true)
 for(let i=0;i<14;i++){
  world.step(q)
  q.drainContactForceEvents(e=>f.contact(e.collider1(),e.collider2(),e.maxForceMagnitude()))
  f.frame++;f.resolveContacts()
 }
 assert(c.marks.length&&c.marks[0][2]<-2&&c.peeled&&f.parts.length)
 q.free();world.free()
}
view.dispose()
console.log('Fleet motion, seating, tools, cable, panels, tyres, duplication, debris, instance buffers and building impact passed')
