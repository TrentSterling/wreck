import {Euler,Quaternion,Vector3} from './three.core.js'
import {isPanel} from './simulation.js?v=61'
import R from './rapier.mjs'

const point=p=>new Vector3(p.x,p.y,p.z)
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const dq=new Quaternion(),rotation=new Quaternion(),at=new Vector3(),angles=new Euler()

// A lot stays dormant until its bonds or health change. Structural load is
// evaluated on topology changes, while only visibly yielding members are
// integrated per tick. This model uses game-scale thresholds, not FEM.
export class Collapse{
 constructor(sim){
  this.s=sim
  this.bending=new Map()
  this.poses=new Map()
  this.contacts=new Map()
  this.lockout=new Uint32Array(sim.base)
  this.creaks=new Int32Array(sim.plan.lots.length).fill(-90)
  this.failures=0;this.impacts=0
  this.nextPuncture=0
  this.spans=new Map()
 }
 snapshot(){return {straining:this.s.strain.size,failures:this.failures,impacts:this.impacts}}
 assess(h,kick){
  const s=this.s,g=s.graph,load=g.loads(h)
  for(const id of g.gravity[h]){
   if(g.gone[id])continue
   const p=s.n[id],seats=g.seats[id],bearings=g.engaged[id]
   // On wide reinforced decks the two outboard columns share the
   // cantilever load. Either column plus the rear seat can hold it.
   if(p.span&&bearings>=2)continue
   const intact=clamp(g.hp[id]/g.capacity[id],0,1)
   const loadRatio=load[id]/Math.max(.02,s.rest[id])
   const column=p.h>Math.max(p.w,p.d)
   // Compression rises on the remaining columns. A beam that has lost
   // one end also has to resist bending, even at its original dead load.
   const reserve=p.tier?3.35:p.reinforced?2.3:column?1.70:1.91
   let demand=loadRatio/(reserve*(.49+.51*intact))
   if(seats>bearings){
    const span=column?p.h:Math.max(p.w,p.d)
    const carried=Math.max(0,load[id]-g.weight[id])
    const loaded=carried/(carried+Math.max(.16,g.weight[id]))
    const bend=(1-bearings/seats)*(.75+span*.19+loaded*1.13)/(.53+.47*intact)
    demand=Math.max(demand,bearings?bend:1.66+loaded)
   }
   // A single inner column cannot hold an entire projecting roof bay.
   if(p.role==='roof'&&seats===2&&this.pivot(id)!==undefined)demand=Math.max(1.24,demand)
   if(!bearings&&g.dist[id]-g.initial[id]>2)demand=Math.max(demand,1.28)
   const f=this.bending.get(id)
   if(demand<1){
    // Once a fold is visible it's plastic. Early stress can be relieved
    // when the weight above is subsequently removed.
    if(f&&f.progress<.24&&demand<.85)this.finish(f)
    continue
   }
   const duration=Math.round(clamp(55/(demand**1.54),13,55)+(id*17%9))
   if(f){
    f.end=Math.min(f.end,s.tick+duration)
    s.strain.set(id,f.end)
    continue
   }
   const event=this.yield(id,kick,column,duration)
   this.bending.set(id,event)
   s.strain.set(id,event.end)
   s.changes.push(['strain',id])
   if(s.tick-this.creaks[h]>15){
    this.creaks[h]=s.tick
    s.emit('creak',point(p),p,clamp(demand*.56,.52,1))
   }
  }
 }
 // Long, uncut urban decks can hang from an intact inner column
 // after the facade beam goes. Check actual supports, never a map trigger.
 pivot(id){
  const s=this.s,p=s.n[id],g=s.graph
  if(g.engaged[id]!==1||s.removed.has(id)||s.rims.has(id))return
  if(!p.span&&(!(p.role==='roof'||p.role==='floor')||p.rx||p.rz||
     p.d<4.5||p.w<2.5||p.w>p.d||g.seats[id]!==2||p.mat==='wood'))return
  let seat
  g.each(id,v=>{
   if(g.gone[v]||s.removed.has(v))return
   const q=s.n[v]
   if(p.span?v===p.span.seat:q.core&&q.role==='frame'&&q.y<p.y&&q.h>1.6&&q.h<p.d*.82&&
      Math.abs(q.y+q.h*.5-p.y+p.h*.5)<.07&&Math.abs(Math.abs(q.z-p.z)-p.d*.5)<.25)seat=v
  })
  return seat
 }
 yield(id,kick,column,duration){
  const s=this.s,p=s.n[id],g=s.graph
  // Tip toward the failed seat, or away from surviving bearings.
  let dx=0,dz=0
  for(let j=g.base[id];j<g.base[id+1];j++){
   const k=g.slots[j]
   if(!g.bearing[k])continue
   const q=s.n[g.edges[k^1]],sign=g.failed[k>>1]?1:-1
   dx+=sign*(q.x-p.x);dz+=sign*(q.z-p.z)
  }
  if(dx*dx+dz*dz<.001&&kick?.p){dx=kick.p.x-p.x;dz=kick.p.z-p.z}
  if(dx*dx+dz*dz<.001){if(p.w>=p.d)dx=1;else dz=1}
  const d=Math.hypot(dx,dz)
  dx/=d;dz/=d
  const extent=column?p.h:Math.max(p.w,p.d)
  const seat=this.pivot(id)
  if(seat!==undefined){
   dx=0;dz=Math.sign(p.z-s.n[seat].z)
  }
  const tilt=clamp(.42/Math.max(1,extent),.048,.14)
  // Door leaves, shingles, fascia and glazing follow their parent through
  // the bend. Don't drag other structural bays or multiple-anchor panels.
  const ids=[id]
  for(let j=0;j<ids.length&&j<28;j++){
   const src=ids[j]
   g.each(src,v=>{
    if(!s.n[v].core&&!g.gone[v]&&g.dist[v]>g.dist[src]&&ids.length<28&&!ids.includes(v))
     ids.push(v)
   })
  }
  return {id,ids,dx,dz,column,extent,tilt,seat,start:s.tick,end:s.tick+duration,progress:0}
 }
 bend(f,t){
  const s=this.s,p=s.n[f.id]
  const amount=.38*t+.62*t*t*t
  const angle=f.tilt*amount
  const rx=angle*f.dz,rz=-angle*f.dx
  const q=dq.setFromEuler(angles.set(rx,0,rz))
  const lean=f.column?Math.sin(angle)*f.extent*.45:0
  const drop=f.column?amount*.09:Math.sin(angle)*f.extent*(f.seat!==undefined ? .5 : .45)
  for(const id of f.ids){
   if(s.graph.gone[id]||s.removed.has(id))continue
   const n=s.n[id]
   const offset=at.copy(n).sub(p).applyQuaternion(q).add(p).sub(n)
   const pose=[offset.x+lean*f.dx,offset.y-drop,offset.z+lean*f.dz,rx,rz]
   if(f.seat!==undefined){
    pose[1]+=(Math.cos(angle)-1)*p.h*.5
    pose[2]+=f.dz*((Math.cos(angle)-1)*p.d+Math.sin(angle)*p.h)*.5
   }
   this.poses.set(id,pose)
   s.changes.push(['sag',id,pose])
   const c=s.colliders[id]
   if(c){
    c.setTranslation({x:n.x+pose[0],y:n.y+pose[1],z:n.z+pose[2]})
    c.setRotation(rotation.multiplyQuaternions(q,n.r))
   }
  }
 }
 finish(f){
  const s=this.s
  this.bending.delete(f.id);s.strain.delete(f.id)
  for(const id of f.ids){
   if(!this.poses.delete(id)||s.graph.gone[id]||s.removed.has(id))continue
   const n=s.n[id],c=s.colliders[id]
   if(c){c.setTranslation(n);c.setRotation(n.r)}
   s.changes.push(['sag',id,[0,0,0,0,0]])
  }
 }
 // Continue the existing sag through the rigid-body handoff, including
 // children generated in the same tick by the fracture pass.
 handoff(ids,center){
  if(!this.poses.size)return
  for(const i of ids){
   const id=i<this.s.base?i:this.s.n[i].parent
   const pose=this.poses.get(id)
   if(!pose)continue
   const [x,y,z,rx,rz]=pose,origin=point(this.s.n[id])
   const q=new Quaternion().setFromEuler(angles.set(rx,0,rz))
   const pos=center.clone().sub(origin).applyQuaternion(q).add(origin)
   pos.x+=x;pos.y+=y;pos.z+=z
   return {center,pos,q,v:new Vector3(x*3,-.8,z*3),spin:new Vector3(rx*4,0,rz*4)}
  }
 }
 // Called while Rapier is draining contacts. Queue, don't mutate the world.
 // Reject resting loads using impulse per unit mass. Collapse multiple
 // contact points into one strike, retaining the harder blow.
 impact(id,pt,force,mass,from,to){
  const s=this.s
  if(!(id>=0&&id<s.base&&mass>1&&force>3000)||s.graph.gone[id])return
  // A trapped fragment can report a huge normal force every tick. Only
  // the first impact counts until the fragment separates and hits again.
  if(from){
   const g=s.owners[s.byHandle.get(from.handle)]
   if(g){
    const touches=g.touches??=new Map()
    const last=touches.get(id)
    if(last&&s.tick-last.at<5){
     last.at=s.tick
     if(last.start!==s.tick)return
    }else{
     if(touches.size>=12)touches.delete(touches.keys().next().value)
     touches.set(id,{start:s.tick,at:s.tick})
    }
   }
  }
  if(this.lockout[id]>s.tick)return
  const dv=force/(mass*60),p=s.n[id]
  if(dv<1.45||p.role==='foundation'||(s.removed.has(id)&&!s.masonry.walls.has(id)&&!(s.rims.has(id)&&isPanel(p))))return
  const damage=clamp((Math.min(dv,16)-.95)*Math.sqrt(mass)*.91,0,245)
  if(damage<4||damage<=(this.contacts.get(id)?.damage||0))return
  if(this.contacts.size>=36&&!this.contacts.has(id))return
  // A beam often lands on one corner metres away from its center. Read
  // the actual manifold while both colliders still exist. Mutations wait.
  if(from&&to)s.world.contactPair(from,to,m=>{
   if(!pt&&m.numSolverContacts())pt=m.solverContactPoint(0)
  })
  this.contacts.set(id,{id,pt:point(pt||from?.translation()||p),damage})
 }
 // A remaining bearing can take shear while the slab rotates. The anchor
 // belongs to an actual member. Its loss releases the joint immediately.
 // Never attach a slab that was perforated or shattered into independent cells.
 fold(id){
  const s=this.s,p=s.n[id],g=s.graph
  const seat=this.pivot(id)
  if(seat===undefined)return false
  const sign=Math.sign(p.z-s.n[seat].z)
  const at=point(p)
  at.z-=sign*p.d*.5;at.y-=p.h*.5
  g.each(id,(v,e)=>{if(s.n[v].core)g.cut(e)})
  this.spans.set(id,{id,seat,at,sign,body:null,joint:null,hit:false})
  return true
 }
 bindSpans(){
  const s=this.s
  for(const [id,f] of this.spans){
   const g=s.owners[f.cell??id]
   if(!g||s.graph.gone[f.seat]||s.removed.has(f.seat)||f.cell==null&&s.removed.has(id)){
    if(f.joint?.isValid())s.world.removeImpulseJoint(f.joint,true)
    if(f.body?.isValid())f.body.bearing=false
    this.spans.delete(id)
    continue
   }
   if(f.body===g.rb)continue
   // Rebuild the pin if a light, fascia or other child breaks away.
   // The body's local origin changes every time the compound splits.
   const axis={x:1,y:0,z:0},a=point(f.at).sub(g.center)
   const desc=R.JointData.revolute(f.at,a,axis)
   this.anchor??=s.world.createRigidBody(R.RigidBodyDesc.fixed())
   f.joint=s.world.createImpulseJoint(desc,this.anchor,g.rb,true)
   f.body=g.rb;g.rb.bearing=true
  }
 }
 // A several-ton deck can crush loose chunks under its leading edge.
 // Query actual solver contacts, then fracture outside the Rapier callback.
 crush(f,g){
  const s=this.s,hits=new Map()
  for(const id of g.ids){
   const c=s.colliders[id]
   if(!c)continue
   s.world.contactPairsWith(c,o=>{
    const i=s.byHandle.get(o.handle),chunk=s.owners[i]
    if(!chunk||chunk===g||chunk===s.held||chunk.deck||chunk.rb.mass()>g.rb.mass()*.21)return
    const n=s.n[i]
    if(!n.faces||n.generation>=3||hits.has(chunk))return
    s.world.contactPair(c,o,m=>{
     if(!m.numSolverContacts())return
     const pt=point(m.solverContactPoint(0))
     if(pt.y<f.at.y-.5&&pt.y>=o.translation().y-.03)hits.set(chunk,{i,pt})
    })
   })
  }
  let count=0
  for(const [chunk,{i,pt}] of hits){
   if(s.breakMoving(chunk,i,{p:pt,force:2.5},'impact')&&++count===4)break
  }
 }
 landings(){
  const s=this.s
  this.bindSpans()
  for(const f of this.spans.values()){
   if(f.hit||f.cell!=null)continue
   const p=s.n[f.id],g=s.owners[f.id],c=s.colliders[f.id]
   const speed=f.sign*g.rb.angvel().x
   if((f.speed||0)>.48&&speed<f.speed*.58){
    f.hit=true
    const edge=point(c.translation()).add(new Vector3(0,0,f.sign*p.d*.5).applyQuaternion(c.rotation()))
    s.emit('rumble',edge,p,.96);s.emit('fray',edge,p,1)
    // The leading edge takes the landing. Keep the chips in slab space
    // so that if the bearing breaks the damage travels with the roof.
    const side=f.sign*g.rb.angvel().z>0?1:-1
    for(const x of [-.37,.08,.41]){
     const scar=new Vector3(x*p.w*side,p.h*.5,-f.sign*.064).applyQuaternion(c.rotation()).add(edge)
     s.damage.imprint(p,scar,.88,g,x===.08?.43:.32)
    }
    this.crush(f,g)
    const lip=p.span?.nose
    if(lip!=null&&s.owners[lip]===g)s.breakMoving(g,lip,{p:edge,force:1.12},'impact')
    this.bindSpans()
   }
   f.speed=speed
  }
 }
 step(){
  if(this.spans.size)this.landings()
  if(!this.contacts.size&&!this.bending.size)return
  const s=this.s,t=s.tick,g=s.graph
  const dirty=new Map()
  let budget=s.hot>400?2:5,cuts=s.hot>250?0:1,bursts=2
  if(this.contacts.size){
   const hits=Array.from(this.contacts.values()).sort((a,b)=>b.damage-a.damage)
   this.contacts.clear()
   for(const {id,pt,damage} of hits){
    if(!budget||g.gone[id])continue
    const p=s.n[id]
    this.lockout[id]=t+12
    this.impacts++;budget--
    if(p.mat==='brick'){
     const kick={p:pt,force:Math.min(3,.6+damage*.013)}
     s.masonry.contact(p,pt,damage,kick.force)
     dirty.set(p.lot,kick)
     if(bursts-->0)s.emit('hit',pt,p,clamp(damage/90,.4,1))
     continue
    }
    // Concentrated impacts can punch through a deck without deleting all
    // of its remaining material. A heavy overload still takes out the bay.
    if(cuts>0&&t>=this.nextPuncture&&isPanel(p)&&damage>=Math.max(10,g.capacity[id]*.43)&&
       damage<g.capacity[id]*1.4&&(s.rims.get(id)?.size||0)<48){
     const kick={p:pt,force:1.42}
     const radius=clamp(.15+.024*Math.sqrt(damage),.2,.48)
     if(s.punch(p,pt,kick,'impact',radius)){
      this.nextPuncture=t+6;cuts--
      dirty.set(p.lot,kick)
      if(bursts-->0)s.emit('hit',pt,p,clamp(damage/90,.5,1))
      continue
     }
    }
    g.hp[id]-=damage
    if(g.hp[id]<=0){
     const contact=s.colliders[id]?.projectPoint(pt,false).point
     if(contact)pt.copy(contact)
     const kick={p:pt,force:.85}
     s.breakStatic(id,kick,cuts>0&&damage>30)
     if(damage>30)cuts--
     dirty.set(p.lot,kick)
     if(bursts-->0)s.emit(p.core?'rumble':'hit',pt,p,clamp(damage/90,.4,1))
    }else if(p.core){
     s.changes.push(['strain',id]);dirty.set(p.lot,{p:pt,force:.4})
     if(damage>35&&bursts-->0)s.emit('rumble',pt,p,.45)
    }
   }
  }
  let breaks=s.hot>500?2:4
  for(const [id,f] of this.bending){
   if(g.gone[id]){this.finish(f);continue}
   f.progress=Math.min(1,(t-f.start)/(f.end-f.start))
   if(t<f.end||!breaks){
    if((t-f.start)%2===1)this.bend(f,f.progress)
    continue
   }
   const p=s.n[id],pt=point(p),kick={p:pt,force:.44}
   s.ensureLot(p.lot)
   if(this.fold(id)){
    // Hand over at the current pose without a second impact impulse.
    kick.force=0
   }else if(cuts>0&&Math.max(p.w,p.h,p.d)>.9){
    s.breakStatic(id,kick,true);cuts--
   }else{
    // Under heavy load release a whole bay with its cladding instead
    // of waking a rigid body for every trim piece. The normal detach
    // pass promotes that island to an interactive compound.
    g.each(id,(j,e)=>{if(s.n[j].core)g.cut(e)})
   }
   breaks--;this.failures++
   if(bursts-->0)s.emit('rumble',pt,p,p.role==='floor'?1:.78)
   dirty.set(p.lot,kick)
  }
  for(const [h,kick] of dirty)s.settle(h,kick)
  if(dirty.size)for(const [id,f] of this.bending)if(g.gone[id])this.finish(f)
 }
}
