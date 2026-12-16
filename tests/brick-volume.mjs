import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import {Simulation,init} from '../docs/simulation.js'
import {brickRenderer} from '../docs/brick-view.js'
import {cityPlan} from '../docs/city.js'
import {courses} from '../docs/courses.js'

await init()
const city=cityPlan()
let layout
for(const p of city.nodes)if(p.mat==='brick'){
 const m=courses(p)
 if(!layout||layout.bricks.length<m.bricks.length)layout=m
}
const {p,bricks}=layout
assert(bricks.length>1000)
const sim=new Simulation(city,[],[p.x,p.y,p.z+2])
const pt=new T.Vector3(p.x,p.y,p.z+.05)
const kick={p:pt,force:6}
const volume=b=>b.w*b.h*b.d
const active=new Set(bricks.map(u=>u.i))
const bodies=[],clusters=[]
const scene=new T.Scene(),mat=new T.MeshPhongMaterial()
const view=brickRenderer(scene,{clay:mat,brick:mat},city.nodes)
const box=new T.Matrix4(),pose=new T.Matrix4()
function adjacent(a,b){
 const gap=Math.max(a.lo,b.lo)-Math.min(a.hi,b.hi)
 const d=Math.abs(a.row-b.row)+Math.abs(a.lane-b.lane)
 return gap===0&&d===0||gap<0&&d===1
}
function unit(i){
 assert(active.delete(i),'a released brick was already gone')
 return volume(bricks[i])
}
try{
 sim.masonry.strike(p,pt,kick,'blast',.32)
 const first=sim.masonry.walls.get(p.id)
 assert(first&&first.live.some(x=>!x))
 sim.breakStatic(p.id,kick,false)
 let mass=0,particles=0
 const changes=structuredClone(sim.changes)
 for(const [op,a] of changes){
  if(op==='brick'){
   if(!a.bonded){mass+=unit(a.i);bodies.push(a);continue}
   assert.equal(a.parent,p.id)
   const list=Array.from(a.bonded)
   assert(list.length>0&&list.length<=52)
   let vol=0
   for(let j=0;j<list.length;j++){
    const i=list[j]
    if(j)assert(list.slice(0,j).some(k=>adjacent(bricks[i],bricks[k])),'disconnected units')
    vol+=unit(i)
   }
   assert(Math.abs(a.volume-vol)<1e-10)
   mass+=vol
   const ref=view.add(a)
   const rest=new T.Matrix4().makeScale(a.w,a.h,a.d).setPosition(a.x,a.y,a.z)
   view.set(ref,rest,null,false)
   clusters.push({a,ref,rest})
  }
  if(op==='brickDust')for(let j=0;j<a.length;j+=13){
   const u=bricks.find(b=>Math.hypot(b.x-a[j],b.y-a[j+1],b.z-a[j+2])<.00005)
   assert(u,'particle must correspond to an actual unit')
   unit(u.i);particles++
   mass+=a[j+3]*a[j+4]*a[j+5]
  }
 }
 const actual=bricks.reduce((n,b)=>n+volume(b),0)
 assert(Math.abs(mass/actual-1)<1e-6)
 assert(!active.size&&!sim.masonry.skipped)
 assert(sim.masonry.released===bricks.length)
 assert(bodies.length<=96&&particles<=640&&clusters.length<=68)
 view.flush()
 assert.equal(scene.children.length,1)
 const mesh=scene.children[0]
 assert.equal(mesh.count,sim.masonry.bonded)
 for(const {a,ref} of clusters){
  for(let j=0;j<a.bonded.length;j++){
   const u=bricks[a.bonded[j]]
   mesh.getMatrixAt(ref.bonded[j].ref.slot,box)
   assert(Math.hypot(box.elements[12]-u.x,box.elements[13]-u.y,box.elements[14]-u.z)<.00005)
   assert(Math.abs(box.determinant()-(u.w+.004)*(u.h+.004)*(u.d+.004))<1e-8)
  }
 }
 const times=[]
 for(let j=0;j<90;j++){
  const t=performance.now()
  for(const {ref,rest} of clusters){
   pose.makeRotationX(j*.118).multiply(rest)
   view.set(ref,pose,null,false)
  }
  view.flush()
  times.push(performance.now()-t)
 }
 for(const {ref} of clusters)view.set(ref,null,null,true)
 assert.equal(mesh.count,0)
 for(const {ref,rest} of clusters)view.set(ref,rest,null,false)
 assert.equal(mesh.count,sim.masonry.bonded)
 assert.equal(sim.masonry.active.size,bodies.length)
 console.log('Brick units conserved through breach and failure',{units:bricks.length,rigid:bodies.length,particles,bonded:mesh.count,groups:clusters.length,p95TransformMs:times.sort((a,b)=>a-b)[85].toFixed(2)})
 for(let j=0;j<4;j++)sim.masonry.scatter(p,bricks.slice(),kick,null,'fall')
 assert(sim.masonry.skipped>0&&sim.masonry.bonded<=1800&&sim.masonry.active.size<=96)
 assert.equal(sim.masonry.released,sim.masonry.skipped+sim.masonry.bonded+sim.masonry.active.size+640-sim.masonry.reserve)
}finally{view.reset();sim.dispose()}
