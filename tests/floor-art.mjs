import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import {boardCount,fracture} from '../docs/fracture.js'
import {floorShader} from '../docs/materials.js'
import {buildRenderer} from '../docs/render.js'

global.document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8Array(w*h*4)}),putImageData(){}})})}
const nodes=[[1.996,.496],[1.17,2.35],[.095,1.99],[1,1.1]].map(([w,d],id)=>({
 id,w,d,h:.08,x:2*id,y:.5,z:-2,rx:0,rz:0,lot:0,mat:'wood',role:id===3?'prop':'floor',color:0xa47b54,core:id===1||id===2
}))
const view=buildRenderer(new T.Scene(),{lots:[{}],sites:[{id:0,x:0,z:0}],edges:[],nodes})
const cam=new T.PerspectiveCamera(60,1,.05,300)
const wood=view.batches.wood
const counts=()=>{
 view.draw(.016,cam,'high',.016)
 const a=wood.geometry.attributes.boardCount
 assert(a.isInstancedBufferAttribute&&!a.normalized)
 return Array.from(a.array.subarray(0,wood.count))
}
assert.deepEqual(counts(),[2,6,0,0])
view.setX(true)
assert.deepEqual(counts(),[2,6,0,0])
assert(!wood.visible&&view.structure.visible)
assert.equal(view.structure.count,2)
assert.deepEqual([nodes[1],nodes[2]].map(p=>view.byId[p.id].scanIdx),[0,1])
for(const p of nodes.slice(1,3)){
 const m=new T.Matrix4()
 view.structure.getMatrixAt(view.byId[p.id].scanIdx,m)
 assert.equal(m.elements[12],p.x)
}
view.setX(false)
assert(wood.visible&&!view.structure.visible)
assert.deepEqual(counts(),[2,6,0,0])
const shader=mat=>{
 const s={...T.ShaderLib.phong,uniforms:{}}
 mat.onBeforeCompile(s)
 assert.equal(s.uniforms.plankMap.value,wood.material.map)
 assert(s.fragmentShader.includes(floorShader))
 return s
}
assert(shader(wood.material).vertexShader.includes('attribute float boardCount;'))
assert(!view.batches.concrete.geometry.attributes.boardCount)
// Reconstruct floor coordinates for the entire batch, including broken
// board tips narrower than their original width and the opposite facing.
let id=nodes.length,faces=0
for(const p of nodes.slice(0,2)){
 const dims=[p.w,p.h,p.d],u=p.w>=p.d?0:2,v=2-u
 for(const part of fracture(p,new T.Vector3(.08,p.h/2,-.04),'hammer')){
  const off=part.offset.toArray()
  const piece={...p,...part,id:id++,originalSize:dims,uvOffset:off,parent:p.id}
  view.accept([['extra',piece]],[],0)
  const {batch,slot}=view.byId[piece.id].shard
  const {position,normal,uv,slotLayer,color}=batch.mesh.geometry.attributes
  shader(batch.mesh.material)
  let count=0
  for(let i=0;i<batch.used;i++){
   if(slotLayer.getX(i)!==slot||Math.abs(normal.getY(i))<.999)continue
   const pt=new T.Vector3().fromBufferAttribute(position,i).toArray()
   if(Math.abs(Math.abs(pt[1]+off[1])-p.h/2)>1e-5)continue
   assert.equal(slotLayer.getY(i),64)
   assert.equal(Math.round(new T.Color(p.color).r*255),Math.round(color.getX(i)*255))
   assert(Math.abs(uv.getX(i)-(pt[u]+off[u]+dims[u]*.5))<1e-5)
   assert(Math.abs(uv.getY(i)-(pt[v]+off[v]+dims[v]*.5)*boardCount(p)/dims[v])<1e-5)
   count++
  }
  assert(count>=6)
  faces+=count/3
 }
}
view.reset()
assert.deepEqual(counts(),[2,6,0,0])
console.log('Floor board packing, X-ray, shader and grain coordinates checked on',faces,'triangles')
