import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import R from '../docs/rapier.mjs'
import {rigidWorld} from '../docs/rigid-world.js'
import {frameHistory} from '../docs/performance.js'
import {packFaces,unpackFaces,transfers} from '../docs/transfer.js'
import {deformGeometry} from '../docs/dent-mesh.js'
import {Tape} from '../docs/tape.js'
import {buildRenderer} from '../docs/render.js'

await R.init()
assert.equal(R.version(),'0.21.0')
const vec=(x=0,y=0,z=0)=>({x,y,z})
const churn=fast=>{
 const w=new R.World(vec(0,-9.81,0)),base=w.mapNewSoftBodies
 if(fast){rigidWorld(R,w);assert.notEqual(w.mapNewSoftBodies,base)}
 const floor=w.createRigidBody(R.RigidBodyDesc.fixed()),log=[]
 w.createCollider(R.ColliderDesc.cuboid(3,.1,3),floor)
 for(let i=0;i<120;i++){
  const body=w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(0,1,0))
  const c=w.createCollider(R.ColliderDesc.cuboid(.12,.2,.2),body)
  const d=w.createCollider(R.ColliderDesc.ball(.1).setTranslation(.1,.3,0),body)
  const j=w.createImpulseJoint(R.JointData.rope(1,vec(),vec()),floor,body,true)
  w.step()
  if(i%2)w.removeCollider(d,true)
  w.step()
  log.push(body.translation().y,body.linvel().y)
  w.removeRigidBody(body)
  assert(!c.isValid()&&!j.isValid()&&!d.isValid())
  assert.equal(w.colliders.len(),1)
  assert.equal(w.colliders.raw.len(),1)
  assert.equal(w.bodies.len(),1)
 }
 w.free()
 return log
}
assert.deepEqual(churn(true),churn(false))
let calls=0,active=0
const stub={mapNewSoftBodies(){calls++},softBodies:{raw:{len:()=>active},len:()=>active},colliders:{unmapRemovedColliders(){calls++},len:()=>1,raw:{len:()=>1}}}
const orig=stub.mapNewSoftBodies
rigidWorld({version:()=>'unknown'},stub);assert.equal(stub.mapNewSoftBodies,orig)
rigidWorld(R,stub)
stub.mapNewSoftBodies();stub.colliders.unmapRemovedColliders();assert.equal(calls,0)
active=1;stub.mapNewSoftBodies();stub.colliders.unmapRemovedColliders();assert.equal(calls,2)

for(const count of [1,63,64,3000]){
 const changes=[]
 for(let i=0;i<count;i++){
  const op=['drift',i%2?[i]:[i,i+41],[.0000007,5,-3],[i/37,-2,1],[0,0,0,1],[.1,1.2,3.4],[5,2,9]]
  if(i%3)op.push(!!(i%2))
  changes.push(op)
  if(i%17===0)changes.push(['hide',i])
 }
 if(count!==64)changes.push(['extra',{id:40,faces:[{xyz:new Float32Array([1,2,3,4,5,6,7,8,9]),cut:true}]}])
 const ref=structuredClone(changes),buf=new Float32Array(3),data=packFaces(changes)
 const msg=structuredClone({changes,buf,data},{transfer:transfers(buf,data,changes)})
 unpackFaces(msg.changes,msg.data)
 assert.deepEqual(msg.changes,ref)
}
const p={id:0,w:.46,h:4,d:.41,mat:'concrete',color:0xeeeeee,x:0,y:2,z:-3,core:true,lot:0,role:'frame',rx:0,rz:0}
const hits=[[0,.07,.205,2,.3,1],[.2,-.3,.205,2,.33,.6]]
for(const mat of ['concrete','wood','metal']){
 const a=deformGeometry({...p,mat},hits),b=deformGeometry({...p,mat},hits,12,true)
 assert.deepEqual(a.attributes.position.array,b.attributes.position.array)
 assert.deepEqual([...a.index.array],[...b.index.array])
 const normal=a.attributes.normal.array.slice()
 a.computeVertexNormals()
 assert(normal.every((x,i)=>Math.abs(x-a.attributes.normal.array[i])<1e-6))
}
const tape=new Tape(()=>{},()=>{})
const items=Array.from({length:2048},()=>({rest:new T.Matrix4(),current:new T.Matrix4()}))
for(let i=0;i<250;i++){
 for(const a of items){
  a.current.makeRotationY(i*.14).setPosition(i,2,-6)
  a.revision=i%4
  tape.mark(a)
 }
 tape.sample(i/20,null,null,true)
}
// The incremental pass may carry one new sample per merge pass above the soft target.
assert.equal(tape.count,tape.frames.length*items.length)
assert(tape.frames.length<=Math.ceil(300000/items.length)+1)
tape.open()
for(const fraction of [.1,.9,.3,.8,.05,1]){
 const sample=tape.seek(fraction*tape.end)
 const expected=Math.round(sample.t*20)
 assert(items.every(a=>a.current.elements[12]===expected&&a.revision===expected%4))
}
tape.close()
const h=frameHistory(3)
for(let i=0;i<12;i++){
 h.received(.2,{tick:i,changes:[1]})
 h.push(i,10,2,[0,0,1,.2,0],[0,0,2,3,4,5,6,7],null,true,false,false,{triangles:1,calls:2},{width:10,height:20},0)
}
const report=h.dump()
assert.deepEqual(report.frames.map(a=>a[0]),[9,10,11])
assert(report.frames.every(a=>a.length===report.columns.length&&a[7]===null&&a[3]===.2))
global.document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8Array(w*h*4)}),putImageData(){}})})}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(64,1.6,.1,200)
const house=buildRenderer(scene,{nodes:[p],lots:[[0,1]],sites:[{id:0,x:0,z:-3}],edges:[]})
house.warm();house.warm()
assert.equal(scene.children.filter(c=>c.name==='Damage program cache').length,1)
const draw=()=>house.draw(1/60,cam,'high',1/60)
draw()
house.accept([['scar',0,hits]],[],0);draw()
const dent=scene.children.find(m=>m.version===1&&m.geometry?.attributes.rest)
assert(dent?.visible)
const m=house.batches.concrete,version=m.instanceMatrix.version
for(let i=0;i<40;i++){
 house.setX(true);draw()
 assert(house.structure.visible&&!m.visible&&!dent.visible)
 assert.equal(house.structure.count,1)
 house.setX(false);draw()
 assert(m.visible&&dent.visible&&scene.children.includes(dent))
}
assert.equal(version,m.instanceMatrix.version)
const burst=[]
for(let i=1;i<=600;i++){
 const piece={...p,id:i,core:i%2===0,mat:'wood',volume:.002,w:.12,h:.13,d:.1,faces:[{xyz:[0,0,0,.1,0,0,0,.1,0]}]}
 burst.push(['extra',piece],['drift',[i],[0,2,-3],[0,2,-3],[0,0,0,1],[1,1,1],[2,0,1]])
}
house.accept(burst,[],0)
for(let i=0;i<10;i++){house.setX(i%2===0);draw()}
assert.equal(house.pendingChips,0)
assert(house.byId.slice(1).every(a=>a.shard.batch&&a.shard.visible))
const page=house.byId[1].shard.batch
assert.equal(page.normalCount,1800)
house.setX(true);draw()
assert.equal(page.mesh.geometry.drawRange.count,900)
house.accept([['hide',2]],[],0);draw()
assert.equal(page.mesh.geometry.drawRange.count,897)
house.setX(false);draw()
assert.equal(page.mesh.geometry.drawRange.count,1797)
const first=house.byId[0]
for(let j=0;j<20;j++){
 house.accept([['hide',0]],[],0);draw();house.reset();draw()
 assert.equal(house.byId.length,1)
 assert.equal(house.byId[0],first)
 assert.equal(first.current,first.rest)
 assert(!first.hidden&&!first.history&&!first.revision&&!first.refs)
 assert(!house.pendingChips&&!house.pendingDents&&!house.tape.count)
 assert.equal(house.visible,1)
}
console.log('5.5 registry churn, bulk transport, affine tape, normals, scan buffers, fracture visibility, trace and 20 resets passed')
