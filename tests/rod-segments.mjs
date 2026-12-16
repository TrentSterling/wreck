import assert from 'node:assert/strict'
import {Vector3} from '../docs/three.core.js'
import {rodSegments} from '../docs/rod-segments.js'
import {fracture} from '../docs/fracture.js'

const vec=(arr,i=0)=>new Vector3().fromArray(arr,i)
const box=(dims)=>[[0,4,6,2],[1,3,7,5],[0,1,5,4],[2,6,7,3],[0,2,3,1],[4,5,7,6]].map(ids=>({
 xyz:ids.flatMap(i=>dims.map((d,k)=>d*((i>>k)&1? .5:-.5)))
}))
const root={core:true,mat:'concrete',originalSize:[.436,5.638,.436],uvOffset:[0,0,0],
 w:.436,h:5.638,d:.436,scars:[[0,-1.5,.218,2,.35,1]]}
function intervals(p){
 const out=rodSegments(p),dims=p.originalSize,k=dims.indexOf(Math.max(...dims))
 const rods=new Map()
 let min=null
 for(const {xyz,steel,cut,steelTip} of out){
  assert(cut&&steel)
  const mid=vec([0,0,0])
  for(let i=0;i<xyz.length;i+=3){
   const v=vec(xyz,i).add(vec(p.uvOffset))
   for(let j=0;j<3;j++)assert(Math.abs(v.getComponent(j))<dims[j]*.5)
   mid.add(v)
  }
  mid.multiplyScalar(3/xyz.length)
  const u=vec(xyz,3).sub(vec(xyz)),v=vec(xyz,6).sub(vec(xyz))
  const normal=u.cross(v)
  assert(normal.lengthSq()>1e-18)
  if(!steelTip)continue
  const t=mid.getComponent(k)
  const key=[1,2].map(d=>Math.sign(mid.getComponent((k+d)%3))).join(',')
  if(min==null){
   assert(normal.getComponent(k)<0)
   min=t
  }else{
   assert(normal.getComponent(k)>0&&t>min)
   assert(!rods.has(key))
   rods.set(key,[min,t])
   min=null
  }
 }
 assert.equal(min,null)
 return rods
}
const original={...root,faces:box(root.originalSize)}
assert.equal(intervals(original).size,4)
for(const opt of [{core:false},{mat:'plaster'},{scars:[]},{scars:[[0,0,.218,2,.35,.5]]}]){
 assert.equal(rodSegments({...original,...opt}).length,0)
}
// Split in half on each orientation. Each of the four rod lines is covered
// once, including the projecting tip and the matching recessed socket.
for(let k=0;k<3;k++)for(let n=0;n<3;n++){
 if(k===n)continue
 const dims=[.436,.436,.436];dims[k]=5.638
 const hit=[0,0,0,n,.35,1];hit[n]=.218
 const halves=[-1,1].map(sign=>{
  const sizes=dims.slice(),offset=[0,0,0]
  sizes[k]*=.5;offset[k]=sign*sizes[k]*.5
  return intervals({...root,originalSize:dims,scars:[hit],uvOffset:offset,faces:box(sizes)})
 })
 assert(halves.every(h=>h.size===4))
 let stubs=0
 for(const [key,[lo,end]] of halves[0]){
  const [start,hi]=halves[1].get(key)
  assert(Math.abs(end)>.03)
  assert(Math.abs(start-end-.002)<1e-6)
  assert(lo< -2.81&&hi>2.81)
  if(end>0)stubs++
 }
 assert.equal(stubs,2)
}
// Actual oblique, packed Float32 faces. A second fracture inherits the
// original rest offset. No fragments claim the same part of a rod twice.
let sets=0
for(let seed=30;seed<45;seed++){
 const pieces=fracture(root,new Vector3(0,-1.5,.218),'blast',seed)
 const first=pieces.shift()
 const smaller=fracture({...root,...first},new Vector3(),'impact',seed)
 for(const small of smaller)small.offset.add(first.offset)
 const all=new Map()
 for(const part of [...pieces,...smaller]){
  const faces=part.faces.map(f=>({...f,xyz:Float32Array.from(f.xyz)}))
  for(const [key,range] of intervals({...root,...part,uvOffset:part.offset.toArray(),faces})){
   if(!all.has(key))all.set(key,[])
   all.get(key).push(range)
  }
 }
 assert.equal(all.size,4)
 for(const ranges of all.values()){
  ranges.sort(([a],[b])=>a-b)
  for(let i=1;i<ranges.length;i++)assert(ranges[i][0]>ranges[i-1][1])
  assert(ranges.reduce((total,[a,b])=>total+b-a,0)>5.4)
 }
 sets++
}
console.log('Foundry rebar retained through',sets,'fracture and recut sequences. Matched split gaps, winding, clipping and axis permutations passed.')
