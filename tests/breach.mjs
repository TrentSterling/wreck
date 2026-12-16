import assert from 'node:assert/strict'
import {cityPlan} from '../docs/city.js'
import {Simulation,init} from '../docs/simulation.js'
import {Features} from '../docs/features.js'
import {Vector3} from '../docs/three.core.js'
import R from '../docs/rapier.mjs'
await init()
const plan=cityPlan(),site=plan.sites.find(p=>p.kind==='foundry')
const v=(...a)=>new Vector3(...a)
const count=m=>m.live.reduce((n,b)=>n+(b!==0),0)
const s=new Simulation(plan,[],[site.x,.98,site.z-9.36])
new Features(s,[])
const step=n=>{for(let i=0;i<n;i++){s.step();s.changes.length=s.events.length=0}}
step(25)
const t=s.player.translation(),eye=v(t.x,t.y+.795,t.z),dir=v(0,-Math.sin(.192),Math.cos(.192))
const hit=s.cast(eye,dir,12),p=s.n[hit.id]
assert.equal(p.mat,'brick')
assert(Math.abs(hit.point.y-p.y)<.08)
s.fire(1,eye,dir,false)
step(5)
const m=s.masonry.walls.get(p.id)
assert(m&&!s.graph.gone[p.id])
const first=count(m)
console.log('Foundry center hit',m.bricks.length-first,'released of',m.bricks.length,'bricks;',m.colliders.length,'fixed colliders')

assert(first>.65*m.bricks.length&&first<.92*m.bricks.length)
assert(m.live.some(i=>i>1))
assert(m.colliders.length<32)
const ray=(x,y)=>s.world.castRay(new R.Ray(v(x,y,p.z-2),v(0,0,1)),4,true,undefined,undefined,s.cap,undefined,c=>s.byHandle.get(c.handle)===p.id)
function verify(){
 assert(!s.graph.gone[p.id]&&s.masonry.walls.has(p.id))
 assert(!ray(p.x,p.y))
 for(const [x,y] of [[0,.84],[0,-.84],[-1,0],[1,0],[.71,.58],[-.71,.58]]){
  assert(ray(p.x+x,p.y+y),'wall missing near '+[x,y])
 }
}
verify();step(130);verify()
assert(count(m)>=first-12)
console.log('Retained',count(m),'after settlement')
const before=count(m)
s.explode(v(p.x+.66,p.y,p.z-.06));step(10)
assert(count(m)<before&&count(m)>100&&!s.graph.gone[p.id])
assert(!ray(p.x+.86,p.y)&&ray(p.x-1,p.y))
s.travel(118,90);s.tick+=340;s.trimLots();assert.equal(m.colliders.length,0)
s.travel(site.x,site.z-9.36);assert(ray(p.x-1,p.y)&&!ray(p.x,p.y))
// The residential kit has a timber frame and a separate masonry skin.
const ranches=new Set(plan.nodes.filter(n=>plan.sites[n.lot].kind==='ranch'&&n.mat==='brick'&&n.role==='skin'&&n.h>2).map(n=>n.lot))
assert(ranches.size>3)
const ranch=plan.sites.find(n=>n.address==='527 Pine St')
s.travel(ranch.x+3.984,ranch.z+6.8);step(20)
const from=v().copy(s.player.translation());from.y+=.795
const toward=v(0,Math.sin(.05),-Math.cos(.05))
const wall=s.cast(from,toward,3.35),target=s.n[wall.id]
assert.equal(target.mat,'brick')
assert.equal(target.lot,ranch.id)
s.fire(0,from,toward,false);step(6)
const front=s.masonry.walls.get(wall.id)
assert.equal(count(front),front.bricks.length-1)
s.explode(wall.point);step(70)
assert(!s.graph.gone[wall.id]&&count(front)>front.bricks.length*.52)
console.log(ranches.size,'brick ranches. Hammer and blast left',count(front),'of',front.bricks.length,'bricks on the ranch wall')
s.dispose()
const test={...p,id:1,x:0,y:1,z:0,lot:0,h:2,w:4,d:.11}
const base={...test,id:0,h:.2,y:-.1,role:'foundation',mat:'concrete',core:true}
const simple={nodes:[base,test],edges:[0,1],lots:[[0,2]]}
const result=[]
for(const seed of [50,29256]){
 const a=new Simulation(simple,[],[0,1,-5]);a.seed=seed
 a.explode(v(.12,1,-.05))
 const wall=a.masonry.walls.get(1)
 assert(wall)
 result.push(wall.live)
 const n=count(wall)
 a.explode(v(1.1,1,-1.4))
 assert.equal(count(wall),n,'distant pressure erased the remaining wall')
 a.dispose()
}
assert.deepEqual(result[0],result[1])
const b=new Simulation(simple,[],[0,1,-5])
for(let i=0;i<4;i++)b.masonry.strike(test,v(1.5-i,2,0),{p:v(1.5-i,2,0),force:2},'blast',.67)
const panel=b.masonry.walls.get(1)
assert(!panel.lanes.at(-1).some(u=>panel.live[u.i]))
assert(count(panel)>panel.bricks.length*.56&&!b.graph.gone[1])
const loose={key:-86,distance:1.92,q:[0,Math.SQRT1_2,0,Math.SQRT1_2],pos:[0,1,-3],w:.21,d:.11,h:.078,color:0x904422}
b.fire(2,v(0,1,-5),v(0,0,1),false,loose)
assert(b.held?.clay&&b.changes.some(([tag,k])=>tag==='takeBrick'&&k===-86))
assert(Math.abs(b.held.rb.rotation().y-Math.SQRT1_2)<.0001)
b.fire(2,v(0,1,-5),v(0,0,1),false)
assert(!b.held)
b.dispose()
const c=new Simulation(simple,[],[0,1,-5])
c.fire(2,v(0,1,-5),v(0,0,1),false,{...loose,distance:7})
assert(!c.changes.some(([tag])=>tag==='takeBrick'),'grab passed through solid wall')
assert(c.held?.clay)
c.dispose()
console.log('Repeatable breach, real collision hole, second impact, remounting, partial wall support, pickup, occlusion passed.')
