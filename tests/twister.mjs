import assert from 'node:assert/strict'
import {Simulation,init} from '../docs/simulation.js'
import {cityPlan} from '../docs/city.js'
import {Features} from '../docs/features.js'
import {Twister} from '../docs/twister.js'
import {TwisterView} from '../docs/twister-view.js'
import {makeFX} from '../docs/effects.js'
import {Scene,PerspectiveCamera,Vector3} from '../docs/three.module.js'

const eye=new Vector3(4.25,1.65,17.35),dir=new Vector3(-.29,.07,-.95).normalize()
const scene=new Scene(),view=new TwisterView(scene),camera=new PerspectiveCamera()
const fx=makeFX(scene,camera)
assert.equal(view.group.visible,false)
await init()
const plan=cityPlan()
{
 const sim=new Simulation(plan,[],[4.25,.86,17.35])
 const features=new Features(sim,[])
 const tw=sim.twister
 assert.equal(tw.snapshot(),null)
 assert(features.act('tornado',eye,dir))
 const origin=tw.snapshot()
 let maxY=0,early=0
 for(let i=1;i<=150;i++){
  sim.step()
  if(i===54)early=sim.destroyed
  for(const b of sim.bodies.values())maxY=Math.max(maxY,b.rb.translation().y)
  sim.events.length=sim.changes.length=0
 }
 const mid=tw.snapshot()
 assert(mid.power===1&&mid.t===2.5&&Math.hypot(mid.x-origin.x,mid.z-origin.z)>1)
 assert(sim.destroyed>early&&maxY>10)
 assert(plan.nodes.some(p=>p.role==='roof'&&sim.graph.gone[p.id]))
 console.log('Twister at 2.5s',sim.destroyed,'detached, debris lifted to',maxY.toFixed(2),'m')
 view.update(structuredClone(mid),1/60)
 assert(view.group.visible&&view.group.position.x===mid.x)
 assert.equal(view.uniforms.stormTime.value,2.5)
 assert(features.act('clear',eye,dir))
 assert.equal(tw.snapshot(),null)
 view.update(null,1/60)
 assert(!view.group.visible)
 sim.dispose()
}
{
 const sim=new Simulation(plan,[],[-7.8,.86,23])
 new Features(sim,[{kind:'trunk',parent:-1,x:-6,y:1.65,z:12.8,w:.52,h:3.3,d:.52}])
 const car=sim.fleet.cars[0].rb
 sim.twister.act('tornado',new Vector3(-7.8,1.6,23),new Vector3(0,-.12,-1).normalize())
 let maxY=0
 for(let i=1;i<=145;i++){sim.step();maxY=Math.max(maxY,car.translation().y)}
 assert(sim.scenery.loose.has(0)&&sim.scenery.parts[0].rb.translation().y>3)
 assert(maxY>2)
 console.log('Tree uprooted, car lifted to',maxY.toFixed(2),'m')
 sim.dispose()
}
{
 const tw=new Twister({stream(){},cast(){},bodies:new Map(),scan:()=>[]})
 tw.act('tornado',eye,dir)
 for(let i=0;i<1560;i++)tw.step()
 assert.equal(tw.snapshot(),null)
}
for(const key of ['creak','rumble','whoosh','shock'])fx[key](eye)
fx.update(.016)
const rings=scene.children.filter(o=>o.geometry?.type==='RingGeometry')
assert(rings.some(o=>o.visible))
for(let i=0;i<40;i++)fx.update(.016)
assert(rings.every(o=>!o.visible))
fx.reset();view.reset()
console.log('Twister lifetime, rendering, shock front and clear passed')
