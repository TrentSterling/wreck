import assert from 'node:assert/strict'
import {Simulation,init} from '../docs/simulation.js'
import {Rig} from '../docs/rig.js'
import {Features} from '../docs/features.js'
import {makeHands} from '../docs/hands.js'
import {RigView} from '../docs/rig-view.js'
import {packFaces,unpackFaces} from '../docs/transfer.js'
import {Scene,Vector3,Quaternion} from '../docs/three.module.js'

await init()
const V=(...p)=>new Vector3(...p),fwd=V(0,0,-1)
const view=new RigView(new Scene())
function setup(){
 const nodes=[[-2,'prop'],[2,'foundation'],[-4,'prop']].map(([x,role],id)=>({id,x,y:5,z:0,w:.8,h:.8,d:.8,rx:0,rz:0,role,lot:0,core:role==='foundation',mat:'wood',color:0xffcc22}))
 const s=new Simulation({nodes,lots:[[0,3]],edges:[0,1,1,2]},[],[0,.9,8])
 const rig=s.rig||new Rig(s)
 function act(cmd,x=-2,y=5){rig.act(cmd,V(x,y,4),fwd)}
 function step(n=1){while(n--){if(!s.rig)rig.step();s.step()}}
 function render(){
  view.update(structuredClone(rig.snapshot()),1/60)
  assert(view.batches.some(m=>m.visible))
  for(const m of view.batches){
   assert(m.count<=m.instanceColor.count)
   assert(m.instanceMatrix.array.slice(0,m.count*16).every(Number.isFinite))
  }
 }
 return {s,rig,act,step,render}
}

for(const cmd of ['weld','rope','hinge']){
 const {s,rig,act,step,render}=setup()
 act(cmd);render();act('cancel');assert(!rig.pending);assert.equal(s.destroyed,0)
 act(cmd);act(cmd,2);render()
 assert.equal(rig.links.length,1)
 const rb=s.owners[0].rb
 const {joint}=rig.links[0]
 assert(joint.isValid())
 step(48);render()
 const p=V().copy(rb.translation()),q=new Quaternion().copy(rb.rotation())
 assert(Number.isFinite(p.x+p.y+p.z))
 if(cmd==='weld')assert(p.distanceTo(V(-2,5,0))<.09)
 else if(cmd==='rope'){
  assert(p.y<4)
  assert(V().fromArray(rig.snapshot()[0][1]).distanceTo(V().fromArray(rig.snapshot()[0][2]))<4.2)
 }else{
  assert(p.y<4)
  assert(Math.abs(q.z)>.01)
  assert(Math.abs(q.x)+Math.abs(q.y)<.02)
 }
 s.release(s.owners[0]);step(2);assert.equal(rig.links.length,0)
 s.dispose()
}

{
 const {s,rig,act,step,render}=setup()
 act('freeze');step(3);render()
 const rb=s.owners[0].rb
 assert(rb.isFixed());assert.equal(rb.translation().y,5)
 act('freeze');step();assert(rb.isDynamic());assert(rb.linvel().y<0)
 act('thruster');step(5);render()
 assert(rb.linvel().z< -2)
 act('thruster');assert.equal(rig.motors.size,0)
 s.dispose()
}

{
 const {s,act,step}=setup()
 act('duplicate')
 const copy=s.n[3]
 assert.equal(copy.mat,'wood');assert.equal(s.changes[0][1].faces.length,6)
 const data=packFaces(s.changes)
 unpackFaces(s.changes,data)
 assert.equal(s.changes[0][1].faces.length,6)
 assert(s.owners[3].rb.isDynamic())
 assert(copy.y>5.8)
 step();assert(s.owners[3].rb.linvel().y<0)
 s.dispose()
}
{
 const {s,rig,act,step,render}=setup()
 act('freeze');act('freeze',-4);step(2)
 act('weld');act('weld',-4)
 render();assert.equal(rig.links.length,1)
 act('weld');act('weld',-4);assert.equal(rig.links.length,0)
 s.dispose()
}
{
 const {s,rig,act,step}=setup()
 act('thruster',-2.27);step(6)
 const rb=s.owners[0].rb
 assert(Math.abs(rb.angvel().y)>.25)
 rb.setTranslation(V(180,10,0),true)
 step(2)
 assert.equal(rig.motors.size,0);assert(!rb.rigged);s.dispose()
}
{
 const {s,act,step}=setup()
 const src=s.create([0,2])
 src.rb.setRotation(new Quaternion().setFromAxisAngle(V(0,1,0),.35),true)
 step()
 act('duplicate')
 const group=s.owners[3]
 assert(group&&group===s.owners[4])
 assert.equal(group.rb.numColliders(),2)
 assert(Math.abs(s.n[4].r.y-.174)<.01)
 s.dispose()
}
{
 const {s}=setup()
 const fx=new Features(s,[{kind:'trunk',x:-8,y:5,z:0,w:.7,h:1.8,d:.7,parent:-1}])
 const car=s.fleet.create('car',8,0,0,4)
 s.step()
 fx.act('freeze',V(8,5,5),fwd);assert(car.rb.isFixed())
 fx.act('duplicate',V(8,5,5),fwd);assert.equal(s.fleet.cars.length,2)
 fx.act('freeze',V(8,5,5),fwd);assert(car.rb.isDynamic())
 fx.act('duplicate',V(-8,5,5),fwd)
 assert.equal(s.scenery.loose.size,1)
 fx.act('rope',V(8,5,5),fwd);fx.act('rope',V(-8,5,5),fwd)
 s.step()
 assert.equal(s.rig.links.length,1);assert(car.rb.rigged)
 assert.equal(s.scenery.loose.size,2)
 view.update(fx.snapshot().rig)
 s.dispose()
}
{
 const hands=makeHands()
 for(const aspect of [.52,1.78])for(const tool of [0,1,2,3,8,13])for(const recoil of [0,.4,1]){
  hands.update(tool,.4,0,recoil,false,aspect,0)
  const shown=hands.scene.children.filter(o=>o.isGroup&&o.visible)
  assert.equal(shown.length,1)
  assert(shown[0].position.toArray().every(Number.isFinite))
  if(tool===3&&recoil===1)assert(shown[0].position.x<.06)
 }
}
view.reset();assert(view.batches.every(m=>!m.visible));view.dispose()
console.log('Rig constraints, motor, freeze, copy, renderer and cleanup passed')
