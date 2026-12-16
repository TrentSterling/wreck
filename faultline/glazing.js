import {Vector3,Quaternion} from './three.core.js'
import {splitPane,crackEdges} from './pane.js?v=60'

const position=p=>new Vector3().copy(p)
function limits(s){
 const b=s.glazing??={start:s.tick,panes:0,bodies:0,bursts:0,falling:new Set()}
 if(s.tick-b.start>=6){b.start=s.tick;b.panes=b.bodies=b.bursts=0}
 return b
}

// Only the heaviest blades are physical. Thin shards use the renderer's
// gravity and bounce path, with their actual hull silhouette and orientation.
function drop(s,p,kick,inherit,normal){
 const b=limits(s),center=position(p),q=inherit?.q||new Quaternion(),at=center.clone()
 if(inherit)at.sub(inherit.center).applyQuaternion(q).add(inherit.pos)
 const away=at.clone().sub(kick.p)
 const blast=kick.force>6,energy=blast?Math.max(.9,kick.force*(1-away.length()/5.2)):1.5
 const v=inherit?inherit.v.clone():new Vector3()
 // Thin teeth leave the frame first. Large blades carry more inertia
 // and tumble around the line where the radial crack bent the pane.
 const mobility=Math.max(.62,Math.min(1.54,Math.pow(.005/Math.max(1e-6,p.volume),.19)))
 const speed=energy*(.36+s.random()*.44)*mobility
 v.addScaledVector(away.normalize(),speed)
 v.addScaledVector(normal,speed*(.32+s.random()*.72)*(normal.dot(away)<0?-1:1))
 v.y+=blast?energy*.16:-.44-s.random()*.74
 v.clampLength(0,23)
 const spin=new Vector3(s.random()-.5,s.random()-.5,s.random()-.5)
 spin.addScaledVector(away.cross(normal),1.2).setLength((2.7+s.random()*7+energy*.22)*mobility)
 if(!kick.cosmetic&&p.volume>.035&&b.bodies<5&&s.hot<285){
  const g=s.create([p.id],null,inherit)
  g.rb.setLinvel(v,true);g.rb.setAngvel(spin,true)
  b.bodies++
 }else{
  s.changes.push(['drift',[p.id],center.toArray(),at.toArray(),q.toArray(),v.toArray(),spin.toArray()])
  s.trails++
  s.n[p.id]={id:p.id,lot:p.lot}
 }
}

function faceNormal(p,inherit){
 const d=[p.w,p.h,p.d],k=d.indexOf(Math.min(...d))
 const normal=new Vector3().setComponent(k,1).applyQuaternion(p.r)
 return inherit?normal.applyQuaternion(inherit.q):normal
}

// Stagger the last few teeth by a fraction of a second. They are purely
// visual while suspended, so the departed frame never blocks players.
function spill(s,p,kick,inherit,normal){
 const pending=limits(s).falling
 if(!inherit&&pending.size<70&&s.random()<(kick.force>6?.19:.57)){
  pending.add({tick:s.tick+2+Math.floor(s.random()*(kick.force>6?5:17)),p,kick,normal})
 }else drop(s,p,kick,inherit,normal)
}
export function stepGlazing(s){
 const pending=s.glazing.falling
 for(const item of pending){
  if(s.tick<item.tick)continue
  pending.delete(item)
  drop(s,item.p,{...item.kick,cosmetic:true},null,item.normal)
 }
}

export function releaseGlazing(s,id,kick){
 const rim=s.rims.get(id),p=s.n[id]
 s.rims.delete(id)
 const ids=[...rim]
 s.changes.push(['gone',ids])
 const center=position(p),inherit=s.collapse?.handoff([id],center),normal=faceNormal(p,inherit)
 kick??={p:center,force:1.4}
 for(const i of ids){
  const piece=s.n[i]
  s.removeStatic(i)
  piece.anchored=false
  spill(s,piece,kick,inherit,normal)
 }
 return true
}

export function fracturePane(s,p,point,kick,mode,anchor=false,inherit=null){
 const rest=point.clone()
 if(inherit)rest.sub(inherit.pos).applyQuaternion(inherit.q.clone().invert()).add(inherit.center)
 const local=rest.sub(p).applyQuaternion(p.r.clone().invert())
 const parts=splitPane(p,local,anchor,Math.imul(p.id+11,393241)+s.fractures)
 if(!parts.length)return false
 s.fractures++
 s.hide(p.id)
 if(s.frayCount++<28)s.emit('fray',point,p,anchor?.74:.6)
 const rim=new Set()
 if(!anchor&&!inherit)inherit=s.collapse?.handoff([p.id],position(p))
 const normal=faceNormal(p,inherit)
 kick??={p:point,force:1.4}
 for(const part of parts){
  const {offset,w,h,d,faces,hull,volume,rim:stable}=part
  const c=offset.clone().applyQuaternion(p.r).add(p)
  const piece={id:s.n.length,role:p.role,core:p.core,lot:p.lot,mat:p.mat,color:p.color,r:p.r,
   x:c.x,y:c.y,z:c.z,w,h,d,faces,hull,volume,generation:1,parent:p.id,anchored:stable,
   originalSize:[p.w,p.h,p.d],uvOffset:offset.toArray()}
  s.n.push(piece)
  const {hull:omitted,...visual}=piece
  if(stable)visual.faces=crackEdges(faces)
  visual.r={x:p.r.x,y:p.r.y,z:p.r.z,w:p.r.w}
  s.changes.push(['extra',visual])
  if(stable){rim.add(piece.id);s.collider(piece)}
  else if(anchor)drop(s,piece,kick,inherit,normal)
  else spill(s,piece,kick,inherit,normal)
 }
 if(rim.size)s.rims.set(p.id,rim)
 return true
}

export function shedGlazing(s,id,kick){
 const p=s.n[id]
 if(!p||p.mat!=='glass'||p.faces||Math.max(p.w,p.h,p.d)<.72)return false
 if(s.removed.has(id))return true
 s.graph.isolate(id)
 const budget=limits(s),center=position(p)
 const range=center.distanceToSquared(s.player.translation())
 const detailed=range<42*42&&budget.panes<(s.hot>320?2:5)
 const spark=range<74*74&&budget.bursts++<18
 let cut=false
 if(detailed){
  budget.panes++
  // A distant failure can originate several storeys below the window.
  // For direct hits preserve the actual impact position in pane space.
  const dim=[p.w,p.h,p.d]
  const impact=(kick?.p?position(kick.p).sub(p):new Vector3()).applyQuaternion(p.r.clone().invert())
  for(let axis=0;axis<3;axis++){
   const extent=dim[axis],d=impact.getComponent(axis)
   if(!kick?.p||Math.abs(d)>.48*extent){
    const jitter=(((id*31+axis*89)%137)/137-.5)*extent*.34
    impact.setComponent(axis,Math.sign(d)*extent*.22+jitter)
   }
  }
  impact.applyQuaternion(p.r).add(p)
  const k=kick?.force>6?kick:{p:impact,force:1.76}
  cut=s.chop(p,impact,k,'blast')
 }
 if(!cut){
  // Overflow still falls. One short message replaces four sets of
  // polygon buffers and adds zero physics bodies or per-frame packets.
  const first=s.n.length
  for(let j=0;j<4;j++)s.n.push({id:first+j,lot:p.lot})
  s.hide(id)
  s.changes.push(['paneFall',id,first,kick?.p?position(kick.p).toArray():center.toArray(),kick?.force||1.6])
  s.trails+=4
 }
 if(spark)s.emit(cut?'impact':'hit',center,p,cut?.78:.82)
 return true
}
