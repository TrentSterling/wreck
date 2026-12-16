import * as T from './three.module.js'

const zero=new T.Matrix4().makeScale(0,0,0),one=new T.Vector3(1,1,1)
const colors=[0xa4bb38,0x90b54d,0x477c2f,0x6c9e46,0xc8b640,0x61803b,0xa7ce43]
const leafCount=620

export class SceneryView{
 constructor(scene,descriptors=[]){
  const street=this.street=scene.getObjectByName('Sycamore Avenue')
  this.screened=[];this.foliage=[]
  for(let i=0;i<descriptors.length;i++){
   const p=descriptors[i]
   if(p.kind==='trunk'||p.kind==='limb')this.foliage.push(i)
  }
  this.parts=descriptors;this.cache=[];this.changed=new Set();this.gone=new Set()
  this.dark=new Set();this.dirty=new Map();this.copies=new Map()
  this.batches=new Map(street.children.map(m=>[m.name.slice(10),m]))
  this.slabs=[0,1].map(i=>this.batches.get('slab '+i));this.turn=new T.Matrix4()
  this.matrix=new T.Matrix4();this.world=new T.Matrix4()
  this.pos=new T.Vector3();this.rot=new T.Quaternion();this.size=new T.Vector3();this.euler=new T.Euler()
  const leaf=new T.BufferGeometry()
  leaf.setAttribute('position',new T.Float32BufferAttribute([
   -.39,0,0, 0,.15,1, 0,0,-1, 0,.15,1,.39,0,0,0,0,-1
  ],3));leaf.computeVertexNormals()
  const leaves=this.leaves=new T.InstancedMesh(leaf,new T.MeshLambertMaterial({side:T.DoubleSide}),leafCount)
  for(let i=0;i<leafCount;i++)leaves.setColorAt(i,new T.Color(colors[i%colors.length]))
  leaves.name='Loose leaves';leaves.frustumCulled=false
  leaves.instanceMatrix.setUsage(T.DynamicDrawUsage);leaves.count=0;street.add(leaves)
 }
 refs(id){
  if(!this.cache[id]){
   const p=this.parts[id]
   this.cache[id]=this.street.userData.pieces[id].map(([key,i])=>{
    const mesh=this.batches.get(key),original=new T.Matrix4()
    mesh.getMatrixAt(i,original)
    const local=original.clone()
    local.elements[12]-=p.x;local.elements[13]-=p.y;local.elements[14]-=p.z
    return {key,i,mesh,original,local}
   })
  }
  return this.cache[id]
 }
 put(mesh,i,m){
  mesh.setMatrixAt(i,m)
  const range=this.dirty.get(mesh)
  if(!range)this.dirty.set(mesh,[i,i])
  else{range[0]=Math.min(range[0],i);range[1]=Math.max(range[1],i)}
 }
 flush(){
  for(const [mesh,[lo,hi]] of this.dirty){
   const attr=mesh.instanceMatrix
   const pending=attr.updateRanges[0]
   const start=pending?Math.min(lo*16,pending.start):lo*16
   const end=pending?Math.max((hi+1)*16,pending.start+pending.count):(hi+1)*16
   attr.clearUpdateRanges();attr.addUpdateRange(start,end-start);attr.needsUpdate=true
  }
  this.dirty.clear()
 }
 original(id,hide=false){
  for(const {mesh,i,original} of this.refs(id))this.put(mesh,i,hide?zero:original)
 }
 // A duplicated prop needs additional instances, never another copy of the
 // original city. Only allocate a buffer for a batch after the first clone.
 copy(ref,matrix){
  const {mesh,i}=ref,key=ref.key.split('@',1)[0]
  if(!this.copies.has(key)){
   const capacity=key==='twigs'||key==='flowers'||key==='pipe'||key==='tubes'?2048:512
   const extra=new T.InstancedMesh(mesh.geometry,mesh.material,capacity)
   extra.castShadow=mesh.castShadow;extra.receiveShadow=mesh.receiveShadow
   extra.frustumCulled=false;extra.count=0
   this.copies.set(key,extra);this.street.add(extra)
  }
  const target=this.copies.get(key),idx=target.count
  if(idx>=target.instanceMatrix.count)return
  target.setColorAt(idx,new T.Color().fromBufferAttribute(mesh.instanceColor,i))
  target.instanceColor.needsUpdate=true;target.material=mesh.material
  this.put(target,idx,matrix);target.count++
 }
 flutter(id,p,age){
  if(age>165||this.leaves.count>=leafCount)return
  const t=age/60
  for(let j=0;j<17&&this.leaves.count<leafCount;j++){
   const phase=id*.87+j*2.4,a=phase+Math.sin(t*3+j)*.53
   const s=(.25+Math.abs(Math.cos(j*11.1))*.84)*(p.w*.46+t*1.85)
   const h=Math.max(.055,this.pos.y+.14+t*1.14+Math.sin(phase)*.67-1.22*t*t+.13*Math.sin(phase+t*4))
   const w=(.063+.036*(1+Math.sin(phase*8)))*Math.min(1,(165-age)/32)
   this.matrix.makeRotationFromEuler(this.euler.set(phase+t*5,a*3,t*4+j))
   this.matrix.scale(this.size.set(w*1.24,w,w))
   this.matrix.setPosition(this.pos.x+Math.sin(a)*s,h,this.pos.z+Math.cos(a)*s)
   this.leaves.setMatrixAt(this.leaves.count++,this.matrix)
  }
 }
 // Only cut away branches and trunks between the chase camera and cab.
 // All poses and collisions remain intact, including for replay scrubbing.
 screen(camera,vehicle){
  const [x,y,z]=vehicle.position
  const dx=x-camera.x,dy=y+.9-camera.y,dz=z-camera.z
  const dd=dx*dx+dy*dy+dz*dz
  if(dd<1)return
  for(const i of this.foliage){
   const p=this.parts[i],ax=p.x-camera.x,az=p.z-camera.z
   if(ax*ax+az*az>dd+60||this.gone.has(i)||this.changed.has(i))continue
   const ay=p.y-camera.y,t=Math.max(0,Math.min(.92,(dx*ax+dy*ay+dz*az)/dd))
   const r=Math.max(p.w,p.h,p.d)*.78+.85
   if((ax-dx*t)**2+(ay-dy*t)**2+(az-dz*t)**2>r*r)continue
   this.original(i,true);this.screened.push(i)
  }
  this.flush()
 }
 update(data,dt){
  for(const i of this.screened)this.original(i)
  this.screened.length=0
  if(!data)return
  const {poses,gone,dark=[]}=data
  const lamps=new Set(dark)
  const light=(id,on)=>{
   const ref=this.refs(id).find(r=>r.key==='bulbs')
   ref.mesh.setColorAt(ref.i,new T.Color(on?0xffefb8:0x394458))
   ref.mesh.instanceColor.needsUpdate=true
  }
  for(const id of lamps)if(!this.dark.has(id))light(id,false)
  for(const id of this.dark)if(!lamps.has(id))light(id,true)
  this.dark=lamps
  this.leaves.count=0
  for(const mesh of this.slabs)mesh.count=0
  for(const mesh of this.copies.values())mesh.count=0
  const next=new Set(),removed=new Set(gone)
  for(const id of this.gone)if(!removed.has(id))this.original(id)
  for(const id of removed)if(!this.gone.has(id))this.original(id,true)
  this.gone=removed
  for(let k=0;k<poses.length;k+=9){
   const id=poses[k],index=id%this.parts.length,p=this.parts[index],age=poses[k+8],clone=id!==index
   if(!clone)next.add(index)
   this.pos.fromArray(poses,k+1);this.rot.fromArray(poses,k+4)
   this.world.compose(this.pos,this.rot,one)
   if(p.kind==='tile'||p.kind==='split'){
    if(!this.changed.has(index))this.original(index,true)
    const target=this.slabs[+(p.kind==='split')]
    if(target.count<target.instanceMatrix.count)
     this.put(target,target.count++,this.world.multiply(this.turn.makeRotationY(p.turn)))
    continue
   }
   const leaf=p.kind==='limb'||p.kind==='shrub'
   for(const ref of this.refs(index)){
    const {mesh,key,i,local}=ref
    if(key==='contact'){
     if(!clone&&!this.changed.has(index))this.put(mesh,i,zero)
     continue
    }
    this.matrix.multiplyMatrices(this.world,local)
    if(leaf&&key!=='tubes'&&!key.startsWith('tubes@')){
     const s=Math.max(p.kind==='shrub'?.52:.04,1-age/75)
     this.matrix.scale(this.size.set(s,s,s))
     for(let j=12;j<15;j++)this.matrix.elements[j]=this.world.elements[j]+s*(this.matrix.elements[j]-this.world.elements[j])
    }
    if(clone)this.copy(ref,this.matrix)
    else this.put(mesh,i,this.matrix)
   }
   if(leaf)this.flutter(id,p,age)
  }
  for(const id of this.changed)if(!next.has(id)&&!removed.has(id))this.original(id)
  this.changed=next
  if(this.leaves.count)this.leaves.instanceMatrix.needsUpdate=true
  this.flush()
 }
 reset(){
  this.update({poses:[],gone:[]},0)
 }
}
