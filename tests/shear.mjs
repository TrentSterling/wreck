import assert from 'node:assert/strict'
import {Vector3} from '../docs/three.core.js'
import {fracture} from '../docs/fracture.js'
import {Simulation,init} from '../docs/simulation.js'
import {Collapse} from '../docs/collapse.js'

const v=(...a)=>new Vector3(...a)
const near=(a,b)=>assert(Math.abs(a-b)<1e-8,[a,b].join(' vs '))
let checks=0
for(const mode of ['hammer','impact','blast'])for(let k=0;k<3;k++){
 const size=[.56,.46,.48]
 size[k]=3.3
 const [w,h,d]=size
 const p={w,h,d,mat:'concrete',role:'frame'}
 for(let i=0;i<45;i++){
  const hit=v().setComponent(k,(i/44-.5)*size[k])
  const pieces=fracture(p,hit,mode,459031*i)
  const moment=v()
  let total=0
  for(const c of pieces){
   total+=c.volume
   assert(c.hull.every(Number.isFinite))
   for(const {xyz} of c.faces)for(let j=6;j<xyz.length;j+=3){
    const a=v().fromArray(xyz),b=v().fromArray(xyz,j-3),d=v().fromArray(xyz,j)
    const vol=a.dot(v().crossVectors(b,d))/6
    moment.addScaledVector(a.add(b).add(d).multiplyScalar(.25).add(c.offset),vol)
   }
  }
  near(moment.length(),0);near(total,w*h*d)
  if(i>=11&&i<=33){
   const ends=pieces.filter(c=>c.zone)
   assert.equal(ends.length,2)
   assert(ends.every(c=>c.faces.filter(f=>f.cut).length>=3))
   assert(pieces.filter(c=>!c.zone).every(c=>Math.abs(c.offset.getComponent(k)-hit.getComponent(k))<.82))
  }
  checks++
 }
}
console.log('Localized pier crush, paired faceted ends, conserved volume and moments',checks)
await init()
const wall={id:1,mat:'concrete',role:'skin',x:0,y:1.58,z:0,w:6.72,h:3.16,d:.21,core:false,lot:0}
const base={...wall,id:0,y:-.1,h:.2,role:'foundation',core:true}
const plan={nodes:[base,wall],edges:[0,1],lots:[[0,2]]}
const s=new Simulation(plan,[],[0,.87,1.8])
s.features=s.collapse=new Collapse(s)
const eye=v(0,1.65,1.8),dir=v(0,0,-1)
const volume=wall.w*wall.h*wall.d
let chips=0,open=0
for(let i=0;i<4;i++){
 s.fire(0,eye.clone().add(v(i*.009,0,0)),dir)
 const extras=s.changes.filter(([op,p])=>op==='extra'&&p.parent===1).map(row=>row[1])
 for(const p of extras)if(!p.anchored)chips+=p.materialVolume??p.volume
 if(!i){
  assert(s.damage.surfaces.has(1)&&!s.rims.has(1)&&chips>0)
 }else{
  const rim=s.rims.get(1)
  assert(rim.size<=20&&rim.size>4)
  let remaining=0,material=0
  for(const j of rim){
   assert(s.colliders[j].isValid())
   remaining+=s.n[j].volume
   material+=s.n[j].materialVolume
  }
  near(chips+material,volume)
  assert(volume-remaining>open*2)
  open=volume-remaining
 }
 for(let j=0;j<25;j++){s.step();s.changes=[]}
}
assert(!s.graph.gone[1]&&!s.rejectedCuts&&s.bodies.size<=32)
const diameter=2*Math.sqrt(open/(wall.d*Math.PI))
assert(diameter>1.1&&diameter<1.45)
const ray=x=>s.world.castRay({origin:eye.clone().add(v(x,0,0)),dir},3,true,undefined,undefined,s.cap,undefined,c=>s.rims.get(1).has(s.byHandle.get(c.handle)))
assert(!ray(0)&&!ray(.34)&&ray(.92))
console.log('Four-hit mural breach, effective diameter',diameter.toFixed(2),'m, fixed convex shapes',s.rims.get(1).size,'dynamic bodies',s.bodies.size)
s.dispose()

const a=new Simulation(plan,[],[0,.87,1.8])
a.features=a.collapse=new Collapse(a)
a.collapse.impact(1,v(1.3,1,.105),58000,100)
a.step()
assert(a.rims.has(1)&&!a.graph.gone[1])
assert(!a.cast(v(1.3,1,1),dir,2,false,true))
assert.equal(a.cast(v(0,1,1),dir,2).id>=a.base,true)
a.dispose()
console.log('A concentrated secondary impact punched through the wall and left its perimeter intact')

// A kiosk board hangs from its header. Losing its center must free its
// lower half, while the torn upper ends remain on the rail.
const rail={...base,y:2.86,h:.14,d:.14}
const batten={...wall,y:1.83,w:.158,h:1.92,d:.061,mat:'wood'}
const b=new Simulation({...plan,nodes:[rail,batten]},[],[0,.87,1.8])
b.fire(0,eye,dir)
const ends=b.rims.get(1)
assert(ends.size>=3&&[...ends].every(i=>b.n[i].y>eye.y))
const lower=[...b.bodies.values()].find(group=>group.ids.length>1)
assert(lower&&lower.ids.every(i=>b.n[i].y<eye.y))
assert.equal(lower.rb.numColliders(),1)
assert([...ends].every(i=>!b.owners[i]))
b.dispose()
console.log('Slat stayed attached at its fastening, lower fibers fell together on one collider')
