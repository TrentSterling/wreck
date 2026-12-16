import assert from 'node:assert/strict'
import {cityPlan} from '../docs/city.js'
import {Simulation,init} from '../docs/simulation.js'
import {Hazards} from '../docs/hazards.js'
import {HazardsView} from '../docs/hazards-view.js'
import {Scene,Vector3} from '../docs/three.module.js'
await init()
const plan=cityPlan(),sim=new Simulation(plan,[],[0,.92,12])
const hz=sim.hazards=new Hazards(sim)
const step=n=>{while(n--){hz.step();sim.step()}}
const v=(...p)=>new Vector3(...p)
const vfx=new HazardsView(new Scene())
const render=()=>{
 vfx.update(structuredClone(hz.snapshot()),1/60)
 for(const a of [vfx.center,vfx.dims,vfx.info,vfx.pools.instanceMatrix])assert(a.array.every(Number.isFinite))
 assert(vfx.sprites.geometry.instanceCount<=3600)
}
assert.equal(hz.taps.length,150*6)
assert(hz.act('fire',v(2,2,9),v(0,0,-1)))
const count=hz.fires.size,src=[...hz.fires.keys()]
step(75);render()
assert(hz.fires.size>count&&src.some(i=>sim.graph.hp[i]<sim.graph.capacity[i]))
assert(hz.chars.size>0)
step(145)
assert(src.some(i=>sim.graph.gone[i]))
const dry=hz.fires.size
const at=[...hz.fires.values()][0]
assert(at)
assert(hz.act('water',at,null,{direct:true}))
assert(hz.fires.size<dry)
render()
assert(vfx.pools.count>0)
const pick=type=>hz.taps.find(p=>p.lot===2&&p.utility===type)
for(const t of ['water','blackout']){
 const p=pick(t)
 assert(sim.hitMember(p.id,p,100,.6))
}
step(12);render()
assert(hz.power.has(2)&&!hz.power.has(1))
assert(hz.water.length===2)
assert(hz.sparks.length)
assert(hz.act('blackout',v(0,1,9),v(0,.07,-1)))
assert.equal(hz.power.size,6)
for(let i=0;i<380;i++)hz.step()
assert(hz.water.some(w=>w.level>.54))
render()
vfx.reset()
assert(!vfx.sprites.visible&&!vfx.pools.visible)
sim.dispose()
console.log('Fire spread and failed members, water suppression and flooding, 150 pairs of valves and meters, single-lot and block outages, particle buffers and reset passed')
const bulb={p:{id:0,mat:'glass',lot:0,color:0xf8c58b},mesh:{},idx:-1}
const stud={p:{id:1,mat:'wood',lot:0,color:0xaa8844},mesh:{},idx:-1}
const view=new HazardsView(new Scene(),{byId:[bulb,stud],tape:{active:true}})
const before={clock:0,fires:[],water:[],sparks:[],power:[],chars:[]}
view.update({...before,clock:60,power:[0],chars:[[1,5]]},1/60)
assert.notEqual(bulb.p.color,0xf8c58b);assert.notEqual(stud.p.color,0xaa8844)
view.update(before,1/60)
assert.equal(bulb.p.color,0xf8c58b);assert.equal(stud.p.color,0xaa8844)
console.log('Replay restores charred timber and disconnected lamps')
