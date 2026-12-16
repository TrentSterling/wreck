import * as T from './three.module.js'

// Only hit panels leave the instanced batches. Sample the original profile
// in local space so the damage follows a moving rig and survives replay.
const Y=new T.Vector3(0,1,0),bare=new T.Color(0x746b61)
export function crumple(a,parts,rect,shell){
 const yaw=a.tip&&a.kind!=='dozer'?a.swing:0
 const dents=a.marks.map(([x,y,z,k,d,s])=>({
  center:new T.Vector3(x,y,z).applyAxisAngle(Y,yaw),
  push:new T.Vector3().setComponent(k,d).applyAxisAngle(Y,yaw),s,r:.425+.592*s
 }))
 const keep=[],xyz=[],indices=[],colors=[],uvs=[],p=new T.Vector3(),delta=p.clone(),size=p.clone()
 const tint=new T.Color(),base=new T.Color(),inv=new T.Matrix4()
 for(const part of parts){
  const [mesh,c,m,type]=part
  if(mesh!==rect&&mesh!==shell||type===3){keep.push(part);continue}
  size.setFromMatrixScale(m);inv.copy(m).invert()
  const local=dents.filter(({center,r})=>{
   p.copy(center).applyMatrix4(inv)
   return Math.hypot(...['x','y','z'].map(k=>Math.max(0,Math.abs(p[k])-.5)*size[k]))<r
  })
  if(!local.length){keep.push(part);continue}
  const seg=len=>Math.max(1,Math.min(46,Math.ceil(len/.151)))
  const g=new T.BoxGeometry(1,1,1,seg(size.x),seg(size.y),seg(size.z))
  const {position,normal,uv}=g.attributes,idx=xyz.length/3
  base.set(c)
  for(let i=0;i<position.count;i++){
   p.fromBufferAttribute(position,i)
   if(mesh===shell){
    const x=p.x,z=p.z,k=Math.max(0,Math.abs(x)+Math.abs(z)-.93)
    p.x=(x-.5*Math.sign(x)*k)*(1-.042*(p.y+.5))
    p.z=(z-.5*Math.sign(z)*k)*(1-.046*(p.y+.5))
   }
   p.applyMatrix4(m);delta.set(0,0,0)
   let strain=0,wear=0
   for(const {center,push,s,r} of local){
    const u=p.distanceToSquared(center)/(r*r)
    if(u>=1)continue
    // Crush the core, lift a rolled lip, then crease oblique ribs.
    const fade=(1-u)**2,lip=Math.max(0,1-Math.abs(u-.54)*4.7)
    const fold=Math.sin(21*p.y+10*p.z-13*p.x)*Math.sin(13*p.y+17*p.z+9*p.x)
    delta.addScaledVector(push,((.068+.32*s)*fade-.052*s*lip+.129*s*fold*(1-u)))
    delta.y+=.073*s*fold*fade
    strain=Math.max(strain,fade*s)
    wear=Math.max(wear,Math.abs(fold)*s*(1-u))
   }
   p.add(delta.clampLength(0,.61));xyz.push(p.x,p.y,p.z)
   tint.copy(base).multiplyScalar(.94-Math.min(.82,strain*.71))
   tint.lerp(bare,Math.min(.89,Math.max(0,wear-.22)*2.1))
   colors.push(tint.r,tint.g,tint.b)
   uvs.push(uv.getX(i)*(normal.getX(i)?size.z:size.x),uv.getY(i)*(normal.getY(i)?size.z:size.y))
  }
  for(const index of g.index.array)indices.push(idx+index)
  g.dispose()
 }
 if(!xyz.length)return {keep}
 const g=new T.BufferGeometry()
 for(const [name,data,n] of [['position',xyz,3],['color',colors,3],['uv',uvs,2]])g.setAttribute(name,new T.Float32BufferAttribute(data,n))
 g.setIndex(indices);g.computeVertexNormals()
 return {keep,geometry:g}
}
