import R from './rapier.mjs'
import {Vector3,Quaternion} from './three.core.js'

const V=p=>new Vector3().copy(p), Q=b=>new Quaternion().copy(b.rotation())
const local=(body,p)=>V(p).sub(body.translation()).applyQuaternion(Q(body).invert())
const world=(body,p)=>V(p).applyQuaternion(Q(body)).add(body.translation())
const kinds=new Set(['weld','rope','hinge'])
const faceIndices=[[0,4,6,2],[1,3,7,5],[0,1,5,4],[2,6,7,3],[0,2,3,1],[4,5,7,6]]
function boxFaces({w,h,d}){
 return faceIndices.map(ids=>({cut:false,xyz:ids.flatMap(i=>[(i&1?.5:-.5)*w,(i&2?.5:-.5)*h,(i&4?.5:-.5)*d])}))
}

// Keep player-built constraints in Rapier, separate from the immutable building
// graph. Fixed scenery shares one world anchor. A broken support drops its joint.
export class Rig {
 constructor(sim){
  this.sim=sim
  this.links=[]
  this.locked=new Map()
  this.motors=new Map()
  this.pinned=new Set()
  this.pending=null
  this.ground=null
 }
 note(message){this.sim.events.push(['note',message])}
 fixed(){
  return this.ground??=this.sim.world.createRigidBody(R.RigidBodyDesc.fixed())
 }
 live(a){
  if(a.body!==this.ground)return a.body.isValid()
  const id=a.id,s=this.sim
  return id==null || (id<s.base?!s.graph.gone[id]&&!s.removed.has(id):s.n[id]?.anchored)
 }
 // Extract exactly the picked member. The original lot then bears its new
 // loads and may fail. A loose compound remains a single interactive body.
 pick(hit,detach){
  const s=this.sim,{id,point,collider}=hit
  let g=s.owners[id],body=g?.rb
  if(id==null&&collider){
   body=s.fleet?.pick?.(collider)||s.scenery?.pick?.(collider)
   if(!body&&collider?.parent()?.isDynamic())body=collider.parent()
  }else if(id!=null&&!body&&detach){
   const p=s.n[id]
   if(p.mat==='brick'&&id<s.base)g=s.masonry.strike(p,point,{p:point,force:.1},'pick')
   else if(p.anchored)g=s.pluck(p)
   else if(id<s.base&&!s.graph.gone[id]&&p.role!=='foundation'){
    s.graph.isolate(id);s.graph.gone[id]=1;s.destroyed++
    s.changes.push(['gone',[id]])
    g=s.create([id]);s.settle(p.lot)
   }
   body=g?.rb
  }
  body=body||this.fixed()
  return {id,body,g,at:local(body,point)}
 }
 act(cmd,eye,dir,args={}){
  if(this.pending?.cmd!==cmd)this.pending=null
  if(cmd==='cancel')return
  const s=this.sim,hit=s.cast(eye,dir,36,args?.xray)
  if(!hit)return this.note('Aim at a solid surface')
  hit.collider??=s.colliders[hit.id]
  if(cmd==='duplicate')return this.duplicate(hit,dir)
  const pair=kinds.has(cmd)
  if(!pair&&cmd!=='freeze'&&cmd!=='thruster')return
  // Ground-first picks work as well as object-first picks.
  let a=this.pending
  if(a&&!this.live(a)){
   this.pending=null;return this.note('First anchor was lost')
  }
  if(a?.id!=null&&a.id===hit.id)return this.note('Pick a different piece')
  // Defer detaching static architecture until both ends are chosen. Cancelling
  // a half-finished connection must not pull a wall down.
  if(pair&&!a&&hit.id!=null&&!s.owners[hit.id]){
   this.pending={...this.pick(hit,false),cmd,deferred:true,xray:args?.xray}
   return this.note('First anchor set · Pick the other end')
  }
  if(a?.deferred&&!s.owners[hit.id]&&!hit.collider?.parent()&&s.n[a.id].role!=='foundation'){
   a=this.pick({id:a.id,point:world(a.body,a.at)},true)
  }
  const b=this.pick(hit,!a||a.body===this.ground)
  if(!pair){
   if(b.body===this.ground)return this.note('Aim at a loose object or building part')
   if(cmd==='freeze')this.freeze(b)
   else this.thruster(b,dir)
   return
  }
  if(!a){
   this.pending={...b,cmd,xray:args?.xray}
   this.note('First anchor set · Pick the other end')
   return
  }
  if(a.body===b.body)return this.note('Pick another object')
  this.pending=null
  if(!this.live(a))return this.note('First anchor was lost')
  this.connect(cmd,a,b,dir)
 }
 connect(cmd,a,b,dir){
  const A=a.body,B=b.body,s=this.sim
  const same=(x,y)=>x.body===y.body&&(x.body!==this.ground||x.id===y.id)
  const old=this.links.findIndex(j=>j.cmd===cmd&&((same(j.a,a)&&same(j.b,b))||(same(j.a,b)&&same(j.b,a))))
  if(old>=0){this.remove(old);return this.note('Connection removed')}
  if(this.links.length>=64)return this.note('64 links · Repeat a pair to unlink')
  const p=world(A,a.at),q=world(B,b.at),length=Math.max(.08,p.distanceTo(q))
  const invA=Q(A).invert(),invB=Q(B).invert()
  // Weld frames coincide at the second hit, preserving spacing and relative
  // orientation. A hinge rotates about that same pivot, along the view axis.
  const frame=local(A,q),axis=V(dir).normalize()
  const desc=cmd==='rope'?R.JointData.rope(length,a.at,b.at):
   cmd==='hinge'?R.JointData.revoluteWithAxes(frame,b.at,V(axis).applyQuaternion(invA),V(axis).applyQuaternion(invB)):
   R.JointData.fixed(frame,invA,b.at,invB)
  const joint=s.world.createImpulseJoint(desc,A,B,true)
  if(cmd!=='rope')joint.setContactsEnabled(false)
  this.links.push({cmd,a,b,joint,length,axis:axis.applyQuaternion(invB)})
  this.mark(a);this.mark(b)
  this.note({weld:'Welded',rope:'Rope attached',hinge:'Hinge attached'}[cmd])
 }
 remove(i){
  const [l]=this.links.splice(i,1)
  if(l.joint.isValid())this.sim.world.removeImpulseJoint(l.joint,true)
 }
 thaw(b){
  this.locked.delete(b.body)
  if(b.g)this.sim.wake(b.g)
  else b.body.setBodyType(R.RigidBodyType.Dynamic,true)
  b.body.wakeUp()
 }
 freeze(b){
  const {body,g}=b
  if(body.isFixed()){this.thaw(b);this.note('Thawed');return}
  if(this.locked.size>=64)return this.note('64 frozen objects · Thaw one first')
  if(this.sim.held?.rb===body)this.sim.held=null
  body.setLinvel({x:0,y:0,z:0},true);body.setAngvel({x:0,y:0,z:0},true)
  body.setBodyType(R.RigidBodyType.Fixed,false)
  if(g){g.frozen=true;g.sleep=false}
  this.mark(b);this.locked.set(body,b);this.note('Frozen · Click again to thaw')
 }
 thruster(b,dir){
  const {body}=b
  if(this.motors.delete(body)){this.note('Thruster detached');return}
  if(this.motors.size>=24)return this.note('24 thrusters · Detach one first')
  if(body.isFixed())this.thaw(b)
  b.axis=V(dir).normalize().applyQuaternion(Q(body).invert())
  this.mark(b);this.motors.set(body,b);this.note('Thruster on · Click again to detach')
 }
 duplicate(hit,dir){
  const s=this.sim,{id,collider}=hit
  if(id==null){
   const ok=s.fleet?.duplicate?.(collider,dir)||s.scenery?.duplicate?.(collider,dir)
   return this.note(ok?'Duplicated':'Aim at an object or building part')
  }
  if(s.n[id].mat==='brick'){
   const ok=s.masonry.copy(s.n[id],hit.point,dir)
   return this.note(ok?'Brick duplicated':'Release a frozen brick first')
  }
  const group=s.owners[id],src=group?.ids||[id]
  if(src.length>96||s.bodies.size>1100)return this.note('Too many parts · Pick a smaller piece')
  const q=group?Q(group.rb):new Quaternion(),center=group?V(group.rb.translation()):V(s.n[id])
  const ids=[],copies=[]
  let extent=0
  for(const i of src){
   const p=s.n[i],at=group?V(p).sub(group.center).applyQuaternion(q):new Vector3()
   const r=q.clone().multiply(p.r),half=[p.w,p.h,p.d]
   let height=0
   for(let k=0;k<3;k++)height+=Math.abs(new Vector3().setComponent(k,half[k]/2).applyQuaternion(r).y)
   extent=Math.max(extent,Math.abs(at.y)+height)
   copies.push({p,at,r})
  }
  center.y+=extent*2+.2
  for(const {p,at,r} of copies){
   at.add(center)
   const copy={...p,id:s.n.length,x:at.x,y:at.y,z:at.z,r,anchored:false,
    volume:p.volume||p.w*p.h*p.d,compoundCopy:src.length>1,
    originalSize:p.originalSize||[p.w,p.h,p.d],scars:p.scars||s.damage.hits.get(p.id)?.slice()}
   ids.push(copy.id);s.n.push(copy)
   const {hull,...visual}=copy
   // Supply explicit faces to the renderer while preserving the original
   // box or convex hull representation and density in the simulation.
   s.changes.push(['extra',{...visual,faces:p.faces||boxFaces(p),r:{x:r.x,y:r.y,z:r.z,w:r.w}}])
  }
  s.create(ids)
  this.note(ids.length>1?'Assembly duplicated':'Duplicated')
 }
 mark(b){
  if(b.body===this.ground)return
  this.pinned.add(b.body)
  b.body.rigged=true
 }
 inBounds(b){
  if(!this.live(b))return false
  if(b.body===this.ground)return true
  const p=b.body.translation()
  return Math.abs(p.x)<154&&p.z> -156&&p.z<132&&p.y> -4&&p.y<110
 }
 step(){
  for(const body of this.pinned)body.rigged=false
  this.pinned.clear()
  if(this.pending&&!this.inBounds(this.pending))this.pending=null
  if(this.pending)this.mark(this.pending)
  for(let i=this.links.length-1;i>=0;i--){
   const {a,b,joint}=this.links[i]
   if(!this.inBounds(a)||!this.inBounds(b)||!joint.isValid())this.remove(i)
   else {this.mark(a);this.mark(b)}
  }
  for(const [body,b] of this.locked){
   if(!body.isValid()||!body.isFixed())this.locked.delete(body)
   else if(!this.inBounds(b)||body===this.sim.held?.rb)this.thaw(b)
   else this.mark(b)
  }
  for(const [body,m] of this.motors){
   if(!this.inBounds(m)){this.motors.delete(body);continue}
   this.mark(m)
   if(!body.isDynamic())continue
   const axis=V(m.axis).applyQuaternion(Q(body)),speed=V(body.linvel()).dot(axis)
   const thrust=Math.min(38,Math.max(0,(33-speed)*3))*body.mass()*this.sim.world.timestep
   body.applyImpulseAtPoint(axis.multiplyScalar(thrust),world(body,m.at),true)
   const spin=V(body.angvel())
   if(spin.lengthSq()>196)body.setAngvel(spin.setLength(14),true)
  }
 }
 snapshot(){
  if(!this.pending&&!this.links.length&&!this.motors.size&&!this.locked.size)return null
  const out=[],point=b=>world(b.body,b.at).toArray()
  if(this.pending&&this.live(this.pending)){
   const s=this.sim,eye=V(s.player.translation());eye.y+=.795
   const dir=new Vector3(...s.input.dir),hit=s.cast(eye,dir,36,this.pending.xray)
   out.push(['pick',point(this.pending),(hit?.point||eye.addScaledVector(dir,6)).toArray()])
  }
  for(const l of this.links)if(this.live(l.a)&&this.live(l.b)){
   out.push([l.cmd,point(l.a),point(l.b),l.cmd==='rope'?l.length:V(l.axis).applyQuaternion(Q(l.b.body)).toArray()])
  }
  for(const b of this.locked.values())if(this.live(b))out.push(['ice',point(b)])
  for(const m of this.motors.values())if(this.live(m))out.push(['jet',point(m),V(m.axis).applyQuaternion(Q(m.body)).negate().toArray(),m.body.isDynamic()])
  return out
 }
}
