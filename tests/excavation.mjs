import assert from 'node:assert/strict'
import {Vector3} from '../docs/three.core.js'
import {Simulation,init} from '../docs/simulation.js'
import {bearingArea} from '../docs/section.js'
import {kernelStats} from '../docs/kernel.js?v=60'

await init()
const v=(...args)=>new Vector3(...args)
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b)
const before=kernelStats().calls
let cases=0,worst=0
for(const axis of [0,2])for(const sign of [-1,1])for(const side of [0,.07,-.065]){
 const base={id:0,mat:'concrete',role:'foundation',x:0,y:-.1,z:0,w:2,h:.2,d:2,core:true,lot:0}
 const post={...base,id:1,role:'frame',w:.54,d:.46,y:1.7,h:3.4}
 const roof={...base,id:2,role:'roof',y:3.5}
 const plan={nodes:[base,post,roof],edges:[0,1,1,2],lots:[[0,3]]}
 const eye=v(0,1.59,0).setComponent(axis,sign*2.2).setComponent(2-axis,side)
 const dir=v().setComponent(axis,-sign)
 const s=new Simulation(plan,[],[eye.x,.86,eye.z])
 const a=s.graph
 const volume=post.w*post.h*post.d
 let chips=0,previous=post.w*post.d
 const ray=(dx=0,dy=0)=>s.world.castRay({origin:eye.clone().add(v(0,dy,0).setComponent(2-axis,dx)),dir},3,true,undefined,undefined,s.cap,undefined,c=>s.rims.get(1)?.has(s.byHandle.get(c.handle)))
 try{
  for(let hit=1;hit<=8&&!a.gone[1];hit++){
   s.changes=[]
   const hp=a.hp[1]
   s.fire(0,eye,dir)
   for(const [op,p] of s.changes)if(op==='extra'&&p.parent===1&&!p.anchored)chips+=p.materialVolume??p.volume
   if(hit<=3){
    assert(s.damage.surfaces.has(1)&&!s.removed.has(1))
    near(chips,s.damage.excavated.get(1).lost)
   }else if(!a.gone[1]){
    const rim=s.rims.get(1)
    assert.equal(s.openings.get(1)[0].axis,axis)
    worst=Math.max(worst,rim.size)
    assert(rim.size<=20)
    let area=0,v=0
    for(const i of rim){
     const c=s.n[i]
     assert(c.anchored&&c.scars.length===3&&c.lips.length===1)
     area+=bearingArea(c,eye.y-post.y)
     v+=c.materialVolume
    }
    assert(area>0&&area<previous)
    previous=area
    near(chips+v,volume)
    assert(a.hp[1]<hp&&!a.gone[2])
    s.world.step(s.queue)
    assert(!ray()&&ray(0,.69)&&ray(0,-.69))
    if(hit===4)assert(ray(side>0?-.18:.18))
   }
   if(hit===4)assert(!a.gone[1])
   if(a.gone[1]){
    assert(a.gone[2]&&!s.rims.has(1)&&!s.openings.has(1))
    const released=s.changes.filter(([op,ids])=>op==='gone'&&ids[0]>=s.base).flatMap(([,ids])=>ids)
    assert(released.length>=2)
    const groups=new Set(released.map(i=>s.owners[i]))
    assert.equal(groups.size,2)
    for(const g of groups)assert(g.rb.numColliders()===1&&g.ids.every(i=>s.n[i].parent===1&&!s.n[i].anchored))
    near(chips+released.reduce((sum,i)=>sum+s.n[i].materialVolume,0),volume)
    break
   }
   for(let i=0;i<11;i++)s.step()
  }
  assert(a.gone[1]&&!s.rejectedCuts&&s.cutError<1e-8)
  cases++
 }finally{s.dispose()}
}
assert(kernelStats().calls>before)
console.log(cases,'progressive concrete pier sequences, peak',worst,'fixed hulls, two mobile caps per failure',kernelStats())

// A glancing blast opens a smaller hole. A follow-up direct impact severs
// the post and must account for the cut instead of respawning a clean box.
{
 const base={id:0,mat:'concrete',role:'foundation',x:0,y:-.1,z:0,w:2,h:.2,d:2,core:true,lot:0}
 const post={...base,id:1,role:'frame',w:.54,d:.46,y:1.7,h:3.4}
 const s=new Simulation({nodes:[base,post],edges:[0,1],lots:[[0,2]]},[],[0,.86,2.5])
 try{
  s.radial(v(0,1.72,.41),2,82,9)
  assert(!s.graph.gone[1]&&s.rims.get(1)?.size>3)
  const generation=new Set(s.rims.get(1))
  s.radial(v(0,1.72,.23))
  assert(s.graph.gone[1]&&!s.rims.has(1)&&!s.owners[1])
  assert(!s.rejectedCuts&&s.cutError<1e-8)
  assert(s.changes.some(([op,id])=>op==='hide'&&generation.has(id)))
 }finally{s.dispose()}
}
