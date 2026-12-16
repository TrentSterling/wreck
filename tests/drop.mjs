import {init,Simulation} from '../docs/simulation.js'
import {cityPlan} from '../docs/city.js'
import {Features} from '../docs/features.js'
import assert from 'node:assert/strict'
await init()
const plan=cityPlan(),s=new Simulation(plan,[],[-57,.91,-99])
new Features(s,[])
const ball=s.damage.ball.id,bay=plan.sites.find(p=>p.kind==='foundry').id
s.damage.dropBall()
assert(s.owners[ball])
let peak=0
for(let i=0;i<150;i++){
 s.step()
 peak=Math.max(peak,s.hot)
 assert(s.owners[ball]?.rb.translation().y<9.9)
 s.changes=[];s.events=[]
}
assert(s.damage.ballHits&&s.owners[ball]?.rb.translation().y<6)
assert(s.n.slice(...plan.lots[bay]).some(p=>p.role==='roof'&&s.graph.gone[p.id]))
console.log('Ball drop',s.damage.ballHits,'contacts',s.destroyed,'members released',s.damage.splits,'splits',peak,'peak awake')
s.dispose()
