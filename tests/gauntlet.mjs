// Same input stream against either checkout. Run each revision in a new process.
// Timings are separated by thread. This is CPU submission, not GPU or browser FPS.
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const root=pathToFileURL(resolve(process.argv[2]||'.')+'/docs/')
let seed=55
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const [T,{cityPlan},{Simulation,init},{Features},{buildStreet},{buildRenderer},{packFaces,unpackFaces,transfers},{scanner},{SceneryView},{FleetView},{HazardsView}]=await Promise.all(
 ['three.module','city','simulation','features','street','render','transfer','scan','scenery-view','fleet-view','hazards-view'].map(x=>import(new URL(x+'.js',root))))
const target={firstChild:{},lastChild:{}}
global.document={getElementById:()=>target,body:{classList:{toggle(){}}},createElement(){
 return {getContext(){return new Proxy({canvas:this,createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})})}}
}}
const now=()=>performance.now(),round=x=>+x.toFixed(2),cpu=()=>{const t=process.threadCpuUsage();return (t.user+t.system)/1000}
const v=(...a)=>new T.Vector3(...a),scene=new T.Scene(),cam=new T.PerspectiveCamera(66,16/9,.103,210)
const times={},time=(name,fn)=>{const t=now(),value=fn();times[name]=round(now()-t);return value}
await init()
const plan=time('plan',cityPlan),boxes=[],street=time('street',()=>buildStreet(scene,(...box)=>boxes.push(box)))
const houses=time('renderer',()=>buildRenderer(scene,plan))
if(houses.warm)time('templates',()=>houses.warm())
const props=new SceneryView(scene,street),fleet=new FleetView(scene,cam),fire=new HazardsView(scene,houses),scan=scanner(scene,houses)
const physicsPlan=structuredClone(plan)
const spawn=[-58.88,1.01,-132.04]
function build(){
 const sim=new Simulation(physicsPlan,boxes,spawn)
 new Features(sim,street)
 return sim
}
let s=time('simulation',build)
console.log(JSON.stringify({scene:'build',...times,props:street.length,colliders:s.world.colliders.len()}))
let xray=false,clock=0
function toggle(){xray=!xray;scan.toggle(xray)}
function snapshot(){
 const buf=new Float32Array(s.bodies.size*8)
 let j=0
 for(const g of s.bodies.values()){
  const sleep=g.frozen||g.rb.isSleeping()
  if(sleep&&g.sleep)continue
  g.sleep=sleep
  const t=g.rb.translation(),q=g.rb.rotation()
  buf[j++]=g.id;buf[j++]=t.x;buf[j++]=t.y;buf[j++]=t.z;buf[j++]=q.x;buf[j++]=q.y;buf[j++]=q.z;buf[j++]=q.w
 }
 const polygons=packFaces(s.changes)
 const d=structuredClone({buf,j,polygons,changes:s.changes,events:s.events,extras:s.features.snapshot(),focus:xray?s.inspect():null},
  {transfer:transfers?transfers(buf,polygons,s.changes):polygons?[buf.buffer,polygons.buffer]:[buf.buffer]})
 s.changes=[];s.events=[]
 return d
}
const frustum=new T.Frustum(),pv=new T.Matrix4()
function triangles(){
 scene.updateMatrixWorld();cam.updateMatrixWorld()
 frustum.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 let tris=0,calls=0
 scene.traverseVisible(m=>{
  if(!m.isMesh||m.frustumCulled&&!frustum.intersectsObject(m))return
  const g=m.geometry,n=m.isInstancedMesh?m.count:g.isInstancedBufferGeometry?g.instanceCount:1
  if(!n)return
  tris+=Math.min(g.drawRange.count,g.index?.count??g.attributes.position.count)*n/3
  calls++
 })
 return [Math.round(tris),calls]
}
function parity(){
 const hash=createHash('sha256')
 hash.update(s.graph.gone).update(s.graph.failed).update(s.graph.hp)
 const body=new Float32Array(s.bodies.size*8)
 let j=0
 for(const g of s.bodies.values()){
  const t=g.rb.translation(),q=g.rb.rotation()
  body.set([g.id,t.x,t.y,t.z,q.x,q.y,q.z,q.w],j);j+=8
 }
 assert(body.every(Number.isFinite))
 hash.update(body)
 return hash.digest('hex').slice(0,16)
}
function audit(){
 assert(s.cutError<1e-7&&s.rejectedCuts===0)
 for(const set of [s.world.bodies,s.world.colliders,s.world.impulseJoints,s.world.multibodyJoints]){
  const all=set.getAll()
  if(set.raw.len)assert.equal(all.length,set.raw.len())
  assert(all.every(o=>set.raw.contains(o.handle)))
 }
 for(const b of Object.values(houses.batches)){
  assert.equal(b.items.length,b.count)
  assert(b.items.every((a,i)=>a.idx===i&&a.mesh===b))
 }
}
function report(list){
 const a=list.sort((a,b)=>a-b),p=q=>round(a[Math.ceil(q*a.length)-1])
 return [p(.5),p(.95),p(.99),p(1),a.filter(x=>x>16.67).length]
}
function run(scene,count,action=()=>{}){
 const workCpu=[],viewCpu=[],work=[],view=[],physics=[],handoff=[],switches=[],tr=[],draws=[]
 let peak=0,worst=0,at=0,maxPending=0,chipPeak=0,chipAge=0,maxAge=0,start=cpu()
 for(let i=0;i<count;i++){
  const tickStart=cpu(),begin=now()
  action(i)
  s.step()
  const afterStep=now(),d=snapshot(),split=now()
  const mainStart=cpu()
  unpackFaces(d.changes,d.polygons)
  houses.accept(d.changes,d.buf,d.j);scan.update(d.focus)
  cam.position.copy(s.player.translation());cam.position.y+=.795
  const swap=scene==='scan'&&i%3===0
  const pressed=swap?now():0
  if(swap)toggle()
  houses.draw(1/60,cam,'high',1/60);scan.draw(cam.position)
  props.update(d.extras.scenery,1/60);fleet.update(d.extras.fleet);fire.update(d.extras.hazards,1/60,xray)
  clock+=1/60;houses.tape.sample(clock,d.extras,cam.position.toArray())
  const end=now()
  workCpu.push(mainStart-tickStart);viewCpu.push(cpu()-mainStart)
  work.push(split-begin);physics.push(s.physics);handoff.push(split-afterStep);view.push(end-split)
  if(swap)switches.push(end-pressed)
  maxPending=Math.max(maxPending,houses.pendingDents||0)
  chipPeak=Math.max(chipPeak,houses.pendingChips||0)
  maxAge=Math.max(maxAge,chipAge=houses.pendingChips?chipAge+1:0)
  if(end-split>worst){at=i;worst=end-split}
  if(swap){
   if(houses.structure){
    assert.equal(houses.structure.visible,xray)
    assert(Object.values(houses.batches).every(m=>m.visible===!xray))
    if(xray)assert(houses.structure.count>0)
   }
   assert.equal(houses.pins.visible,xray)
  }
  if(i%13===0){
   const [n,c]=triangles();tr.push(n);draws.push(c)
  }
  peak=Math.max(peak,s.bodies.size)
  for(const b of Object.values(houses.batches))b.instanceMatrix.clearUpdateRanges()
 }
 const cpuMs=round(cpu()-start)
 audit()
 console.log(JSON.stringify({scene,count,cpuMs,workCpu:report(workCpu),viewCpu:report(viewCpu),work:report(work),physics:report(physics),view:report(view),handoff:report(handoff),...(switches.length?{swap:report(switches)}:{}),worstViewTick:at,chipPeak,maxAge,maxPending,pending:houses.pendingDents||0,tris:report(tr)[0],calls:report(draws)[0],peak,colliders:s.world.colliders.len(),detached:s.destroyed,fractures:s.fractures,broken:s.graph.broken,signature:parity()}))
}
try{
 cam.rotation.y=.405
 run('spawn',90)
 const eye=v().copy(s.player.translation()).add(v(0,.795,0)),dir=v(-Math.sin(.405),.012,-Math.cos(.405)).normalize()
 run('column',100,i=>{if(i<=69&&i%23===0)s.fire(0,eye,dir)})
 run('gallery',120,i=>{if(!i)for(const x of [-3.6,3.6,0])s.explode(v(-60+x,2.6,-137.35))})
 run('crane',90,i=>{if(!i)s.travel(-75,-103);if(i===8||i===20)s.explode(v(i===8?-79:-71,2,-108))})
 run('brick',90,i=>{if(!i)s.travel(-60,-103);if(i%25===10)s.explode(v(-60+i*.032,1.5,-108))})
 run('street',150,i=>{if(!i)s.travel(0,16);if(i===8)for(const x of [-15,0,15,3.6,-3.6])s.explode(v(x,Math.abs(x)===3.6?2:1.6,4.3))})
 run('scan',72,i=>{cam.rotation.y=i*.09})
 run('storm',180,i=>{if(!i)s.twister.act('tornado',v(0,10,16),v(0,-.5,-1).normalize());if(i%32===0)s.explode(v(-13+i*.17,2,0))})
 run('cooldown',150,i=>{if(!i)s.twister.act('clear');cam.rotation.y=i*.047})
 assert(!houses.pendingChips,'chip backlog left at end of cooldown')
 assert(!houses.pendingDents,'visual backlog left at end of cooldown')
 const before=parity()
 time('seek',()=>{houses.tape.open();for(const q of [.5,0,.9,.2,1]){const t=houses.tape; t.seek(t.start+q*(t.end-t.start));houses.draw(0,cam,'high',0)}houses.tape.close()})
 assert.equal(before,parity())
 console.log(JSON.stringify({scene:'replay',ms:times.seek,samples:houses.tape.count}))
 time('reset',()=>{s.dispose();houses.reset();props.reset();fleet.reset();fire.reset();s=build()})
 console.log(JSON.stringify({scene:'reset',ms:times.reset}))
 run('restart',36)
 assert.equal(s.destroyed,0)
}finally{s.dispose()}
