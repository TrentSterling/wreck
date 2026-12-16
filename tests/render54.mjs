import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import {buildRendererAsync} from '../docs/render.js'
import {cityPlan} from '../docs/city.js'
import {shardRenderer} from '../docs/shard-render.js'
import {materials} from '../docs/materials.js'
import {perforate} from '../docs/perforate.js'
global.document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(){}})})}
const plan=cityPlan(),scene=new T.Scene(),cam=new T.PerspectiveCamera(65,1.7,.1,220)
let yields=0
const v=await buildRendererAsync(scene,plan,()=>yields++)
assert(yields>=4)
let updates=0,full=0
for(let j=0;j<64;j++){
 cam.position.set(-59+j*.1,1.8,-132)
 cam.rotation.y=j*.06
 if(j===30||j===38)v.setX(j===30)
 v.draw(1,cam,'high',0)
 let count=0
 for(const b of Object.values(v.batches)){
  assert.equal(b.items.length,b.count)
  assert(b.items.every((a,i)=>a.idx===i&&a.mesh===b))
  count+=b.count
  for(const r of b.instanceMatrix.updateRanges)updates+=r.count/16
  b.instanceMatrix.clearUpdateRanges()
 }
 assert.equal(v.visible,v.structure.visible?v.structure.count:count)
 if(v.structure.visible){
  assert(v.structure.count>0&&v.structure.count<=count)
  assert(Object.values(v.batches).every(b=>!b.visible))
 }
 full+=count
}
assert(updates<full/2)
v.reset();v.draw(1,cam,'high',0)
const pool=shardRenderer(scene,materials()),mural=plan.nodes.find(p=>p.color===0xf5ecdb)
const p={...mural,...perforate(mural,new T.Vector3(.37,.25,mural.d/2))[0]}
let page
for(let i=0;i<3;i++){
 const ref=pool.add(p),matrix=new T.Matrix4().makeTranslation(100*i,20,-30)
 if(i)assert.equal(ref.batch,page)
 page=ref.batch
 pool.set(ref,matrix,null,false);pool.flush()
 const {boundingSphere,attributes}=page.mesh.geometry
 assert(page.mesh.frustumCulled)
 for(let j=0;j<page.used;j++)assert(boundingSphere.containsPoint(new T.Vector3().fromBufferAttribute(attributes.position,j).applyMatrix4(matrix)))
 pool.set(ref,matrix,null,true,true);pool.flush()
 assert(!page.mesh.parent)
}
pool.reset()
console.log('Renderer startup yields',yields,'instance upload slots',updates,'visible slots',full,'bounds and page reuse passed')
