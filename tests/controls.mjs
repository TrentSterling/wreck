import {Simulation,init} from '../docs/simulation.js'
import {streetPlan} from '../docs/blueprint.js'
import {Vector3} from '../docs/three.core.js'
import assert from 'node:assert/strict'
await init()
const v=(...x)=>new Vector3(...x)
const s=new Simulation(streetPlan(),[],[0,.87,9])
s.input.move=[0,-4]
function step(n){for(let i=0;i<n;i++)s.step()}
step(60);console.log(s.player.translation())
const eye=()=>v().copy(s.player.translation()).add(v(0,.795,0)),dir=v(0,0,-1)
console.log(s.cast(eye(),dir,5))
s.fire(0,eye(),dir);step(4);console.log(s.destroyed,s.bodies.size,s.events.slice(0,3));for(let i=0;i<6;i++){s.fire(0,eye(),dir);step(20);console.log("through",s.player.translation(),s.destroyed)}console.log(s.player.translation())
assert(s.destroyed>0)
assert(s.player.translation().z<4)
s.input.move=[0,0];s.fire(2,eye(),dir);assert(s.held);step(10);s.fire(2,eye(),dir);assert(!s.held)
s.dispose()
