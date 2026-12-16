import assert from 'node:assert/strict'
import {fracture,convexSource,convexSolid,splitConvex} from '../docs/fracture.js'
import {perforate} from '../docs/perforate.js'
import {Vector3} from '../docs/three.core.js'

// Independently integrate the triangles in the child frame. The first
// moments catch asymmetric overlaps even if missing volume cancels them.
function integrate(p){
 if(!p.faces)return [p.w*p.h*p.d,0,0,0]
 let x=0,y=0,z=0,v=0
 for(const {xyz:a} of p.faces){
  for(let i=6;i<a.length;i+=3){
   const X=a[i-3],Y=a[i-2],Z=a[i-1]
   const d=((a[1]*Z-a[2]*Y)*a[i]+(a[2]*X-a[0]*Z)*a[i+1]+(a[0]*Y-a[1]*X)*a[i+2])/6
   x+=(a[0]+X+a[i])*d*.25
   y+=(a[1]+Y+a[i+1])*d*.25
   z+=(a[2]+Z+a[i+2])*d*.25
   v+=d
  }
 }
 return [v,x,y,z]
}
let cuts=0,cells=0,worst=0
function check(p,parts){
 const [v,x,y,z]=integrate(p)
 let total=0,dx=-x,dy=-y,dz=-z
 for(const part of parts){
  const [volume,mx,my,mz]=integrate(part)
  assert(volume>0&&Math.abs(part.volume-volume)<v*1e-11,'reported volume differs from cut mesh')
  total+=volume
  dx+=mx+part.offset.x*volume
  dy+=my+part.offset.y*volume
  dz+=mz+part.offset.z*volume
  cells++
 }
 const error=Math.abs(total/v-1)
 assert(error<1e-10,'lost or duplicated material '+error)
 assert(Math.hypot(dx,dy,dz)<v*Math.max(p.w,p.h,p.d)*1e-10,'center of mass drift')
 worst=Math.max(worst,error);cuts++
}

const cube={w:1,h:1,d:1}
for(const [normal,dist] of [[new Vector3(1,0,0),.499995],[new Vector3(1,1,1),1.49964]]){
 const parts=splitConvex(convexSource(cube),normal,dist).map(f=>convexSolid(f,1)).filter(Boolean)
 check(cube,parts)
 if(normal.y)assert.equal(parts.length,2,'lost the small corner of the cube')
}
let state=391
const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
const materials=['wood','glass','brick','siding','concrete','plaster','metal','roof','paint']
for(let id=0;id<1800;id++){
 const mat=materials[id%materials.length],role=mat==='wood'&&random()<.44?'floor':'skin'
 const size=[.015+random()*.275,.14+random()*3,.31+random()*5]
 for(let j=0;j<id%3;j++)size.push(size.shift())
 const [w,h,d]=size
 let p={w,h,d,mat,role,originalSize:size}
 for(let depth=0;depth<4;depth++){
  const mode=['hammer','impact','blast'][Math.floor(random()*3)]
  const hit=new Vector3(p.w*(random()-.5),p.h*(random()-.5),p.d*(random()-.5))
  const cut=depth===0&&random()<.21?perforate:fracture
  const parts=cut(p,hit,mode,state)
  check(p,parts)
  const choices=parts.filter(c=>c.volume>1e-6)
  if(!choices.length)break
  p={...choices[Math.floor(choices.length*random())],mat,role,originalSize:size}
 }
}
console.log('Mesh volume and first moments conserved',{cuts,cells,worst})
