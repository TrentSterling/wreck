import assert from 'node:assert/strict'
import {init} from '../docs/simulation.js'
import {Impact} from '../docs/impact.js'
import {deformGeometry} from '../docs/dent-mesh.js'
import {Quaternion,Vector3} from '../docs/three.core.js'
await init()

// Independent check via x flux over oriented triangles.
const vec=(p,i)=>new Vector3().fromArray(p,i)
function flux(a,b,c){
 const x=(a.x+b.x+c.x)/3
 return x*b.sub(a).cross(c.sub(a)).x*.5
}
function surfaceVolume({vertices,indices}){
 let sum=0
 for(let i=0;i<indices.length;i+=3)sum+=flux(...[0,1,2].map(j=>vec(vertices,3*indices[i+j])))
 return sum
}
function chipVolume({faces}){
 let sum=0
 for(const {xyz} of faces)for(let j=3;j<xyz.length-3;j+=3)sum+=flux(vec(xyz,0),vec(xyz,j),vec(xyz,j+3))
 return sum
}

function setup(k,sign){
 const dims=[.436,.436,.436];dims[(k+2)%3]=5.638
 const p={w:dims[0],h:dims[1],d:dims[2],mat:'concrete',core:true,id:0,x:0,y:0,z:0,r:new Quaternion()}
 const col={translation:()=>p,rotation:()=>p.r,setShape(){}}
 const s={graph:{failed:[]},base:1,removed:new Set(),colliders:[col],owners:[],n:[p],changes:[],fractures:0,create(){}}
 const hit=new Vector3().setComponent(k,dims[k]*.5*sign)
 const damage=new Impact(s)
 return {p,s,hit,damage}
}
for(let k=0;k<3;k++)for(const sign of [-1,1]){
 const {p,s,hit,damage}=setup(k,sign)
 let previous=p.w*p.h*p.d,last=Infinity
 for(let i=0;i<3;i++){
  assert(damage.imprint(p,hit,1,null,.35))
  damage.conform(p)
  const current=surfaceVolume(damage.surfaces.get(0))
  const start=s.n.length
  damage.spall(p,hit)
  const chips=s.n.slice(start)
  assert(chips.length>=4&&chips.length<=8)
  let ejected=0
  for(const chip of chips){
   const actual=chipVolume(chip)
   assert(actual>0&&Math.abs(actual-chip.volume)<1e-10)
   ejected+=actual
  }
  assert(Math.abs(ejected-(previous-current))<1e-9,'spall volume exceeds new cavity')
  assert(ejected<last,'additional chips shrink as the dent saturates')
  previous=current;last=ejected
  damage.spall(p,hit)
  damage.surfaces.clear()
  damage.conform(p)
  damage.spall(p,hit)
  assert.equal(s.n.length,start+chips.length,'reintroduced collider emitted the same chips twice')
 }
}
// A nearby mark must not be issued again as debris on the next direct hit.
{
 const {p,s,hit,damage}=setup(2,1)
 damage.imprint(p,new Vector3(0,1,.218),.69,null,.35)
 const old=deformGeometry(p,damage.hits.get(0),6)
 const prior=surfaceVolume({vertices:old.attributes.position.array,indices:old.index.array})
 old.dispose()
 damage.imprint(p,hit,1,null,.35);damage.conform(p);damage.spall(p,hit)
 const current=surfaceVolume(damage.surfaces.get(0))
 assert(Math.abs(prior-current-s.n.slice(1).reduce((n,c)=>n+chipVolume(c),0))<1e-9)
}
// Six visual slots protect deep hits, but accept a stronger replacement.
{
 const {p,s,hit,damage}=setup(2,1)
 for(const power of [1,.9,.8,.4,.75,.97])assert(damage.imprint(p,hit,power,null,.35))
 assert(!damage.imprint(p,hit,.3,null,.35))
 assert.equal(s.changes.length,6)
 assert(damage.imprint(p,hit,.61,null,.35))
 assert.deepEqual(damage.hits.get(0).map(h=>h[5]),[1,.9,.8,.75,.97,.61])
 assert.deepEqual(s.changes[5][2].map(h=>h[5]),[1,.9,.8,.4,.75,.97])
}
console.log('Incremental spall volume, cache eviction, ambient dents and scar priority passed')
