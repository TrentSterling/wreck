import {Vector3} from '../docs/three.core.js'
import {perforate,breachRadius} from '../docs/perforate.js'
import assert from 'node:assert/strict'

const volume=parts=>parts.reduce((sum,cell)=>sum+cell.volume,0)
function aperture(parts,hit,k,radius){
 // Each retained convex cell must lie outside a cylinder centered on the
 // hit. Find a separating line using pairs on its projected hull.
 const u=(k+1)%3,v=(k+2)%3
 for(const c of parts)if(c.zone){
  const vertices=[]
  for(let i=0;i<c.hull.length;i+=3){
   const q=new Vector3().fromArray(c.hull,i).add(c.offset).sub(hit)
   vertices.push([q.getComponent(u),q.getComponent(v)])
  }
  assert(vertices.some(([x,y])=>vertices.some(([a,b])=>{
   const nx=b-y,ny=x-a,r=Math.hypot(nx,ny)*radius*.42
   return r>1e-12&&vertices.every(([p,q])=>p*nx+q*ny>=r)
  })),'blocked aperture')
 }
}
function convex(cell){
 const verts=[],edges=new Set()
 for(let i=0;i<cell.hull.length;i+=3)verts.push(new Vector3().fromArray(cell.hull,i))
 assert(cell.hull.every(Number.isFinite)&&verts.length>=4&&cell.volume>0)
 for(const f of cell.faces){
  const ids=[],n=new Vector3()
  for(let i=0;i<f.xyz.length;i+=3){
   const p=new Vector3().fromArray(f.xyz,i)
   ids.push(verts.findIndex(v=>p.equals(v)))
  }
  assert(ids.length>=3&&ids.every(id=>id>=0))
  for(let j=0;j<ids.length;j++){
   const a=ids[j],b=ids[(j+1)%ids.length]
   assert(a!==b&&!edges.has(a+':'+b))
   edges.add(a+':'+b)
   n.add(new Vector3().crossVectors(verts[a],verts[b]))
  }
  assert(n.length()>1e-13)
  n.normalize()
  const d=n.dot(verts[ids[0]])
  for(const v of verts)assert(n.dot(v)<=d+1e-7,'non-convex cell')
 }
 for(const e of edges)assert(edges.has(e.split(':').reverse().join(':')),'open seam')
}

let count=0,worst=0
for(const [mat,w,h,d] of [['plaster',3,2,.115],['siding',1.7,.192,.08],['roof',3,.18,2.8],
 ['wood',.085,2.5,3],['concrete',4,.205,5],['metal',.061,2.1,.31],['paint',.048,1.7,.76]]){
 const dims=[w,h,d],p={mat,w,h,d},k=dims.indexOf(Math.min(...dims)),u=(k+1)%3,v=(k+2)%3
 for(const mode of ['hammer','blast'])for(let seed=0;seed<16;seed++){
  const hit=new Vector3().setComponent(k,dims[k]*(seed%2?-.5:.5))
  hit.setComponent(u,(seed<=2?Math.sign(seed):Math.sin(seed*120))*dims[u]*.5)
  hit.setComponent(v,(seed<=2?Math.floor(seed/2):Math.cos(seed*5))*dims[v]*.5)
  const parts=perforate(p,hit,mode,seed*13123),r=breachRadius(p,mode)
  const error=Math.abs(volume(parts)/(w*h*d)-1)
  worst=Math.max(worst,error)
  assert(error<1e-6, [mat,mode,seed,error].join(' '))
  assert(parts.some(c=>!c.zone)&&parts.some(c=>c.zone))
  assert(parts.length<=44)
  aperture(parts,hit,k,r)
  for(const c of parts){
   convex(c);count++
   if(c.zone)continue
   for(let i=0;i<c.hull.length;i+=3){
    const q=new Vector3().fromArray(c.hull,i).add(c.offset).sub(hit).setComponent(k,0)
    assert(q.length()<r*1.4,'distant debris')
   }
  }
 }
}
const wall={mat:'concrete',w:4,h:3,d:.16}
const a=new Vector3(0,0,.08),b=new Vector3(.23,.07,-.08)
const parts=perforate(wall,a,'hammer',99),next=[]
const blast=perforate(wall,a,'blast',99)
assert(volume(blast.filter(c=>!c.zone))>5*volume(parts.filter(c=>!c.zone)))
assert.deepEqual(perforate(wall,new Vector3(4,0,.08)),[])
for(const c of parts){
 if(!c.zone){next.push(c);continue}
 const p={...c,mat:wall.mat,originalSize:[4,3,.16],uvOffset:c.offset.toArray()}
 const subs=perforate(p,b.clone().sub(c.offset),'hammer',45,.19)
 if(!subs.length){next.push(c);continue}
 for(const sub of subs){
  convex(sub)
  sub.offset.add(c.offset)
  for(const f of sub.faces)if(!f.cut){
   const q=new Vector3().fromArray(f.xyz).add(sub.offset)
   assert(Math.abs(Math.abs(q.z)-.08)<1e-6||Math.abs(Math.abs(q.x)-2)<1e-6||
    Math.abs(Math.abs(q.y)-1.5)<1e-6,'previously exposed cut regained skin')
  }
  next.push(sub)
 }
}
assert(Math.abs(volume(next)-4*3*.16)<1e-7)
aperture(next,a,2,.22);aperture(next,b,2,.19)
console.log('Through-hole geometry checks',count,'cells, worst relative volume error',worst)
