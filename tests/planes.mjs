// Compare the six oriented faces of every rest-pose blueprint member.
// Opposing normals on joints are valid. Only outward faces visible from
// the same side can fight in the default single-sided depth buffer.
import assert from 'node:assert/strict'
import {Euler, Vector3} from '../docs/three.core.js'
import {cityPlan as streetPlan} from '../docs/city.js'

const plan = streetPlan()
const tolerance = .001 // one millimetre
const buckets = new Map()
for(const p of plan.nodes) {
  const base = new Vector3(p.x,p.y,p.z), rotation = new Euler(p.rx,0,p.rz)
  const axes = [0,1,2].map(i=>new Vector3().setComponent(i,1).applyEuler(rotation))
  const half = [p.w/2,p.h/2,p.d/2]
  for(let i=0;i<3;i++) for(let sign of [-1,1]) {
    const n = axes[i].clone().multiplyScalar(sign)
    const center = base.clone().addScaledVector(n,half[i])
    const key = n.toArray().map(x=>Math.round(x*1e7)).join(',')
    if(!buckets.has(key)) buckets.set(key,[])
    const j=(i+1)%3,k=(i+2)%3
    buckets.get(key).push({p,center,u:axes[j],v:axes[k],a:half[j],b:half[k],offset:center.dot(n)})
  }
}
const radius=(f,axis)=>f.a*Math.abs(f.u.dot(axis))+f.b*Math.abs(f.v.dot(axis))
const delta=new Vector3()
function overlap(a,b) {
  delta.subVectors(a.center,b.center)
  // Separating axes of both oriented rectangles. Edge contact alone is legal.
  for(const axis of [a.u,a.v,b.u,b.v]) {
    if(Math.abs(delta.dot(axis))>=radius(a,axis)+radius(b,axis)-1e-7)return false
  }
  return true
}
let count=0
const patterns=new Map()
function label(p){return p.mat+' '+[p.w,p.h,p.d].map(v=>+v.toFixed(3)).join('x')}
for(const [normal,list] of buckets){
  list.sort((a,b)=>a.offset-b.offset)
  for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
    const a=list[i],b=list[j]
    if(b.offset-a.offset>tolerance+1e-7)break
    if(a.p.id===b.p.id||!overlap(a,b))continue
    const key=normal+' '+label(a.p)+' / '+label(b.p)
    const rec=patterns.get(key)??{count:0,ids:[a.p.id,b.p.id]}
    rec.count++;patterns.set(key,rec);count++
  }
}
for(const [pattern,rec] of patterns)console.log(rec.count,rec.ids,pattern)
console.log(plan.nodes.length*6,'faces checked across',buckets.size,'orientations')
assert.equal(count,0,'coincident face pairs in the street plan')
