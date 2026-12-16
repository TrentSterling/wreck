import {Simulation,init} from '../docs/simulation.js'
import assert from 'node:assert/strict'
await init()
const plan={nodes:[],edges:new Uint32Array(),lots:[]}
function setup(...boxes){
 const s=new Simulation(plan,boxes,[0,.95,2.8])
 const step=n=>{while(n--)s.step()}
 const pos=()=>s.player.translation()
 s.input.move=[0,-5.3];step(12)
 return {s,step,pos}
}
const ledge=[0,.7,0,5,1.4,4]
{
 const {s,step,pos}=setup(ledge)
 assert(pos().z>2.28&&pos().y<1)
 s.input.jump=true;step(1)
 assert(s.walk.step,'begin mantle')
 step(35)
 assert(pos().z<1.2&&pos().y>2.22&&s.walk.floor,'finish mantle')
 s.dispose()
}
for(const boxes of [[[0,1.5,0,5,3,4]],[ledge,[0,2.3,1,4,.32,5]]]){
 const {s,step,pos}=setup(...boxes)
 s.input.jump=true;step(36)
 assert(!s.walk.step&&pos().z>2.28,'wall or low overhang must block climbing')
 s.dispose()
}
{
 const {s,step,pos}=setup(ledge)
 s.input.jump=true;step(4)
 const target=s.walk.step.collider
 s.world.removeCollider(target,true)
 step(1)
 assert(!s.walk.step)
 step(38)
 assert(pos().y<.88,'lost ledge must abort the mantle')
 s.dispose()
}
{
 const {s,step,pos}=setup()
 s.input.jump=true;step(12)
 assert(pos().y>1.5&&!s.walk.step)
 s.input.jump=true;step(64)
 assert(pos().y<.88,'no mid-air double jump')
 s.dispose()
}
console.log('Mantle, clearance, loss of support and jump passed')
