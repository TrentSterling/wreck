import * as T from './three.module.js'
import {courses} from './courses.js'

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const axes=[V(1),V(0,1),V(0,0,1)]
const hash=i=>{
 i=Math.imul(i^(i>>>16),0x7feb352d)
 i=Math.imul(i^(i>>>15),0x846ca68b)
 return (i^(i>>>16))>>>0
}

// Cut a small set of reusable meshes. The normal and UV seams follow the
// chipped planes. There is no per-brick tessellation or texture allocation.
function firedClay(variant,fromWall){
 let seed=variant+42
 const rnd=()=>hash(++seed)/4294967296
 const corners=[],worn=[]
 // Three vertices per corner. The middle of each face stays flat enough for
 // a regular joint. Chipped corners pull the adjacent edges back unevenly.
 const size=[.212,.071,.101]
 for(let i=0;i<8;i++){
  const wide=i===((variant*3+2)%8)||variant>1&&i===variant
  const inset=size.map(l=>(wide?.006+.012*rnd():.0019+.0024*rnd())/l)
  worn.push(wide)
  corners.push(axes.map((_,a)=>{
   const point=V()
   for(let j=0;j<3;j++)point.setComponent(j,(i&(1<<j)?1:-1)*(.5-(a===j?0:inset[j])))
   return point
  }))
 }
 const positions=[],normals=[],uv=[],colors=[],cement=[],indices=[]
 function polygon(loop,n,chip,crust=0){
  if(loop.length<3)return
  const k=positions.length/3
  const a=Math.abs(n.x),b=Math.abs(n.y),c=Math.abs(n.z)
  const side=a>=b&&a>=c,top=!side&&b>=c
  for(const p of loop){
   positions.push(p.x,p.y,p.z);normals.push(n.x,n.y,n.z)
   uv.push((side?p.z:p.x)+.5,(top?p.z:p.y)+.5)
   // Stable across adjacent triangles of the same face.
   const sample=hash(Math.round(p.x*8113+p.y*15233+p.z*30853))/4294967296
   const f=fromWall&&!chip?1:(.88+.14*sample)*(.9+.18*p.y)*(.96+.08*n.y)
   colors.push(f*(1+chip*.47),f*(1+chip*.79),f*(1+chip*.59))
   cement.push(crust*(.68+.32*sample))
  }
  for(let i=1;i<loop.length-1;i++)indices.push(k,k+i,k+i+1)
 }
 function shell(loop,chip){
  for(let i=1;i<loop.length-1;i++){
   const a=loop[0],b=loop[i],c=loop[i+1]
   const n=V().crossVectors(b.clone().sub(a),c.clone().sub(a)).normalize()
   if(n.dot(a)<0)polygon([a,c,b],n.negate(),chip)
   else polygon([a,b,c],n,chip)
  }
 }
 for(let a=0;a<3;a++)for(const k of [0,1<<a]){
  const b=1<<((a+1)%3),c=1<<((a+2)%3)
  const loop=[k,k|b,k|b|c,k|c].map(i=>corners[i][a])
  polygon(k?loop:loop.reverse(),axes[a].clone().multiplyScalar(k?1:-1),0)
 }
 for(let i=0;i<8;i++){
  shell(corners[i],worn[i]?1:.48)
  for(let a=0;a<3;a++)if(!(i&(1<<a))){
   const j=i|(1<<a),b=(a+1)%3,c=(a+2)%3
   shell([corners[i][b],corners[j][b],corners[j][c],corners[i][c]],worn[i]||worn[j]?.64:.24)
  }
 }
 // A crust left by a broken mortar joint. The skirt starts inside the clay
 // and the exposed surface stands proud by about two millimetres.
 if(variant!==0){
  const side=variant===2,sign=variant===1?-1:1
  const point=(x,y,d)=>side?V(sign*(.5+d),x,sign*y):V(x,sign*(.5+d),-sign*y)
  const base=[],peak=point(.09,.036,side?.011:.032),count=8
  for(let i=0;i<count;i++){
   const t=i*Math.PI*2/count
   const x=.095+(.19+rnd()*.16)*Math.cos(t),y=.043+(.16+rnd()*.24)*Math.sin(t)
   base.push(point(x,y,-.002))
  }
  for(let i=0;i<count;i++){
   const j=(i+1)%count
   const face=V().crossVectors(base[j].clone().sub(base[i]),peak.clone().sub(base[i])).normalize()
   polygon([base[i],base[j],peak],face,0,.91)
  }
 }
 const geometry=new T.BufferGeometry()
 for(const [name,values,n] of [['position',positions,3],['normal',normals,3],['uv',uv,2],['color',colors,3],['brickMask',cement,1]]){
  geometry.setAttribute(name,new T.Float32BufferAttribute(values,n))
 }
 geometry.setIndex(indices)
 return geometry
}

// Four raised faces share a closed mortar bed. The outer rings of adjoining
// bricks meet exactly. A clipped corner catches light along a torn opening.
// This single silhouette is shared by every standing brick in the city.
function inBond(){
 const pos=[],uv=[],indices=[]
 function face(axis,sign){
  const at=(u,v,h=.5)=>axis===2?V(u,v,sign*h):axis===0?V(sign*h,v,u):V(u,sign*h,v)
  const corners=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]
  const vertices=corners.map(([u,v])=>at(sign*u,sign*v,.5))
  if(axis!==1){
   for(const [u,v] of [[-.471,-.429],[.466,-.429],[.466,.332],[.417,.422],[-.471,.422]])
    vertices.push(at(sign*u,sign*v,.511))
  }
  function polygon(...ids){
   const offset=pos.length/3,[a,b,c]=ids.map(i=>vertices[i])
   if(b.clone().sub(a).cross(c.clone().sub(a)).getComponent(axis)*sign<0)ids.reverse()
   for(const n of ids){
    const p=vertices[n]
    pos.push(p.x,p.y,p.z);uv.push((axis===0?p.z:p.x)+.5,(axis===1?p.z:p.y)+.5)
   }
   for(let i=1;i<ids.length-1;i++)indices.push(offset,offset+i,offset+i+1)
  }
  if(axis===1){polygon(0,1,2,3);return}
  polygon(0,1,5,4);polygon(1,2,6,5);polygon(2,7,6)
  polygon(2,3,8,7);polygon(3,0,4,8);polygon(4,5,6,7,8)
 }
 for(let i=0;i<3;i++)for(const sign of [-1,1])face(i,sign)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(indices);geo.computeVertexNormals()
 return geo
}

function materialFor(source,showMortar,unit=false,standing=false){
 const mat=source.clone()
 mat.vertexColors=!standing
 if(unit)mat.defines={...source.defines,COURSE_UNIT:1,...(standing?{}:{LOOSE_UNIT:1})}
 mat.customProgramCacheKey=()=>source.customProgramCacheKey()+(standing?'-bonded':'-clay-skin')
 mat.onBeforeCompile=(shader,renderer)=>{
  source.onBeforeCompile(shader,renderer)
  if(standing)return
  shader.uniforms.showMortar=showMortar
  shader.vertexShader='attribute float brickMask; varying float vMortar;\n'+shader.vertexShader.replace('#include <color_vertex>',`
   #include <color_vertex>
   #if defined(USE_MAP) && defined(USE_INSTANCING_COLOR) && !defined(COURSE_UNIT)
    // Per-unit UV offset stays with the brick even as GPU slots compact.
    vMapUv+=fract(instanceColor.rg*vec2(58.817,42.411));
   #endif
   vMortar=brickMask;`)
  shader.fragmentShader='varying float vMortar; uniform float showMortar;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   #ifdef USE_MAP
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.535,.42)*${unit?'bond.x':'sampledDiffuseColor.r'},vMortar*showMortar);
   #endif`)
 }
 return mat
}

function changed(group,i,paint=false){
 group.lo=Math.min(i,group.lo);group.hi=Math.max(i,group.hi)
 group.paint=group.paint||paint
}
function upload(attr,low,high){
 const previous=attr.updateRanges[0],k=attr.itemSize
 const start=previous?Math.min(previous.start,low*k):low*k
 const end=previous?Math.max(previous.start+previous.count,(high+1)*k):(high+1)*k
 attr.clearUpdateRanges();attr.addUpdateRange(start,end-start)
 attr.needsUpdate=true
}

// One dense visible prefix per reusable silhouette. A hidden replay sample
// consumes neither triangles nor a GPU slot. Unhide just appends it again.
const wallData=['restOrigin','cellOffset','wallSize']
export function brickRenderer(scene,mats,nodes){
 const showMortar={value:1},material=materialFor(mats.clay,showMortar),groups=[]
 const wall=nodes&&mats.brick,laid=wall&&materialFor(wall,showMortar,true,true),free=wall&&materialFor(wall,showMortar,true)
 let generation=0,lastParent,lastLayout,scanning=false
 const clusterPose=new T.Matrix4(),childPose=new T.Matrix4()
 function grow(group){
  const prior=group.mesh,capacity=prior?prior.instanceMatrix.count*2:64
  if(group.wall){
   const geo=group.geometry
   if(prior)geo.dispose()
   for(const key of wallData){
    const next=new T.InstancedBufferAttribute(new Float32Array(capacity*3),3).setUsage(T.DynamicDrawUsage)
    if(prior)next.array.set(geo.getAttribute(key).array)
    geo.setAttribute(key,next)
   }
  }
  const mesh=group.mesh=new T.InstancedMesh(group.geometry,group.wall?(group.standing?laid:free):material,capacity)
  mesh.visible=!scanning||group.core
  mesh.name='Loose clay '+group.index
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(3*capacity),3).setUsage(T.DynamicDrawUsage)
  mesh.frustumCulled=false;mesh.receiveShadow=mesh.castShadow=true;mesh.count=0
  if(prior){
   mesh.instanceMatrix.array.set(prior.instanceMatrix.array)
   mesh.instanceColor.array.set(prior.instanceColor.array)
   mesh.count=prior.count;scene.remove(prior);prior.dispose()
  }
  scene.add(mesh)
 }
 function add(p){
  const parent=wall&&nodes[p.parent],standing=!!parent&&p.id<0
  if(parent&&p.bonded){
   // Groups only transmit the original unit IDs. Reuse the wall layout
   // across consecutive chunks and the existing standing-brick batch.
   if(lastParent!==parent){lastParent=parent;lastLayout=courses(parent).bricks}
   const bonded=[]
   for(const i of p.bonded){
    const u=lastLayout[i]
    const local=new T.Matrix4().makeScale(u.w/p.w,u.h/p.h,u.d/p.d)
      .setPosition((u.x-p.x)/p.w,(u.y-p.y)/p.h,(u.z-p.z)/p.d)
    bonded.push({ref:add({...u,id:-1}),local})
   }
   return {clay:true,bonded,generation}
  }
  const seed=hash(parent?parent.id*4096+p.i+71:(p.looseKey??p.id)+71),index=(p.core?9:0)+(standing?4:(parent?5:0)+(seed&3))
  const batch=groups[index]??={index,core:!!p.core,wall:!!parent,standing,geometry:standing?inBond():firedClay(seed&3,!!parent),
   mesh:null,refs:[],lo:Infinity,hi:-1,paint:false}
  const tint=new T.Color(p.color)
  if(!parent){
   tint.multiplyScalar(.80+.30*(seed>>>8)/16777216)
   tint.g*=.89+.24*((seed>>2)&63)/63
   tint.b*=.86+.25*((seed>>16)&255)/255
  }
  return {batch,slot:-1,clay:true,tint,visible:false,generation,paint:null,p:parent?p:null,parent}
 }
 function set(ref,matrix,xColor,hide,retire=false){
  if(ref.bonded&&ref.generation===generation){
   if(!hide&&!retire){
    const a=clusterPose.copy(matrix).elements
    // The lightweight integrator tracks a point. Keep the rotated lower
    // edge of the bonded section above the ground as it settles.
    a[13]=Math.max(a[13],.003+.5*(Math.abs(a[1])+Math.abs(a[5])+Math.abs(a[9])))
   }
   for(const child of ref.bonded){
    if(!hide&&!retire)childPose.multiplyMatrices(clusterPose,child.local)
    set(child.ref,childPose,xColor,hide,retire)
   }
   if(retire)ref.bonded=null
   return
  }
  const batch=ref.batch
  if(!batch||ref.generation!==generation)return
  const slots=batch.refs
  if(hide||retire){
   if(ref.visible){
    const i=ref.slot,last=slots.pop(),mesh=batch.mesh
    if(last!==ref){
     mesh.instanceMatrix.array.copyWithin(16*i,16*last.slot,16*last.slot+16)
     mesh.instanceColor.array.copyWithin(3*i,3*last.slot,3*last.slot+3)
     if(batch.wall)for(const key of wallData)mesh.geometry.getAttribute(key).array.copyWithin(3*i,3*last.slot,3*last.slot+3)
     slots[i]=last;last.slot=i;changed(batch,i,true)
    }
    mesh.count=slots.length;ref.visible=false;ref.slot=-1;ref.paint=null
   }
   if(retire)ref.batch=null
   return
  }
  if(!ref.visible){
   if(!batch.mesh||slots.length===batch.mesh.instanceMatrix.count)grow(batch)
   ref.slot=slots.length;slots.push(ref)
   batch.mesh.count=slots.length;ref.visible=true
   if(batch.wall){
    const {p,parent:a,slot}=ref,attr=batch.geometry.attributes
    attr.restOrigin.setXYZ(slot,a.x,a.y,a.z)
    attr.cellOffset.setXYZ(slot,p.x-a.x,p.y-a.y,p.z-a.z)
    attr.wallSize.setXYZ(slot,a.w,a.h,a.d)
   }
  }
  const tint=xColor||ref.tint
  showMortar.value=scanning||xColor?0:1
  if(tint!==ref.paint)batch.mesh.setColorAt(ref.slot,tint)
  const out=batch.mesh.instanceMatrix.array,k=ref.slot*16
  matrix.toArray(out,k)
  // Physics leaves a mortar clearance. Close it only on attached cells.
  if(batch.standing){
   const p=ref.p,sx=1+.004/p.w,sy=1+.004/p.h,sz=1+.004/p.d
   for(let j=k;j<k+3;j++){out[j]*=sx;out[j+4]*=sy;out[j+8]*=sz}
  }
  changed(batch,ref.slot,tint!==ref.paint)
  ref.paint=tint
 }
 function flush(){
  for(const batch of groups)if(batch?.mesh&&batch.hi>=0){
   upload(batch.mesh.instanceMatrix,batch.lo,batch.hi)
   if(batch.paint)upload(batch.mesh.instanceColor,batch.lo,batch.hi)
   if(batch.paint&&batch.wall)for(const key of wallData)upload(batch.geometry.getAttribute(key),batch.lo,batch.hi)
   batch.lo=Infinity;batch.hi=-1;batch.paint=false
  }
 }
 function reset(){
  generation++;lastParent=lastLayout=null
  for(const batch of groups)if(batch){
   if(batch.mesh){scene.remove(batch.mesh);batch.mesh.dispose()}
   batch.geometry.dispose()
  }
  groups.length=0;material.dispose();laid?.dispose();free?.dispose()
 }
 function setX(on){
  scanning=on;showMortar.value=on?0:1
  for(const batch of groups)if(batch?.mesh)batch.mesh.visible=!on||batch.core
 }
 function warm(group){
  for(const mat of [material,laid,free]){
   if(!mat)continue
   const geo=mat===laid?inBond():firedClay(0,mat===free)
   const m=new T.InstancedMesh(geo,mat.clone(),1)
   // Program cache keys and injected GLSL are functions, which clone omits.
   m.material.onBeforeCompile=mat.onBeforeCompile
   m.material.customProgramCacheKey=mat.customProgramCacheKey
   m.material.defines=mat.defines
   m.setColorAt(0,new T.Color());m.receiveShadow=true
   group.add(m)
  }
 }
 return {add,set,flush,reset,setX,warm}
}
