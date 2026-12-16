import assert from 'node:assert/strict'
import * as T from '../docs/three.module.js'
import {init,Simulation} from '../docs/simulation.js'
import {cityPlan} from '../docs/city.js'
import {Features} from '../docs/features.js'
import {damageView} from '../docs/scars.js'
import {buildRenderer} from '../docs/render.js'
import {packFaces,unpackFaces} from '../docs/transfer.js'
import {isPlankFloor} from '../docs/fracture.js'

await init()
const v=(...t)=>new T.Vector3(...t),plan=cityPlan(),site=plan.sites.find(x=>x.kind==='foundry')
const s=new Simulation(plan,[],[site.x+2.15,.86,site.z+6.84])
new Features(s,[])
const step=n=>{while(n--){s.step();s.changes=[];s.events=[]}}
const near=(a,b,t=1e-7)=>assert(Math.abs(a-b)<t,a+' vs '+b)
global.document={createElement:()=>({getContext:()=>({createImageData:(w,h)=>({data:new Uint8Array(w*h*4)}),putImageData(){}})})}
const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.1,220)
const view=buildRenderer(scene,plan)
const draw=()=>{
 const events=s.changes,slab=packFaces(events)
 const copy=structuredClone({events,slab})
 unpackFaces(copy.events,copy.slab)
 view.accept(copy.events,[],0)
 view.draw(.016,camera,'high',.016)
 s.changes=[]
}
const eye=v(site.x+2.15,1.65,site.z+6.84),dir=v(0,0,-1)
camera.position.copy(eye)
step(2)
const id=s.cast(eye,dir,3.35).id,p=s.n[id]
assert(p.core&&p.mat==='concrete')
for(let i=1;i<=3;i++){
 s.fire(0,eye,dir)
 draw();step(36)
 assert.equal(s.damage.hits.get(id).length,i)
}
const old=s.damage.hits.get(id).slice()
const chips=s.damage.excavated.get(id).lost
s.fire(0,eye,dir)
const pieces=s.changes.filter(([op,u])=>op==='extra'&&u.parent===id).map(e=>e[1])
assert(pieces.length>=2)
near(pieces.reduce((n,c)=>n+c.materialVolume,0)+chips,p.w*p.h*p.d)
draw()
assert(view.byId[id].hidden)
let rods=0,bent=0
for(const c of pieces){
 assert.deepEqual(c.scars,old)
 const {batch,slot}=view.byId[c.id].shard
 assert.equal(batch.scars.image.data[slot*52],old.length+(c.anchored?1:0))
 for(let j=0;j<batch.used;j++){
  if(batch.slotLayer.getX(j)!==slot)continue
  if(batch.slotLayer.getY(j)>=96){rods++;continue}
  const xyz=v().fromBufferAttribute(batch.position,j).add(v(...c.uvOffset))
  if(xyz.distanceTo(v().fromBufferAttribute(batch.rest,j))>.045)bent++
 }
}
assert(rods>12&&bent>9)
console.log('Foundry break, deformed vertices',bent,'rebar vertices',rods)
s.travel(.32,3.18);step(30)
const from=v().copy(s.player.translation()).add(v(0,.795,0)),down=v(0,-Math.sin(1.112),-Math.cos(1.112))
assert(Math.abs(from.y-2.178)<.025,"player should stand on the plank floor")
const floor=s.n[s.cast(from,down,3.35).id]
assert(isPlankFloor(floor))
s.fire(0,from,down);s.step()
const rim=s.rims.get(floor.id)
assert(rim?.size)
const target=s.cast(v(floor.x-.6,1.4,floor.z+.12),v(0,-1,0),1,false,true)
assert(rim.has(target?.id))
s.fire(0,v(floor.x-.6,1.4,floor.z+.12),v(0,-1,0))
s.step()
assert(!rim.has(target.id)&&s.rims.get(floor.id)===rim)
const fixedAt=x=>s.world.castRay({origin:v(x,1.4,floor.z+.12),dir:v(0,-1,0)},1,true,undefined,undefined,s.cap,undefined,c=>rim.has(s.byHandle.get(c.handle)))
assert(!fixedAt(.32)&&!fixedAt(-.6)&&fixedAt(.83))
for(const i of rim)assert.equal(s.n[i].parent,floor.id)
const glass=plan.nodes.find(c=>c.mat==='glass'&&c.lot===1)
view.accept([['hide',glass.id],['paneFall',glass.id,99000,[0,0,0],3]],[],0)
near(view.byId.slice(99000).reduce((a,i)=>a+i.p.volume,0),glass.w*glass.h*glass.d)
assert.equal(view.drifting>=4,true)
view.reset()
assert.equal(view.drifting,0)
assert.equal(s.rejectedCuts,0)
assert(s.cutError<1e-7)
s.dispose()
console.log('Repeated floor holes, through-collision, surrounding boards, compact glass and reset passed')
const dscene=new T.Scene(),cache=damageView(dscene,{wood:{map:new T.DataTexture()}})
const all=[]
for(let i=0;i<74;i++){
 const a={idx:i,p:{id:i,mat:'wood',w:.3,h:.12,d:.08,color:0xaa7733},current:new T.Matrix4()}
 cache.stain(a,[[0,.06,0,1,.18,.7]]);assert(cache.show(a,false));all.push(a)
}
assert.equal(dscene.children.filter(m=>m.visible).length,74)
for(const a of all)a.idx=-1
cache.cull()
for(const a of all){a.idx=a.p.id;assert(cache.show(a,false))}
assert.equal(dscene.children.filter(m=>m.visible).length,74)
cache.reset()
console.log('74 simultaneous scars survived culling and return')
