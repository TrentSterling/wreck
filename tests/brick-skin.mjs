import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import {brickRenderer} from '../docs/brick-view.js'
import {courses} from '../docs/courses.js'
import {materials} from '../docs/materials.js'

global.document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8Array(w*h*4)}),putImageData(){}})})}
const mats=materials(),scene=new T.Scene()
const nodes=[{x:83.3331,y:1.28,z:-7.36,w:4.17,h:2.32,d:.12}, {x:33.33422,y:.76,z:18.238,w:.113,h:2.21,d:3.777}]
nodes.forEach((p,i)=>Object.assign(p,{id:i,mat:'brick',color:0xab6651}))
const pool=brickRenderer(scene,mats,nodes),all=[]
const makeMatrix=p=>new T.Matrix4().makeScale(p.w,p.h,p.d).setPosition(p.x,p.y,p.z)
const vec=new T.Vector3(),mat=new T.Matrix4()
const near=(a,b)=>assert(Math.abs(a-b)<1e-5,`${a} != ${b}`)
for(const p of nodes){
 const m=courses(p)
 for(const u of m.bricks){
  const ref=pool.add({...u,id:-1-all.length})
  pool.set(ref,makeMatrix(u),null,false)
  all.push({ref,u,m})
 }
}
pool.flush()
assert.equal(scene.children.length,1)
const mesh=scene.children[0]
assert.equal(mesh.material.map,mats.brick.map)
assert.equal(mesh.count,all.length)
assert(mesh.geometry.index.count/3<=52)
assert(mesh.geometry.attributes.position.count<=104)
const geo=mesh.geometry,tri=geo.index
const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),norm=new T.Vector3()
for(let i=0;i<tri.count;i+=3){
 a.fromBufferAttribute(geo.attributes.position,tri.getX(i))
 b.fromBufferAttribute(geo.attributes.position,tri.getX(i+1)).sub(a)
 c.fromBufferAttribute(geo.attributes.position,tri.getX(i+2)).sub(a)
 norm.fromBufferAttribute(geo.attributes.normal,tri.getX(i))
 assert(b.cross(c).normalize().dot(norm)>.999)
 assert(norm.dot(a)>0)
}
function validate(){
 for(const {ref,u,m} of all){
  if(!ref.visible)continue
  const attr=mesh.geometry.attributes,slot=ref.slot
  mesh.getMatrixAt(slot,mat);vec.setFromMatrixScale(mat)
  near(vec.x,u.w+.004);near(vec.y,u.h+.004);near(vec.z,u.d+.004)
  assert(ref.tint.equals(new T.Color(m.p.color)))
  const pos=new T.Vector3().fromBufferAttribute(attr.cellOffset,slot)
  const size=new T.Vector3().fromBufferAttribute(attr.wallSize,slot)
  const org=new T.Vector3().fromBufferAttribute(attr.restOrigin,slot)
  near(org.x+pos.x,u.x);near(org.y+pos.y,u.y);near(org.z+pos.z,u.z)
  for(const k of [-.5,.5]){
   const fraction=pos.clone().addScaledVector(vec,k).divide(size).addScalar(.5)
   near((m.alongX?fraction.x:fraction.z)*m.cols,k<0?u.lo*.5:u.hi*.5)
   near((m.alongX?fraction.z:fraction.x)*m.depth,u.lane+k+.5)
   near(fraction.y*m.rows,u.row+k+.5)
  }
 }
}
validate()
for(let i=0;i<all.length;i+=3)pool.set(all[i].ref,null,null,true)
pool.flush();validate()
const {u,ref}=all[43]
const loose=pool.add({...u,id:12901})
pool.set(loose,makeMatrix(u),null,false);pool.flush()
assert(loose.tint.equals(ref.tint))
assert.equal(loose.batch.mesh.material.map,mesh.material.map)
for(const batch of [ref.batch,loose.batch]){
 const shader={...T.ShaderLib.phong,uniforms:{}}
 batch.mesh.material.onBeforeCompile(shader)
 assert(shader.vertexShader.includes('cellOffset+clamp(position'))
 assert(shader.vertexShader.includes('restOrigin+panelPosition*dim'))
 assert(shader.fragmentShader.includes('vec2 bond='))
 assert.equal(batch.mesh.material.defines.COURSE_UNIT,1)
 assert.equal(batch.mesh.material.defines.LOOSE_UNIT,batch.standing?undefined:1)
}
const dust=pool.add({id:-43,color:0x883322})
const picked=pool.add({id:35,looseKey:-43,color:0x883322})
assert.equal(picked.batch.index,dust.batch.index)
assert(dust.tint.equals(picked.tint))
pool.reset()
console.log('Brick course edges, parent tint, weather coordinates, instancing, rim geometry and promoted particle identity passed.',all.length,'bricks')
