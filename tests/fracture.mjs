import {fracture} from '../docs/fracture.js'
import {Vector3} from '../docs/three.core.js'
import assert from 'node:assert/strict'
let n=0,max=0
for(const mat of ['glass','wood','siding','concrete','plaster'])for(const mode of ['hammer','blast','impact'])for(let seed=1;seed<42;seed++){
 const [w,h,d]=mat==='siding'?[1.7,.192,.082]:mat==='wood'?[.12,2.92,.14]:[1.38,1.17,.11]
 const pieces=fracture({w,h,d,mat},new Vector3(Math.sin(seed)*w*.5,Math.cos(seed)*h*.5,.055),mode,seed*99)
 const volume=pieces.reduce((a,p)=>a+p.volume,0)
 max=Math.max(max,Math.abs(volume/(w*h*d)-1))
 assert(Math.abs(volume/(w*h*d)-1)<.002,mat+' '+mode+' '+seed+' '+volume/(w*h*d))
 for(const p of pieces){
  assert(p.hull.every(Number.isFinite));assert(p.faces.some(f=>f.cut));assert(p.faces.every(f=>f.xyz.length>=9));n++
 }
}
console.log('Fracture volume checks',n,'shards, worst relative error',max)
// Every cap must be wound outward and pair every directed edge. A set of
// overlapping angular fragments can look fine while giving the wrong mass.
function validate(piece){
 const vertices=[]
 for(let i=0;i<piece.hull.length;i+=3)vertices.push(new Vector3().fromArray(piece.hull,i))
 assert(vertices.length>=4)
 const edges=new Set()
 for(const f of piece.faces){
  const ids=[]
  for(let i=0;i<f.xyz.length;i+=3){
   const v=new Vector3().fromArray(f.xyz,i)
   const id=vertices.findIndex(q=>v.equals(q))
   assert(id>=0);ids.push(id)
  }
  const normal=new Vector3()
  for(let i=0;i<ids.length;i++){
   const a=ids[i],b=ids[(i+1)%ids.length]
   assert.notEqual(a,b)
   assert(!edges.has(a+':'+b))
   edges.add(a+':'+b)
   normal.add(new Vector3().crossVectors(vertices[a],vertices[b]))
  }
  assert(normal.lengthSq()>1e-25)
  normal.normalize()
  const d=normal.dot(vertices[ids[0]])
  for(const v of vertices)assert(normal.dot(v)<=d+1e-7,'inward face or nonconvex hull')
 }
 for(const e of edges)assert(edges.has(e.split(':').reverse().join(':')),'open seam')
}
let bodies=0,cases=0
for(const [mat,w,h,d] of [
 ['brick',.76,.405,.88],['concrete',1.6,1.45,1.55],['glass',1.56,1.12,.04],
 ['wood',.118,2.91,.14],['siding',1.83,.192,.082],['plaster',1.38,1.17,.11],
 ['roof',.107,1.81,1.33]
])for(let seed=1;seed<=15;seed++){
 const hit=new Vector3(Math.cos(seed)*w,Math.sin(seed)*h,d*.5)
 const pieces=fracture({w,h,d,mat},hit,'blast',seed*1717)
 assert(Math.abs(pieces.reduce((a,p)=>a+p.volume,0)/(w*h*d)-1)<1e-7)
 const grouped=new Set()
 for(const p of pieces){
  validate(p)
  if(p.zone)grouped.add(p.zone)
  else bodies++
 }
 bodies+=grouped.size;cases++
 const largest=pieces.reduce((a,p)=>p.volume>a.volume?p:a)
 const next=fracture({...largest,mat},new Vector3(),'impact',seed)
 assert(next.length>1)
 assert(Math.abs(next.reduce((a,p)=>a+p.volume,0)/largest.volume-1)<1e-7)
 for(const p of next)validate(p)
}
assert(bodies/cases>=6&&bodies/cases<=9)
console.log('Closed convex meshes and second cuts',cases,'cases, mean blast bodies before chip filtering',(bodies/cases).toFixed(2))
