import {Euler,Quaternion,Vector3} from './three.core.js'
import {isPanel} from './simulation.js?v=55'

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
 }
 snapshot(){return {straining:this.s.strain.size,failures:this.failures,impacts:this.impacts}}
 assess(h,kick){
  const s=this.s,g=s.graph,load=g.loads(h)
  for(const id of g.gravity[h]){
   if(g.gone[id])continue
   const p=s.n[id],seats=g.seats[id],bearings=g.engaged[id]
   const intact=clamp(g.hp[id]/g.capacity[id],0,1)
   const loadRatio=load[id]/Math.max(.02,s.rest[id])
   const column=p.h>Math.max(p.w,p.d)
   // Compression rises on the remaining columns. A beam that has lost
   // one end also has to resist bending, even at its original dead load.
   const reserve=column?1.70:1.91
   let demand=loadRatio/(reserve*(.49+.51*intact))
   if(seats>bearings){
    const span=column?p.h:Math.max(p.w,p.d)
    const carried=Math.max(0,load[id]-g.weight[id])
    const loaded=carried/(carried+Math.max(.16,g.weight[id]))
    const bend=(1-bearings/seats)*(.75+span*.19+loaded*1.13)/(.53+.47*intact)
    demand=Math.max(demand,bearings?bend:1.66+loaded)
   }
   // Detours through a neighbouring frame cannot support a long overhang
   // indefinitely. Localize this to the bay that lost a seat.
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
  return {id,ids,dx,dz,column,extent,tilt,start:s.tick,end:s.tick+duration,progress:0}
 }
 bend(f,t){
  const s=this.s,p=s.n[f.id]
  const amount=.38*t+.62*t*t*t
  const angle=f.tilt*amount
  const rx=angle*f.dz,rz=-angle*f.dx
  const q=dq.setFromEuler(angles.set(rx,0,rz))
  const lean=f.column?Math.sin(angle)*f.extent*.45:0
  const drop=f.column?amount*.09:Math.sin(angle)*f.extent*.45
  for(const id of f.ids){
   if(s.graph.gone[id]||s.removed.has(id))continue
   const n=s.n[id]
   const offset=at.copy(n).sub(p).applyQuaternion(q).add(p).sub(n)
   const pose=[offset.x+lean*f.dx,offset.y-drop,offset.z+lean*f.dz,rx,rz]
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
  if(!(id>=0&&id<s.base&&mass>1&&force>3000)||s.graph.gone[id]||this.lockout[id]>s.tick)return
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
 step(){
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
   if(cuts>0&&Math.max(p.w,p.h,p.d)>.9){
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
