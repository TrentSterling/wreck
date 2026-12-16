import assert from 'node:assert/strict'
import {Vector3,Ray} from '../docs/three.core.js'
import {fracture,boardCount,isPlankFloor} from '../docs/fracture.js'

import {Simulation,init} from '../docs/simulation.js'
import {cityPlan} from '../docs/city.js'

const floor=(w,h,d)=>({w,h,d,mat:'wood',role:'floor'})
const V=(...v)=>new Vector3(...v)
const modes=['hammer','blast','impact']
for(const except of [floor(.095,.184,1.99),floor(.224,.16,3.74),floor(1.32,.25,.308),
 {...floor(2,.14,4),role:'skin'},{...floor(2,.14,4),mat:'concrete'}])assert(!isPlankFloor(except))

function rayHits(hit,p){
 const ray=new Ray(V(hit.x,1,hit.z).sub(p.offset),V(0,-1,0))
 for(const {xyz} of p.faces){
  const a=V().fromArray(xyz)
  for(let i=6;i<xyz.length;i+=3){
   if(ray.intersectTriangle(a,V().fromArray(xyz,i-3),V().fromArray(xyz,i),false,V()))return true
  }
 }
 return false
}
let cases=0,peak=0,maxError=0
function check(p,hit,mode,seed){
 const pieces=fracture(p,hit,mode,seed)
 const volume=p.volume??p.w*p.h*p.d
 const error=Math.abs(pieces.reduce((v,q)=>v+q.volume,0)/volume-1)
 assert(error<1e-7,'wood lost or duplicated')
 const [w,,d]=p.originalSize||[p.w,p.h,p.d]
 const across=w>=d?'d':'w'
 for(const piece of pieces){
  assert(piece.hull.every(Number.isFinite))
  assert(piece[across]<=Math.min(w,d)/boardCount(p)+1e-7,'piece crosses plank boundary')
  if(piece.zone)assert(!rayHits(hit,piece),'attached end blocked the hole')
 }
 assert(pieces.some(q=>!q.zone&&rayHits(hit,q)),'missing chip at point of impact')
 assert(pieces.length<=32,'excessive hull count')
 cases++
 peak=Math.max(peak,pieces.length)
 maxError=Math.max(maxError,error)
 return pieces
}
for(const p of [floor(1.996,.08,.496),floor(2.09,.132,3.74),floor(4.97,.21,3.57),floor(1.988,.11,1.988)]){
 assert(isPlankFloor(p))
 for(const mode of modes)for(let seed=0;seed<48;seed++){
  const hit=V(Math.sin(seed)*.499*p.w,p.h*.5,Math.sin(2*seed)*.499*p.d)
  const pieces=check(p,hit,mode,seed*47677)
  if(boardCount(p)>=8){
   assert(pieces.some(q=>q.zone&&Math.max(q.w,q.d)>=Math.max(p.w,p.d)-1e-6),'missing unhit boards')
   assert(pieces.filter(q=>!q.zone).length>=2,'missing grain split')
  }
  const attached=pieces.find(q=>q.zone&&Math.max(q.w,q.d)>.8&&Math.max(q.w,q.d)<Math.max(p.w,p.d)-.2)
  if(!attached)continue
  const again={...attached,mat:p.mat,role:p.role,originalSize:[p.w,p.h,p.d]}
  const next=check(again,V(0,again.h*.5,0),'hammer',seed*75)
  assert(next.length<=3,'recut split unrelated boards')
  assert(next.some(q=>q.zone),'second cut removed both ends')
 }
}
console.log('Wooden flooring, cuts and recuts',{cases,peak,maxError})

// Confirm that Rapier sees the cut, including on the thick apartment deck.
// Ignore the loose splinters when checking the fixed portion of the floor.
await init()
const sim=new Simulation(cityPlan(),[],[0,.87,16])
const boards=sim.n.filter(isPlankFloor)
try{
 for(const [mode,p] of [
  ['hammer',boards.find(q=>q.w>1.9&&q.d<.5&&!q.rx)],
  ['blast',boards.find(q=>q.w>3.5&&q.d>4.9&&!q.rx)]
 ]){
  assert(p)
  sim.ensureLot(p.lot)
  const impact=V(p.x+.096,p.y+p.h*.5,p.z-.061)
  assert(sim.chop(p,impact,{p:impact,force:mode==='blast'?8:1},mode,true))
  sim.world.step(sim.queue)
  const rim=sim.rims.get(p.id)
  assert(rim.size>1)
  const cast=x=>sim.world.castRay({origin:impact.clone().add(V(x,.1,0)),dir:V(0,-1,0)},p.h+.2,true,
   undefined,undefined,sim.cap,undefined,c=>rim.has(sim.byHandle.get(c.handle)))
  assert(!cast(0),'fixed collision still blocked the hole')
  assert(cast(-p.w*.43),'untouched wood lost collision')
  console.log(mode,'open aperture, retained edge, attached shapes',rim.size)
 }
}finally{sim.dispose()}
