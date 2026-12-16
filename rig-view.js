import * as T from './three.module.js'

const V=()=>new T.Vector3()
const up=V().set(0,1,0),axis=V(),mid=V(),size=V(),rot=new T.Quaternion(),matrix=new T.Matrix4(),color=new T.Color()
const a=V(),b=V(),c=V(),d=V()
const amber=0xffb528,graphite=0x273544,white=0xfcffff,teal=0x56fff1
// Fixed-size instance pools. A rig can have 64 links, 24 motors, 64 locks
// and a pending selection. Draw cost is independent of the rope tessellation.
export class RigView {
 constructor(scene){
  this.scene=scene;this.time=0;this.batches=[]
  const batch=(geo,num)=>{
   const mat=new T.MeshBasicMaterial({toneMapped:false})
   const mesh=new T.InstancedMesh(geo,mat,num)
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
   mesh.setColorAt(0,color.set(white));mesh.instanceColor.setUsage(T.DynamicDrawUsage)
   mesh.frustumCulled=false;mesh.count=0;mesh.visible=false
   this.batches.push(mesh);scene.add(mesh)
   return mesh
  }
  this.lines=batch(new T.CylinderGeometry(1,1,1,8),1024)
  this.pins=batch(new T.IcosahedronGeometry(1,0),512)
  this.jets=batch(new T.CylinderGeometry(.05,1,1,9),64)
 }
 reset(){for(const m of this.batches){m.count=0;m.visible=false}}
 dispose(){
  for(const m of this.batches){this.scene.remove(m);m.geometry.dispose();m.material.dispose();m.dispose()}
 }
 draw(mesh,p,q,s,tint){
  const i=mesh.count++
  mesh.setMatrixAt(i,matrix.compose(p,q,s))
  mesh.setColorAt(i,color.set(tint))
 }
 pin(p,r,tint){this.draw(this.pins,p,rot.identity(),size.setScalar(r),tint)}
 rod(p,q,r,tint,mesh=this.lines){
  axis.subVectors(q,p)
  const h=axis.length()
  if(h<1e-5)return
  this.draw(mesh,mid.lerpVectors(p,q,.5),rot.setFromUnitVectors(up,axis.divideScalar(h)),size.set(r,h,r),tint)
 }
 update(data,dt=1/60){
  this.reset()
  if(!data?.length)return
  this.time+=dt
  for(const [type,from,to,info] of data){
   a.fromArray(from)
   if(type==='ice'){
    this.pin(a,.125,0x40bfff)
    this.pin(a,.092,white)
    for(let k=0;k<3;k++)this.rod(c.copy(a).setComponent(k,a.getComponent(k)-.205),d.copy(a).setComponent(k,a.getComponent(k)+.205),.02,0xc2ffff)
    continue
   }
   b.fromArray(to)
   if(type==='jet'){
    this.rod(a,c.copy(a).addScaledVector(b,.24),.112,graphite)
    this.rod(c.copy(a).addScaledVector(b,.05),d.copy(a).addScaledVector(b,.165),.12,amber)
    this.rod(c.copy(a).addScaledVector(b,.215),d.copy(a).addScaledVector(b,.3),.135,info?teal:graphite)
    if(info){
     const pulse=.93+Math.sin(this.time*57)*.13
     this.rod(d,c.copy(a).addScaledVector(b,pulse),.117,0x1ec9ff,this.jets)
     this.rod(d,c.copy(a).addScaledVector(b,pulse*.77),.126,white,this.jets)
    }
    continue
   }
   if(type==='pick'){
    this.pin(a,.14+.025*Math.sin(this.time*9),teal)
    this.pin(b,.082,white)
    const cuts=Math.min(36,Math.ceil(a.distanceTo(b)*3))
    for(let n=0;n<cuts;n++)this.rod(c.lerpVectors(a,b,n/cuts),d.lerpVectors(a,b,(n+.55)/cuts),.015,teal)
    continue
   }
   this.pin(a,.097,amber);this.pin(b,.097,amber)
   if(type==='rope'){
    // Slack is cosmetic. The two endpoints and maximum reach come from Rapier.
    const slack=.42*Math.sqrt(Math.max(0,info*info-a.distanceToSquared(b)))
    c.copy(a)
    for(let n=1;n<=12;n++){
     const t=n/12
     d.lerpVectors(a,b,t);d.y-=4*t*(1-t)*slack
     this.rod(c,d,.026,n%2?0xe5b660:0xb3803e)
     c.copy(d)
    }
   }else{
    this.rod(a,b,.036,graphite)
    if(type==='hinge'){
     c.fromArray(info).multiplyScalar(.22)
     d.copy(b).sub(c);c.add(b)
     this.rod(c,d,.069,teal);this.pin(c,.085,graphite);this.pin(d,.085,graphite)
    }else{
     this.rod(c.lerpVectors(a,b,.36),d.lerpVectors(a,b,.64),.047,amber)
    }
   }
  }
  for(const m of this.batches)if(m.count){
   m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true;m.visible=true
  }
 }
}
