import assert from 'node:assert/strict'
import {Quaternion,Vector3} from '../docs/three.module.js'
import {makeHands,HAMMER_CYCLE,HAMMER_CONTACT} from '../docs/hands.js'

const {scene,camera,update}=makeHands()
const view=new Quaternion(),up=new Vector3(0,1,0)
const assembly=scene.children.find(o=>o.userData.pose)
const [head,front,,rear]=assembly.children
let draws=0
assembly.traverse(o=>{
 if(!o.isMesh)return
 draws++
 const g=o.geometry
 for(const a of Object.values(g.attributes)){
  assert.equal(a.count,g.attributes.position.count)
  assert(a.array.every(Number.isFinite))
 }
 assert(g.index.array.every(i=>i<g.attributes.position.count))
})
assert(draws<=6)

for(const aspect of [.52,.9,1.33,16/9,2.34]){
 let previous
 for(let i=0;i<=240;i++){
  const t=i/240
  view.setFromAxisAngle(up,t*3)
  update(0,HAMMER_CYCLE/240,1,1-t,false,aspect,t,view)
  scene.updateMatrixWorld()
  const shaft=new Vector3(0,1,0).applyQuaternion(head.quaternion)
  for(const hand of [front,rear]){
   const grip=head.position.clone().sub(hand.position)
   assert(grip.length()>.30&&grip.length()<1.1)
   assert(grip.normalize().dot(shaft)>.99999)
  }
  assert(front.position.distanceTo(rear.position)>.2)
  for(const [j,o] of assembly.children.entries()){
   assert(o.matrixWorld.elements.every(Number.isFinite))
   if(previous)assert(o.quaternion.angleTo(previous[j])<.12,'the wrist or head snapped')
  }
  previous=assembly.children.map(o=>o.quaternion.clone())
 }
 // Moving and turning can't pull the point of impact off the reticle.
 update(0,.016,1,1-HAMMER_CONTACT/HAMMER_CYCLE,false,aspect,1,view)
 scene.updateMatrixWorld()
 const strike=new Vector3(-.173,0,0).applyMatrix4(head.matrixWorld).project(camera)
 assert(Math.hypot(strike.x,strike.y)<.003)
}

// Lighting returns to the usual setup for the other tools.
update(1,.016,0,0,false,1.78,1,view)
const key=scene.children.find(o=>o.isDirectionalLight)
assert.deepEqual(key.position.toArray(),[-4,6,2])
assert.equal(key.intensity,2.15)
console.log('Sledge grip, motion, impact alignment, geometry and lighting passed')
