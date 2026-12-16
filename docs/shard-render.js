// Fractured geometry is uploaded once. Only one row in a transform texture
// changes when a fragment moves. Glass gets its own reflective, blended pass.
import * as T from './three.module.js'
import {scarFaces,roughFaces} from './scar-pieces.js?v=60'
import {fragment,damage,response} from './scars.js?v=61'
import {floorShader,remainingFinish,finishUniforms,glazing} from './materials.js?v=60'
import {stoneFinish} from './stone-skin.js?v=60'
import {isPlankFloor,boardCount} from './fracture.js?v=60'

// Only fractured, previously dented members need this shader. Keep the
// same crack field in original material space even on a rotating fragment.
const scarGLSL=fragment.slice(fragment.indexOf('float grit'))+'\nvarying vec3 vRest; flat varying int scarRow; uniform highp sampler2D scars;\n'
const scarShade=damage.replaceAll('impactAxis[j]','texelFetch(scars,ivec2(2+2*j,scarRow),0).xyz')
 .replaceAll('footprint[j]','texelFetch(scars,ivec2(1+2*j,scarRow),0)')

const vector=()=>new T.Vector3()
const x=vector(),y=vector(),z=vector(),n=vector(),tint=new T.Color(),dust=new T.Color()
const mulberry=(i)=>((Math.imul(i,1664525)+1013904223)>>>0)/4294967296
function aggregate(i){
 i=Math.imul(i^(i>>>16),0x7feb352d)
 i=Math.imul(i^(i>>>15),0x846ca68b)
 return ((i^(i>>>16))>>>0)/4294967296
}
const raw={wood:0xffd490,siding:0xf3ce98,roof:0xb3a28d,brick:0xe9ae85,metal:0xe8edf1,concrete:0xe5d8c7,plaster:0xfff8e7,glass:0xdcffff,paint:0xf1ce99,fabric:0xe6d4bf}
const identity=new T.Quaternion(),size=256
// All source materials are neutral grayscale maps, tinted per vertex. Store
// their red channel only, with a shared texture array and independent repeats.
function makeArray(mats){
 const images=Object.values(mats),data=new Uint8Array(size*size*(images.length+2))
 for(let i=0;i<images.length;i++){
  const src=images[i].map.image,r=src.width/size
  for(let j=0;j<size;j++)for(let k=0;k<size;k++){
   const index=((j*r|0)*src.width+(k*r|0))*4
   let c=src.data[index]
   if(r===2)c=(c+src.data[index+4]+src.data[index+src.width*4]+src.data[index+src.width*4+4])*.25
   data[i*size*size+j*size+k]=c*c/255
  }
 }
 // End grain and crumbly aggregate only occur on fresh cross sections.
 // Pack both together with siding etc so every opaque shard is one pass.
 const start=images.length*size*size
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const u=i/size,v=j/size,k=i+j*size
  const speck=aggregate(k),pit=aggregate(93155+(i>>2)+(j>>2)*64)
  const ring=(Math.sin(u*6.283)*.86+Math.cos(v*6.283)*1.24+.034*Math.sin((u-v)*18.85))*31
  const grain=Math.max(0,Math.sin(ring))**4
  data[start+k]=195+51*speck-79*grain-(speck<.044?72:0)
  data[start+size*size+k]=91+94*speck+68*pit-(speck<.08?48:0)-(pit<.12?40:0)
 }
 const map=new T.DataArrayTexture(data,size,size,images.length+2)
 map.format=T.RedFormat;map.wrapS=map.wrapT=T.RepeatWrapping
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 map.generateMipmaps=true;map.needsUpdate=true
 return map
}
function patch(mat,poses,tiles,depth=false,glass=false,mats,scars,scan){
 mat.customProgramCacheKey=()=>depth?'wreckDepth2':glass?'wreckGlass6':scars?'wreckCrater6':'wreckSkin6'
 mat.onBeforeCompile=s=>{
  s.uniforms.wreckPose={value:poses}
  s.uniforms.wreckScan=scan
  s.vertexShader=`
    uniform highp sampler2D wreckPose;
    uniform bool wreckScan;
    attribute vec2 slotLayer;
    varying vec3 vTile;
  `+s.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    int row=int(slotLayer.x);
    vec4 a0=texelFetch(wreckPose,ivec2(0,row),0);
    vec4 a1=texelFetch(wreckPose,ivec2(1,row),0);
    vec4 a2=texelFetch(wreckPose,ivec2(2,row),0);
    vec4 a3=texelFetch(wreckPose,ivec2(3,row),0);
    if(!wreckScan)a0.w=0.;
    mat3 basis=mat3(a0.xyz,a1.xyz,a2.xyz);
    vTile=vec3(uv,slotLayer.y${glass?' + (a0.w > 0.0 ? 64.0 : 0.0)':' + (a0.w > 0.0 ? 128.0 : 0.0)'});
  `).replace('#include <beginnormal_vertex>',`
    #include <beginnormal_vertex>
    objectNormal=basis*objectNormal;
  `).replace('#include <begin_vertex>',`
    vec3 transformed=basis*position+a3.xyz;
  `)
  if(depth)return
  s.vertexShader=s.vertexShader.replace('#include <color_vertex>',`
    #include <color_vertex>
    if(a0.w>0.)vColor.rgb=vec3(a0.w,a1.w,a2.w);
  `)
  // Reserve the upper layer bits for fracture edges and X-ray. The
  // reflection lobe follows the world sun as the shards tumble.
  s.uniforms.wreckTiles={value:tiles}
  s.fragmentShader='uniform highp sampler2DArray wreckTiles; varying vec3 vTile;\n'+s.fragmentShader
  if(glass){
   s.fragmentShader=s.fragmentShader.replace('#include <envmap_fragment>','if(vTile.z<64.){\n'+glazing('0.', '0.', 'step(32.,vTile.z)')+'\n}')
    .replace('#include <map_fragment>','diffuseColor.rgb*=texture(wreckTiles,vec3(vTile.xy,mod(vTile.z,32.))).rrr;')
   return
  }
  finishUniforms(s,mats)
  s.uniforms.plankMap={value:mats.wood.map}
  s.uniforms.weatherAtlas={value:mats.wood.weatherMap}
  s.vertexShader='attribute vec3 oldUV; varying vec3 vOld;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n vOld=oldUV/512.;')
  s.fragmentShader='varying vec3 vOld;\n'+remainingFinish(mats)+floorShader+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float kind=floor(vTile.z+.5);
    if(kind==80.)diffuseColor.rgb=aggregateFinish(vTile.xy,1.)*diffuseColor.rgb;
    else if(kind==64.)diffuseColor.rgb=plankFinish(diffuseColor.rgb,vTile.xy);
    else if(kind==81.||kind==82.)diffuseColor.rgb=coreFinish(diffuseColor.rgb,vTile.xy,kind==82.);
    else if(kind<128.){
     vec3 originalTint=diffuseColor.rgb;
     float texel=texture(wreckTiles,vec3(vTile.xy,mod(kind,32.))).r;
     diffuseColor.rgb*=texel;
     if(kind==32.+${Object.keys(mats).indexOf('metal')}.||kind==96.+${Object.keys(mats).indexOf('metal')}.){
       chipHeight+=.0018*texel;
       burnish=.31+.58*texel;
     }else if(kind==32.+${Object.keys(mats).indexOf('wood')}.||kind==32.+${Object.keys(mats).length}.){
       chipHeight+=.0029*texel;
       diffuseColor.gb*=vec2(.78,.58)+vec2(.25,.5)*texel;
     }
     if(kind<16.)diffuseColor.rgb=oldSurface(diffuseColor.rgb,kind,texel,vOld,vTile.xy,originalTint);
     if(kind==${Object.keys(mats).indexOf('concrete')}.)chipHeight=relief+.0031*texel;
    }
  `)
  stoneFinish(s)
  if(scars){
   s.uniforms.scars={value:scars}
   s.vertexShader='attribute vec3 rest; varying vec3 vRest; flat varying int scarRow;\n'+s.vertexShader
    .replace('int row=int(slotLayer.x);','int row=int(slotLayer.x); vRest=rest; scarRow=slotLayer.y>=96. ? -1 : row;')
    .replace('if(a0.w>0.)vColor.rgb','if(a0.w>0.)scarRow=-1; if(a0.w>0.)vColor.rgb')
   s.fragmentShader=scarGLSL+s.fragmentShader.replace('#include <alphamap_fragment>',
    'if(scarRow>=0){ vec3 meta=texelFetch(scars,ivec2(0,scarRow),0).xyz; float grainAxis=meta.z; int scarCount=int(meta.x); float ductile=meta.y; float originalHeight=chipHeight;\n'+scarShade+'\n glazeLevel*=1.-spall;chipHeight-=originalHeight*spall;\n}\n#include <alphamap_fragment>')
  }
 }
}
const slots=768
function page(scene,mats,tiles,glass,capacity,scarred){
 const data=new Float32Array(slots*16)
 const poses=new T.DataTexture(data,4,slots,T.RGBAFormat,T.FloatType)
 poses.needsUpdate=true
 const geometry=new T.BufferGeometry()
 const attr=(key,width,Type=Float32Array,normalized=false)=>{
  const a=new T.BufferAttribute(new Type(capacity*width),width,normalized)
  geometry.setAttribute(key,a)
  return a
 }
 const position=attr('position',3),normal=attr('normal',3,Int8Array,true),uv=attr('uv',2),color=attr('color',3,Uint8Array,true),slotLayer=attr('slotLayer',2,Uint16Array)
 const oldUV=glass?null:attr('oldUV',3,Int16Array)
 const rest=scarred?attr('rest',3):null
 const scars=scarred?new T.DataTexture(new Float32Array(slots*52),13,slots,T.RGBAFormat,T.FloatType):null
 const material=glass?mats.glass.clone():new T.MeshPhongMaterial({shininess:8,specular:0x0b0b09})
 material.map=null;material.vertexColors=true
 const scan={value:false}
 patch(material,poses,tiles,false,glass,mats,scars,scan)
 const mesh=new T.Mesh(geometry,material)
 // Vertex positions live in shard-local coordinates. The CPU needs the
 // transformed extent of each live slot for both camera and shadow culling.
 const bounds=new T.Box3(),sphere=geometry.boundingSphere=new T.Sphere()
 const radii=new Float32Array(slots),starts=new Uint32Array(slots+1)
 // Only index triangles that are still alive. A retired slot can be replayed
 // without re-uploading surface data, and a scan needs no transform rewrite.
 const indices=new T.BufferAttribute(capacity>65535?new Uint32Array(capacity*2):new Uint16Array(capacity*2),1).setUsage(T.DynamicDrawUsage)
 geometry.setIndex(indices);geometry.setDrawRange(0,0)
 mesh.visible=false;mesh.receiveShadow=true;mesh.castShadow=!glass
 if(!glass){
  mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
  patch(mesh.customDepthMaterial,poses,tiles,true,false,null,null,scan)
 }
 scene.add(mesh)
 return {
  mesh,poses,data,radii,scan,starts,reindex:true,oldUV,rest,scars,position,normal,uv,color,slotLayer,capacity,
  used:0,count:0,uploaded:0,visible:0,live:0,normalCount:0,scanCount:0,
  select(on){
   scan.value=on
   geometry.setDrawRange(on?capacity:0,on?this.scanCount:this.normalCount)
   mesh.visible=geometry.drawRange.count>0
  },
  flush(){
   if(this.reindex){
    let n=0,core=0
    for(let i=0;i<this.count;i++){
     if(!data[i*16+15])continue
     const end=starts[i+1]
     for(let j=starts[i];j<end;j++)indices.array[n++]=j
     if(data[i*16+3])for(let j=starts[i];j<end;j++)indices.array[capacity+core++]=j
    }
    indices.clearUpdateRanges()
    if(n){
     indices.addUpdateRange(0,n)
     if(core)indices.addUpdateRange(capacity,core)
     indices.needsUpdate=true
    }
    this.normalCount=n;this.scanCount=core
    this.select(scan.value)
    this.reindex=false
   }
   if(!this.normalCount)return
   const lo=bounds.min,hi=bounds.max
   bounds.makeEmpty()
   for(let i=0;i<this.count;i++){
    const o=16*i
    if(!data[o+15])continue
    const r=radii[i],x=data[o+12],y=data[o+13],z=data[o+14]
    lo.x=Math.min(lo.x,x-r);lo.y=Math.min(lo.y,y-r);lo.z=Math.min(lo.z,z-r)
    hi.x=Math.max(hi.x,x+r);hi.y=Math.max(hi.y,y+r);hi.z=Math.max(hi.z,z+r)
   }
   bounds.getBoundingSphere(sphere)
   poses.needsUpdate=true
   if(this.used===this.uploaded)return
   for(const a of Object.values(geometry.attributes)){
    a.addUpdateRange(this.uploaded*a.itemSize,(this.used-this.uploaded)*a.itemSize)
    a.needsUpdate=true
   }
   this.uploaded=this.used
  },
  dispose(){scene.remove(mesh);poses.dispose();scars?.dispose();geometry.dispose();material.dispose();mesh.customDepthMaterial?.dispose()}
 }
}
export function shardRenderer(scene,mats){
 const layers=Object.keys(mats),pages=new Set(),dirty=new Set()
 const tiles=makeArray(mats)
 // Keep fast-expiring effects out of long-lived structural batches. That
 // lets the entire effect page disappear when its last particle settles.
 let scanning=false
 const current=Array(8).fill(null),spare=[]
 function recycle(batch){
  if(batch.capacity>32768||spare.length>=2){batch.dispose();return}
  scene.remove(batch.mesh);batch.mesh.visible=false
  batch.normalCount=batch.scanCount=batch.used=batch.uploaded=batch.live=batch.count=batch.visible=0
  batch.data.fill(0)
  if(batch.oldUV)batch.oldUV.array.fill(0)
  if(batch.scars)batch.scars.image.data.fill(0)
  for(const a of Object.values(batch.mesh.geometry.attributes))a.clearUpdateRanges()
  spare.push(batch)
 }
 function add(p){
  const marks=p.lips?.length?[...(p.scars||[]),...p.lips].slice(-6):p.scars
  const clear=p.mat==='glass',scarred=!clear&&!!marks?.length,boards=isPlankFloor(p)?boardCount(p):0
  const source=roughFaces(p)
  const faces=p.scars?.length?scarFaces(p,source):source,count=faces.reduce((s,f)=>s+Math.max(0,f.xyz.length-6),0)
  const key=(p.transient?2:0)+(clear?1:0)+(scarred?4:0)
  let batch=current[key]
  if(!batch||batch.count>=slots||batch.used+count>batch.capacity){
   const free=spare.findIndex(b=>(b.key&5)===(key&5)&&b.capacity>=count)
   if(free<0)batch=page(scene,mats,tiles,clear,Math.max(count,clear?16384:32768),scarred)
   else{batch=spare.splice(free,1)[0];scene.add(batch.mesh)}
   batch.scan.value=scanning;batch.reindex=true
   batch.key=key;current[key]=batch
   pages.add(batch)
  }
  batch.live++
  const slot=batch.count++,dims=p.originalSize||[p.w,p.h,p.d],off=p.uvOffset||[0,0,0]
  const home=vector().fromArray(off).applyQuaternion(p.r||identity).negate().add(p)
  const variant=mulberry(Math.imul(p.id,275327))
  if(scarred){
   const a=batch.scars.image.data,at=slot*52
   a[at]=marks.length;a[at+1]=response(p.mat);a[at+2]=dims.indexOf(Math.max(...dims))
   marks.forEach(([x,y,z,k,r,power],i)=>{
    const o=at+4+i*8
    a[o]=x;a[o+1]=y;a[o+2]=z;a[o+3]=r;a[o+4+k]=power
   })
   batch.scars.needsUpdate=true
  }
  let radius2=0
  for(const {xyz,cut,steel,steelTip,rest=xyz} of faces){
   if(xyz.length<9)continue
   const mat=steel?'metal':cut&&!clear&&p.mat!=='metal'?(['wood','siding','paint'].includes(p.mat)?'wood':'concrete'):p.mat
   const repeat=mats[mat].map.repeat
   x.fromArray(rest)
   for(let j=3;j<xyz.length-3;j+=3){
    y.fromArray(rest,j).sub(x);z.fromArray(rest,j+3).sub(x)
    n.crossVectors(y,z)
    if(n.lengthSq()>1e-15)break
   }
   if(n.lengthSq()<=1e-15)continue
   n.normalize()
   const axis=Math.abs(n.x)>Math.abs(n.y)?(Math.abs(n.x)>Math.abs(n.z)?0:2):(Math.abs(n.y)>Math.abs(n.z)?1:2)
   let u=axis===0?2:0,v=axis===1?2:1
   if(((mat==='wood'||mat==='metal'||mat==='paint')&&dims[v]>dims[u])||(mat==='roof'&&axis===1))[u,v]=[v,u]
   const end=cut&&mat==='wood'&&dims[axis]>dims[u]
   const crushed=cut&&!steel&&p.mat==='concrete'
   const rough=(cut&&mat==='concrete')||mat==='brick'
   const floor=boards&&axis===1&&!cut
   const clay=p.mat==='clay'||p.mat==='brick'
   const core=cut&&!steel&&(clay||p.mat==='plaster')
   const layer=crushed?80:core?(clay?82:81):floor?64:steel?96+layers.indexOf(mat):end?layers.length:rough?layers.length+1:layers.indexOf(mat)
   tint.set(p.color)
   if(steel)tint.set(steelTip?0xe2aa7a:0x884127)
   else if(crushed)tint.set(0xccc6c1).multiplyScalar(.85+.23*variant)
   else if(core&&clay)tint.lerp(dust.set(0xd78453),.54)
   else if(cut)tint.lerp(dust.set(raw[p.mat]||0xf4d5ab),clear?.96:.78).multiplyScalar(.89+variant*.2)
   const us=crushed||core?1:end?3.4:rough?2.6:repeat.x*(cut?2.8:1),vs=crushed||core?1:end?3.4:rough?2.6:repeat.y*(cut?2.1:1)
   // Convex faces are triangle fans, with flat normals across the whole face.
   for(let j=3;j<xyz.length-3;j+=3)for(let k=0;k<3;k++){
    const src=k===0?0:j+3*(k-1),dst=batch.used++
    if(scarred){
     batch.rest.setXYZ(dst,rest[src]+off[0],rest[src+1]+off[1],rest[src+2]+off[2])
     if(k===0&&rest!==xyz){
      x.fromArray(xyz)
      n.crossVectors(y.fromArray(xyz,j).sub(x),z.fromArray(xyz,j+3).sub(x)).normalize()
     }
    }
    radius2=Math.max(radius2,xyz[src]**2+xyz[src+1]**2+xyz[src+2]**2)
    batch.position.setXYZ(dst,xyz[src],xyz[src+1],xyz[src+2])
    batch.normal.setXYZ(dst,n.x,n.y,n.z)
    const s=(rest[src+u]+off[u]+dims[u]*.5)*(floor?1:us),t=(rest[src+v]+off[v]+dims[v]*.5)*(floor?boards/dims[v]:vs)
    batch.uv.setXY(dst,s,t)
    if(!clear&&!floor&&!cut){
     const h=home.y+rest[src+1]+off[1]
     const a=(axis===0?home.z+rest[src+2]+off[2]:home.x+rest[src]+off[0])*.237+(axis===1?0:axis===0?home.x:home.z)*.173
     const b=axis===1?(home.z+rest[src+2]+off[2])*.307+home.y*.173:h*.307
     batch.oldUV.setXYZ(dst,Math.round(512*a),Math.round(512*b),Math.round(512*h))
    }
    const shade=cut&&!crushed?.72+.44*mulberry(Math.imul(src+17*p.id,85297)):1
    batch.color.setXYZ(dst,Math.min(1,tint.r*shade),Math.min(1,tint.g*shade),Math.min(1,tint.b*shade))
    batch.slotLayer.setXY(dst,slot,layer+(cut&&!steel&&!crushed&&!core?32:0))
   }
  }
  batch.starts[slot+1]=batch.used
  batch.radii[slot]=Math.sqrt(radius2)+.005
  return {batch,slot,visible:false}
 }
 function set(ref,matrix,xColor,hide,retire=false){
  const {batch,slot}=ref
  if(!batch)return
  const visible=!hide
  if(ref.visible!==visible){batch.reindex=true;ref.visible=visible;batch.visible+=visible?1:-1}
  // X-ray can temporarily conceal every shard in a draw. Reclaim GPU
  // allocations only when the last shard on the page has actually gone.
  if(retire){
   ref.batch=null
   if(--batch.live===0){
    dirty.delete(batch);pages.delete(batch);recycle(batch)
    if(current[batch.key]===batch)current[batch.key]=null
    return
   }
  }
  const o=16*slot,a=batch.data
  if(hide)a.fill(0,o,o+16)
  else{
   matrix.toArray(a,o)
   if(xColor){a[o+3]=xColor.r;a[o+7]=xColor.g;a[o+11]=xColor.b}
  }
  dirty.add(batch)
 }
 function flush(){for(const b of dirty)b.flush();dirty.clear()}
 function reset(){for(const b of spare)b.dispose();spare.length=0;for(const b of pages)b.dispose();pages.clear();current.fill(null);dirty.clear()}
 function setX(on){
  scanning=on
  for(const batch of pages){
   batch.select(on)
  }
 }
 function warm(group){
  for(const kind of [0,1,4]){
   const batch=page(group,mats,tiles,kind===1,3,kind===4)
   batch.mesh.visible=true
   batch.mesh.geometry.setDrawRange(0,3)
   if(batch.scars)batch.scars.needsUpdate=true
  }
 }
 return {add,set,flush,reset,setX,warm}
}
