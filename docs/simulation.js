import {drillable,bearingArea} from './section.js?v=60'
import {Traversal} from './traversal.js?v=60'
import {rigidWorld} from './rigid-world.js'
import {Masonry} from './masonry.js?v=60'
import {Impact} from './impact.js?v=60'
import {shedGlazing,fracturePane,releaseGlazing,stepGlazing} from './glazing.js?v=60'
import {fracture,isPlankFloor,convexSource,convexSolid,splitConvex} from './fracture.js?v=60'
import {breachRadius,perforate} from './perforate.js?v=60'
import R from './rapier.mjs'
import {Vector3,Quaternion,Euler,Matrix4} from './three.core.js'
import {Structure} from './structure.js'
import {makeFilter} from './vector.js'
export const init=()=>R.init()
const vec=(x,y,z)=>new Vector3(x,y,z),pos=p=>vec(p.x,p.y,p.z),q0=()=>new Quaternion(),clamp=(a,l,h)=>Math.max(l,Math.min(h,a))
const dt=1/60
const panelMats=new Set(['wood','plaster','roof','siding','paint','concrete','metal'])
export function isPanel(p){
 if(!panelMats.has(p.mat)||p.shape||p.role==='frame'||p.role==='prop')return false
 if(isPlankFloor(p))return true
 const [thickness,width,length]=[p.w,p.h,p.d].sort((a,b)=>a-b)
 return width>=.36&&length>.62&&thickness<=.36&&thickness<=width*.48
}
const volumeOf=p=>p.volume??p.w*p.h*p.d
// A failed numerical clip must leave the old shape intact.
function validCut(p,parts){
 if(!parts.length)return false
 let total=0
 for(const c of parts){
  if(!(c.volume>0))return false
  total+=c.volume
 }
 const expected=volumeOf(p)
 return Math.abs(total-expected)<=Math.max(1e-9,expected*.0002)
}

export class Simulation{
 constructor(plan,environment,spawn){
  this.plan=plan;this.n=plan.nodes.slice();this.base=this.n.length
  this.world=rigidWorld(R,new R.World({x:0,y:-12,z:0}));this.world.numSolverIterations=4;this.world.timestep=dt
  this.queue=new R.EventQueue(true)
  this.graph=new Structure(plan);this.damage=new Impact(this);this.scan=makeFilter(this.n)
  this.rest=new Float32Array(this.base)
  for(let i=0;i<plan.lots.length;i++){
   const [lo,hi]=plan.lots[i];this.rest.set(this.graph.loads(i).subarray(lo,hi),lo)
  }
  this.resident=new Map();this.trails=0;this.hot=0;this.movingShapes=0
  // Conservative cell candidates, kept in the original lot order. Debris
  // spread often requests the same cells hundreds of times per step.
  this.neighborhoods=new Map()
  this.masonry=new Masonry(this)
  this.mobileCuts=new Set()
  this.openings=new Map()
  this.rims=new Map();this.fractures=0;this.cutVolume=0;this.cutError=0;this.rejectedCuts=0;this.frayCount=0;this.shardBudget=0
  this.colliders=[];this.byHandle=new Map();this.owners=[];this.bodies=new Map()
  this.sequence=0;this.tick=0;this.destroyed=0;this.removed=new Set()
  this.changes=[];this.events=[];this.rockets=[];this.strain=new Map();this.passes=0;this.seed=357
  this.input={move:[0,0],dir:[0,0,-1]};this.holdDist=4
  this.vert=0;this.held=null
  for(let [x,y,z,w,h,d] of [[0,-.25,-12,400,.5,390],...environment])this.world.createCollider(R.ColliderDesc.cuboid(w/2,h/2,d/2).setTranslation(x,y,z))
  const identity=q0()
  for(const p of this.n)p.r=p.rz||p.rx?q0().setFromEuler(new Euler(p.rx,0,p.rz)):identity
  if(plan.sites)this.stream(spawn[0],spawn[2],32)
  else for(let p of this.n)this.collider(p)
  this.player=this.world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(...spawn))
  this.cap=this.world.createCollider(R.ColliderDesc.capsule(.53,.29).setCollisionGroups(0x00020005),this.player)
  this.controller=this.world.createCharacterController(.023)
  this.controller.setApplyImpulsesToDynamicBodies(true);this.controller.setCharacterMass(85)
  this.walk=new Traversal(this)
  this.controller.enableAutostep(.49,.14,true);this.controller.enableSnapToGround(.37)
  this.controller.setMaxSlopeClimbAngle(.98);this.controller.setMinSlopeSlideAngle(1.02)
  this.world.step(this.queue)
 }
 // Keep the connectivity graph for the entire city. Only nearby lots need
 // detailed Rapier shapes. A moving impact requests its own collision corridor.
 stream(x,z,radius){
  if(!this.plan.sites)return
  const cx=Math.floor(x/16),cz=Math.floor(z/16),key=cx+cz*65536
  let sites=this.plan.sites
  if(radius<=34){
   let cell=this.neighborhoods.get(key)
   if(!cell){
    const mx=cx*16+8,mz=cz*16+8
    cell=sites.filter(s=>(s.x-mx)**2+(s.z-mz)**2<=46**2)
    this.neighborhoods.set(key,cell)
   }
   sites=cell
  }
  for(const s of sites){
   const dx=x-s.x,dz=z-s.z
   if(dx*dx+dz*dz>radius*radius||this.resident.get(s.id)===this.tick)continue
   this.ensureLot(s.id)
  }
 }
 ensureLot(h){
  if(!this.plan.sites)return
  if(!this.resident.has(h)){
   this.masonry.resident(h,true)
   const [lo,hi]=this.plan.lots[h]
   for(let i=lo;i<hi;i++)if(!this.graph.gone[i]&&!this.removed.has(i)&&!this.colliders[i])this.collider(this.n[i])
  }
  this.resident.set(h,this.tick)
 }
 trimLots(){
  if(!this.plan.sites)return
  for(const [h,time] of this.resident){
   if(this.tick-time<300)continue
   const [lo,hi]=this.plan.lots[h]
   for(let i=lo;i<hi;i++)if(!this.owners[i]&&this.colliders[i])this.removeStatic(i)
   this.masonry.resident(h,false);this.resident.delete(h)
  }
 }
 travel(x,z){
  this.walk.reset();this.held=null;this.vert=0;this.input.move=[0,0];this.input.jump=false
  this.stream(x,z,32)
  this.player.setTranslation({x,y:.98,z},true)
  this.player.setNextKinematicTranslation({x,y:.98,z})
  this.world.step(this.queue)
 }
 dispose(){this.queue.free();this.world.free()}
 random(){this.seed=Math.imul(this.seed,1664525)+1013904223>>>0;return this.seed/4294967296}
 collider(p,g){
  const {w,h,d,id}=p,small=p.faces?p.volume<.012:(w*h*d<.032&&!p.core&&(!g||g.ids.length===1))
  let at=pos(p)
  if(g)at.sub(g.center)
  // Keep the visible rim of a walking surface within a few cm of its
  // contact shape, including after it separates into a mobile compound.
  const deck=g&&(p.deckRoot!=null||p.core&&(p.role==='floor'||p.role==='roof')&&Math.min(w,d)>.52)
  if(deck)g.deck=true
  const scale=p.clay?.485:deck?.497:g ? (p.faces?.365:.455) : .497
  let hull=null
  if(!g&&this.damage.surfaces.has(id))hull=this.damage.collider(id)
  if(p.hull&&(!g||p.deckRoot!=null||(!small&&g.ids.length===1))){
   const factor=p.deckRoot!=null?.9999:deck?.994:g?.956:.998
   const corners=new Float32Array(p.hull.length)
   for(let k=0;k<corners.length;k++)corners[k]=p.hull[k]*factor
   hull=R.ColliderDesc.convexHull(corners)
  }
  let desc=(p.shape==='ball'?R.ColliderDesc.ball(w*.5):hull||R.ColliderDesc.cuboid(w*scale,h*scale,d*scale)).setTranslation(at.x,at.y,at.z).setRotation(p.r).setFriction(.82).setRestitution(.045)
  .setDensity(p.shape==='ball'?1450:Math.min(2800,Math.max((p.faces?.14:1.25)/(p.volume||w*h*d),p.clay?1780:p.mat==='concrete'?850:p.mat==='wood'?340:180)))
  // A cheap proxy must not change the mass of the material it represents.
  if(g&&p.faces&&!p.clay)desc.setMass(Math.max(.018,(p.materialVolume??volumeOf(p))*(p.mat==='concrete'?850:p.mat==='wood'?340:180)))
  // Tiny chips collide with the world and larger chunks, never with one another or the player.
  desc.setCollisionGroups(p.clay?0x0004fffd:!g?0x0001ffff:p.deckRoot!=null?0x0004ffff:small?0x00080001:(!p.core&&g.ids.length===1&&w*h*d<.16)?0x0004fffd:0x0004ffff)
  if(g&&p.clay)desc.setActiveEvents(R.ActiveEvents.CONTACT_FORCE_EVENTS).setContactForceEventThreshold(640)
  if(g&&!p.clay&&!small&&(!p.faces||p.volume>.04)&&(g.ids.length>1||p.core||w*h*d>.06))desc.setActiveEvents(R.ActiveEvents.CONTACT_FORCE_EVENTS).setContactForceEventThreshold(760)
  const c=this.world.createCollider(desc,g?.rb)
  this.colliders[id]=c;this.byHandle.set(c.handle,id)
 }
 removeStatic(id){
  const c=this.colliders[id];if(!c)return
  this.byHandle.delete(c.handle);this.world.removeCollider(c,true);this.colliders[id]=null
 }
 hide(id){
  if(id<this.base){this.removed.add(id);this.damage.surfaces.delete(id);this.damage.hits.delete(id)}
  this.changes.push(['hide',id]);this.removeStatic(id)
  if(id>=this.base)this.n[id]={id,lot:this.n[id].lot}
 }
 emit(type,v,p,strength){this.events.push([type,v.toArray(),p?.id,strength])}
 create(ids,blast,inherit){
  if(!ids.length)return
  // A post, porch or chimney can detach as part of a different assembly.
  // Separate failed mortar before handing the bonded remainder to Rapier.
  if(ids.some(i=>i<this.base&&this.n[i].mat==='brick')){
   const rest=[]
   let first
   for(const i of ids){
    if(i>=this.base||this.n[i].mat!=='brick'){rest.push(i);continue}
    this.graph.isolate(i)
    const g=this.masonry.free(this.n[i],blast,inherit)
    first??=g
   }
   let main
   for(const part of this.graph.components(rest)){
    const g=this.create(part,blast,inherit)
    if(g&&(!main||g.ids.length>main.ids.length))main=g
   }
   return main||first
  }
  let center=vec()
  for(let id of ids){center.add(this.n[id]);this.removeStatic(id)}
  center.multiplyScalar(1/ids.length)
  if(!inherit)inherit=this.collapse?.handoff(ids,center)
  const loc=center.clone(),q=inherit?.q||q0()
  if(inherit)loc.sub(inherit.center).applyQuaternion(q).add(inherit.pos)
  let vel=inherit?inherit.v.clone():vec(),spin=inherit?inherit.spin.clone():vec()
  if(inherit?.spin)vel.add(vec().crossVectors(spin,loc.clone().sub(inherit.pos)))
  if(blast?.drive){
   // A final hammer strike topples each severed end about its own mass
   // center. The heavy far end should not spin like one of the small chips.
   const lever=blast.p.clone().sub(loc)
   const impulse=blast.force/(1.1+lever.length())
   vel.addScaledVector(blast.drive,impulse)
   spin.addScaledVector(vec().crossVectors(lever,blast.drive),impulse*2.1/(.2+lever.lengthSq()))
  }else if(blast){
   const away=loc.clone().sub(blast.p),r=away.length()
   away.y+=.52;away.z+=.22
   const kick=blast.force*Math.max(.08,1-r/6)/Math.pow(ids.length,.24)
   vel.addScaledVector(away.normalize(),kick);vel.y+=kick*.22
   spin.addScaledVector(vec(this.random()-.5,this.random()-.5,this.random()-.5),kick*1.65)
  }
  // Separate freely tumbling, expendable spall from interactive structural masses.
  // The former are integrated locally by the renderer and cost no contacts or poses.
  const first=this.n[ids[0]]
  if(!first.clay&&blast&&(blast.cosmetic||blast.force>6||first.faces&&blast.force<2)&&
      (first.faces||ids.length===1&&!first.core)){
   let vol=0
   for(const id of ids){const p=this.n[id];vol+=p.volume||p.w*p.d*p.h}
   // A compound house section can cost dozens of shape pairs even
   // though the rigid-body counter only sees one. Count active shapes
   // as well and route new light chips to the same exact-mesh drift path.
   const pressure=Math.max(this.hot,this.movingShapes*.76)
   const detail=first.faces&&first.mat!=='glass'
   const budget=pressure>340 ? .18 : pressure>215 ? .065 : !detail ? .035 : pressure>135 ? .032 : .012
   if(blast.cosmetic||vol<budget||this.hot>540&&vol<.55||first.mat==='glass'&&vol<.035){
    const boost=1/(.5+Math.sqrt(vol)*3)
    vel.addScaledVector(vec(this.random()-.5,this.random(),this.random()-.5),boost*2.4)
    this.changes.push(['drift',ids,center.toArray(),loc.toArray(),q.toArray(),vel.clampLength(0,27).toArray(),spin.clampLength(0,14).toArray()])
    this.trails+=ids.length
    for(const i of ids)if(i>=this.base)this.n[i]={id:i,lot:first.lot}
    return
   }
  }
  let rb=this.world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(loc.x,loc.y,loc.z).setRotation(q).setLinearDamping(.24).setAngularDamping(.52))
  const g={id:++this.sequence,ids,center,rb,born:this.tick,small:true,sleep:false}
  this.bodies.set(g.id,g)
  if(first.shape==='ball')rb.enableCcd(true)
  if(first.clay){g.clay=true;this.masonry.active.add(g)}
  for(const id of ids)this.owners[id]=g
  if(ids.length>1&&this.n[ids[0]].faces&&!this.n[ids[0]].compoundCopy){
   // Splinters on one side of a break share a rigid transform. Bound their
   // union in grain space. Retain separate meshes and hulls for further cuts.
   const source=this.n[ids[0]],qInv=source.r.clone().invert()
   const low=vec(Infinity,Infinity,Infinity),high=vec(-Infinity,-Infinity,-Infinity)
   let representative=source,volume=0,materialVolume=0
   for(const i of ids){
    const p=this.n[i],at=pos(p).sub(center).applyQuaternion(qInv),half=vec(p.w,p.h,p.d).multiplyScalar(.5)
    low.min(at.clone().sub(half));high.max(at.add(half));volume+=p.volume;materialVolume+=p.materialVolume??p.volume
    if(p.volume>representative.volume)representative=p
   }
   const size=high.clone().sub(low),mid=high.add(low).multiplyScalar(.5).applyQuaternion(source.r).add(center)
   g.small=volume<.012
   this.collider({...representative,hull:null,volume,materialVolume,x:mid.x,y:mid.y,z:mid.z,w:size.x,h:size.y,d:size.z},g)
   for(const i of ids)this.colliders[i]=this.colliders[representative.id]
  }else for(const id of ids){
   const p=this.n[id];if(p.faces?p.volume>.012:p.core||p.w*p.d*p.h>.032)g.small=false;this.collider(p,g)
  }
  this.hot++
  g.shapeCount=rb.numColliders();this.movingShapes+=g.shapeCount
  rb.setLinvel(vel.clampLength(0,21),true);rb.setAngvel(spin.clampLength(0,11),true)
  this.changes.push(['body',g.id,ids,center.toArray()])
  return g
 }
 wake(g){g.frozen=false;g.rb.setBodyType(R.RigidBodyType.Dynamic,true);g.born=this.tick;g.rb.wakeUp()}
 release(g){
  this.mobileCuts.delete(g)
  if(g.clay)this.masonry.active.delete(g)
  let state={center:g.center,pos:pos(g.rb.translation()),q:q0().copy(g.rb.rotation()),v:pos(g.rb.linvel()),spin:pos(g.rb.angvel())}
  for(let i of g.ids){this.byHandle.delete(this.colliders[i].handle);this.colliders[i]=null;this.owners[i]=null}
  if(this.held===g)this.held=null
  if(!g.rb.isSleeping()){this.hot=Math.max(0,this.hot-1);this.movingShapes=Math.max(0,this.movingShapes-g.shapeCount)}
  this.world.removeRigidBody(g.rb);this.bodies.delete(g.id);this.changes.push(['drop',g.id])
  return state
 }
 // Hand the exact visible pose to the cheap integrator. Never recreate
 // the rest mesh, reapply the blast, or shrink a piece when Rapier lets go.
 offload(g,landed,velocity){
  const {center,pos,q,v,spin}=this.release(g)
  this.changes.push(['drift',g.ids,center.toArray(),pos.toArray(),q.toArray(),(velocity||v).toArray(),spin.toArray(),landed])
  this.trails+=g.ids.length
  for(const id of g.ids)if(id>=this.base)this.n[id]={id,lot:this.n[id].lot}
 }
 split(g,id,kick,shatter=false){
  if(!this.bodies.has(g.id))return
  if(g.cuts){
   // Retain the body's pose, hinge and individual contacts when trim separates.
   const p=this.n[id],state=this.pose(g)
   this.removeStatic(id);this.owners[id]=null;g.ids=g.ids.filter(i=>i!==id)
   if(id<this.base)this.graph.isolate(id)
   this.syncDeck(g)
   if(shatter)this.hide(id)
   else return this.create([id],kick,state)
   return
  }
  const old=this.release(g)
  if(id<this.base)this.graph.isolate(id)
  if(shatter)this.hide(id)
  const others=g.ids.filter(i=>i!==id)
  const boxes=others.filter(i=>i<this.base),pieces=others.filter(i=>i>=this.base)
  for(const list of this.graph.components(boxes))this.create(list,kick,old)
  if(pieces.length)this.create(pieces,kick,old)
  if(!shatter)return this.create([id],kick,old)
 }
 // An anchored rim is a replacement for one logical node. All remaining
 // convex cells inherit the original support and leave when it fails.
 looseRim(id,kick){
  const openings=this.openings.get(id)
  this.openings.delete(id)
  const rim=this.rims.get(id)
  if(!rim){
   if(this.n[id].mat==='brick'){this.graph.isolate(id);this.masonry.free(this.n[id],kick);return true}
   return shedGlazing(this,id,kick)
  }
  if(this.n[id].mat==='glass')return releaseGlazing(this,id,kick)
  this.rims.delete(id)
  const ids=[...rim]
  this.changes.push(['gone',ids])
  for(const i of ids)this.n[i].anchored=false
  if(drillable(this.n[id])&&openings?.length){
   // Reuse every surviving cell including its original finish and scars.
   // Sections between severed courses fall as bonded caps, not a spray of
   // long wedges. One proxy per cap keeps the contact count bounded.
   const splits=openings.map(o=>o.y).sort((a,b)=>a-b)
   const groups=Array.from({length:splits.length+1},()=>[])
   for(const i of ids){
    const y=this.n[i].uvOffset[1]
    let j=0
    while(j<splits.length&&y>splits[j])j++
    groups[j].push(i)
   }
   for(const group of groups)this.create(group,kick)
  }else for(const i of ids)this.create([i],kick)
  return true
 }
 pluck(p,kick){
  const rim=this.rims.get(p.parent)
  if(!rim||!rim.delete(p.id))return
  p.anchored=false;this.changes.push(['gone',[p.id]])
  const group=this.create([p.id],kick)
  if(!rim.size){
   this.openings.delete(p.parent)
   this.rims.delete(p.parent);this.graph.isolate(p.parent);this.graph.gone[p.parent]=1;this.destroyed++;this.settle(p.lot,kick)
  }
  return group
 }
 chop(p,point,kick,mode,anchor=false,inherit=null){
  if(!['wood','siding','plaster','glass','roof','paint','concrete','metal'].includes(p.mat))return false
  if(p.shape==='ball')return false
  if(p.mat==='glass'&&!p.faces&&Math.min(p.w,p.h,p.d)<.2&&Math.max(p.w,p.h,p.d)>.42)return fracturePane(this,p,point,kick,mode,anchor,inherit)
  const depth=p.generation||0
  if(depth>=3||Math.max(p.w,p.h,p.d)<.25||p.w*p.h*p.d<.001)return false
  const rest=point.clone()
  if(inherit)rest.sub(inherit.pos).applyQuaternion(inherit.q.clone().invert()).add(inherit.center)
  const local=rest.sub(p).applyQuaternion(p.r.clone().invert())
  const parts=fracture(p,local,mode,Math.imul(p.id+11,393241)+this.fractures)
  if(parts.length<2)return false
  if(!validCut(p,parts)){this.rejectedCuts++;return false}
  return this.commitCut(p,parts,point,kick,mode,anchor?p:null,inherit)
 }
 // The source solids never change coordinate system. Child cuts operate on
 // the actual remaining convex cells, never on a new copy of the parent box.
 commitCut(p,parts,point,kick,mode,root,inherit=null,fold=null,lip=null,mobile=null){
  const prior=p.scars||this.damage.hits.get(p.id)
  const scars=fold&&(prior?.length||0)<6?[...(prior||[]),fold]:prior
  const before=volumeOf(p)
  const solid=p.materialVolume??Math.max(0,before-(this.damage.excavated.get(p.id)?.lost||0))
  const rim=root&&(this.rims.get(root.id)||new Set())
  rim?.delete(p.id)
  // For vertical battens fixed to a single rail, only the end with the
  // actual fastener can remain in the aperture. The severed fibers still
  // belong to one plank and tumble together using a single collider.
  let freeEnd=0
  if(root===p&&p.mat==='wood'&&p.role==='skin'&&p.h>4*Math.max(p.w,p.d)&&!p.rx&&!p.rz){
   let high=false,low=false
   this.graph.each(p.id,j=>{
    const support=this.n[j]
    if(support.role==='trim'||this.graph.gone[j])return
    if(support.y>=point.y)high=true
    if(support.y<=point.y)low=true
   })
   if(high!==low)freeEnd=high?-1:1
  }
  this.fractures++
  if(this.frayCount++<28)this.emit('fray',point,p,mode==='hammer'?.78:.56)
  this.hide(p.id)
  const packs=new Map()
  let delivered=0
  for(const part of parts){
   const {offset,w,h,d,faces,hull,volume,zone}=part
   const stable=!!(mobile||root)&&zone!==0&&zone!==freeEnd&&volume>.000008
   const c=offset.clone().applyQuaternion(p.r).add(p)
   const piece={id:this.n.length,role:p.role,core:p.core,lot:p.lot,mat:p.mat,color:p.color,r:p.r,
     x:c.x,y:c.y,z:c.z,w,h,d,faces,hull,volume,generation:root?1:(p.generation||0)+1,parent:root?.id??p.id,anchored:stable,
     originalSize:p.originalSize||[p.w,p.h,p.d],uvOffset:offset.toArray().map((v,i)=>v+(p.uvOffset?.[i]||0))}
   if(mobile&&stable){
    piece.anchored=false;piece.deckRoot=mobile.id;piece.parent=mobile.id
   }
   piece.materialVolume=volume*solid/before
   if(scars?.length)piece.scars=scars
   // A fractured edge sheds its coating beyond the actual cut. Keep the
   // weathered perimeter on the surviving hull and any later loose pieces.
   // This is a finish footprint only. It cannot alter the excavated mass.
   if(p.lips)piece.lips=p.lips
   if(lip&&stable){
    const old=piece.lips||[]
    piece.lips=old.filter(l=>l[6]!==lip[6]).slice(-1).concat([lip])
   }
   delivered+=volume
   this.n.push(piece)
   const {hull:omitted,...visual}=piece
   this.changes.push(['extra',{...visual,r:{x:p.r.x,y:p.r.y,z:p.r.z,w:p.r.w}}])
   if(mobile&&stable){
    const g=mobile.g
    g.ids.push(piece.id);this.owners[piece.id]=g;this.collider(piece,g)
    continue
   }
   if(stable){rim.add(piece.id);this.collider(piece);continue}
   if(volume<.00008||root&&p.mat==='concrete'&&volume<.004&&mode!=='blast'){
    this.create([piece.id],{...kick,p:point,force:1.8,cosmetic:true},inherit)
   }else if(zone!==0&&(!root||zone===freeEnd)){
    if(!packs.has(zone))packs.set(zone,[])
    packs.get(zone).push(piece.id)
   }else if(kick?.drive){
    // Loose fragments fan out from the crushed zone between the end caps.
    this.create([piece.id],{p:point,force:3.4,cosmetic:volume<.002},inherit)
   }else this.create([piece.id],kick,inherit)
  }
  this.cutVolume+=volumeOf(p)
  this.cutError+=Math.abs(delivered-volumeOf(p))
  for(const ids of packs.values())this.create(ids,kick,inherit)
  if(rim?.size)this.rims.set(root.id,rim)
  return true
 }
 punch(root,point,kick,mode,radius=breachRadius(root,mode),opening=null){
  if(this.graph.gone[root.id])return false
  const {id}=root,planks=isPlankFloor(root),old=this.rims.get(id)
  if(!old&&this.removed.has(id))return false
  const seed=opening?.seed??(Math.imul(id+11,393241)+this.fractures)
  const pier=drillable(root)
  const inv=root.r.clone().invert()
  const anchor=point.clone().sub(root).applyQuaternion(inv)
  const aim=pier&&kick?.drive?kick.drive.clone().applyQuaternion(inv):null
  const axis=pier?(opening?.axis??(aim?Math.abs(aim.x)>Math.abs(aim.z)?0:2:
   Math.abs(anchor.x)*root.d>Math.abs(anchor.z)*root.w?0:2)):undefined
  const span=pier?(axis===2?root.w:root.d):[root.w,root.h,root.d].sort((a,b)=>a-b)[1]
  // Painted door leaves retain the existing follow-up to knock them free.
  const wide=mode==='hammer'&&!planks&&span>1.15&&!(root.mat==='paint'&&root.role==='skin')
  const extent=pier?Math.max(radius,span*.82):wide?Math.max(radius,Math.min(span*.43,.66)):radius
  const cells=old?[...old]:[id]
  const blast=mode==='blast'
  // A through-tear bends the retained skin and the ejected plug in
  // the same rest frame. Convex contacts keep their true cut outline.
  let fold=null,lip=null
  if(root.mat==='concrete'&&(pier||span>.72)){
   const dims=[root.w,root.h,root.d],k=axis??dims.indexOf(Math.min(...dims))
   const center=point.clone().sub(root).applyQuaternion(inv).toArray()
   center[k]=Math.sign(center[k]||1)*dims[k]*.5
   lip=[...center,k,radius*1.92,1,seed]
  }
  if(root.mat==='metal'){
   const dims=[root.w,root.h,root.d],k=dims.indexOf(Math.min(...dims))
   const center=point.clone().sub(root).applyQuaternion(inv).toArray()
   center[k]=(center[k]>0?1:-1)*dims[k]*.5
   fold=[...center,k,radius*1.6,1,1]
  }
  let changed=false
  for(const i of cells){
   const p=this.n[i]
   const local=point.clone().sub(p).applyQuaternion(inv)
   if(planks&&p.faces){
    const x=root.w>=root.d?0:2,z=2-x
    const gap=Math.max(Math.abs(local.getComponent(x))-(x?p.d:p.w)*.5,0)
    const side=Math.abs(local.getComponent(z))
    if(Math.hypot(gap/(blast?.785:.25),side/(blast?.585:.16))>1)continue
   }
   const parts=planks?fracture(p,local,mode,seed+i):perforate(p,local,mode,seed,radius,extent,axis)
   if(!parts.some(q=>!q.zone))continue
   if(!validCut(p,parts)){this.rejectedCuts++;continue}
   this.commitCut(p,parts,point,kick,mode,root,null,fold,lip)
   changed=true
  }
  if(!changed)return false
  const rim=this.rims.get(id)
  let remaining=0
  if(rim)for(const i of rim)remaining+=this.n[i].volume
  const fraction=remaining/volumeOf(root)
  this.graph.hp[id]=Math.min(this.graph.hp[id],fraction*this.graph.capacity[id])
  if(opening)opening.radius=radius
  else if(extent>radius||pier){
   const list=this.openings.get(id)||[]
   if(list.length===8)list.shift()
   list.push({point:point.clone(),seed,radius,extent,axis,y:anchor.y})
   this.openings.set(id,list)
  }
  let neck=1
  if(pier&&rim){
   // Re-evaluate old cuts too. A second opening from another side can
   // finish a bridge of material the first strike left intact.
   for(const o of this.openings.get(id)){
    let area=0
    for(const i of rim)area+=bearingArea(this.n[i],o.y)
    neck=Math.min(neck,area/(root.w*root.d))
   }
   this.graph.hp[id]=Math.min(this.graph.hp[id]*.84,neck*this.graph.capacity[id])
  }
  if(fraction<.085||neck<.12){
   // Even the last thin edge must fall away as the remaining solids.
   if(!rim)this.rims.set(id,new Set())
   this.breakStatic(id,kick,false)
  }else if(root.core)this.changes.push(['strain',id])
  return true
 }
 // A continued swing into empty space catches the fracture lip. Keep the
 // impact in the wall's original frame so the same jagged polygon grows
 // through the retained solids, even with a little movement between hits.
 widen(eye,dir,depth){
  let best
  for(const [id,list] of this.openings){
   const root=this.n[id]
   for(const opening of list){
    if(opening.radius>=opening.extent)continue
    const offset=opening.point.clone().sub(eye)
    const along=offset.dot(dir)
    if(along<=0||along>depth+.01)continue
    const r=Math.min(.345,opening.radius*.8)
    if(offset.lengthSq()-along*along>r*r)continue
    best={root,opening};depth=along
   }
  }
  if(!best)return false
  const {root,opening}=best,{point,radius,extent}=opening
  const pier=drillable(root)
  const kick={p:point,force:2.8,drive:pier?dir:undefined}
  this.frayCount=0
  if(!this.punch(root,point,kick,'hammer',Math.min(radius+(pier?extent*.24:.22),extent),opening))return false
  this.emit('hit',point,root,1)
  this.settle(root.lot,kick)
  return true
 }
 pose(g){
  return {center:g.center,pos:pos(g.rb.translation()),q:q0().copy(g.rb.rotation()),v:pos(g.rb.linvel()),spin:pos(g.rb.angvel())}
 }
 syncDeck(g){
  const count=g.rb.numColliders()
  this.movingShapes+=count-g.shapeCount;g.shapeCount=count
  if(!count){this.release(g);return}
  g.rb.wakeUp();g.sleep=false
  this.changes.push(['body',g.id,g.ids.slice(),g.center.toArray()])
 }
 // A blast can reach the lip of an opening even when the body origin
 // and every surviving cell center lie outside the blast.
 blastDeck(g,pt,radius){
  let best=radius*.52,hit,id
  for(const i of g.ids){
   const p=this.n[i]
   if(p.deckRoot==null&&!(p.span&&p.mat==='concrete'&&!p.faces))continue
   const q=pos(this.colliders[i].projectPoint(pt,true).point),d=q.distanceTo(pt)
   if(d<best){best=d;id=p.deckRoot??i;hit=q}
  }
  if(!hit)return false
  if(g.frozen)this.wake(g)
  this.cutDeck(g,id,hit,null,true,.55-.29*best/(radius*.52))
  return true
 }
 deckFailed(g,id){
  const root=this.n[id],rim=g.ids.map(i=>this.n[i]).filter(p=>p.deckRoot===id)
  if(rim.reduce((a,p)=>a+p.volume,0)<.6*volumeOf(root))return true
  // Sample across the span at each opening, in the original slab frame.
  for(const o of g.cuts){
   if(o.id!==id)continue
   const z=o.local.clone().sub(root).applyQuaternion(root.r.clone().invert()).z+1e-5
   let area=0
   for(const p of rim)area+=bearingArea(p,z,2)
   if(area<root.w*root.h*.28)return true
  }
  return false
 }
 crumpleDeck(g,id,point,blast){
  const f=this.collapse?.spans.get(id)
  if(f?.joint?.isValid())this.world.removeImpulseJoint(f.joint,true)
  this.collapse?.spans.delete(id)
  const state=this.release(g),kick={p:point,force:blast?3.6:1.6}
  // Split only surviving material. Keep the existing finish, cutouts,
  // velocities and transform. Limit secondary splits on complex rims.
  let budget=24
  for(const i of g.ids){
   const p=this.n[i]
   delete p.deckRoot
   if(budget&&p.mat==='concrete'&&Math.max(p.w,p.d)>1.55){
    let cells=[convexSource(p)]
    for(const [length,n] of [[p.d,vec(.18,.23,1)],[p.w,vec(1,-.19,-.14)]]){
     const steps=Math.min(5,Math.ceil(length/1.55))
     for(let j=1;j<steps&&budget;j++)cells=cells.flatMap(c=>{
      if(!budget)return [c]
      const pair=splitConvex(c,n,length*(j/steps-.5),.08).filter(Boolean)
      if(pair.length===2)budget--
      return pair
     })
    }
    const parts=cells.map(c=>convexSolid(c,0)).filter(Boolean)
    if(parts.length>1&&validCut(p,parts)){
     this.commitCut(p,parts,point,kick,'impact',null,state)
     continue
    }
   }
   this.create([i],volumeOf(p)<.004?{...kick,cosmetic:true}:kick,state)
  }
  this.emit('fray',point,this.n[id],1)
  return true
 }
 // Keep the existing body and hinge. Only the removed plug inherits a new
 // trajectory. Each surviving convex cell gets its own real contact shape.
 cutDeck(g,id,point,opening=null,blast=false,wear=blast?.55:.035){
  g.wear=(g.wear||0)+wear
  if(g.wear>=1)return this.crumpleDeck(g,id,point,blast)
  const root=this.n[id],state=this.pose(g)
  const local=point.clone().sub(state.pos).applyQuaternion(state.q.clone().invert()).add(state.center)
  const inv=root.r.clone().invert(),center=local.clone().sub(root).applyQuaternion(inv)
  const seed=opening?.seed??Math.imul(id+this.fractures+11,393241)
  const extent=Math.min(.73,Math.min(root.w,root.d)*.43)
  const radius=blast?extent:Math.min(extent,(opening?.radius||.08)+.22)
  const lip=[center.x,Math.sign(center.y||1)*root.h*.5,center.z,1,radius*1.92,1,seed]
  const cuts=new Map()
  let count=g.ids.length
  for(const i of g.ids){
   const p=this.n[i]
   if(i!==id&&p.deckRoot!==id)continue
   const parts=perforate(p,local.clone().sub(p).applyQuaternion(inv),blast?'blast':'hammer',seed,radius,extent)
   if(!parts.length)continue
   if(!validCut(p,parts)){this.rejectedCuts++;return false}
   cuts.set(i,parts);count+=parts.filter(c=>c.zone).length-1
  }
  if(count>140)return this.crumpleDeck(g,id,point,blast)
  if(!cuts.size)return false
  g.cuts??=[];this.mobileCuts.add(g)
  g.ids=g.ids.filter(i=>!cuts.has(i))
  const kick={p:point,force:blast?7:2.7,cosmetic:true}
  for(const [i,parts] of cuts){
   this.owners[i]=null
   this.commitCut(this.n[i],parts,point,kick,blast?'blast':'hammer',null,state,null,lip,{g,id})
  }
  if(opening)opening.radius=radius
  else g.cuts.push({id,local,seed,radius,extent})
  if(this.deckFailed(g,id))return this.crumpleDeck(g,id,point,blast)
  this.syncDeck(g)
  const f=this.collapse?.spans.get(id)
  if(f){
   f.cell=g.ids.find(i=>this.n[i].deckRoot===id)
   f.hit=true
   this.collapse.bindSpans()
  }
  return true
 }
 widenDeck(eye,dir,depth){
  let best
  for(const g of this.mobileCuts){
   const {q,pos}=this.pose(g)
   for(const o of g.cuts){
    if(o.radius>=o.extent)continue
    const point=o.local.clone().sub(g.center).applyQuaternion(q).add(pos)
    const delta=point.clone().sub(eye),t=delta.dot(dir)
    if(t<=0||t>depth+.015||delta.lengthSq()-t*t>Math.min(.34,o.radius*.83)**2)continue
    best={g,o,point};depth=t
   }
  }
  if(!best)return false
  const {g,o,point}=best
  this.frayCount=0
  if(!this.cutDeck(g,o.id,point,o))return false
  this.emit('hit',point,this.n[o.id],1)
  return true
 }
 breakMoving(g,id,kick,mode){
  const p=this.n[id]
  if(!g||!this.bodies.has(g.id)||!p||p.generation>=3||Math.max(p.w,p.h,p.d)<.36)return false
  if(p.deckRoot!=null)return mode==='blast'&&this.cutDeck(g,p.deckRoot,kick.p,null,true)
  if(g.ids.length>1)g=this.split(g,id,undefined)
  const old=this.release(g)
  if(!this.chop(p,kick.p,kick,mode,false,old))this.create([id],kick,old)
  return true
 }
 settle(h,kick){
  const a=this.graph
  for(const ids of a.detach(h)){
   // Long unsupported assemblies peel apart at a handful of seams. Remaining
   // bonded panels travel together until a secondary impact breaks them.
   if(ids.length>14)a.segment(ids,this.n,3.5)
   this.destroyed+=ids.length;this.changes.push(['gone',ids])
   const free=ids.filter(i=>!this.looseRim(i,kick))
   if(free.length!==ids.length||ids.length>14){for(const part of a.components(free))this.create(part,kick)}
   else this.create(ids,kick)
  }
  this.collapse?.assess(h,kick)
  if(this.collapse?.spans?.size)this.collapse.bindSpans()
 }
 hitMember(id,point,damage,force=1){
  if(!(id>=0&&id<this.base)||this.graph.gone[id])return false
  const p=this.n[id]
  this.ensureLot(p.lot)
  if(p.mat==='brick'){
   this.masonry.contact(p,pos(point),damage,force)
   this.settle(p.lot,{p:pos(point),force})
   return !!this.graph.gone[id]
  }
  if((this.graph.hp[id]-=damage)>0){
   if(p.core)this.changes.push(['strain',id])
   return false
  }
  const kick={p:pos(point),force}
  this.breakStatic(id,kick,this.hot<410)
  this.settle(p.lot,kick)
  return true
 }
 breakStatic(id,kick,cut){
  const a=this.graph,p=this.n[id]
  if(a.gone[id])return
  a.isolate(id);a.gone[id]=1;this.destroyed++;this.changes.push(['gone',[id]])
  if(this.looseRim(id,kick))return
  if(p.mat==='leaf'){this.hide(id);return}
  if(cut&&this.chop(p,kick.p,kick,kick.force>6?'blast':'hammer'))return
  this.create([id],p.mat==='glass'?{...kick,cosmetic:true}:kick)
 }
 explode(pt){this.emit('blast',pt);this.radial(pt)}
 radial(pt,radius=3.9,damage=156,force=14,notify=true){
  if(!(radius>0))return
  this.damage.stamps=0
  if(notify){
   this.scenery?.blast(pt,radius,damage,force)
   this.fleet?.blast(pt,radius,damage,force)
  }
  this.stream(pt.x,pt.z,21);this.frayCount=0;this.shardBudget=0;const kick={p:pt,force},touched=new Set(),a=this.graph,active=new Set(this.bodies.keys())
  let sparks=0,postCuts=0
  const candidates=this.scan(pt.x,pt.y,pt.z,radius)
  // On a masonry strike, localize the initial transfer into the supporting
  // frame too. Glass still shatters in the broader pressure wave.
  const brickFace=notify&&candidates.some(i=>{
   const p=this.n[i]
   if(p.mat!=='brick'||a.gone[i]||p.role!=='skin')return false
   return Math.abs(p.x-pt.x)<p.w*.5+.21&&Math.abs(p.y-pt.y)<p.h*.5+.21&&Math.abs(p.z-pt.z)<p.d*.5+.21
  })
  // A blow centered on a broad deck first spends its energy in the skin.
  // Reserve full lateral propagation for an exposed supporting member.
  const deckFace=notify&&candidates.some(i=>{
   const p=this.n[i]
   if(a.gone[i]||!isPanel(p)||!(p.role==='roof'||p.role==='floor'))return false
   const v=pt.clone().sub(p).applyQuaternion(p.r.clone().invert())
   return Math.abs(v.x)<p.w*.5+.04&&Math.abs(v.y)<p.h*.5+.04&&Math.abs(v.z)<p.d*.5+.04
  })
  for(const id of candidates){
   if(a.gone[id])continue
   const p=this.n[id],v=pt.clone().sub(p).applyQuaternion(p.r.clone().invert())
   const r=Math.hypot(Math.max(0,Math.abs(v.x)-p.w/2),Math.max(0,Math.abs(v.y)-p.h/2),Math.max(0,Math.abs(v.z)-p.d/2))
   if(r>=radius)continue
   const spread=brickFace&&p.core&&p.mat!=='brick'?radius*.34:deckFace&&p.mat!=='glass'&&!isPanel(p)?radius*.31:radius
   if(r>=spread)continue
   const energy=(1-r/spread)*damage
   // Resolve the footprint in world space, including across adjacent sheets.
   // Pressure alone may release their supports but cannot erase the sheet.
   if(notify&&isPanel(p)){
    const reach=Math.min(.95,.71*Math.sqrt(damage/156)*Math.sqrt(radius/3.9))
    if(r<reach&&energy>17){
     touched.add(p.lot)
     const radial=Math.sqrt(Math.max(.006,reach*reach-r*r))
     this.punch(p,pt,kick,'blast',radial)
    }else if(r<reach+.38&&energy>25&&this.damage.stamps<7&&!isPlankFloor(p)&&!this.removed.has(id)){
     this.damage.imprint(p,pt,Math.min(.72,energy*.008),null,.43)
    }
    continue
   }
   // Concentrated contact excises a local plug; the surrounding pressure
   // wave still follows the cheaper support graph for distant columns.
   if(notify&&postCuts<2&&r<.24&&energy>55&&drillable(p)){
    const width=Math.min(p.w,p.d)
    const boreRadius=Math.min(.53,width*.76)*Math.sqrt(energy/156)*(1-r*2)
    if(this.punch(p,pt,kick,'blast',boreRadius)){
     postCuts++
     touched.add(p.lot)
     continue
    }
   }
   if(energy>13&&energy<a.hp[id]&&this.damage.stamps<10)this.damage.imprint(p,pt,Math.min(1,energy*.014),null,.68)
   touched.add(p.lot)
   // A single world-space breach spans panel seams and corners. Distant
   // pressure still moves debris, but can't erase the HP of an entire wall.
   if(p.mat==='brick'){
    const reach=Math.min(radius*.34,.69*Math.sqrt(damage/156)*Math.sqrt(radius/3.9))
    if(energy>18&&r<reach+.105)this.masonry.strike(p,pt,kick,'blast',reach)
    continue
   }
   a.hp[id]-=energy
   if(a.hp[id]>0){if(p.core)this.changes.push(['strain',id]);continue}
   // Keep detail on its parent outside the direct impact zone.
   if(!p.core&&r>1.65&&p.mat!=='glass'&&p.role!=='skin')continue
   if(!p.core&&r>2.45&&p.mat!=='glass')continue
   if(sparks<9&&this.random()>.66){this.emit('hit',pos(p),p,.54);sparks++}
   const length=Math.max(p.w,p.h,p.d)
   const fractureHere=(p.mat==='glass'||length>.7&&(p.core||p.role==='skin'||r<1.75))&&
     (p.mat==='glass'||p.core||this.shardBudget<50)&&r<3.35
   const prior=this.fractures
   if(!p.core&&p.mat!=='glass'&&r<.87&&p.w*p.h*p.d<.039&&p.mat!=='brick'){
    a.isolate(id);a.gone[id]=1;this.destroyed++;this.changes.push(['gone',[id]])
    if(!this.looseRim(id,kick))this.create([id],{...kick,cosmetic:true})
    if(this.frayCount++<28)this.emit('fray',pos(p),p,.86)
   }else this.breakStatic(id,kick,fractureHere)
   if(prior!==this.fractures)this.shardBudget++
  }
  for(const h of touched)this.settle(h,kick)
  if(notify)this.hazards?.blast(pt,radius,damage,force)
  for(const id of active){
   const g=this.bodies.get(id);if(!g)continue
   if(notify&&damage>64&&g.deck&&g!==this.held&&this.blastDeck(g,pt,radius))continue
   const rel=pos(g.rb.translation()).sub(pt),dist=rel.length()
   if(this.n[g.ids[0]].shape==='ball'||dist>radius*1.41||g===this.held||g.rb.rigged&&g.rb.isFixed())continue
   if(g.frozen)this.wake(g)
   if(dist<radius*.872&&damage>64){
    let nearest=g.ids[0],r2=Infinity
    for(const i of g.ids){
     const d=pos(this.colliders[i].translation()).distanceToSquared(pt)
     if(d<r2){r2=d;nearest=i}
    }
    if(this.shardBudget<46&&Math.max(this.n[nearest].w,this.n[nearest].h,this.n[nearest].d)>.65&&this.breakMoving(g,nearest,kick,'blast')){
     this.shardBudget++;continue
    }
    if(g.ids.length>1&&!this.n[nearest].faces){this.split(g,nearest,kick);continue}
   }
   rel.y+=.8;g.rb.setLinvel(rel.normalize().multiplyScalar(force*1.07*(1-dist/(radius*1.41))),true)
  }
 }
 cast(origin,dir,range,xray=false,hammer=false){
  const hit=this.world.castRay(new R.Ray(origin,dir),range,true,undefined,undefined,this.cap,undefined,(xray||hammer)?c=>{
   const i=this.byHandle.get(c.handle)
   if(i==null)return !xray||!this.scenery?.owns(c)
   if(xray&&!this.n[i].core)return false
   // A hammer keeps traveling through free chips, even with debris lodged inside the hole.
   return !hammer||!this.n[i].faces||!this.owners[i]?.small
  }:undefined)
  if(!hit)return null
  return {collider:hit.collider,id:this.byHandle.get(hit.collider.handle),point:origin.clone().addScaledVector(dir,hit.timeOfImpact),distance:hit.timeOfImpact}
 }
 fire(tool,eye,dir,xray,loose){
  if(tool===1){this.rockets.push({p:eye.clone(),dir,t:0,xray,id:++this.sequence});return}
  if(tool===2&&this.held){
   this.held.rb.setLinvel(dir.clone().multiplyScalar(18),true);this.held=null;return
  }
  const hit=this.cast(eye,dir,tool===0?3.35:22,xray,tool===0)
  // Only promote visible rubble when there is no nearer physics surface.
  if(tool===2&&!xray&&loose&&loose.distance<(hit?.distance??22)&&this.masonry.grabLoose(loose))return
  if(tool===0&&!xray&&this.mobileCuts.size&&this.widenDeck(eye,dir,hit?.distance??3.35))return
  if(tool===0&&!xray&&this.rims.size){
   // A broad swing catches a broken lip when the center ray passes through.
   let closest=null,depth=hit?.distance??3.35
   if(this.openings.size&&this.widen(eye,dir,depth))return
   for(const [i,rim] of this.rims){
    const node=this.n[i]
    if(drillable(node)||isPanel(node)&&!(node.mat==='paint'&&node.role==='skin'))continue
    if(node.mat==='glass'&&node.w<1&&node.h<.7)continue
    const inv=node.r.clone().invert(),o=eye.clone().sub(node).applyQuaternion(inv),d=dir.clone().applyQuaternion(inv)
    const dim=[node.w,node.h,node.d],k=dim.indexOf(Math.min(...dim))
    const t=-o.getComponent(k)/d.getComponent(k)
    if(!Number.isFinite(t)||t<=0||t>=depth)continue
    const point=eye.clone().addScaledVector(dir,t)
    for(const id of rim){
     const proj=this.colliders[id]?.projectPoint(point,true)
     if(proj&&point.distanceTo(proj.point)<.35){closest={i,node,point};depth=t;break}
    }
   }
   if(closest){
    const {i,node,point}=closest,kick={p:point,force:4}
    this.emit('hit',point,node,.94)
    const rim=this.rims.get(i)
    if((node.mat==='metal'||node.mat==='glass')&&rim.size>4){
     // Widen an existing opening, releasing only the nearby teeth.
     const near=[]
     for(const id of rim){
      const q=this.colliders[id]?.projectPoint(point,true)
      if(q)near.push([point.distanceTo(q.point),id])
     }
     near.sort((a,b)=>a[0]-b[0])
     for(const [d,id] of near.slice(0,3)){
      if(d>.36)break
      const n=this.n[id]
      const group=this.pluck(n,kick)
      if(group&&n.mat==='metal'&&n.volume>.025)this.breakMoving(group,id,kick,'impact')
     }
     return
    }
    this.breakStatic(i,kick,false);this.settle(node.lot,kick);return
   }
  }
  if(hit&&hit.id==null){
   if(tool===0&&(this.scenery?.hit(hit.collider,hit.point,dir,1)||this.fleet?.hit(hit.collider,hit.point,dir,42)))return
   if(tool===2){
    const rb=this.fleet?.pick(hit.collider)||this.scenery?.pick(hit.collider)
    if(rb){this.held={rb,external:true};this.holdDist=5.5;return}
   }
  }
  if(hit?.id==null){this.events.push(['note',tool===0?'Move closer to strike':'Aim at a building or loose object']);return}
  const {id,point}=hit,p=this.n[id],a=this.graph,g=this.owners[id]
  const kick={p:point,force:2.3}
  if(g?.frozen)this.wake(g)
  if(!g&&p.mat==='brick'&&id<this.base){
   if(tool===2){
    this.held=this.masonry.strike(p,point,{p:point,force:.1},'pick')
    this.holdDist=clamp(hit.distance,2.25,4)
   }else{
    this.emit('hit',point,p,.99)
    this.masonry.strike(p,point,kick,'hammer')
   }
   return
  }
  if(tool===2){
   if(!g&&p.role==='prop'&&this.damage.unpin(id)){this.held=this.owners[id];this.holdDist=clamp(hit.distance,2.4,4.5);return}
   if(p.anchored)this.held=this.pluck(p)
   else if(!g){
    // Pull a manufactured object away from its support. Keep attached handles and trim.
    if(!p.core){
     a.each(id,(v,e)=>{if(a.dist[v]<a.dist[id]||this.n[v].core)a.cut(e)})
     this.settle(p.lot)
    }
    if(!this.owners[id]&&!this.removed.has(id)){
     a.isolate(id);a.gone[id]=1;this.destroyed++;this.changes.push(['gone',[id]])
     this.create([id]);this.settle(p.lot)
    }
    this.held=this.owners[id]
   }else this.held=g
   this.holdDist=clamp(hit.distance,2.4,4.5);return
  }
  this.emit('hit',point,p,.92);this.frayCount=0
  if(g&&p.mat==='concrete'&&(p.deckRoot!=null||!p.faces&&p.h<=.42&&Math.min(p.w,p.d)>.8&&(p.role==='roof'||p.role==='floor'))){
   this.cutDeck(g,p.deckRoot??id,point)
   return
  }
  if(!g){
   const root=p.anchored?this.n[p.parent]:p
   if(drillable(root)){
    if(!p.anchored){
     const marks=this.damage.hits.get(root.id)
     if(!marks||marks.length<3){
      this.damage.strike(root,point,dir,null,kick,true)
      return
     }
    }
    const radius=Math.min(root.w,root.d)*.23
    if(this.punch(root,point,{...kick,drive:dir},'hammer',radius))this.settle(root.lot,kick)
    return
   }
   if(isPanel(root)){
    const solid=root.mat==='concrete'||root.mat==='metal'
    const prior=this.damage.hits.get(root.id)
    // Steel yields under the first blow, and heavier concrete sheds its cover.
    if(!p.anchored&&solid&&(!prior?.some(h=>h[5]>=.95)||root.mat==='concrete'&&root.core&&prior.length<2)){
     if(this.damage.strike(root,point,dir,null,kick))return
    }
    if(this.punch(root,point,kick,'hammer'))this.settle(root.lot,kick)
    return
   }
  }
  if(this.damage.strike(p,point,dir,g,kick))return
  if(p.anchored){
   const g2=this.pluck(p,kick)
   if(g2)this.breakMoving(g2,id,kick,'impact')
   return
  }
  if(g){
   if(g.clay){
    const state=this.release(g)
    const local=point.clone().sub(state.pos).applyQuaternion(state.q.clone().invert()).add(state.center).sub(p).applyQuaternion(p.r.clone().invert())
    const shards=fracture(p,local,'impact',p.id*4451)
    if(validCut(p,shards))this.commitCut(p,shards,point,{...kick,cosmetic:true},'impact',null,state)
    else this.create([id],kick,state)
    return
   }
   if(this.breakMoving(g,id,kick,'impact'))return
   if(g.ids.length>1)this.split(g,id,kick)
   else if(Math.max(p.w,p.h,p.d)<.56||id>=this.base)this.offload(g,false,dir.clone().multiplyScalar(3))
   else g.rb.setLinvel(dir.clone().multiplyScalar(6),true)
  }else{
   if(!p.core&&p.role!=='prop'&&['siding','glass','wood','plaster','roof','paint'].includes(p.mat)&&Math.max(p.w,p.h,p.d)>.62&&
     Math.min(p.w,p.h,p.d)<.19&&p.w*p.h*p.d>.003){
    const panel=([p.w,p.h,p.d].sort((a,b)=>a-b)[1]>.32||['wood','paint','siding'].includes(p.mat))
    if(panel&&this.chop(p,point,kick,'hammer',true)){
     a.hp[id]*=.48
     if(!this.rims.has(id)){a.isolate(id);a.gone[id]=1;this.destroyed++;this.settle(p.lot,kick)}
     return
    }
   }
   a.hp[id]-=37
   if(a.hp[id]<=0){this.breakStatic(id,kick,true);this.settle(p.lot,kick)}
   else{this.changes.push(['strain',id]);this.events.push(['note',Math.ceil(100*a.hp[id]/a.capacity[id])+'% integrity'])}
  }
 }
 inspect(){
  const t=this.player.translation(),ray=this.cast(vec(t.x,t.y+.795,t.z),vec(...this.input.dir),24,true)
  if(ray?.id==null)return null
  const p=this.n[ray.id],i=p.anchored?p.parent:ray.id,g=this.owners[ray.id],a=this.graph
  let count=0
  if(i<this.base)a.each(i,j=>{if(this.n[j].core)count++})
  return {id:i,range:ray.distance,pinned:this.collapse?.spans.has(i),role:p.role,mat:p.mat,links:count,loose:!!g,strain:this.strain.has(i),health:g||i>=this.base?0:Math.max(0,Math.round(100*a.hp[i]/a.capacity[i]))}
 }
 move(){
  const {dir}=this.input
  const t=this.player.translation(),d=this.walk.move(t)
  if(this.plan.sites&&(this.tick%12===0||this.tick===1))this.stream(t.x,t.z,32)
  this.player.setNextKinematicTranslation(vec(clamp(t.x+d.x,-153,153),clamp(t.y+d.y,.82,74),clamp(t.z+d.z,-155,131)))
  if(this.held&&!this.held.rb.isValid())this.held=null
  if(this.held){
   const r=this.held.rb,target=pos(t).add(vec(0,.78,0)).addScaledVector(vec(...dir),this.holdDist)
   r.setLinvel(target.sub(r.translation()).multiplyScalar(11).clampLength(0,this.input.hero?58:24),true);r.setAngvel(vec(),true)
  }
 }
 step(){
  this.tick++
  if(this.glazing?.falling?.size)stepGlazing(this)
  if(!this.fleet?.driving)this.move()
  else {this.walk.reset();if(this.tick%10===0){const t=this.player.translation();this.stream(t.x,t.z,34)}}
  this.features?.step()
  for(let i=this.rockets.length-1;i>=0;i--){
   const r=this.rockets[i]
   if(r.t%5===0)this.stream(r.p.x,r.p.z,18)
   const hit=this.cast(r.p,r.dir,.91,r.xray)
   if(hit){this.explode(hit.point);this.rockets.splice(i,1)}
   else if(r.t++>182)this.rockets.splice(i,1)
   else r.p.addScaledVector(r.dir,.9)
  }
  const start=performance.now()
  this.world.numSolverIterations=this.hot>140?2:3
  this.world.step(this.queue)
  this.physics=performance.now()-start
  let collisions=[],best=0,secondary=null
  this.queue.drainContactForceEvents(e=>{
   const f=e.maxForceMagnitude(),ha=e.collider1(),hb=e.collider2()
   if(f>6700)this.fleet?.contact(ha,hb,f)
   if(f>900)this.damage.contact(ha,hb,f)
   if(f>(this.collapse?3000:3500)&&(this.collapse||!secondary)){
    let a=this.byHandle.get(ha),b=this.byHandle.get(hb)
    if(this.owners[b])[a,b]=[b,a]
    const source=this.owners[a]
    const target=b>=this.base&&this.n[b]?.anchored?this.n[b].parent:b
    if(this.collapse&&source&&target<this.base&&!this.graph.gone[target]&&source!==this.held&&this.tick-source.born>3){
     this.collapse.impact(target,null,f,source.rb.mass(),this.colliders[a],this.colliders[b])
    }
    if(!this.collapse&&f>3500&&source&&!this.n[a].faces&&b<this.base&&!this.graph.gone[b]&&this.tick-source.born>7&&f/source.rb.mass()>195&&this.n[b].role!=='foundation')secondary=[b,f,pos(this.colliders[a].translation())]
   }
   if(f<=best)return
   for(let j=0;j<2;j++){
    const i=this.byHandle.get(j?hb:ha),g=this.owners[i]
    if(!g||g===this.held||this.tick-g.born<14)continue
    if(f>best){best=f;collisions=[g,i]}
   }
  })
  this.damage.resolve()
  if(collisions.length&&this.bodies.has(collisions[0].id)&&collisions[0].ids.length===1&&this.n[collisions[1]].shape!=='ball'){
   let [g,i]=collisions
   if(best/Math.max(1,g.rb.mass())>40&&this.tick%3===0)this.emit('impact',pos(this.colliders[i].translation()),this.n[i],Math.min(1,best/7000))
   if(!g.rb.bearing&&best/Math.max(1,g.rb.mass())>140&&best>2000){
    const p=this.n[i]
    if(this.tick%4===0)this.emit('gibs',pos(this.colliders[i].translation()),p,Math.min(1,best/6800))
    if(p.mat==='glass'&&!p.faces&&Math.max(p.w,p.h,p.d)>.78)this.breakMoving(g,i,{p:pos(this.colliders[i].translation()),force:1.25},'impact')
    else if(this.tick%2===0&&!p.faces&&Math.max(p.w,p.h,p.d)>.78&&this.hot<310){
     this.breakMoving(g,i,{p:pos(this.colliders[i].translation()),force:1.25},'impact')
    }else if(g.ids.length>1&&!p.faces)this.split(g,i)
   }
  }
  if(secondary&&!this.graph.gone[secondary[0]]){
   const [i,f]=secondary,p=this.n[i]
   if(p.mat==='brick'){
    this.masonry.contact(p,secondary[2],Math.min(60,f*.002),1)
    this.settle(p.lot)
   }else if((this.graph.hp[i]-=Math.min(60,f*.002))<=0){
    this.breakStatic(i,{p:pos(p),force:1},this.hot<425)
    this.settle(p.lot);this.emit('hit',pos(p),p,.6)
   }else if(p.core)this.changes.push(['strain',i])
  }
  if(this.held&&!this.held.rb.isValid())this.held=null
  if(this.tick%15===0){
   let active=0,shapes=0
   for(const g of this.bodies.values()){
    if(g===this.held||g.rb.rigged)continue
    const age=this.tick-g.born,t=g.rb.translation(),sleep=g.rb.isSleeping()
    // Native contact islands decide sleep. Never suspend slow or falling pieces
    // in open air, and wake a supported island when its support is removed.
    if(t.y< -4||(!g.clay&&g.small&&age>270&&this.bodies.size>250)||
       (!g.clay&&!g.deck&&age>420&&sleep&&this.bodies.size>620&&g.ids.length<5)){
     if(t.y< -4){this.release(g);for(const i of g.ids)this.hide(i)}
     else this.offload(g,sleep)
     continue
    }
    if(sleep)continue
    active++;shapes+=g.shapeCount
    if(this.plan.sites&&age<300&&this.tick%30===0){
     const site=this.plan.sites[this.n[g.ids[0]].lot]
     if(Math.abs(t.x-site.x)>9||Math.abs(t.z-site.z)>9)this.stream(t.x,t.z,20)
     else this.ensureLot(site.id)
    }
   }
   this.hot=active;this.movingShapes=shapes
   if(this.tick%60===0)this.trimLots()
  }
 }
}
