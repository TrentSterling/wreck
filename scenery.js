import R from './rapier.mjs'
import {Vector3 as V,Quaternion} from './three.core.js'

const propHealth={tile:68,split:68,hydrant:28,pole:32,lamp:19,trunk:14,limb:4,shrub:3}
const mass={tile:32,split:32,hydrant:23,pole:54,lamp:37,trunk:31,limb:6,shrub:1}
const foliage=p=>p.kind==='limb'||p.kind==='shrub'
const paving=p=>p.kind==='tile'||p.kind==='split'
const v=p=>new V(p.x,p.y,p.z)
const handle=c=>typeof c==='number'?c:c?.handle
const key=(x,z)=>Math.floor(x/12)*4096+Math.floor(z/12)
const limit=176

// An intact prop never needs a rigid body. The static graph is indexed spatially
// once at startup, while a small moving set handles impacts and wind.
export class Scenery {
 constructor(sim,descriptors=[]){
  this.sim=sim;this.world=sim.world
  this.byHandle=new Map();this.cells=new Map();this.broken=new Set()
  this.parts=descriptors.map((d,id)=>({...d,id,children:[],colliders:[],hp:propHealth[d.kind],age:0}))
  this.loose=new Map();this.duplicates=0;this.clock=0
  this.paved=new Set();this.lamps=[]
  for(const p of this.parts){
   if(p.parent>=0)this.parts[p.parent].children.push(p)
   if(p.kind==='split')continue
   if(p.kind==='lamp')this.lamps.push(p)
   const k=key(p.x,p.z)
   if(!this.cells.has(k))this.cells.set(k,[])
   this.cells.get(k).push(p)
   if(!sim.player||!paving(p))this.collide(p)
  }
  if(sim.player)this.road(sim.player.translation())
 }
 // Keep the coarse road plane everywhere. Instantiate individual sidewalk
 // colliders only in visited cells; remote strikes still query the full grid.
 road(pt){
  const current=key(pt.x,pt.z)
  if(current===this.lastCell)return
  this.lastCell=current
  for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
   const k=current+i*4096+j
   if(this.paved.has(k))continue
   this.paved.add(k)
   const cell=this.cells.get(k)
   if(cell)for(const p of cell)if(paving(p)&&!p.rb&&!this.broken.has(p.id))this.collide(p)
  }
 }
 owns(c){return this.byHandle.has(handle(c))}
 collide(p){
  const {kind:k,w,h,d,rb}=p
  const shape=desc=>{
   const c=this.world.createCollider(desc,rb)
   this.byHandle.set(c.handle,p);p.colliders.push(c)
  }
  p.colliders=[]
  let desc
  if(rb&&paving(p)){
   // Convex approximation to each irregular half of a flagstone.
   const vertices=[],a=p.turn+(k==='tile'?0:Math.PI),s=Math.sin(a),c=Math.cos(a)
   for(const [x,z] of [[-1,1],[-1,-1],[-.36,-1],[.36,1]])for(const y of [-.055,.055])
    vertices.push(.96*(x*c+z*s),y,.96*(z*c-x*s))
   desc=R.ColliderDesc.convexHull(new Float32Array(vertices))
  }else if(rb&&k==='limb'&&p.parent>=0){
   // A freshly detached limb has a woody spine. Its disappearing leaf volume
   // must never hold the branch or other rubble suspended above the ground.
   const source=this.parts[p.id%this.parts.length],stem=this.parts[p.parent]
   const axis=v(source).sub(stem);axis.y-=stem.h*.5
   const half=Math.max(.14,axis.length()*.5)
   desc=R.ColliderDesc.capsule(half-.09,Math.max(.06,stem.w*.19))
    .setTranslation(-axis.x*.5,-axis.y*.5,-axis.z*.5)
    .setRotation(new Quaternion().setFromUnitVectors(new V(0,1,0),axis.normalize()))
  }else if(foliage(p)){
   desc=R.ColliderDesc.ball(Math.min(w,d,h)*(rb?.285:.46))
  }else if(k==='trunk'||k==='pole'||k==='lamp'||k==='hydrant'){
   desc=R.ColliderDesc.cylinder(h*.49,w*.495)
  }else desc=R.ColliderDesc.cuboid(w*.499,h*.5,d*.499)
  const groups=rb?(foliage(p)||paving(p)?0x0004fff9:0x0004ffff):(foliage(p)?0x0001fffd:0x0001ffff)
  desc.setFriction(.72).setCollisionGroups(groups).setMass(mass[k]||8)
  // Leaves can be targeted by rays but must not support a fallen roof.
  if(!rb&&foliage(p))desc.setSensor(true)
  if(!rb)desc.setTranslation(p.x,p.y,p.z)
  shape(desc)
  if(k==='lamp'||k==='pole'){
   const lamp=k==='lamp'
   const x=rb?0:p.x,y=(rb?0:p.y)+p.h/2+(lamp?.54:-.37),z=(rb?0:p.z)+(lamp?p.arm*1.48:0)
   shape(R.ColliderDesc.cuboid(lamp?.18:1.11,.12,lamp?1.17:.088).setTranslation(x,y,z).setMass(4).setCollisionGroups(groups))
  }
 }
 release(p,dir,force,up=0){
  if(p.rb||this.broken.has(p.id))return
  for(const c of p.colliders){
   this.byHandle.delete(c.handle);this.world.removeCollider(c,true)
  }
  const lift=paving(p)?.11:0
  const rb=p.rb=this.world.createRigidBody(R.RigidBodyDesc.dynamic()
   .setTranslation(p.x,p.y+lift,p.z).setLinearDamping(foliage(p)?.6:.12).setAngularDamping(.34))
  this.collide(p);this.loose.set(p.id,p)
  const phase=p.id*2.39996323,spin=Math.sin(phase),factor=foliage(p)?1.23:paving(p)?.63:1
  const velocity=v(dir).multiplyScalar(force*factor)
  velocity.x+=spin*.57;velocity.z+=Math.cos(phase)*.57
  velocity.y=Math.max(.65,velocity.y+up)
  if(p.kind==='limb'&&p.parent>=0){
   const t=this.parts[p.parent],source=this.parts[p.id%this.parts.length]
   velocity.x+=(source.x-t.x)*1.7;velocity.z+=(source.z-t.z)*1.7
  }
  rb.setLinvel(velocity,true)
  rb.setAngvel({x:velocity.z*.26+spin,y:Math.cos(phase)*1.65,z:-velocity.x*.26+spin*.63},true)
  if(p.id<this.parts.length&&(p.kind==='hydrant'||p.kind==='pole')){
   this.sim.hazards?.act(p.kind==='hydrant'?'water':'blackout',new V(p.x,.12,p.z),null,{direct:true})
  }
  for(const child of p.children)this.release(child,dir,force*(paving(p)?.79:.82),up+.4)
  this.trim()
  return rb
 }
 trim(){
  if(this.loose.size<=limit)return
  for(const p of this.loose.values()){
   if(p.rb.rigged||p.rb===this.sim.held?.rb)continue
   this.remove(p);if(this.loose.size<=limit)return
  }
 }
 remove(p){
  for(const c of p.colliders)this.byHandle.delete(c.handle)
  this.world.removeRigidBody(p.rb);this.loose.delete(p.id)
  if(p.id<this.parts.length)this.broken.add(p.id)
  p.rb=null
 }
 hit(c,pt,dir,power=1){
  const p=this.byHandle.get(handle(c))
  if(!p)return false
  const wood=foliage(p)||p.kind==='trunk'||p.kind==='pole'
  this.sim.events?.push(['propHit',v(pt).toArray(),wood?'wood':paving(p)?'concrete':'metal',
   foliage(p)?0x67893a:wood?0xb6804a:paving(p)?0xc7b89f:0x798693])
  const force=Math.min(19,Math.max(.5,power)*5.2)
  if(p.rb)p.rb.setLinvel(v(dir).multiplyScalar(force).add(new V(0,3,0)),true)
  else this.release(p,dir,force,paving(p)?5.2:2.1)
  return true
 }
 pick(c){
  const p=this.byHandle.get(handle(c))
  return p?(p.rb||this.release(p,new V(0,1,0),1.2)):null
 }
 duplicate(c,dir){
  const p=this.byHandle.get(handle(c))
  if(!p||paving(p))return false
  const pos=p.rb?p.rb.translation():p
  const id=p.id%this.parts.length+(++this.duplicates)*this.parts.length
  const clone={...p,id,x:pos.x,y:pos.y+1.75,z:pos.z,children:[],colliders:[],rb:null,age:0}
  this.release(clone,dir,3,2.5)
  return true
 }
 nearby(pt,r,fn){
  const s=r+3
  for(let i=Math.floor((pt.x-s)/12);i<=Math.floor((pt.x+s)/12);i++)
   for(let j=Math.floor((pt.z-s)/12);j<=Math.floor((pt.z+s)/12);j++){
    const cell=this.cells.get(i*4096+j)
    if(cell)for(const p of cell)if(!p.rb&&!this.broken.has(p.id))fn(p)
   }
 }
 blast(pt,radius,energy=156,force=14){
  if(!(radius>0))return
  for(const p of this.loose.values()){
   const delta=v(p.rb.translation()).sub(pt),d=delta.length()
   if(d>=radius)continue
   delta.y+=.85
   p.rb.setLinvel(delta.normalize().multiplyScalar(force*(1-d/radius)),true)
  }
  this.nearby(pt,radius,p=>{
   const d=Math.hypot(Math.max(0,Math.abs(p.x-pt.x)-p.w*.5),Math.max(0,Math.abs(p.y-pt.y)-p.h*.5),Math.max(0,Math.abs(p.z-pt.z)-p.d*.5))
   if(d>=radius)return
   const falloff=1-d/radius
   p.hp-=energy*falloff
   if(p.hp<=0){
    const delta=v(p).sub(pt)
    delta.y+=.84
    this.release(p,delta.normalize(),force*falloff,force*falloff*(paving(p)?.58:.28))
   }
  })
 }
 wind(pt,radius,strength){
  if(!(strength>0&&radius>0))return
  this.nearby(pt,radius,p=>{
   if(paving(p))return
   const dx=p.x-pt.x,dz=p.z-pt.z,r=Math.hypot(dx,dz)
   if(r>radius)return
   const pull=strength*(1-r/radius)
   p.hp-=pull*(foliage(p)?.42:.8)
   if(p.hp<=0)this.release(p,new V(-dz,0,dx).normalize(),5,4)
  })
  for(const {rb} of this.loose.values()){
   const t=rb.translation(),dx=t.x-pt.x,dz=t.z-pt.z,r=Math.hypot(dx,dz)||.1
   if(r>radius||t.y>15)continue
   const vel=rb.linvel(),s=strength*(1-r/radius)*(1-Math.max(0,t.y)/15)/60
   vel.x+=s*((-dz*42-dx*45)/r-vel.x*1.4)
   vel.z+=s*((dx*42-dz*45)/r-vel.z*1.4)
   vel.y+=s*(36-.6*vel.y)
   rb.setLinvel(vel,true)
  }
 }
 step(){
  if(this.sim.player&&this.clock++%6===0)this.road(this.sim.player.translation())
  let impacts=0
  for(const p of this.loose.values()){
   const {rb}=p
   if(rb.rigged||this.sim.held?.rb===rb)continue
   if(++p.age>(foliage(p)?510:1800)){this.remove(p);continue}
   if(rb.isSleeping()||foliage(p))continue
   const u=rb.linvel(),speed=Math.hypot(u.x,u.y,u.z)
   if(p.speed>6&&p.age>4&&p.speed>speed+1.25&&impacts<2&&p.age>(p.last||0)+6){
    let impact
    for(const c of p.colliders){
     this.world.contactPairsWith(c,other=>{
      if(!impact&&this.sim.byHandle?.has(other.handle))impact=v(c.translation()).lerp(other.translation(),.48)
     })
    }
    if(impact){
     impacts++;p.last=p.age
     this.sim.radial(impact,1.44,Math.min(104,p.speed*7.5),Math.min(6.4,p.speed*.52),false)
    }
   }
   p.speed=speed
  }
 }
 snapshot(){
  const poses=new Float32Array(this.loose.size*9)
  let i=0
  for(const p of this.loose.values()){
   const t=p.rb.translation(),q=p.rb.rotation()
   poses[i++]=p.id;poses[i++]=t.x;poses[i++]=t.y;poses[i++]=t.z
   poses[i++]=q.x;poses[i++]=q.y;poses[i++]=q.z;poses[i++]=q.w;poses[i++]=p.age
  }
  const dark=[]
  for(const p of this.lamps)if(p.rb||this.sim.hazards?.power?.has(p.lot))dark.push(p.id)
  return {poses,gone:Uint16Array.from(this.broken),dark:Uint16Array.from(dark)}
 }
}
