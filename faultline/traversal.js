import R from './rapier.mjs'
import {Vector3,Quaternion} from './three.core.js'

const mask=0x00020005,foot=.843,dt=1/60,down=new Vector3(0,-1,0),identity=new Quaternion()
const capsule=new R.Capsule(.53,.29),v=()=>new Vector3()

// All probes use the same collision layers and the same capsule as walking.
// No invisible ramps. Only test a ledge when motion stalls or the player jumps.
export class Traversal{
 constructor(s){
  this.s=s
  this.contact={}
  this.local=v();this.carried=v();this.q=new Quaternion()
  this.reset()
 }
 reset(){
  this.step=null;this.ride=null;this.floor=false
  this.grace=this.buffer=this.cooldown=0
  this.s.vert=0
 }
 clear(from,delta){
  return !this.s.world.castShape(from,identity,delta,capsule,.002,1,true,undefined,mask,this.s.cap)
 }
 ledge(t,x,z,high){
  const s=this.s,len=Math.hypot(x,z)
  if(len<.001)return
  const dir=new Vector3(x/len,0,z/len)
  const reach=high?.76:.54,limit=1.78
  const origin=v().copy(t).addScaledVector(dir,reach)
  origin.y+=limit-foot+.02
  const hit=s.world.castRayAndGetNormal(new R.Ray(origin,down),limit+.04,true,undefined,mask,s.cap)
  if(!hit||hit.normal.y<.59||hit.collider.parent()===s.held?.rb)return
  const rise=limit+.02-hit.timeOfImpact
  const normal=hit.normal
  const angle=-(normal.x*dir.x+normal.z*dir.z)/normal.y
  const edge=rise-Math.max(0,angle)*(reach-.32)
  // A slab can be propped on a broken pillar. Allow a hands-up mantle
  // on a pinned ramp while keeping the short walk-up limit elsewhere.
  const ramp=hit.collider.parent()?.bearing
  if(edge<.27||edge>(high?1.62:ramp?1.46:.86))return
  // Auto-climb substantial debris. Climbing a taller barrier requires Space.
  const node=s.n[s.byHandle.get(hit.collider.handle)]
  if(!high&&edge>.51&&!node?.core&&!node?.faces)return
  const lift=rise+.29*(1/normal.y-1)+.055
  const top=v().copy(t);top.y+=lift
  const across=dir.clone().multiplyScalar(reach)
  if(!this.clear(t,new Vector3(0,lift,0))||!this.clear(top,across))return
  const dest=top.add(across)
  if(s.world.intersectionWithShape(dest,identity,capsule,undefined,mask,s.cap))return
  this.step={dest,dir,collider:hit.collider,ticks:0,up:true}
  s.vert=0;this.buffer=this.grace=0
  this.ride=null
 }
 climb(t,x,z){
  const s=this.s,a=this.step
  if(!a.collider.isValid()||++a.ticks>25||x*a.dir.x+z*a.dir.z<-.1){
   this.step=null
   return null
  }
  // Sweep each increment too. A second collapse can interrupt either phase.
  const delta=v().copy(a.dest).sub(t)
  if(a.up&&delta.y<.006)a.up=false
  if(a.up)delta.set(0,Math.min(delta.y,.105),0)
  else delta.setY(0).clampLength(0,.095)
  if(delta.lengthSq()<.0001||!this.clear(t,delta)){
   this.step=null
   return null
  }
  if(!a.up){
   const probe=v().copy(a.dest);probe.y-=foot-.24
   const ground=s.world.castRay(new R.Ray(probe,down),.62,true,undefined,mask,s.cap)
   if(!ground){this.step=null;return null}
  }
  this.floor=false
  return delta
 }
 move(t){
  const s=this.s,c=s.controller,{move:[x,z],jump,fly,lift=0}=s.input
  s.input.jump=false
  if(fly){this.reset();return new Vector3(x*dt,lift*dt,z*dt)}
  if(this.step){
   const climb=this.climb(t,x,z)
   if(climb)return climb
  }
  this.buffer=jump?8:Math.max(0,this.buffer-1)
  this.grace=this.floor?6:Math.max(0,this.grace-1)
  const launch=this.buffer>0&&this.grace>0
  if(launch){
   this.ledge(t,x,z,true)
   if(this.step)return this.climb(t,x,z)||v()
   this.buffer=this.grace=0;s.vert=5.65
  }else s.vert=this.floor?-.45:Math.max(-18,s.vert-12*dt)
  const d=new Vector3(x*dt,s.vert*dt,z*dt)
  // Carry a point on the soles through the actual rotation of a rocking slab.
  // A fast fall or ejection breaks contact instead of towing the player.
  const b=this.ride
  if(b&&!launch&&b.isValid()&&!b.isSleeping()){
   const shift=this.carried.copy(this.local).applyQuaternion(b.rotation()).add(b.translation()).sub(t)
   shift.y+=foot
   if(shift.lengthSq()<.04&&shift.y>-.105)d.add(shift)
  }
  this.ride=null
  c.computeColliderMovement(s.cap,d,undefined,mask)
  const m=c.computedMovement()
  this.floor=c.computedGrounded()&&!launch
  // The kinematic player has effectively infinite mass. Back out of the
  // falling lip instead of propping the entire roof up on the capsule.
  // Re-sweep the escape move so walls and other debris still block it.
  if(this.floor&&c.numComputedCollisions()>1){
   for(let i=0;i<c.numComputedCollisions();i++){
    const h=c.computedCollision(i,this.contact)
    if(h.normal1.y>-.12||!h.collider?.parent()?.bearing)continue
    const n=h.normal1,length=Math.hypot(n.x,n.z)
    if(length<.25)continue
    c.computeColliderMovement(s.cap,v().set(n.x*.11/length,-.01,n.z*.11/length),undefined,mask)
    this.ride=null
    return c.computedMovement()
   }
  }
  if(s.vert>0&&m.y<d.y*.3)s.vert=0
  if(!this.floor)return m
  if(this.cooldown>0)this.cooldown--
  const speed2=x*x+z*z
  if(!this.cooldown&&speed2>.05&&m.x*x+m.z*z<speed2*dt*.42){
   this.cooldown=5
   this.ledge(t,x,z,false)
   if(this.step)return this.climb(t,x,z)||m
  }
  for(let i=0;i<c.numComputedCollisions();i++){
   const h=c.computedCollision(i,this.contact)
   if(h.normal1.y<.59)continue
   const body=h.collider?.parent()
   if(body?.isDynamic()&&body!==s.held?.rb){
    this.ride=body
    this.local.copy(t).add(m);this.local.y-=foot
    this.local.sub(body.translation()).applyQuaternion(this.q.copy(body.rotation()).invert())
   }
   break
  }
  return m
 }
}
