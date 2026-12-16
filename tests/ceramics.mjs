import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import {materials} from '../docs/materials.js'
import {pier} from '../docs/pier.js'
import {damageView} from '../docs/scars.js'
import {shardRenderer} from '../docs/shard-render.js'
import {perforate} from '../docs/perforate.js'
global.document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(){}})})}
const nodes=[]
pier((x,y,z,w,h,d,mat,color)=>nodes.push({x,y,z,w,h,d,mat,color,id:nodes.length})-1,()=>{})
const mural=nodes.find(p=>p.color===0xf5ecdb)
assert(mural)
const {w,h,d}=mural
assert.deepEqual([w,h,d],[6.72,3.16,.21])
const mats=materials()
const compile=mat=>{
 const shader={...T.ShaderLib.phong,uniforms:{}}
 mat.onBeforeCompile(shader)
 assert.equal(shader.uniforms.muralAtlas.value,mats.concrete.muralAtlas)
 assert(shader.fragmentShader.includes('base=texture2D(muralAtlas'))
 assert(shader.fragmentShader.includes('material.specularColor+=glazeLevel'))
}
compile(mats.concrete)
const scene=new T.Scene(),scars=damageView(scene,mats)
const a={p:mural,idx:1,current:new T.Matrix4()}
scars.stain(a,[[.05,.114,d/2,2,.35,.6]])
scars.show(a,false)
compile(scene.children.at(-1).material)
const pool=shardRenderer(scene,mats)
let id=nodes.length,facets=0,cores=0
const tint=new T.Color(mural.color).toArray()
for(const part of perforate(mural,new T.Vector3(.37,.25,d/2))){
 const piece={...mural,...part,id:id++,originalSize:[w,h,d],uvOffset:part.offset.toArray()}
 const {batch,slot}=pool.add(piece)
 const {position,normal,slotLayer,color,uv}=batch.mesh.geometry.attributes
 if(!slot)compile(batch.mesh.material)
 for(let i=0;i<batch.used;i++){
  if(slotLayer.getX(i)!==slot)continue
  if(slotLayer.getY(i)===80){cores++;continue}
  if(Math.abs(normal.getZ(i))<.999)continue
  const p=new T.Vector3().fromBufferAttribute(position,i).add(part.offset)
  for(let j=0;j<3;j++)assert(Math.abs(color.getComponent(i,j)-tint[j])<.0021)
  // A severed fragment has the same mural UV it had before the hit.
  assert(Math.abs(uv.getX(i)*1.5-(p.x+w*.5))<.00002)
  assert(Math.abs(uv.getY(i)*1.5-(p.y+h*.5))<.00002)
  facets++
 }
}
assert(facets>40&&cores>40)
pool.reset()
scars.reset()
console.log('Pier mural retained UVs on',facets,'face vertices with',cores,'fresh cut vertices')
