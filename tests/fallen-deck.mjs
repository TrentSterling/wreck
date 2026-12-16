import assert from 'node:assert/strict'
import {cityPlan} from '../docs/city.js'
import {Simulation,init} from '../docs/simulation.js'
import {Features} from '../docs/features.js'
import {Vector3 as V} from '../docs/three.core.js'
import * as T from '../docs/three.module.js'
import {buildStreet} from '../docs/street.js'
global.document={createElement:()=>({getContext(){return new Proxy({canvas:this,createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})}})}
await init()
const plan=cityPlan(),site=plan.sites.find(s=>s.kind==='pier'), {x:X,z:Z}=site
const boxes=[],street=buildStreet(new T.Scene(),(...a)=>boxes.push(a))
const decks=plan.nodes.filter(p=>p.span)
assert.equal(decks.length,2)
for(const scenario of ['seat','direct','damaged']){
const s=new Simulation(plan,boxes,[X,.94,Z-11.77])
new Features(s,street)
function step(n){
 while(n--){s.step();s.changes.length=s.events.length=0}
}
try{
 step(35)
 const slab=decks[0]
 for(const id of slab.span.posts){
  const o=new V().copy(s.player.translation());o.y+=.795
  const d=new V().copy(s.n[id]);d.y=o.y;d.sub(o).normalize()
  for(let i=0;i<4;i++){s.fire(0,o,d);step(37)}
  assert(s.graph.gone[id]);step(24)
 }
 step(120)
 const g=s.owners[slab.id],pin=s.collapse.spans.get(slab.id)
 assert(g.rb.bearing&&pin.hit)
 const normal=()=>new V(0,1,0).applyQuaternion(g.rb.rotation())
 const at=x=>new V().copy(slab).sub(g.center).add(new V(x,0,0)).applyQuaternion(g.rb.rotation()).add(g.rb.translation()).addScaledVector(normal(),1)
 const ray=x=>s.cast(at(x),normal().negate(),1.24,false,true)?.id
 assert.equal(ray(0),slab.id)
 let lost=0
 if(scenario!=='direct')for(const [x,r] of [[0,.3],[0,.52],[0,.73],[-1.12,.3]]){
  s.fire(0,at(x),normal().negate())
  for(const [op,p] of s.changes)if(op==='extra'&&p.deckRoot==null)lost+=p.materialVolume
  step(18)
  const rim=g.ids.map(i=>s.n[i]).filter(p=>p.deckRoot===slab.id)
  const sum=rim.reduce((a,p)=>a+p.materialVolume,0)+lost
  console.log('radius',r,'cells',rim.length,'ray',ray(x),'volume',sum,'rejects',s.rejectedCuts)
  assert.equal(ray(x),undefined)
  assert.equal(ray(0),undefined)
  assert.equal(ray(x+r*.52),undefined)
  assert.equal(s.owners[ray(1.2)],g)
  assert(pin.joint.isValid()&&g.rb.bearing)
  assert.equal(g.rb.numColliders(),g.ids.length)
  assert(Math.abs(sum-slab.w*slab.h*slab.d)<1e-6)
  assert(rim.every(p=>p.scars?.length&&p.lips?.length))
 }
 if(scenario!=='seat'){
  for(const x of scenario==='direct'?[1.05,-.82]:[1.05]){
   s.fire(1,at(x),normal().negate())
   step(12)
   console.log(scenario,x,g.wear,g.ids.length,g.rb.isValid())
   if(scenario==='direct'&&x>0)assert(g.rb.isValid()&&g.cuts?.length)
  }
  assert(!s.bodies.has(g.id)&&!g.rb.isValid())
  assert(!s.mobileCuts.has(g)&&!pin.joint.isValid())
  assert(!s.collapse.spans.has(slab.id))
  assert(!g.ids.some(i=>s.owners[i]===g))
  assert(g.ids.filter(i=>s.owners[i]).length+ s.n.filter(p=>p?.faces&&g.ids.includes(p.parent)).length>2)
  assert(s.cutError<1e-5)
  step(60)
  continue
 }
 const trim=g.ids.find(i=>s.n[i].deckRoot==null)
 assert(trim!=null)
 s.split(g,trim)
 assert(g.rb.isValid()&&pin.joint.isValid()&&ray(0)===undefined)
 const seat=s.n[pin.seat]
 s.hitMember(seat.id,new V().copy(seat),9999)
 step(30)
 assert(!pin.joint.isValid())
}finally{s.dispose()}
}
