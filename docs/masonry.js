import R from './rapier.mjs'
import {Vector3,Quaternion} from './three.core.js'
import {courses,support,envelopes} from './courses.js'
const v=p=>new Vector3(p.x,p.y,p.z)
const identity=new Quaternion()
const distance=(u,p)=>Math.max(0,Math.abs(p.x-u.x)-u.w*.5)**2+
 Math.max(0,Math.abs(p.y-u.y)-u.h*.5)**2+Math.max(0,Math.abs(p.z-u.z)-u.d*.5)**2
const limit=96,brickBudget=1800,bondBudget=68
export class Masonry{
 constructor(sim){
  this.s=sim;this.walls=new Map();this.active=new Set()
  this.bondCredit=bondBudget;this.brickCredit=brickBudget;this.bonded=0;this.skipped=0
  this.released=0;this.bursts=0;this.reclaimTick=-1;this.time=-1;this.reserve=640
 }
 clear(m){
  const s=this.s
  for(const c of m.colliders){s.byHandle.delete(c.handle);s.world.removeCollider(c,true)}
  m.colliders.length=0
 }
 mount(m){
  const {s}=this,{a,b,c,p,L,D,alongX}=m
  if(m.colliders.length)return
  for(const r of envelopes(m)){
   const u=(r.lo+r.hi)*a*.25-L*.5,t=(r.front+r.back)*c*.5-D*.5
   const l=(r.hi-r.lo)*a*.25-.001,d=(r.back-r.front)*c*.5-.001
   const shape=R.ColliderDesc.cuboid(alongX?l:d,(r.top-r.y)*b*.5-.001,alongX?d:l)
    .setTranslation(p.x+(alongX?u:t),p.y+(r.top+r.y)*b*.5-p.h*.5,p.z+(alongX?t:u))
    .setCollisionGroups(0x0001ffff).setFriction(.86)
   const collider=s.world.createCollider(shape)
   s.byHandle.set(collider.handle,p.id);m.colliders.push(collider)
  }
 }
 resident(lot,enabled){
  for(const m of this.walls.values())if(m.p.lot===lot){if(enabled)this.mount(m);else this.clear(m)}
 }
 nearest(m,pt){
  let nearest,score=Infinity
  for(const u of m.bricks)if(m.live[u.i]){
   const d=distance(u,pt)
   if(d<score){score=d;nearest=u}
  }
  return nearest
 }
 // Keep the inexpensive parent until a real unit falls inside the hit.
 // The fracture boundary is local to the brick, independent of simulation RNG.
 strike(p,pt,kick,mode,radius=0){
  const {s}=this,id=p.id,g=s.graph
  if(g.gone[id])return
  const existing=this.walls.get(id),m=existing||courses(p),lost=[]
  if(mode==='blast'){
   const margin=Math.min(.105,radius*.32),outer=radius+margin
   for(const u of m.bricks){
    if(!m.live[u.i])continue
    const r2=(u.x-pt.x)**2+(u.y-pt.y)**2+(u.z-pt.z)**2
    if(r2>outer*outer)continue
    const hash=Math.imul((u.i+1)^Math.imul(id+1,123457),0x9e3779b9)>>>0
    const r=Math.sqrt(r2),yieldAt=radius+margin*((hash>>>16)/65536-.5)*.85
    if(r<yieldAt||m.live[u.i]>1){
     m.live[u.i]=0;lost.push(u)
    }else if(r<yieldAt+margin*.73){
     // Loosen individual mortar joints around the lip. Sign encodes which
     // face was struck so the renderer can show a slightly kicked-in edge.
     m.live[u.i]=(m.alongX?pt.z-p.z:pt.x-p.x)>0?2:3
    }
   }
   if(!lost.length)return
  }else{
   const focus=this.nearest(m,pt)
   if(!focus)return
   m.live[focus.i]=0;lost.push(focus)
  }
  if(!existing){s.hide(id);this.walls.set(id,m)}
  this.clear(m)
  const weakest=support(m,lost)
  let remaining=0,top=0
  for(const u of m.bricks)if(m.live[u.i]){remaining++;if(u.row===m.rows-1)top++}
  const fraction=remaining/m.bricks.length
  // Small piers and columns still fail when severed. A sheet of masonry
  // retains the sill below a blown-out top course, even with zero top load.
  if(!remaining||(p.core&&weakest<.19)){
   for(const u of m.bricks)if(m.live[u.i])lost.push(u)
   this.walls.delete(id);s.changes.push(['bond',id,null])
   g.isolate(id);g.gone[id]=1;g.hp[id]=0;s.destroyed++;s.changes.push(['gone',[id]])
  }else{
   if(!top)g.each(id,(j,e)=>{
    const q=s.n[j]
    if(!q.core&&q.y>=p.y+p.h*.5-.105)g.cut(e)
   })
   g.hp[id]=Math.min(g.hp[id],g.capacity[id]*(p.core?weakest:fraction))
   this.mount(m);s.changes.push(['bond',id,m.live.slice()])
  }
  const chosen=this.scatter(p,lost,kick,null,mode)
  if(mode!=='blast')s.settle(p.lot,kick)
  return chosen
 }
 // Resolve a flying object's point of contact against the remaining courses.
 contact(p,pt,damage,force){
  const m=this.walls.get(p.id)
  const u=m?this.nearest(m,pt):p
  const hit=v(pt).sub(u).clamp(v({x:-u.w/2,y:-u.h/2,z:-u.d/2}),v({x:u.w/2,y:u.h/2,z:u.d/2})).add(u)
  this.strike(p,hit,{p:hit,force},'blast',Math.min(.55,.145+damage*.0026))
 }
 // A lightweight tumbling brick earns a Rapier slot on demand. Restore its
 // orientation on the body, leaving the render and collision rest frames aligned.
 grabLoose(hit){
  const s=this.s,{pos,q,w,h,d,color,key,distance}=hit
  if(!this.reserveOne())return false
  let lot=0,best=Infinity
  for(const site of s.plan.sites||[]){
   const r=(site.x-pos[0])**2+(site.z-pos[2])**2
   if(r<best){lot=site.id;best=r}
  }
  const u={id:s.n.length,x:pos[0],y:pos[1],z:pos[2],w,h,d,lot,volume:w*h*d,role:'trim',mat:'brick',
   clay:true,core:false,color,r:identity,generation:3,looseKey:key}
  s.n.push(u);s.changes.push(['takeBrick',key],['brick',{...u,r:null}])
  const g=s.create([u.id])
  g.rb.setRotation(new Quaternion().fromArray(q),true)
  s.held=g;s.holdDist=Math.max(2.25,Math.min(4,distance))
  return true
 }
 // All releases, including indirect structural failure, pass through here.
 free(p,kick,inherit){
  const s=this.s,id=p.id,m=this.walls.get(id)
  let units
  if(m){
   this.clear(m);this.walls.delete(id);s.changes.push(['bond',id,null])
   units=m.bricks.filter(u=>m.live[u.i])
  }else{
   if(s.removed.has(id))return
   s.hide(id);units=courses(p).bricks
  }
  return this.scatter(p,units,kick,inherit||s.collapse?.handoff([id],v(p)),'fall')
 }
 // A shared cap covers all lots. Player strikes get priority over older
 // fragments. Constrained and held objects must keep their Rapier handles.
 copy(p,point,dir){
  const s=this.s
  if(!this.reserveOne())return false
  const src=p.clay?p:this.nearest(this.walls.get(p.id)||courses(p),point)
  const at=v(point).addScaledVector(dir,-.32);at.y+=.22
  const u={...src,id:s.n.length,x:at.x,y:at.y,z:at.z,r:identity,generation:3}
  s.n.push(u);s.changes.push(['brick',{...u,r:null}]);s.create([u.id])
  return true
 }
 // A saturated pool still supplies the next collapse. Rotate just one
 // batch per tick, leaving recent, held and player-constrained bricks alone.
 replenish(){
  const s=this.s
  if(this.reclaimTick===s.tick)return
  this.reclaimTick=s.tick
  const eye=s.player.translation()
  for(const g of this.active){
   if(this.active.size<=limit-16)break
   if(g===s.held||g.rb.rigged||g.frozen||s.tick-g.born<45)continue
   const t=g.rb.translation()
   if((t.x-eye.x)**2+(t.z-eye.z)**2<22**2&&(!g.rb.isSleeping()||s.tick-g.born<180))continue
   s.offload(g,g.rb.isSleeping())
  }
 }
 reserveOne(){
  const s=this.s
  if(this.active.size<limit)return true
  for(const g of this.active){
   if(g===s.held||g.rb.rigged||g.frozen)continue
   s.offload(g,g.rb.isSleeping());return true
  }
  return false
 }
 // Overflow keeps its real running bond. Walk neighbours in half-brick
 // coordinates so an air gap can never connect two pieces. One transform
 // and replay record drive each cluster, with no extra solver contacts.
 bundles(p,units,focus,force,inherit){
  const s=this.s
  const stride=Math.round(Math.max(p.w,p.d)/.22)*2+2
  const layer=stride*(Math.max(1,Math.round(Math.min(p.w,p.d)/.11))+1)
  const key=u=>u.row*layer+u.lane*stride+u.lo
  const slots=new Map()
  for(const u of units){
   const a=key(u)
   slots.set(a,u);slots.set(a+u.hi-u.lo-1,u)
  }
  let emitted=0
  for(const first of units){
   if(this.bondCredit<1)break
   if(!slots.has(key(first)))continue
   const group=[]
   function take(k){
    if(group.length>=52)return
    const u=slots.get(k)
    if(!u)return
    const a=key(u)
    slots.delete(a);slots.delete(a+u.hi-u.lo-1)
    group.push(u)
   }
   take(key(first))
   let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity,volume=0
   for(let i=0;i<group.length;i++){
    const u=group[i],a=key(u),end=a+u.hi-u.lo
    take(a-1);take(end)
    for(let k=a;k<end;k++){take(k-layer);take(k+layer);take(k-stride);take(k+stride)}
    x0=Math.min(x0,u.x-u.w*.5);x1=Math.max(x1,u.x+u.w*.5)
    y0=Math.min(y0,u.y-u.h*.5);y1=Math.max(y1,u.y+u.h*.5)
    z0=Math.min(z0,u.z-u.d*.5);z1=Math.max(z1,u.z+u.d*.5)
    volume+=u.w*u.h*u.d
   }
   const id=s.n.length,center=new Vector3((x0+x1)*.5,(y0+y1)*.5,(z0+z1)*.5)
   const pos=center.clone(),q=inherit?.q||identity
   if(inherit)pos.sub(inherit.center).applyQuaternion(q).add(inherit.pos)
   const kick=pos.clone().sub(focus)
   const speed=Math.min(9,force*Math.max(.18,1-kick.length()/6)*.83/group.length**.19)
   kick.y+=.21;kick.normalize().multiplyScalar(speed);kick.y+=.57
   if(inherit)kick.add(inherit.v)
   const turn=()=>s.random()-.5
   const spin=new Vector3(turn(),turn(),turn()).multiplyScalar(4+speed*.86)
   const piece={id,parent:p.id,lot:p.lot,role:p.role,color:p.color,mat:'brick',clay:true,core:p.core,
    x:center.x,y:center.y,z:center.z,w:x1-x0,h:y1-y0,d:z1-z0,volume,bonded:Uint16Array.from(group,u=>u.i)}
   s.n.push({id,lot:p.lot})
   s.changes.push(['brick',piece],['drift',[id],center.toArray(),pos.toArray(),q.toArray(),kick.toArray(),spin.toArray()])
   emitted+=group.length;this.bondCredit--;s.trails++
  }
  this.bonded+=emitted;this.brickCredit-=emitted
  return emitted
 }
 scatter(p,units,kick,inherit,mode){
  if(!units.length)return
  const s=this.s,focus=kick?.p||p,force=kick?.force||.55
  const manual=mode==='pick'||mode==='hammer'
  if(this.time!==s.tick){
   this.bondCredit=Math.min(bondBudget,this.bondCredit+(s.tick-this.time)*.19)
   this.brickCredit=Math.min(brickBudget,this.brickCredit+(s.tick-this.time)*4)
   this.reserve=Math.min(640,this.reserve+(s.tick-this.time)*12)
   this.time=s.tick;this.bursts=0
  }
  const near=manual||v(p).distanceToSquared(s.player.translation())<=48**2
  if(near&&this.active.size===limit)this.replenish()
  if(manual)this.reserveOne()
  let quota=Math.min(limit-this.active.size,manual?10:s.hot>360?3:s.hot>210?6:units.length<112?30:16)
  if(!near)quota=0
  const total=units.length
  if(quota>0&&total>quota&&!manual){
   // Emit a range of bricks from across the exposed faces.
   for(let k=0;k<quota;k++){
    const i=k+Math.floor(s.random()*(total-k))
    ;[units[k],units[i]]=[units[i],units[k]]
   }
  }
  quota=Math.min(total,Math.max(0,quota))
  const particleCount=Math.min(total-quota,240,this.reserve)
  let sampled=total
  if(near&&total>quota+particleCount&&this.bondCredit>=1&&this.brickCredit>0){
   // Keep single bricks at the impact. Let contiguous outer courses fall
   // together. Do not disturb the first unit selected by the grabber.
   const first=manual?1:0
   const order=units.slice(first).sort((a,b)=>distance(a,focus)-distance(b,focus))
   if(first)order.unshift(units[0])
   sampled=quota+particleCount
   this.skipped+=total-sampled-this.bundles(p,order.slice(sampled,sampled+this.brickCredit),focus,force,inherit)
   units=order
  }else this.skipped+=total-quota-particleCount
  const data=new Float32Array(particleCount*13)
  const at=new Vector3(),velocity=new Vector3(),spin=new Vector3()
  // Through a thin wall the centre of the plug moves across the wall.
  // Peripheral bricks peel radially and fall. A small independent jitter
  // avoids an implausible rigid disc without shooting bricks back through
  // their neighbours. Falling assemblies retain their inherited motion.
  const acrossX=p.w<p.d
  const push=mode==='blast'&&!inherit&&Math.min(p.w,p.d)<.55
    ?Math.sign(acrossX?p.x-focus.x:p.z-focus.z):0
  let chosen,j=0
  for(let i=0;i<quota+particleCount;i++){
   const u=units[i<quota?i:quota+Math.floor((i-quota)*(sampled-quota)/particleCount)]
   at.copy(u)
   if(inherit)at.sub(inherit.center).applyQuaternion(inherit.q).add(inherit.pos)
   velocity.subVectors(at,focus)
   const distance=velocity.length(),hot=force>4
   const strength=Math.min(18,force*(.45+s.random()*.72)*Math.max(.17,1-distance/6))
   if(push){
    const penetration=push*.6/(1+3*distance*distance)
    if(acrossX)velocity.x+=penetration
    else velocity.z+=penetration
   }
   const spray=push?.37:1
   velocity.x+=(s.random()-.5)*spray;velocity.z+=(s.random()-.5)*spray;velocity.y+=s.random()*.65*spray
   velocity.normalize().multiplyScalar(strength)
   velocity.y+=hot?1+strength*.25:.48
   if(inherit)velocity.add(inherit.v)
   const tumble=Math.min(30,6+strength*1.8)
   spin.set(s.random()-.5,s.random()-.5,s.random()-.5).multiplyScalar(tumble)
   if(i<quota){
    const brick={...u,id:s.n.length,r:identity,generation:3,volume:u.w*u.h*u.d}
    s.n.push(brick);s.changes.push(['brick',{...brick,r:null}])
    const g=s.create([brick.id],null,inherit)
    // Clear the tight mortar socket before starting the tumble. A random
    // impulse here can jam a loose brick back into its original course.
    if(i===0&&manual){
     const x=(focus.x-u.x)/u.w,y=(focus.y-u.y)/u.h,z=(focus.z-u.z)/u.d
     const axis=Math.abs(x)>Math.abs(z)?(Math.abs(x)>Math.abs(y)?0:1):(Math.abs(z)>Math.abs(y)?2:1)
     const outward=new Vector3().setComponent(axis,Math.sign([x,y,z][axis])||1)
     g.rb.setTranslation(at.addScaledVector(outward,[u.w,u.h,u.d][axis]+.012),true)
     velocity.multiplyScalar(.18).addScaledVector(outward,mode==='pick'?.45:2.45)
     velocity.y+=.66
    }
    g.rb.setLinvel(velocity,true);g.rb.setAngvel(spin,true)
    chosen??=g
   }else{
    data[j++]=at.x;data[j++]=at.y;data[j++]=at.z
    data[j++]=u.w;data[j++]=u.h;data[j++]=u.d;data[j++]=p.color
    velocity.toArray(data,j);spin.toArray(data,j+3);j+=6
   }
  }
  if(j){this.reserve-=j/13;s.changes.push(['brickDust',data]);s.trails+=j/13}
  s.fractures++;this.released+=total
  if(this.bursts++<8)s.emit('fray',v(mode==='fall'?p:focus),p,manual?.78:.96)
  return chosen
 }
}
