import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import {brickRenderer} from '../docs/brick-view.js'

const scene=new T.Scene(),material=new T.MeshPhongMaterial({map:new T.DataTexture()})
const renderer=brickRenderer(scene,{clay:material})
const refs=[],matrix=new T.Matrix4(),count=4096
const paint=new T.Color(),tint=new T.Color(0xff9644)
const pose=i=>matrix.makeScale(.21,.07,.103).setPosition(i,i%73,i%39)
const n=()=>scene.children.reduce((a,m)=>a+m.count,0)
const elapsed=performance.now()
for(let i=0;i<count;i++){
 const r=renderer.add({id:i,mat:'brick',clay:true,color:0xb65e42})
 renderer.set(r,pose(i),null,false);refs.push(r)
}
renderer.flush()
assert.equal(n(),count);assert.equal(scene.children.length,4)
const polys=[]
for(const mesh of scene.children){
 const geo=mesh.geometry,attr=geo.attributes
 assert(mesh.isInstancedMesh&&mesh.instanceMatrix.count>=mesh.count)
 assert(mesh.castShadow&&mesh.receiveShadow&&mesh.material.vertexColors)
 assert(!mesh.material.transparent)
 assert(geo.index.count<=156)
 polys.push(geo.index.count/3)
 const shader={...T.ShaderLib.phong,uniforms:{}}
 mesh.material.onBeforeCompile(shader)
 assert(shader.vertexShader.includes('vMortar=brickMask'))
 assert(shader.fragmentShader.includes('vMortar*showMortar'))
 assert.equal(shader.uniforms.showMortar.value,1)
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),normal=new T.Vector3()
 for(let i=0;i<geo.index.count;i+=3){
  const j=geo.index.getX(i)
  a.fromBufferAttribute(attr.position,j)
  b.fromBufferAttribute(attr.position,geo.index.getX(i+1)).sub(a)
  c.fromBufferAttribute(attr.position,geo.index.getX(i+2)).sub(a)
  normal.fromBufferAttribute(attr.normal,j)
  const cross=b.cross(c)
  assert(cross.lengthSq()>1e-16,`degenerate triangle ${mesh.name} at ${i}`)
  assert(cross.normalize().dot(normal)>.992,`wrong face winding ${mesh.name} at ${i}`)
 }
 for(const v of attr.position.array)assert(Math.abs(v)<.55)
 for(const v of attr.uv.array)assert(Number.isFinite(v))
 assert(attr.normal.array.some(v=>Math.abs(v)>.05&&Math.abs(v)<.92))
}
console.log('4096 clay bricks, 4 draw batches, triangle counts',polys,'setup',Math.round(performance.now()-elapsed),'ms')
const move=performance.now()
for(let i=0;i<count;i++)renderer.set(refs[i],pose(i),null,i%3===0)
renderer.flush()
assert.equal(n(),count-Math.ceil(count/3))
for(let i=0;i<count;i++){
 const r=refs[i]
 if(i%3===0){assert(!r.visible);continue}
 assert.equal(r.batch.mesh.instanceMatrix.array[16*r.slot+12],i)
 r.batch.mesh.getColorAt(r.slot,paint);assert(Math.abs(paint.r-r.tint.r)<1e-6)
}
for(let i=0;i<count;i++)renderer.set(refs[i],pose(i),tint,false)
renderer.flush()
assert.equal(n(),count)
for(let i=0;i<count;i++){
 const ref=refs[i]
 ref.batch.mesh.getColorAt(ref.slot,paint);assert.equal(paint.r,tint.r)
 assert.equal(ref.batch.mesh.instanceMatrix.array[16*ref.slot+12],i)
}
console.log('hide, swap, unhide and x-ray',Math.round(performance.now()-move),'ms')
for(const r of refs)renderer.set(r,matrix,null,true,true)
renderer.flush();assert.equal(n(),0)
renderer.set(refs[0],matrix,null,false);assert.equal(n(),0)
const fresh=renderer.add({id:77,color:0x883312})
renderer.set(fresh,matrix,null,false)
assert.equal(n(),1)
renderer.reset();assert.equal(scene.children.length,0)
renderer.set(fresh,matrix,null,false);assert.equal(n(),0)
console.log('Replay visibility, x-ray, growth, slot compaction and disposal passed.')
