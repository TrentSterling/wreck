import {strict as assert} from 'node:assert'
import * as T from '../docs/three.module.js'
import {cityPlan} from '../docs/city.js'
import {Simulation,init} from '../docs/simulation.js'
import {courses,envelopes,support} from '../docs/courses.js'
import {buildRenderer} from '../docs/render.js'
import {packFaces,unpackFaces} from '../docs/transfer.js'
await init()
const city=cityPlan(), V=(...a)=>new T.Vector3(...a)
const units=city.nodes.filter(p=>p.mat==='brick')
let maxCount=0
for(const p of units){
 assert(!p.rx&&!p.rz)
 const m=courses(p)
 assert(m.bricks.every(u=>u.w>0&&u.d>0&&u.h>0))
 maxCount=Math.max(maxCount,m.bricks.length)
 assert.equal(support(m,[]),1)
}
console.log(units.length,'masonry members; maximum course layout',maxCount)
const s=new Simulation(city,[],[15,.95,14])
const p=units.find(p=>p.lot===2&&p.h===.59)
const pt=V(p.x-.03,p.y,p.z+1),dir=V(0,0,-1)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1.43,.1,180)
camera.position.copy(pt)
global.document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8Array(w*h*4)}),putImageData(){}})})}
const r=buildRenderer(scene,city)
let t=0
function sync(n=1){
 for(let i=0;i<n;i++)s.step()
 const data=packFaces(s.changes),changes=structuredClone(s.changes)
 unpackFaces(changes,data)
 const a=[]
 for(const g of s.bodies.values()){
  const v=g.rb.translation(),q=g.rb.rotation()
  a.push(g.id,v.x,v.y,v.z,q.x,q.y,q.z,q.w)
 }
 r.accept(changes,new Float32Array(a),a.length)
 r.draw(.06,camera,'high',.06)
 r.tape.sample(t+=.06,{},[],true)
 s.changes.length=s.events.length=0
}
const count=()=>scene.children.filter(m=>m.name.startsWith('Loose clay')).reduce((a,m)=>a+m.count,0)
sync();assert.equal(s.masonry.active.size+count(),0)
assert.equal(s.cast(pt,dir,2).id,p.id)
s.fire(0,pt,dir,false);sync()
const m=s.masonry.walls.get(p.id),total=m.bricks.length
assert.equal(m.live.filter(Boolean).length,total-1)
assert.equal(s.masonry.active.size,1)
const ejected=[...s.masonry.active][0]
assert(ejected.rb.translation().z>p.z+p.d*.5&&ejected.rb.linvel().z>1.5)
camera.position.set(230,1,250);r.draw(.06,camera,'lite',.06);assert.equal(count(),1)
camera.position.copy(pt);r.draw(.06,camera,'high',.06)
assert(!s.graph.gone[p.id]&&r.byId[p.id].hidden&&s.removed.has(p.id))
assert.equal(count(),total)
assert(m.colliders.length<total/2)
const ray=o=>s.world.castRay({origin:o,dir},1.5,true,undefined,undefined,s.cap,undefined,c=>s.byHandle.get(c.handle)===p.id)
const a=ray(pt),b=ray(pt.clone().add(V(0,.16,0)))
assert(a.timeOfImpact-b.timeOfImpact>.09)
const m2=courses(p),lost=[]
for(const u of m2.bricks)if(u.row===1)m2.live[u.i]=0
assert.equal(support(m2,lost),0)
assert(lost.length>=total/2)
assert(envelopes(m2).every(e=>e.top===1))
console.log('One hammer strike removed 1 of',total,'projection depth',Math.round(100*(a.timeOfImpact-b.timeOfImpact)),'cm, fixed proxies',m.colliders.length)
s.travel(-75,-112);s.tick+=305;s.trimLots()
assert(!m.colliders.length)
s.travel(15,14);assert(ray(pt))
const pt2=pt.clone().add(V(0,.16,0))
s.fire(2,pt2,dir,false);assert(s.held.clay);s.fire(2,pt2,dir,false);sync()
s.explode(V(p.x,p.y,p.z+.22));sync()
assert(s.graph.gone[p.id]&&!s.masonry.walls.has(p.id))
assert(!s.n.some(q=>q.mat==='brick'&&!q.clay&&s.owners[q.id]))
assert(s.masonry.active.size<=96&&r.visualBricks<=648)
assert(s.masonry.released>total&&count()>total)
const after=count()
r.tape.open();r.tape.seek(.06)
assert(!r.byId[p.id].hidden);assert.equal(count(),0)
r.tape.close();assert.equal(count(),after)
r.setX(true);r.setX(false);assert.equal(count(),after)
console.log('After impact',count(),'visible bricks,',s.masonry.active.size,'rigid,',r.visualBricks,'lightweight, others attached')
const samples=[]
for(let i=0;i<90;i++){
 if(i>0&&i%18===0)s.explode(V(11+i*.09,.41,5.1))
 const start=performance.now();s.step()
 samples.push(performance.now()-start)
 assert(s.masonry.active.size<=96)
 for(const g of s.masonry.active)assert(g.rb.isValid()&&g.ids.length===1&&s.n[g.ids[0]].clay)
}
assert(!s.n.some(q=>q.mat==='brick'&&!q.clay&&s.owners[q.id]))
console.log('Five hits, structural simulation p95 ms',samples.sort((a,b)=>a-b)[85].toFixed(2),'bricks released',s.masonry.released)
const before=[...s.masonry.active]
s.tick+=210
for(const g of before)g.rb.sleep()
s.held=before[0];before[1].frozen=true;before[2].rb.rigged=true
s.masonry.replenish()
assert.equal(s.masonry.active.size,before.length-16)
assert(before.slice(0,3).every(g=>s.masonry.active.has(g)))
s.held=null
for(let i=0;i<6;i++)s.masonry.scatter(p,courses(p).bricks,null,null,"fall")
assert.equal(s.masonry.active.size,96)
console.log('Reused 16 rigid brick slots while preserving held, frozen and attached bricks')
r.reset();assert.equal(count(),0)
s.dispose()
