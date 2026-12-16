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
// The second set starts farther back, hits off-center, and pushes
// forward while the slab can still be rotating above the player's head.
const matrix=process.argv.includes('--matrix')
const cases=matrix?Array.from({length:40},(_,i)=>i):[0,1,20]
for(const test of cases){
 const rush=test>=20,i=test%20
 const offset=matrix||rush?(i%5-2)*.09:0
 const s=new Simulation(plan,boxes,[X+offset,.94,Z-(rush?14.24:11.77)])
 new Features(s,street)
 const feet=()=>new V().copy(s.player.translation()).sub(new V(X,.843,Z))
 function step(n){
  while(n--){s.step();s.changes.length=s.events.length=0}
 }
 try{
  step(35)
  if(rush){
   s.input.move=[0,5.3];step(28)
   s.input.move=[0,0];step(12)
  }
  const angles=[]
  for(const p of decks){
   const {level,posts}=p.span
   const order=i%2?[...posts].reverse():posts
   for(const id of order){
    const post=s.n[id]
    for(let j=0;j<(rush?6:4)&&!s.graph.gone[id];j++){
     const o=new V().copy(s.player.translation());o.y+=.795
     const d=new V().copy(post)
     d.y=o.y+(i%3-1)*(rush?.29:.33)
     if(rush)d.x+=.09*Math.sin(i)
     d.sub(o).normalize()
     if(!rush||j===0)assert.equal(s.cast(o,d,3.35,false,true)?.id,id,'column out of hammer reach')
     s.fire(0,o,d);step(37)
    }
    assert(s.graph.gone[id])
    step(rush?10+i:24+5*i)
    if(id===order[0])assert(!s.graph.gone[p.id]&&!s.strain.has(p.id),'one post still supports slab')
   }
   step(rush?16+i:45+10*i)
   s.input.move=[0,i%3===2?10.5:5.3]
   let n=0,contact=false
   while(n++<180&&+feet().z.toFixed(2)<(level===1?-4.3:2.5)){
    step(1)
    if(s.walk.ride===s.owners[p.id]?.rb)contact=true
   }
   s.input.move=[0,0];step(40)
   const pin=s.collapse.spans.get(p.id)
   assert(pin?.joint?.isValid()&&pin.hit,'slab must hinge and land')
   const c=s.colliders[p.id],a=-Math.asin(c.rotation().x)*360/Math.PI
   assert(a>12&&a<54,'slab angle '+a)
   angles.push(Math.round(a))
   const origin=new V().copy(c.translation());origin.y+=.8
   assert.equal(s.cast(origin,new V(0,-1,0),1.2,false,true)?.id,p.id)
   assert(s.damage.hits.has(p.id),'crush scar must follow the deck')
   assert(contact&&n<=180&&Math.abs(feet().y-(level===1?4.077:7.289))<.12,
    'walk failed '+JSON.stringify({i,level,n,contact,angles,feet:feet()}))
  }
  assert(!s.input.fly&&!s.input.jump)
  assert.equal(s.rejectedCuts,0)
  assert(s.cutError<1e-7)
  console.log('Route',test,'deck angles',angles,'feet',feet().y.toFixed(2))
  // Test the return trip and sever the physical bearing.
  s.input.move=[0,-5.3];step(206);s.input.move=[0,0];step(45)
  assert(feet().z< -10.7&&feet().y<1,'descent '+JSON.stringify(feet()))
  const slab=decks[0],pin=s.collapse.spans.get(slab.id),seat=s.n[pin.seat]
  s.hitMember(seat.id,new V().copy(seat),1000,1);step(10)
  assert(!s.collapse.spans.has(slab.id)&&!pin.joint.isValid(),'support removed but joint remained')
 }finally{s.dispose()}
}
