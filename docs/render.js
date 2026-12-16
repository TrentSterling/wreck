import {splitPane} from './pane.js?v=60'
import {damageView} from './scars.js?v=61'
import {brickRenderer} from './brick-view.js?v=55'
import {brickRain} from './brick-rain.js?v=55'
import {courses} from './courses.js'
import {Tape} from './tape.js?v=55'
import * as T from './three.module.js'
import {shardRenderer} from './shard-render.js?v=61'
import {materialSteps} from './materials.js?v=60'
import {isPlankFloor,boardCount} from './fracture.js?v=60'
const V=(...v)=>new T.Vector3(...v), M=()=>new T.Matrix4(), Q=()=>new T.Quaternion()
const unit=V(1,1,1),empty=M().makeScale(0,0,0),temp=M(),tmp=M()
export function buildRenderer(scene,plan){
 const it=build(scene,plan)
 let r=it.next()
 while(!r.done)r=it.next()
 return r.value
}
export async function buildRendererAsync(scene,plan,yieldFn){
 const it=build(scene,plan)
 let r=it.next()
 while(!r.done){await yieldFn();r=it.next()}
 return r.value
}
function* build(scene,plan){
 const mats=yield* materialSteps(),geo=new T.BoxGeometry(),batches={},byId=[],dirty=new Set(),moving=new Map(),groups=new Map()
 yield
 const scars=damageView(scene,mats),dents=new Set(),pending=new Set()
 // Dent revisions are authoritative immediately. Coalesce between snapshots,
 // keep the previous visual until its replacement is complete, and give
 // direct, close impacts priority over the far side of a collapsing block.
 function finishDents(camera){
  if(!dents.size)return
  const eye=camera.position,start=performance.now()
  const finish=a=>{
   dents.delete(a)
   if(!a.hidden&&a.idx>=0)bake(a)
  }
  if(dents.size>3&&!tape.active)for(const a of dents){
   const e=a.current.elements
   if((e[12]-eye.x)**2+(e[13]-eye.y)**2+(e[14]-eye.z)**2<36)finish(a)
  }
  for(const a of dents){
   finish(a)
   if(!tape.active&&performance.now()-start>3.5)break
  }
 }
 const shards=shardRenderer(scene,mats),bricks=brickRenderer(scene,mats,plan.nodes),walls=new Map(),detail=new Map()
 yield
 const tape=new Tape((a,tint)=>{
  if(a.p.core)scanDirty=pinsDirty=true
  if(!a.shard&&(a.idx<0)!==!!a.hidden){repack=true;changedLots.add(a.p.lot)}
  bake(a,tint)
 },a=>{
  const pool=a.shard.clay?bricks:shards
  pool.set(a.shard,a.current,null,true,true)
  if(a.p.id<0){extras.delete(a);return}
  extras.delete(a);byId[a.p.id]={p:{mat:a.p.mat,color:a.p.color},hidden:true}
 })
 const rain=brickRain(bricks,tape)
 const pieces=[],extras=new Set(),loss=new Uint32Array(plan.lots.length)
 const levels=new Int8Array(plan.lots.length).fill(-1)
 const view=V(),spinQ=Q(),axisUp=V(0,1,0),direction=V()
 const settled=[],decks=new Map(),beds=new Map()
 let elapsedTime=0,checkDeck=false,trimAt=0
 // The world pose rotates around the body's fixed centre. Fold the
 // translation into that rotation and skip both constant affine rows.
 function transform(g,p,q){
  const e=temp.compose(p,q,unit).elements,o=g.off.elements
  e[12]+=e[0]*o[12]+e[4]*o[13]+e[8]*o[14]
  e[13]+=e[1]*o[12]+e[5]*o[13]+e[9]*o[14]
  e[14]+=e[2]*o[12]+e[6]*o[13]+e[10]*o[14]
  for(const a of g.items){
   const m=a.current.elements,b=a.rest.elements
   for(let k=0;k<16;k+=4){
    const x=b[k],y=b[k+1],z=b[k+2]
    m[k]=e[0]*x+e[4]*y+e[8]*z
    m[k+1]=e[1]*x+e[5]*y+e[9]*z
    m[k+2]=e[2]*x+e[6]*y+e[10]*z
   }
   m[12]+=e[12];m[13]+=e[13];m[14]+=e[14]
   tape.mark(a);bake(a)
  }
 }
 const tileKey=(x,z)=>Math.floor(x/3)*4096+Math.floor(z/3)
 // Static broad phase for lightweight rubble. The support IDs are checked
 // against the current structure at contact and when a deck comes loose.
 for(const p of plan.nodes){
  if((p.role!=='floor'&&p.role!=='foundation')||p.rx||p.rz||Math.min(p.w,p.d)<.29)continue
  for(let x=Math.floor((p.x-p.w/2)/3);x<=Math.floor((p.x+p.w/2)/3);x++)
   for(let z=Math.floor((p.z-p.d/2)/3);z<=Math.floor((p.z+p.d/2)/3);z++){
    const key=x*4096+z
    if(!decks.has(key))decks.set(key,[])
    decks.get(key).push(p)
   }
 }
 let visible=0,repack=true
 const changedLots=new Set(),movingLots=new Set()
 const lotBatches=plan.lots.map(()=>[])
 const coreLots=plan.lots.map(()=>[])
 const structure=new T.InstancedMesh(geo,new T.MeshBasicMaterial(),Math.max(1,plan.nodes.reduce((n,p)=>n+(p.core?1:0),0)))
 structure.name='X-ray structural frame'
 structure.instanceMatrix.setUsage(T.DynamicDrawUsage)
 structure.instanceColor=new T.InstancedBufferAttribute(new Float32Array(structure.instanceMatrix.count*3),3).setUsage(T.DynamicDrawUsage)
 structure.count=0;structure.visible=false;structure.frustumCulled=false
 scene.add(structure)
 const scanLevels=new Int8Array(plan.lots.length)
 let scanGeneration=0,scanDirty=true,pinsDirty=true,scanChanged=false
 const lotEdges=plan.lots.map(()=>[])
 for(let i=0;i<plan.edges.length;i+=2)lotEdges[plan.nodes[plan.edges[i]].lot].push(i)
 yield
 const jointCache=new Map()
 const ice=new T.Color(0xb8eeff),foot=new T.Color(0x6585ba),loaded=new T.Color(0xff4326),loose=new T.Color(0xff9644)
 const colors=new Map(),sockets=[]
 function pigment(rgb){
  let c=colors.get(rgb)
  if(!c){c=new T.Color(rgb);colors.set(rgb,c)}
  return c
 }
 const pinMat=new T.MeshBasicMaterial({color:0x42fff4,depthTest:true,toneMapped:false})
 pinMat.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
    // Pull the depth a few centimetres toward the eye through the joint casing.
    vec4 face=projectionMatrix*vec4(mvPosition.xy,mvPosition.z+.09,1.);
    if(face.w>.12)gl_Position.z=face.z*gl_Position.w/face.w;
  `)
 }
 let xray=false
 const pins=new T.InstancedMesh(new T.IcosahedronGeometry(.041,0),pinMat,Math.min(9000,plan.edges.length/2))
 pins.renderOrder=25;pins.frustumCulled=false;scene.add(pins)
 for(const [k,m] of Object.entries(mats)){
  if(k==='clay')continue
  const count=plan.nodes.filter(p=>p.mat===k).length
  const mesh=new T.InstancedMesh(geo.clone(),m,Math.max(24,count+64))
  mesh.items=[]
  const origin=new T.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count*3),3)
  mesh.geometry.setAttribute('restOrigin',origin.setUsage(T.DynamicDrawUsage))
  if(k==='wood'){
   const boards=new T.InstancedBufferAttribute(new Uint8Array(mesh.instanceMatrix.count),1)
   mesh.geometry.setAttribute('boardCount',boards.setUsage(T.DynamicDrawUsage))
  }
  mesh.castShadow=k!=='glass';mesh.receiveShadow=true;mesh.count=0;mesh.frustumCulled=false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(mesh);batches[k]=mesh
 }
 // In a burst, prioritize permanent cuts and active rigid bodies. A
 // lightweight chip keeps its exact faces and is integrated from tick zero.
 // Mesh writes for the largest bursts can span several presentation frames.
 function stageChips(){
  if(!pending.size)return
  const start=performance.now()
  let done=0
  for(const a of pending){
   pending.delete(a)
   if(a.hidden)continue
   a.shard=shards.add(a.p);a.p.faces=true
   bake(a,true)
   if(!tape.active&&++done>=96&&!(done%16)&&performance.now()-start>2.5)break
  }
 }
 function put(p,detached=false,preview=false,wait=false){
  const shard=wait?{waiting:true}:p.clay?bricks.add(p):p.faces?shards.add(p):null
  const mesh=shard?null:batches[p.mat],idx=-1
  if(shard&&!p.clay&&!wait)p.faces=true
  const q=p.r?Q().copy(p.r):Q().setFromEuler(new T.Euler(p.rx,0,p.rz))
  const rest=M().compose(V(p.x,p.y,p.z),q,shard&&!p.clay?unit:V(p.w,p.h,p.d))
  const dim=p.w*p.d*p.h
  const lod=p.core||p.mat==='glass'||p.role==='skin'||dim>.055?3:dim>.013?2:1
  const boards=!shard&&isPlankFloor(p)?boardCount(p):0
  const item={mesh,idx,scanIdx:-1,shard,rest,current:rest,p,hidden:false,detached,stressed:false,lod,boards,pendingToken:null,mergeToken:null,mergeSlot:0,visitToken:null,record:null,refs:0}
  if(p.id>=0)byId[p.id]=item
  if(shard){
   if(!preview){tape.mark(item);if(p.clay&&p.core)extras.add(item)}
   if(wait)pending.add(item)
   else bake(item,true)
  }else{
   lotBatches[p.lot].push(item)
   if(p.core)coreLots[p.lot].push(item)
  }
  return item
 }
 // Up close the brick faces already have their individual profiles before
 // the first impact. Never add an intact preview to the physics or replay log.
 const facades=plan.nodes.filter(p=>p.mat==='brick'&&p.role==='skin'&&p.h>.7&&Math.max(p.w,p.d)>1.25)
 const lastDetail=V(Infinity,Infinity,Infinity)
 function cells(id,live,preview){
  return courses(plan.nodes[id]).bricks.map((u,i)=>!live||live[i]?put({...u,id:-(1+id*4096+i)},false,preview):null)
 }
 function retireDetail(id,panel){
  detail.delete(id)
  for(const a of panel)bricks.set(a.shard,a.current,null,true,true)
  bake(byId[id])
 }
 function nearby(camera){
  const c=camera.position
  if(!repack&&c.distanceToSquared(lastDetail)<.16)return
  lastDetail.copy(c)
  const candidates=[]
  if(!tape.active)for(const p of facades){
   const a=byId[p.id]
   if(levels[p.lot]!==1||a.hidden||a.detached||a.current!==a.rest)continue
   const x=Math.max(0,Math.abs(c.x-p.x)-p.w*.5),z=Math.max(0,Math.abs(c.z-p.z)-p.d*.5)
   const d=x*x+z*z+(c.y-p.y)**2,known=detail.has(p.id)
   if(d<(known?61:39))candidates.push({id:p.id,rank:d-(known?4:0)})
  }
  candidates.sort((a,b)=>a.rank-b.rank)
  const near=new Map()
  let used=0
  for(const {id} of candidates){
   const p=byId[id].p
   const cost=detail.get(id)?.length??((Math.round(Math.max(p.w,p.d)/.22)+1)*Math.round(p.h/.08)*Math.round(Math.min(p.w,p.d)/.11))
   if(used+cost>1550)continue
   near.set(id,1);used+=cost
  }
  for(const [id,panel] of detail)if(!near.has(id))retireDetail(id,panel)
  for(const id of near.keys())if(!detail.has(id)){
   detail.set(id,cells(id,null,true));bake(byId[id])
  }
 }
 function bond(id,live){
  let panel=walls.get(id)
  if(!panel&&live){
   panel=detail.get(id)
   if(panel){
    // Hand the warmed GPU slots directly to the new wall. The tape records
    // only live cells, and sees them as hidden before this event.
    detail.delete(id)
    for(let i=0;i<panel.length;i++){
     const a=panel[i]
     if(live[i]){if(a.p.core)extras.add(a);tape.mark(a)}
     else{bricks.set(a.shard,a.current,null,true,true);panel[i]=null}
    }
   }else panel=cells(id,live,false)
   walls.set(id,panel);panel.culled=false;visibility(id,panel)
  }
  if(!panel)return
  const p=plan.nodes[id],alongX=p.w>=p.d
  for(let i=0;i<panel.length;i++){
   const a=panel[i]
   if(!a)continue
   if(!live?.[i]){a.hidden=true;tape.mark(a);bake(a);panel[i]=null;continue}
   if(live[i]>1&&a.current===a.rest){
    const sign=live[i]===2?-1:1
    const amount=.009+.016*((i*197)%31)/31
    const skew=sign*((i*137)%19-9)*.009
    a.current=M().makeRotationFromEuler(new T.Euler(alongX?skew:0,skew*.91,alongX?0:skew))
     .scale(V(a.p.w,a.p.h,a.p.d)).setPosition(a.p.x+(alongX?0:sign*amount),a.p.y,a.p.z+(alongX?sign*amount:0))
    tape.mark(a);bake(a)
   }
  }
  if(!live)walls.delete(id)
 }
 function visibility(id,panel){
  const culled=levels[plan.nodes[id].lot]===0
  if(panel.culled===culled)return
  panel.culled=culled
  for(const a of panel)if(a)bake(a)
 }
 const scanTint=a=>a.detached?loose:a.stressed?loaded:a.p.role==='foundation'?foot:ice
 function scanPose(a){
  structure.setMatrixAt(a.scanIdx,a.hidden?empty:a.current)
  structure.setColorAt(a.scanIdx,scanTint(a))
  scanChanged=true
 }
 function scanFrame(x,z){
  if(!xray)return
  if(scanDirty){
   scanGeneration++;structure.count=0
   for(let h=0;h<coreLots.length;h++){
    const level=scanLevels[h]
    if(!level&&!movingLots.has(h))continue
    for(const a of coreLots[h]){
     const t=a.current.elements
     if(a.hidden||!level&&(!a.detached||(x-t[12])**2+(z-t[14])**2>55*55))continue
     a.scanGeneration=scanGeneration;a.scanIdx=structure.count++
     scanPose(a)
    }
   }
   scanDirty=false
  }
  if(pinsDirty){nails();pinsDirty=false}
 }
 function bake(a,tint=false){
  const {mesh,idx,p}=a
  const hide=a.hidden||p.parent!=null&&p.id<0&&levels[p.lot]===0
  if(a.shard){
   if(a.shard.waiting){
    if(tape.active&&!a.hidden){
     pending.delete(a);a.shard=shards.add(p);p.faces=true
    }else return
   }
   if(a.shard.clay)bricks.set(a.shard,a.current,xray&&p.core?scanTint(a):null,hide)
   else shards.set(a.shard,a.current,p.core?scanTint(a):null,hide)

   return
  }
  if(xray&&p.core){
   if(a.scanGeneration===scanGeneration&&!scanDirty)scanPose(a)
   else if(!a.hidden&&scanLevels[p.lot])scanDirty=true
  }
  const modified=(a.revision||p.shape==='ball'||a.history)&&scars.show(a,false,!tape.active&&dents.has(a))
  if(idx<0)return
  mesh.setMatrixAt(idx,hide||modified||detail.has(p.id)?empty:a.current)
  mesh.lo=Math.min(mesh.lo??idx,idx);mesh.hi=Math.max(mesh.hi??idx,idx);dirty.add(mesh)
  if(tint){
   mesh.setColorAt(idx,pigment(p.color))
   mesh.tintLo=Math.min(mesh.tintLo??idx,idx);mesh.tintHi=Math.max(mesh.tintHi??idx,idx)
  }
 }
 // Joint positions are invariant in rest space. Prepare once in loading slices.
 function buildSockets(h){
  const list=[]
  const e=plan.edges,x=V(),y=V(),lo=V(-.5,-.5,-.5),hi=V(.5,.5,.5)
  const closest=(p,m)=>p.applyMatrix4(tmp.copy(m).invert()).clamp(lo,hi).applyMatrix4(m)
  for(const i of lotEdges[h]){
   const a=byId[e[i]],b=byId[e[i+1]]
   if(!a.p.core||!b.p.core)continue
   y.copy(b.p)
   for(let j=0;j<2;j++){closest(x.copy(y),a.rest);closest(y.copy(x),b.rest)}
   if(x.distanceToSquared(y)<.1089)list.push({a:e[i],b:e[i+1],pose:M().makeTranslation(x.lerp(y,.5))})
  }
  jointCache.set(h,list);return list
 }
 function nails(){
  pins.visible=xray;if(!xray)return
  sockets.length=0
  sockets.revision=(sockets.revision||0)+1
  for(let h=0;h<levels.length;h++)if(scanLevels[h]===1)sockets.push(...(jointCache.get(h)||buildSockets(h)))
  pins.count=0
  for(const e of sockets){
   const a=byId[e.a],b=byId[e.b]
   if(a.hidden||b.hidden||a.detached||b.detached)continue
   if(pins.count>=pins.instanceMatrix.count)break
   pins.setMatrixAt(pins.count++,e.pose)
  }
  if(pins.count){pins.instanceMatrix.clearUpdateRanges();pins.instanceMatrix.addUpdateRange(0,pins.count*16);pins.instanceMatrix.needsUpdate=true}
 }
 function reset(){
  dents.clear();pending.clear();scars.reset();tape.reset();rain.reset();bricks.reset();detail.clear();lastDetail.setScalar(Infinity);walls.clear();shards.reset();groups.clear();moving.clear();extras.clear()
  byId.length=plan.nodes.length;pieces.length=0
  settled.length=elapsedTime=trimAt=0;beds.clear();checkDeck=false
  loss.fill(0);levels.fill(-1);repack=true
  structure.count=0;scanDirty=pinsDirty=true;scanLevels.fill(0)
  movingLots.clear();changedLots.clear();visible=0;dirty.clear()
  for(const mesh of Object.values(batches)){
   mesh.count=0;mesh.items.length=0
   mesh.lo=mesh.hi=mesh.tintLo=mesh.tintHi=mesh.from=mesh.to=undefined
  }
  // Retain the immutable rest poses and both lot indexes. Clear every
  // mutable channel, including replay references and deformation history.
  for(const a of byId){
   a.idx=a.scanIdx=-1;a.current=a.rest
   a.hidden=a.detached=a.stressed=false
   a.history=a.record=null;a.refs=a.revision=a.scanGeneration=0
  }
  nails()
 }
 // Compact visible lots into one instanced draw per surface. Hysteresis
 // keeps the instance buffers stable when looking along a street.
 function cull(camera,quality){
  camera.getWorldDirection(view)
  const x=camera.position.x,z=camera.position.z
  const yawLen=Math.hypot(view.x,view.z),tan=Math.tan(camera.fov*Math.PI/360)
  const cos=Math.cos(Math.atan(tan*camera.aspect)+.26)
  const far=quality==='lite'?103:quality==='balanced'?137:173
  for(const s of plan.sites){
   const dx=s.x-x,dz=s.z-z,dist=Math.hypot(dx,dz),old=levels[s.id]
   const facing=yawLen<.52||dist<39||dx*view.x+dz*view.z>yawLen*(cos*dist-(old>0?27:18))
   const level=facing&&dist<far+(old>0?5:0)?(dist<43+(old===1?5:0)?1:dist<76+(old===2?5:0)?2:3):0
   if(xray){
    const next=level&&dist<78+(scanLevels[s.id]?5:0)?level:0
    if(next!==scanLevels[s.id]){scanLevels[s.id]=next;scanDirty=true}
   }
   if(level!==old){levels[s.id]=level;changedLots.add(s.id);repack=pinsDirty=true}
  }
  nearby(camera)
  scanFrame(x,z)
  if(!repack)return
  for(const [id,panel] of walls)visibility(id,panel)
  // Lots entering or leaving a distance band only touch their own slots.
  // A tail swap keeps each material dense without rebuilding the whole city.
  for(const h of movingLots)changedLots.add(h)
  for(const h of changedLots){
   const level=levels[h]
   for(const a of lotBatches[h]){
    const m=a.mesh,t=a.current.elements
    const include=!a.hidden&&(
     (level&&a.lod>=level)||(a.detached&&(x-t[12])**2+(z-t[14])**2<=55*55))
    let dst=a
    if(!include){
     if(a.idx<0)continue
     const i=a.idx
     a.idx=-1;visible--
     dst=m.items.pop()
     if(i===--m.count)continue
     dst.idx=i
    }else if(a.idx<0){a.idx=m.count++;visible++}
    else continue
    const i=dst.idx
    m.items[i]=dst
    m.geometry.attributes.restOrigin.setXYZ(i,dst.p.x,dst.p.y,dst.p.z)
    if(m===batches.wood)m.geometry.attributes.boardCount.setX(i,dst.boards)
    m.from=Math.min(m.from??i,i);m.to=Math.max(m.to??i,i)
    bake(dst,true)
   }
  }
  changedLots.clear()
  for(const m of Object.values(batches))if(m.from!=null){
   for(const attr of [m.geometry.attributes.restOrigin,m.geometry.attributes.boardCount]){
    if(!attr)continue
    upload(attr,m.from,m.to)
   }
   m.from=m.to=undefined
  }
  scars.cull();repack=false
 }
 // Drift changes the solver only. Keep the original mesh, texture, scale,
 // and replay track right through contact, rest and a later support loss.
 function retire(g){
  for(const a of g.items){
   tape.mark(a);a.hidden=true;bake(a)
   if(!a.shard&&a.idx>=0){repack=true;changedLots.add(a.p.lot)}
  }
 }
 function drift(ids,center,loc,q,v,spin,landed=false){
  const items=ids.map(i=>byId[i]),axis=V(...spin),speed=axis.length()
  const off=M().makeTranslation(-center[0],-center[1],-center[2])
  const first=items[0].p,frame=first.r?Q().copy(first.r):Q().setFromEuler(new T.Euler(first.rx,0,first.rz))
  const size=V(first.w,first.h,first.d),mid=V()
  let volume=0
  for(const a of items){
   if(a.current===a.rest)a.current=M()
   volume+=a.p.volume||a.p.w*a.p.h*a.p.d
  }
  // Multiple splinters can still share a single transform in grain space.
  if(items.length>1){
   const inv=frame.clone().invert(),lo=V(Infinity,Infinity,Infinity),hi=V(-Infinity,-Infinity,-Infinity)
   for(const {p} of items){
    direction.copy(p).addScaledVector(mid.fromArray(center),-1).applyQuaternion(inv)
    size.set(p.w,p.h,p.d).multiplyScalar(.5)
    lo.min(direction.sub(size));hi.max(direction.addScaledVector(size,2))
   }
   size.subVectors(hi,lo);mid.addVectors(hi,lo).multiplyScalar(.5)
  }
  const thin=Math.min(size.x,size.y,size.z)
  const normal=V().setComponent(thin===size.y?1:thin===size.x?0:2,1).applyQuaternion(frame)
  const priority=Math.sqrt(volume)*(first.mat==='wood'&&Math.max(size.x,size.y,size.z)>.5?2:1)
  const g={p:V(...loc),q:Q().fromArray(q),v:V(...v),axis:axis.normalize(),speed,items,off,frame,size,mid,
   normal,born:elapsedTime,priority,flat:null,bounced:landed,wait:0,base:null,surface:0}
  g.height=extent(g)
  if(landed){
   // The solver already found the rest transform, including uneven rubble
   // underneath it. Preserve both orientation and position on transfer.
   g.surface=ground(g,g.p.y-g.height+.08)
   g.fixed=true;g.v.set(0,0,0);g.speed=0
   pose(g);settled.push(g)
  }else pieces.push(g)
 }
 // Exact vertical support of an oriented box about the group pivot.
 function extent(g){
  const {x,y,z,w}=spinQ.multiplyQuaternions(g.q,g.frame)
  const a=2*(x*y+z*w),b=1-2*(x*x+z*z),c=2*(y*z-x*w)
  return .5*(g.size.x*Math.abs(a)+g.size.y*Math.abs(b)+g.size.z*Math.abs(c))
     -(g.mid.x*a+g.mid.y*b+g.mid.z*c)
 }
 function ground(g,above){
  const {x,z}=g.p,blockX=Math.round(x/60),blockZ=Math.round((z+12)/56)
  const u=Math.abs(x-blockX*60),v=Math.abs(z+12-blockZ*56)
  let h=Math.abs(blockX)<=2&&Math.abs(blockZ)<=2&&u<26&&v<24&&(u>=24||v>=22)?.069:.002
  g.base=null
  const deck=decks.get(tileKey(x,z))
  if(deck)for(const p of deck){
   const top=p.y+p.h*.5
   if(top>above+.025||top<=h||Math.abs(x-p.x)>p.w*.5||Math.abs(z-p.z)>p.d*.5)continue
   const a=byId[p.id]
   if(!a.hidden&&!a.detached){h=top;g.base=a}
  }
  return h
 }
 function unsupported(g){return g.base&&(g.base.hidden||g.base.detached)}
 // Rebuild shallow stacks only when the occupants change. A center sample
 // is enough for a loose chip. Never let coincident fragments form towers.
 function restHeight(g,commit=true){
  if(g.fixed)return g.p.y
  const key=(Math.floor(g.p.x*6)*8192+Math.floor(g.p.z*6))*1024+Math.floor(g.surface*16)
  const level=beds.get(key)||0
  if(commit)beds.set(key,Math.min(.35,level+Math.min(.17,Math.min(g.size.x,g.size.y,g.size.z)*.88)))
  return g.surface+level+g.height
 }
 function pose(g){
  transform(g,g.p,g.q)
 }
 function land(g){
  direction.copy(g.normal).applyQuaternion(g.q)
  if(direction.y<0)direction.negate()
  g.flat=Q().setFromUnitVectors(direction,axisUp).multiply(g.q)
  g.roll=.22
  g.v.set(0,0,0);g.speed=0
 }
 function advance(g,dt){
  if(g.flat&&unsupported(g)){g.flat=null;g.base=null}
  if(g.flat){
   g.q.slerp(g.flat,Math.min(1,dt/g.roll))
   g.roll-=dt;g.height=extent(g)
   const lower=g.surface+g.height
   const target=restHeight(g,false)
   g.p.y=Math.max(lower,g.p.y+(target-g.p.y)*Math.min(1,dt/(g.roll+dt)))
   if(g.roll>0)return false
   g.p.y=restHeight(g)
   return true
  }
  const before=g.p.y-g.height
  g.p.addScaledVector(g.v,dt);g.p.y-=6.75*dt*dt;g.v.y-=13.5*dt
  g.q.premultiply(spinQ.setFromAxisAngle(g.axis,g.speed*dt))
  g.height=extent(g)
  if(g.v.y>0)return false
  g.surface=ground(g,before)
  const contact=restHeight(g,false)
  if(g.p.y>contact)return false
  g.p.y=contact
  if(g.bounced||g.v.y> -2)land(g)
  else{g.bounced=true;g.v.multiplyScalar(.39);g.v.y*=-.61;g.speed*=.45}
  return false
 }
 // Soft limit protects recent nearby rubble under ordinary loads. The hard
 // reserve is for a continuous collapse, favoring visible, substantial parts.
 function trim(camera){
  let rebuild=checkDeck
  checkDeck=false
  if(settled.length>3200&&(elapsedTime>=trimAt||settled.length>4352)){
   trimAt=elapsedTime+2
   for(const g of settled){
    direction.subVectors(g.p,camera.position)
    const distance=direction.length(),behind=direction.dot(view)<-2
    const age=elapsedTime-g.born
    g.rank=g.priority/((1+distance*.04)*(1+age*.035))*(behind?.07:1)
    if(!behind&&distance<38&&age<20)g.rank+=10
   }
   const sorted=settled.slice().sort((a,b)=>a.rank-b.rank)
   let n=settled.length
   for(const g of sorted){
    if(n<=2900||n<=4000&&g.rank>=10)break
    retire(g);g.expired=true;n--;rebuild=true
   }
  }
  if(!rebuild)return
  beds.clear()
  let n=0
  for(const g of settled){
   if(g.expired)continue
   if(unsupported(g)){
    g.flat=null;g.fixed=false;g.base=null;pieces.push(g);continue
   }
   settled[n++]=g
   const h=restHeight(g)
   if(Math.abs(h-g.p.y)>.001){g.p.y=h;pose(g)}
  }
  settled.length=n
 }
 function tumble(dt,camera){
  if(dt<=0||tape.active)return
  trim(camera)
  // Only a new burst can overflow the airborne pool. Prefer not-yet-drawn
  // dust over interrupting a visible trajectory or losing a large board.
  if(pieces.length>2560){
   for(const g of pieces){
    direction.subVectors(g.p,camera.position)
    g.rank=g.priority/(1+direction.length()*.055)
    if(direction.dot(view)<-2)g.rank*=.065
    if(g.born<elapsedTime)g.rank+=.095
   }
   pieces.sort((a,b)=>b.rank-a.rank)
   while(pieces.length>2380)retire(pieces.pop())
  }
  elapsedTime+=dt
  // Cadence reduction affects only the cheapest airborne chips. Sleeping
  // debris never receives per-frame transforms or writes to the replay.
  const throttle=pieces.length>1100
  let end=0
  for(const g of pieces){
   g.wait+=dt
   if(throttle&&elapsedTime-g.born>dt&&g.priority<.09&&g.wait<.036&&(g.items[0].p.id+Math.floor(elapsedTime*60))%3){
    pieces[end++]=g;continue
   }
   const steps=Math.min(5,Math.ceil(g.wait*35))
   let done=false
   for(let i=0;i<steps&&!done;i++)done=advance(g,g.wait/steps)
   g.wait=0;pose(g)
   if(done)settled.push(g)
   else pieces[end++]=g
  }
  pieces.length=end
 }
 function paneFall(id,first,focus,force){
  const p=plan.nodes[id],r=Q().setFromEuler(new T.Euler(p.rx,0,p.rz)),origin=V(...focus)
  const hit=origin.clone().sub(p).applyQuaternion(r.clone().invert())
  const cells=splitPane(p,hit,false,id,true)
  for(let j=0;j<cells.length;j++){
   const {offset,w,h,d,faces,volume}=cells[j],c=offset.clone().applyQuaternion(r).add(p)
   const chip={...p,id:first+j,w,h,d,volume,parent:id,r,faces,transient:true,
    x:c.x,y:c.y,z:c.z,originalSize:[p.w,p.h,p.d],uvOffset:offset.toArray()}
   put(chip,true)
   const v=c.clone().sub(origin),length=v.length()
   v.normalize().multiplyScalar(.63+Math.min(7,force/(1+length)))
   const a=(id*7+j)*2.39996
   v.x+=Math.sin(a)*.53;v.z+=Math.cos(a)*.53;v.y+=.35
   drift([chip.id],c.toArray(),c.toArray(),[0,0,0,1],v.toArray(),[Math.cos(a)*3,1.73,Math.sin(a)*4])
  }
 }
 function accept(changes,buf,j){
  let drifting
  for(const change of changes)if(change[0]==='drift'){
   drifting??=new Set()
   for(const i of change[1])drifting.add(i)
  }
  let instant=0
  for(const change of changes){
   const [op,id,ids,center]=change
   if(op==='paneFall')paneFall(...change.slice(1))
   if(op==='drift')drift(...change.slice(1))
   if(op==='gone')for(const i of id){
    const a=byId[i]
    if(i<plan.nodes.length){
     loss[a.p.lot]++;movingLots.add(a.p.lot)
     if(a.p.role==='floor'||a.p.role==='foundation')checkDeck=true
    }
    tape.mark(a);a.detached=true;if(a.p.core&&(xray||a.shard))bake(a,true)
   }
   if(op==='scar'){const a=byId[id];tape.mark(a);scars.stain(a,ids);dents.add(a)}
   if(op==='bond')bond(id,ids)
   if(op==='brick')put(id,true)
   if(op==='brickDust')rain.add(id)
   if(op==='takeBrick')rain.take(id)
   if(op==='extra'){
    id.transient=!!drifting?.has(id.id)
    const wait=id.transient&&!id.anchored&&drifting.size>240&&++instant>80
    put(id,!id.anchored,false,wait)
   }
   if(op==='hide'){
    const a=byId[id]
    if(id<plan.nodes.length&&(a.p.role==='floor'||a.p.role==='foundation'))checkDeck=true
    tape.mark(a);a.hidden=true;bake(a)
    if(!a.shard&&a.idx>=0){repack=true;changedLots.add(a.p.lot)}
   }
   if(op==='strain'){tape.mark(byId[id]);byId[id].stressed=true;bake(byId[id],true)}
   if(op==='sag'){
    const a=byId[id]
    if(a&&!a.hidden&&!a.detached){
     const [dx,dy,dz,rx,rz]=ids,p=a.p
     if(a.current===a.rest)a.current=M()
     a.current.makeRotationFromEuler(new T.Euler(rx,0,rz)).multiply(a.rest).setPosition(p.x+dx,p.y+dy,p.z+dz)
     tape.mark(a);bake(a)
    }
   }
   if(op==='body'){
    const g={p:V(),q:Q(),pos:V(),quat:Q(),off:M().makeTranslation(-center[0],-center[1],-center[2]),items:ids.map(i=>byId[i]),fresh:true}
    for(const a of g.items)if(a.current===a.rest)a.current=M()
    groups.set(id,g)
   }
   if(op==='drop'){moving.delete(id);groups.delete(id)}
  }
  if(changes.length){
   for(const [i,panel] of detail){
    const a=byId[i]
    if(a.hidden||a.detached||a.current!==a.rest)retireDetail(i,panel)
   }
   if(changes.some(c=>c[0]==='gone'||c[0]==='hide'))pinsDirty=true
  }
  for(let i=0;i<j;i+=8){
   const id=buf[i],g=groups.get(id);if(!g)continue
   if(!g.fresh&&g.p.x===buf[i+1]&&g.p.y===buf[i+2]&&g.p.z===buf[i+3]&&
      g.q.x===buf[i+4]&&g.q.y===buf[i+5]&&g.q.z===buf[i+6]&&g.q.w===buf[i+7])continue
   g.p.fromArray(buf,i+1);g.q.fromArray(buf,i+4)
   if(g.fresh){g.pos.copy(g.p);g.quat.copy(g.q);g.fresh=false}
   moving.set(id,g)
  }
 }
 function upload(attr,lo,hi){
  const prev=attr.updateRanges[0],k=attr.itemSize
  const start=prev?Math.min(prev.start,lo*k):lo*k
  const end=prev?Math.max(prev.start+prev.count,(hi+1)*k):(hi+1)*k
  attr.clearUpdateRanges();attr.addUpdateRange(start,end-start);attr.needsUpdate=true
 }
 function draw(dt,camera,quality,elapsed){
  cull(camera,quality);finishDents(camera);tumble(elapsed,camera)
  const alpha=1-Math.exp(-dt*74)
  if(!tape.active)for(const [id,g] of moving){
   g.pos.lerp(g.p,alpha);g.quat.slerp(g.q,alpha)
   if(g.pos.distanceToSquared(g.p)<1e-7&&Math.abs(g.quat.dot(g.q))>.9999999){moving.delete(id);g.pos.copy(g.p);g.quat.copy(g.q)}
   transform(g,g.pos,g.quat)
  }
  stageChips()
  if(scanChanged){
   for(const attr of [structure.instanceMatrix,structure.instanceColor]){
    attr.clearUpdateRanges()
    if(structure.count){attr.addUpdateRange(0,structure.count*attr.itemSize);attr.needsUpdate=true}
   }
   scanChanged=false
  }
  for(const mesh of dirty){
   if(mesh.tintLo!=null){
    upload(mesh.instanceColor,mesh.tintLo,mesh.tintHi)
    mesh.tintLo=mesh.tintHi=undefined
   }
   upload(mesh.instanceMatrix,mesh.lo,mesh.hi)
   mesh.lo=mesh.hi=undefined
  }
  dirty.clear();shards.flush();rain.update(elapsed,camera.position);bricks.flush()
 }
 // New instances already start clean. Reserve full reset for rebuilds.
 yield
 let start=performance.now()
 for(let i=0;i<plan.nodes.length;i++){
  put(plan.nodes[i])
  if((i&1023)===1023&&performance.now()-start>6){yield;start=performance.now()}
 }
 for(let h=0;h<lotEdges.length;h++){
  buildSockets(h)
  if(performance.now()-start>6){yield;start=performance.now()}
 }
 nails()
 // Invisible templates hold shared program references across resets and
 // temporary gaps in debris. No sample damage enters the world or tape.
 let prepared=false
 function warm(){
  if(prepared)return
  prepared=true
  const group=new T.Group()
  group.name='Damage program cache';group.visible=false
  scars.warm(group);shards.warm(group);bricks.warm(group)
  group.traverse(o=>{o.frustumCulled=false})
  scene.add(group)
  return group
 }
 return {warm,reset,accept,draw,tape,get pendingDents(){return dents.size},get pendingChips(){return pending.size},pickBrick:rain.pick,byId,pins,sockets,batches,structure,loss,get visible(){return xray?structure.count:visible},get drifting(){return pieces.length+rain.count},get settled(){return settled.length},get visualBricks(){return rain.count},
  setX(x){
   if(x===xray)return
   xray=x
   for(const m of Object.values(batches))m.visible=!x
   structure.visible=pins.visible=x
   scanDirty=pinsDirty=true
   scars.setX(x);shards.setX(x);rain.setX(x)
   // Only load-bearing masonry uses a per-cell tint. Cosmetic debris
   // stays in its original slots, including the close-up wall previews.
   for(const a of extras)if(!a.hidden)bake(a,true)
  }}
}
