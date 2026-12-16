import assert from 'node:assert/strict'
import {Vector3} from '../docs/three.core.js'
import {deformGeometry} from '../docs/dent-mesh.js'
import {fracture} from '../docs/fracture.js'
import {scarFaces} from '../docs/scar-pieces.js'

const vec=(arr,i=0)=>new Vector3().fromArray(arr,i)
function area(faces){
 let total=0
 for(const f of faces){
  if(f.steel)continue
  const a=f.rest||f.xyz,p=vec(a)
  for(let i=3;i<a.length-3;i+=3)total+=vec(a,i).sub(p).cross(vec(a,i+3).sub(p)).length()*.5
 }
 return total
}
const column={w:.436,h:5.638,d:.436,mat:'concrete',core:true}
const hit=[0,-1.5,.218,2,.35,1]
function check(p,scars,mode,seed=187){
 const {w,h,d,mat}=p,originalSize=[w,h,d]
 const heavy=scars.some(h=>h[5]>.95)
 const before=deformGeometry(p,scars,heavy?13:6)
 const {rest,position}=before.attributes
 const k=scars[0][3]
 let maxBefore=0
 for(let i=0;i<rest.count;i++)maxBefore=Math.max(maxBefore,Math.abs(rest.getComponent(i,k)-position.getComponent(i,k)))
 before.dispose()
 const parts=fracture(p,vec(scars[0]),mode,seed)
 const seam=new Map()
 let matched=0,after=0,inside=0,steel=0,vertices=0
 for(const part of parts){
  const fragment={...p,...part,originalSize,uvOffset:part.offset.toArray(),scars}
  const input=JSON.stringify(fragment)
  const faces=scarFaces(fragment)
  assert.equal(JSON.stringify(fragment),input,'visual deformation must leave collider faces untouched')
  assert(Math.abs(area(faces)-area(part.faces))<1e-6,'missing or duplicated rest-space surface')
  for(const {xyz,rest,cut,steel:rod} of faces){
   vertices+=xyz.length-6
   if(rod){steel++;continue}
   assert.equal(xyz.length,rest.length)
   assert(xyz.length>=9&&xyz.every(Number.isFinite))
   for(let i=0;i<rest.length;i+=3){
    const q=vec(rest,i).add(part.offset),moved=vec(xyz,i).add(part.offset)
    const depth=q.distanceTo(moved)
    if(cut)inside=Math.max(inside,depth)
    else after=Math.max(after,depth)
    const key=q.toArray().map(x=>Math.round(x*1e7)).join(',')
    const earlier=seam.get(key)
    if(earlier){
     assert(earlier.pos.distanceTo(moved)<.00001,'seam discontinuity')
     if(earlier.part!==part&&depth>.002)matched++
    }else seam.set(key,{part,pos:moved})
   }
  }
 }
 assert(after>maxBefore*.8&&after<=maxBefore*1.02,'dent depth lost on fracture')
 assert(inside>maxBefore*.13,'interior split planes missed dent')
 assert(matched>0,'no shared deformed edges')
 assert.equal(steel>0,heavy&&p.core&&mat==='concrete'||false)
 return vertices
}
const heavy=check(column,[hit],'blast')
const mild=check(column,[[...hit.slice(0,5),.5]],'blast')
const repeat=check(column,Array.from({length:6},(_,i)=>[.15*(i%2),-1.5+i*.15,.218,2,.35,1]),'blast')
assert(heavy<12000&&mild<2000&&repeat<12000)
for(let i=1;i<=5;i++){
 check(column,[hit],'blast',1231*i)
 check({mat:'metal',w:2.4,h:.4,d:.11},[[0,0,.055,2,.48,1]],'hammer',88*i)
 check({mat:'wood',role:'floor',w:2.4,h:.095,d:2},[[0,.0475,0,1,.285,1]],'hammer',177*i)
}
// A fragment beyond the dent should leave the original face data intact.
const far={...column,faces:[{cut:false,xyz:[0,0,.218,.2,0,.218,.2,.1,.218]}],originalSize:[.436,5.638,.436],uvOffset:[0,2,0]}
for(const scars of [[],[[0,-1.5,.218,2,.35,.3]]]){
 const [face]=scarFaces({...far,scars})
 assert.equal(face.xyz,far.faces[0].xyz);assert.equal(face.rest,face.xyz)
}
console.log('Shard damage continuity, shared edges, rest area and dent depth passed. Vertices per column:',{heavy,mild,repeat})
