import {bore} from './kernel.js?v=60'
import R from './rapier.mjs'
import {deformGeometry} from './dent-mesh.js?v=55'
import {convexSource,splitConvex,convexSolid} from './fracture.js?v=60'
import {Vector3,Quaternion} from './three.core.js'
const vec=p=>new Vector3().copy(p)
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
const yields=new Set(['concrete','metal','plaster','paint','wood','siding','roof'])
const closest=(p,v)=>v.clamp(new Vector3(-p.w/2,-p.h/2,-p.d/2),new Vector3(p.w/2,p.h/2,p.d/2))
// The collider already contains the complete, closed dented surface.
// Sum the signed tetrahedra against the member origin without another mesh.
function lostVolume(p,vertices,indices){
 const v=vertices
 let six=0
 for(let t=0;t<indices.length;t+=3){
  const a=indices[t]*3,b=indices[t+1]*3,c=indices[t+2]*3
  six+=v[a]*(v[b+1]*v[c+2]-v[b+2]*v[c+1])
      +v[a+1]*(v[b+2]*v[c]-v[b]*v[c+2])
      +v[a+2]*(v[b]*v[c+1]-v[b+1]*v[c])
 }
 const volume=p.w*p.h*p.d
 return clamp(volume-six/6,0,volume)
}

// An angular, tapered plug partitioned by tilted shear planes. Rescale all
// pieces together so the actual mesh volumes add up to the new cavity.
function plug(p,hit,loss,seed){
 const k=hit[3],i=(k+1)%3,j=(k+2)%3,sign=Math.sign(hit[k])
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const dims=[p.w,p.h,p.d],r=hit[4],size=dims.map((v,a)=>Math.min(v,r*(a===k?.36:1.04)))
 let cell=convexSource({w:size[0],h:size[1],d:size[2]})
 const plane=(a,b,c)=>new Vector3().setComponent(i,a/size[i]).setComponent(j,b/size[j]).setComponent(k,c/size[k])
 const profile=bore(seed,.38,8),angle=rand()*Math.PI
 for(let m=0;m<8;m++){
  const t=angle+m*Math.PI*.25
  const n=plane(Math.cos(t),Math.sin(t),-sign*(.13+.11*rand()))
  cell=splitConvex(cell,n,profile[m])[0]
 }
 let cells=[cell]
 for(let m=0;m<3;m++){
  const t=angle+m*Math.PI*.5
  cells=cells.flatMap(f=>{
   const n=m===2?plane(rand()-.5,rand()-.5,1):plane(Math.cos(t),Math.sin(t),.45*(rand()-.5))
   return splitConvex(f,n,(rand()-.5)*.22,.21)
  })
 }
 const parts=cells.map(f=>convexSolid(f,0)).filter(Boolean)
 const scale=Math.cbrt(loss/parts.reduce((sum,c)=>sum+c.volume,0))
 for(const c of parts){
  c.offset.multiplyScalar(scale)
  c.w*=scale;c.h*=scale;c.d*=scale;c.volume*=scale**3
  for(let t=0;t<c.hull.length;t++)c.hull[t]*=scale
  for(const {xyz} of c.faces)for(let t=0;t<xyz.length;t++)xyz[t]*=scale
 }
 return parts
}
// Keep damage in member space so a crumpled door stays crumpled when thrown.
// No new rigid bodies are allocated for shallow chips or plastic deformation.
export class Impact{
 constructor(s){
  this.s=s;this.surfaces=new Map();this.hits=new Map();this.stamps=0;this.scarCount=0;this.splits=0
  this.excavated=new Map()
  this.stress=new Float32Array(s.graph.failed.length)
  this.pending=new Map();this.ball=s.n.find(p=>p.shape==='ball')
  this.cool=-100;this.ballHits=0
 }
 collider(id){
  const shape=this.surfaces.get(id)
  return R.ColliderDesc.trimesh(shape.vertices,shape.indices)
 }
 conform(p){
  // Detailed static contacts only where the player has struck a heavy surface.
  // Once the member detaches Rapier uses cheap convex proxies again.
  const s=this.s,c=s.colliders[p.id]
  if(!c)return
  const hits=this.hits.get(p.id),mesh=deformGeometry(p,hits,6,true)
  const vertices=mesh.attributes.position.array,indices=mesh.index.array
  mesh.dispose()
  if(this.surfaces.size>=48&&!this.surfaces.has(p.id)){
   const id=this.surfaces.keys().next().value
   this.surfaces.delete(id)
   const old=s.colliders[id],n=s.n[id]
   if(old&&!s.owners[id])old.setShape(new R.Cuboid(n.w*.497,n.h*.497,n.d*.497))
  }
  this.surfaces.delete(p.id)
  let spall=0
  if(p.mat==='concrete'){
   const lost=lostVolume(p,vertices,indices)
   // Keep the high-water mark even if the collider leaves the 48-slot
   // cache. Revisiting a column must not eject its old chips again.
   const record=this.excavated.get(p.id)
   let prior=record?.lost||0
   // Nearby impacts leave visual scars without rebuilding the collider.
   // Account for any such dents before charging the latest direct hit.
   if(hits.length>1&&record?.last!==hits.at(-2)&&record?.last!==hits.at(-1)){
    const before=deformGeometry(p,hits.slice(0,-1),6,true)
    prior=Math.max(prior,lostVolume(p,before.attributes.position.array,before.index.array))
    before.dispose()
   }
   spall=Math.max(0,lost-prior)
   this.excavated.set(p.id,{lost:Math.max(prior,lost),last:hits.at(-1)})
  }
  this.surfaces.set(p.id,{vertices,indices,spall})
  c.setShape(new R.TriMesh(vertices,indices))
 }
 spall(p,point){
  const shape=this.surfaces.get(p.id)
  if(!shape||shape.spall<.000008)return
  const s=this.s,h=this.hits.get(p.id).at(-1),k=h[3],axis=new Vector3().setComponent(k,Math.sign(h[k])).applyQuaternion(p.r)
  const parts=plug(p,h,shape.spall,p.id+s.fractures*101+this.scarCount*353)
  shape.spall=0
  const clearance=Math.max(...parts.map(c=>[c.w,c.h,c.d][k]*.5+Math.abs(c.offset.getComponent(k))))
  for(const cell of parts){
   const {offset,w,h,d,faces,hull,volume}=cell
   const at=offset.clone().applyQuaternion(p.r).add(point).addScaledVector(axis,clearance+.002)
   const chip={id:s.n.length,role:'trim',core:false,lot:p.lot,mat:'concrete',color:p.color,r:p.r,
    x:at.x,y:at.y,z:at.z,w,h,d,faces,hull,volume,generation:3,parent:p.id,originalSize:[w,h,d]}
   s.n.push(chip)
   const {hull:omit,...visual}=chip
   s.changes.push(['extra',{...visual,r:{x:p.r.x,y:p.r.y,z:p.r.z,w:p.r.w}}])
   s.create([chip.id],{p:point.clone().addScaledVector(axis,-.067),force:3.25,cosmetic:true})
  }
 }
 dropBall(){
  const p=this.ball,s=this.s
  if(!p||s.graph.gone[p.id])return
  s.ensureLot(p.lot)
  const [lo,hi]=s.plan.lots[p.lot]
  for(let i=lo;i<hi;i++)if(s.n[i].shape==='cable'&&!s.graph.gone[i]){
   s.breakStatic(i,{p:vec(p),force:.65},false)
  }
  s.settle(p.lot)
  const g=s.owners[p.id]
  if(g){
   g.rb.setLinvel({x:.25,y:-7.6,z:.88},true)
   s.emit('creak',vec(p),p,1);s.emit('fray',vec(p),p,.65)
  }
 }
 imprint(p,point,power,g,radius=.4){
  if(!p||p.id>=this.s.base||p.shape||!yields.has(p.mat)||this.s.removed.has(p.id)||Math.max(p.w,p.d,p.h)<.25)return false
  const col=this.s.colliders[p.id]
  const local=vec(point).sub(col?col.translation():p).applyQuaternion(new Quaternion().copy(col?col.rotation():p.r).invert())
  const surf=closest(p,local.clone()),dist=surf.distanceTo(local)
  if(dist>radius*1.15)power*=.68
  const dims=[p.w,p.h,p.d],c=surf.toArray()
  let k=0
  for(let j=1;j<3;j++)if(dims[j]*.5-Math.abs(c[j])<dims[k]*.5-Math.abs(c[k]))k=j
  c[k]=(c[k]<0?-1:1)*dims[k]*.5
  const a=this.hits.get(p.id)||[]
  const record=[...c,k,radius,power]
  // Retain deep strikes when a glancing contact would evict one. Among
  // equally strong dents refresh the oldest, keeping the newest hit last.
  if(a.length>=6){
   let weakest=0
   for(let i=1;i<a.length;i++)if(a[i][5]<a[weakest][5])weakest=i
   if(power<a[weakest][5])return false
   a.splice(weakest,1)
  }
  a.push(record)
  this.hits.set(p.id,a)
  this.s.changes.push(['scar',p.id,a.slice()])
  this.stamps++;this.scarCount++
  return true
 }
 // One world-space footprint can bend neighbouring slats and strip the
 // facing of the return around a corner. Project independently to each face.
 stamp(p,point,g,power=1){
  const s=this.s
  let rad=p.mat==='metal'?.48:p.mat==='concrete'?.35:.285
  // Renewed impacts on the same crater break away its shoulders. A hit
  // elsewhere on the column still starts with a fresh, small footprint.
  if(p.mat==='concrete'&&p.role==='frame'&&this.hits.has(p.id)){
   const col=s.colliders[p.id]
   const v=vec(point).sub(col.translation()).applyQuaternion(new Quaternion().copy(col.rotation()).invert())
   let overlap=0
   for(const h of this.hits.get(p.id)){
    const d=Math.hypot(v.x-h[0],v.y-h[1],v.z-h[2])
    if(d<h[4])overlap+=h[5]*Math.min(1,2*(1-d/h[4]))
   }
   rad+=.105*Math.min(2,overlap)
  }
  this.imprint(p,point,power,g,rad)
  let left=6
  const nearby=g?g.ids:s.scan(point.x,point.y,point.z,rad)
  for(const i of nearby){
   if(i===p.id||i>=s.base||!g&&s.graph.gone[i])continue
   const n=s.n[i]
   if(n.lot!==p.lot||!s.colliders[i]||!yields.has(n.mat))continue
   const v=vec(point).sub(n).applyQuaternion(n.r.clone().invert())
   if(g)v.copy(point).sub(s.colliders[i].translation()).applyQuaternion(new Quaternion().copy(s.colliders[i].rotation()).invert())
   const d=closest(n,v.clone()).distanceTo(v)
   if(d<rad*.84&&this.imprint(n,point,power*.72*(1-d/rad),g,Math.sqrt(rad*rad-d*d))&&!--left)break
  }
 }
 // Walk the object's own joints, preserving handles, legs and trim. A rug
 // under a table is a mounting surface, not part of the table.
 unpin(id){
  const s=this.s,a=s.graph,p=s.n[id],ids=[id],seen=new Set(ids),mounts=[]
  for(let i=0;i<ids.length;i++){
   const n=s.n[ids[i]]
   a.each(n.id,(j,e)=>{
    const v=s.n[j]
    if(a.gone[j]||seen.has(j))return
    if((v.role==='prop'||v.role==='trim'||v.role==='glass')&&!(v.mat==='fabric'&&v.h<.05)){
     ids.push(j);seen.add(j)
    }else mounts.push(e)
   })
   if(ids.length>64)return false
  }
  if(ids.length<2||ids.some(i=>s.rims.has(i)||s.removed.has(i)))return false
  for(const e of mounts)a.cut(e)
  s.settle(p.lot)
  return !!s.owners[id]
 }
 // Damage bonds at their approximate contact sockets. Filter small persistent
 // contact loads, then partition only if one or more connections actually fail.
 stressGroup(g,id,pt,energy){
  const s=this.s,a=s.graph
  if(g.ids.length<2||g.ids.some(i=>i>=s.base))return false
  const local=vec(pt).sub(g.rb.translation()).applyQuaternion(new Quaternion().copy(g.rb.rotation()).invert()).add(g.center)
  let cuts=0
  for(const i of g.ids){
   const p=s.n[i]
   a.each(i,(j,e)=>{
    if(i>j||s.owners[j]!==g||cuts>=6)return
    const q=s.n[j]
    const anchor=vec(q).sub(p).applyQuaternion(p.r.clone().invert())
    closest(p,anchor).applyQuaternion(p.r).add(p)
    const reach=i===id||j===id?1.35:.58
    const distance=anchor.distanceTo(local)
    const toughness=(p.core&&q.core?1.36:.74)*(p.mat==='metal'&&q.mat==='metal'?1.27:1)
    const stress=energy*reach/(toughness*(1+distance*distance*1.8))
    if(stress>.06&&(this.stress[e]+=stress)>=1){a.cut(e);cuts++}
   })
  }
  if(!cuts)return false
  const groups=a.components(g.ids)
  if(groups.length<=1)return false
  const state=s.release(g)
  for(const part of groups)s.create(part,null,state)
  this.splits+=groups.length-1
  s.emit('fray',pt,s.n[id],Math.min(1,energy))
  return true
 }
 strike(p,pt,dir,g,kick,pier=false){
  const s=this.s,i=p.id,a=s.graph
  if(p.shape==='switch'){this.dropBall();return true}
  if(p.shape==='ball'){
   if(!g)this.dropBall()
   else g.rb.setLinvel(dir.clone().multiplyScalar(4),true)
   return true
  }
  if(i>=s.base||p.faces||p.clay)return false
  if(p.shape==='cable'&&!g){s.breakStatic(i,kick,false);s.settle(p.lot);return true}
  if(g&&g.ids.length>1&&this.stressGroup(g,i,pt,1.24)){
   const part=s.owners[i]
   if(part)part.rb.setLinvel(vec(dir).multiplyScalar(4),true)
   return true
  }
  if(!g&&p.role==='prop'&&p.mat!=='glass'&&this.unpin(i)){
   g=s.owners[i];this.stamp(p,pt,g)
   g.rb.setLinvel(vec(dir).multiplyScalar(5).add(new Vector3(0,1.8,0)),true)
   g.rb.setAngvel({x:-2.7,y:1.4,z:.6},true)
   return true
  }
  const plate=p.mat==='metal'&&Math.max(p.w,p.h,p.d)>.26
  if(!plate&&p.mat!=='concrete'&&!(p.core&&a.hp[i]>37))return false
  const wear=this.hits.get(i)?.reduce((v,h)=>v+h[5],0)||0
  const thin=plate&&!p.core&&Math.min(p.w,p.h,p.d)<.2&&[p.w,p.h,p.d].sort((x,y)=>x-y)[1]>.28
  if(thin&&wear>=1&&!g){
   const local=pt.clone().sub(p).applyQuaternion(p.r.clone().invert())
   const dims=[p.w,p.h,p.d]
   local.setComponent(dims.indexOf(Math.min(...dims)),0)
   if(s.chop(p,local.applyQuaternion(p.r).add(p),kick,'hammer',true)){
    a.hp[i]*=.38
    if(!s.rims.has(i)){a.isolate(i);a.gone[i]=1;s.destroyed++;s.settle(p.lot,kick)}
    return true
   }
  }
  if(g){
   if(wear>=1.8)return false
   this.stamp(p,pt,g);g.rb.setLinvel(vec(dir).multiplyScalar(4),true)
  }else{
   const loss=pier?Math.min(a.hp[i]*.32,a.capacity[i]*.175):p.mat==='concrete'?52:plate?29:37
   if(a.hp[i]<=loss){
    s.breakStatic(i,p.mat==='concrete'&&p.role==='frame'?{...kick,drive:dir}:kick,true)
    s.settle(p.lot,kick);return true
   }
   this.stamp(p,pt,null)
   if((plate||p.mat==='concrete')&&this.hits.has(i)){
    this.conform(p)
    if(p.mat==='concrete')this.spall(p,pt)
   }
   a.hp[i]-=loss;s.changes.push(['strain',i])
   if(p.core)s.collapse?.assess(p.lot,kick)
  }
  s.emit('fray',pt,p,plate?.48:.86)
  return true
 }
 contact(h1,h2,f){
  const s=this.s
  for(let j=0;j<2;j++){
   const h=j?h2:h1,i=s.byHandle.get(h),g=s.owners[i]
   if(!g||g===s.held||g.frozen||g.clay||i>=s.base||g.rb.rigged)continue
   const ball=s.n[i].shape==='ball'
   if(!ball&&(s.tick-g.born<10||g.ids.length===1&&s.n[i].mat!=='metal'||this.pending.size>=18))continue
   if(ball&&this.cool+4>s.tick)continue
   const mass=g.rb.mass(),dv=f/(Math.max(1,mass)*60)
   if(dv<(ball?.77:1.75)||f<=(this.pending.get(g)?.f||0))continue
   this.pending.set(g,{i,h,other:j?h1:h2,dv,f,ball})
  }
 }
 resolve(){
  if(!this.pending.size)return
  const s=this.s
  let budget=s.hot>280?1:4
  for(const [g,{i,h,other,dv,ball}] of this.pending){
   if(!s.bodies.has(g.id)||!ball&&budget<=0)continue
   const c=s.world.getCollider(h),o=s.world.getCollider(other)
   if(!c||!o)continue
   let pt
   s.world.contactPair(c,o,m=>{
    if(!pt&&m.numSolverContacts())pt=vec(m.solverContactPoint(0))
   })
   pt??=vec(c.translation())
   const p=s.n[i],target=s.byHandle.get(other)
   if(ball){
    if(!(target<s.base)||s.graph.gone[target]||s.n[target].role==='foundation')continue
    this.cool=s.tick;this.ballHits++
    s.emit('rumble',pt,p,1);s.emit('hit',pt,s.n[target],1)
    const speed=clamp(dv,2,12)
    s.radial(pt,1.14+speed*.105,104+speed*12,3+speed*.35,false)
    if(s.bodies.has(g.id)&&pt.y>1.5&&this.ballHits<=3){
     const v=g.rb.linvel()
     g.rb.setLinvel({x:v.x*.53,y:Math.min(v.y,-speed*.61),z:v.z*.59},true)
    }
    continue
   }
   budget--
   const energy=clamp((dv-1.3)*.34,.18,3.8)
   if(p.mat==='metal'&&s.hot<250)this.imprint(p,pt,Math.min(1,energy),g,.38)
   if(target<s.base&&!s.graph.gone[target]&&s.hot<240&&dv>3)this.imprint(s.n[target],pt,Math.min(1,energy),null,.4)
   if(g.ids.length>1&&this.stressGroup(g,i,pt,energy))s.emit('impact',pt,p,Math.min(1,dv/6))
  }
  this.pending.clear()
 }
}
