import assert from 'node:assert/strict'
import {Vector3} from '../docs/three.core.js'
import {cityPlan} from '../docs/city.js'
import {Simulation,init} from '../docs/simulation.js'
import {Features} from '../docs/features.js'

await init()
const plan=cityPlan(),site=plan.sites.find(s=>s.kind==='pier')
const v=(...args)=>new Vector3(...args)
const s=new Simulation(plan,[],[site.x+1.12,1.01,site.z+3.96])
new Features(s,[])
function step(n){
 while(n--){
  s.step()
  s.changes.length=s.events.length=0
 }
}
// Keep these poses paired with the four North Quay jumps in game.js.
// Use the controller's actual standing eye after settling onto the floor.
function jump(x,z,pitch,yaw,mat,role){
 s.travel(site.x+x,site.z+z)
 step(25)
 const eye=v().copy(s.player.translation()).add(v(0,.795,0))
 const dir=v(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))
 const hit=s.cast(eye,dir,3.35,false,true)
 assert(hit?.id!==undefined,'out of hammer range at '+[x,z])
 const p=s.n[hit.id]
 assert.deepEqual([p.lot,p.mat,p.role],[site.id,mat,role])
 const strike=()=>s.fire(0,eye,dir)
 return {p,eye,dir,strike}
}
try{
 const mural=jump(0,-1.18,-.011,0,'concrete','skin')
 const wall=mural.p,volume=wall.w*wall.h*wall.d
 assert.equal(wall.color,0xf5ecdb)
 mural.strike()
 assert(s.damage.surfaces.has(wall.id)&&!s.removed.has(wall.id))
 let hole=0
 const art=()=>{
  const rim=s.rims.get(wall.id)
  assert(!s.graph.gone[wall.id]&&rim?.size>0&&rim.size<=20)
  let remaining=0
  for(const id of rim){
   const p=s.n[id]
   assert(p.anchored&&s.colliders[id]?.isValid()&&!s.owners[id])
   assert.equal(p.color,wall.color)
   assert.equal(p.lips?.length,1,"recuts should move the chipped edge without stacking decals")
   assert.deepEqual(p.originalSize,[wall.w,wall.h,wall.d])
   assert(v(...p.uvOffset).add(wall).distanceTo(p)<1e-9,'mural jumped on recut')
   remaining+=p.volume
  }
  const probe=x=>s.world.castRay({origin:mural.eye.clone().add(v(x,0,0)),dir:mural.dir},3.35,true,undefined,undefined,s.cap,undefined,c=>rim.has(s.byHandle.get(c.handle)))
  assert(!probe(0)&&probe(-.95)&&probe(.95),'collision gap and art disagree')
  return volume-remaining
 }
 step(23)
 for(let i=0;i<3;i++){
  mural.strike();step(23)
  const next=art()
  assert(next>hole*1.9,'repeated hit failed to enlarge the aperture')
  hole=next
 }
 const diameter=2*Math.sqrt(hole/(Math.PI*wall.d))
 assert(diameter>1.1&&diameter<1.45)
 const kiosk=jump(-5.1,-.48,-.012,0,'wood','skin')
 kiosk.strike()
 const fixed=s.rims.get(kiosk.p.id)
 assert(fixed?.size>=3&&[...fixed].every(i=>s.n[i].y>kiosk.eye.y))
 const plank=[...s.bodies.values()].find(b=>b.ids.length>1&&b.ids.every(i=>s.n[i].parent===kiosk.p.id))
 assert(plank&&plank.ids.every(i=>s.n[i].y<kiosk.eye.y))
 assert.equal(plank.rb.numColliders(),1)
 const canopy=jump(4.47,-5.03,1.29,1.52,'glass','glass')
 assert(canopy.p.h<.065&&canopy.p.y>3.8)
 canopy.strike()
 const glass=s.changes.filter(([op,p])=>op==='extra'&&p.parent===canopy.p.id).map(c=>c[1])
 assert(glass.some(p=>p.anchored)&&glass.some(p=>!p.anchored))
 const col=jump(1.12,3.96,.012,.405,'concrete','frame')
 assert.equal(col.p.color,0x8b2637)
 const gallery=plan.nodes.slice(...plan.lots[site.id]).filter(p=>p.role==='floor'&&p.z>site.z&&Math.abs(p.x-site.x)<2)
 assert.equal(gallery.length,2)
 let spread=0
 for(let i=1;i<=3;i++){
  col.strike()
  const scars=s.damage.hits.get(col.p.id)
  assert.equal(scars.length,i)
  assert(scars.at(-1)[4]>spread)
  spread=scars.at(-1)[4]
  step(23)
  assert(gallery.every(p=>!s.graph.gone[p.id]))
 }
 col.strike()
 assert(s.graph.gone[col.p.id]&&gallery.every(p=>s.graph.gone[p.id]))
 const chunks=s.changes.filter(([op,p])=>op==='extra'&&p.parent===col.p.id).map(c=>c[1])
 assert(chunks.length>7&&chunks.every(p=>p.scars?.length===3))
 step(58)
 assert.equal(s.rejectedCuts,0)
 assert(s.cutError<1e-8)
 assert(Math.abs(art()-hole)<1e-9)
 assert(plan.nodes.every(p=>p.lot===site.id||!s.graph.gone[p.id]))
 console.log('North Quay jumps, mural diameter',diameter.toFixed(2),'m, kiosk and canopy, released',gallery.length,'gallery slabs with',s.rejectedCuts,'rejected cuts')
}finally{s.dispose()}
