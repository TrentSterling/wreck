import {dentPoint,dentSamples} from './dent-mesh.js?v=55'
import {rodSegments} from './rod-segments.js'

// Non-uniform grid in the member's rest frame. Retain original dent samples,
// including the centre and the outer ring. Thin sheet bends go straight through.
function stations(dims,mat,hits,post){
 const heavy=hits.some(h=>h[5]>.95),steps=heavy?13:6
 const samples=dentSamples(dims,hits,steps)
 const ordered=[...hits].sort((a,b)=>b[5]-a[5])
 // A single concentrated crater can afford finer sampling than a set
 // of distributed strikes. Preserve every other intact sample in its core.
 const center=ordered[0]
 const dense=heavy&&hits.every(h=>Math.hypot(h[0]-center[0],h[1]-center[1],h[2]-center[2])<h[4]*.35)
 const spacing=post?.255:dense?.15:(heavy?.19:.42)*Math.min(1.55,1+.12*(hits.length-1))
 const gap=Math.min(...hits.map(h=>h[4]))*spacing
 const offsets=post?[0,13,-13,4,-4,8,-8]:dense?[0,13,-13,2,-2,4,-4,6,-6,8,-8,10,-10]:heavy?[0,13,-13,3,-3,6,-6,9,-9]:[0,6,-6,3,-3]
 return samples.map((axis,k)=>{
  if(mat==='metal'&&hits.every(h=>h[3]===k&&dims[k]<h[4]*.72))return [axis[0],axis.at(-1)]
  const keep=new Set([axis[0],axis.at(-1)])
  // Spatially coalesce repeated strikes. Enforce the outer boundary of
  // each footprint so a dent cannot spread across a long untouched span.
  for(const i of offsets)for(const h of ordered){
   const at=h[k]+h[4]*1.07*(i+.013*(k+1))/steps
   if(at<=axis[0]+.003||at>=axis.at(-1)-.003)continue
   const q=axis.includes(at)?at:axis.find(x=>Math.abs(x-at)<.0111)
   if(q==null||keep.has(q))continue
   let reject=false
   for(const v of keep)if(Math.abs(v-q)<gap){
    if(Math.abs(i)===steps&&(v-q)*i<0&&Math.abs(v-h[k])<h[4])continue
    reject=true;break
   }
   if(!reject)keep.add(q)
  }
  return [...keep].sort((a,b)=>a-b)
 })
}
const eps=1e-7
// Sutherland-Hodgman split in one pass. Both pieces receive the exact
// intersection, including on caps cut from a previously fractured shard.
function split(poly,axis,bias,other=-1,scale=0){
 let a=poly.at(-1),d=a[axis]-bias-(other<0?0:scale*a[other])
 const low=[],high=[]
 let neg=false,pos=false
 for(const b of poly){
  const e=b[axis]-bias-(other<0?0:scale*b[other])
  if(d< -eps&&e>eps||d>eps&&e< -eps){
   const t=d/(d-e),q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]
   low.push(q);high.push(q)
  }
  if(e< -eps)neg=true
  if(e>eps)pos=true
  if(e<=eps)low.push(b)
  if(e>=-eps)high.push(b)
  a=b;d=e
 }
 if(!neg||!pos)return null
 return [low,high]
}

// A shallow shear of the entire parent cuts through the concrete aggregate.
// In the first two coordinates each strip is linear. Clamp against both end
// planes with piecewise-linear flanks so an end cannot fold past the cover.
// Every fragment and subsequent recut evaluates the same field, even on a
// T-junction. The outside box stays fixed and the interior tiles it exactly.
export function roughFaces(p){
 const dims=p.originalSize,off=p.uvOffset
 if(p.mat!=='concrete'||!dims||!off||Math.max(...dims)<.4||Math.min(...dims)<.065)return p.faces
 const k=dims.indexOf(Math.max(...dims)),u=(k+1)%3,v=(k+2)%3
 const half=dims[k]*.5,skew=.713,width=dims[u]+skew*dims[v]
 const gap=Math.max(.041,width/(p.scars?.length?4:p.core?11:8)),amp=Math.min(.024,width*.04)
 const noise=i=>{
  let s=Math.imul(0x9e3779b1,i+297)
  s=Math.imul(s^(s>>>16),0x846ca68b)
  return ((s^(s>>>16))/2147483648)*amp
 }
 const out=[]
 function strip(poly,cut,b){
  const start=b*gap,h=noise(b),slope=(noise(b+1)-h)/gap
  const line=h-start*slope
  const patches=[poly]
  if(poly.some(q=>Math.abs(q[1])>half-amp/.45)){
   for(const side of [-half,half])for(const pitch of [-.45,.45]){
    for(let j=patches.length-1;j>=0;j--){
     const pair=split(patches[j],1,side+line/pitch,0,slope/pitch)
     if(pair){patches[j]=pair[0];patches.push(pair[1])}
    }
   }
  }
  for(const part of patches){
   const xyz=[]
   for(const [q,y,z] of part){
    const base=xyz.length,limit=.45*Math.max(0,half-Math.abs(y))
    xyz[base+u]=q-skew*z-off[u]
    xyz[base+v]=z-off[v]
    xyz[base+k]=y+Math.min(limit,Math.max(-limit,line+q*slope))-off[k]
   }
   out.push({xyz,cut})
  }
 }
 for(const f of p.faces){
  const {xyz,cut}=f
  let low=Infinity,high=-Infinity,poly=[]
  for(let j=0;j<xyz.length;j+=3){
   const z=xyz[j+v]+off[v],q=xyz[j+u]+off[u]+skew*z
   low=Math.min(low,q);high=Math.max(high,q)
   poly.push([q,xyz[j+k]+off[k],z])
  }
  if(poly.every(q=>q[1]>=half-eps)||poly.every(q=>q[1]<=-half+eps)){out.push(f);continue}
  let b=Math.floor((low+eps)/gap)
  for(;gap*(b+1)<high-eps;b++){
   const pair=split(poly,0,gap*(b+1))
   if(pair){strip(pair[0],cut,b);poly=pair[1]}
  }
  strip(poly,cut,b)
 }
 return out
}

// A single transferred batch shares its original marks by reference. Every
// child of the same pier must see the same lattice (including recuts).
// The weak key expires with the last fragment and cannot keep rubble alive.
const postSamples=new WeakMap()
export function scarFaces(p,source=p.faces){
 const hits=p.scars,dims=p.originalSize,off=p.uvOffset||[0,0,0]
 const plain=f=>({xyz:f.xyz,rest:f.xyz,cut:f.cut})
 if(!hits?.length||!dims)return source.map(plain)
 const post=p.mat==='concrete'&&p.role==='frame'&&dims[1]>1.8*Math.max(dims[0],dims[2])&&hits.length>=3
 const shared=post&&postSamples.get(hits)
 const reuse=shared&&shared.dims.every((d,i)=>d===dims[i])&&shared.count===hits.length
 const out=[],steel=p.mat==='metal',cache=reuse?shared.cache:new Map()
 function near(lo,hi,margin,box=false){
  for(const h of hits){
   let dist=0
   for(let k=0;k<3;k++){
    if(steel&&h[3]===k&&dims[k]<h[4]*.72)continue
    const d=Math.max(0,lo[k]-h[k],h[k]-hi[k])
    dist=box?Math.max(dist,d*d):dist+d*d
   }
   if(dist<(h[4]*margin)**2)return true
  }
  return false
 }
 let grid=reuse?shared.grid:null
 function emit(poly,cut,delta){
  const rest=[],xyz=[]
  for(const q of poly){
   const x=q[0]-off[0],y=q[1]-off[1],z=q[2]-off[2]
   rest.push(x,y,z)
   if(!delta)continue
   const d=delta(q)
   xyz.push(x+d[0],y+d[1],z+d[2])
  }
  out.push({xyz:delta?xyz:rest,rest,cut})
 }
 // Piecewise affine deformation inside each grid cell. The six tetrahedra
 // share a body diagonal, matching the intact mesh's face diagonals. Even
 // when the opposite side has extra vertices along a seam, both sides now
 // describe exactly the same surface. No tessellation outside the footprint.
 function warp(poly,cut,idx,lo,hi){
  const shifts=[]
  let active=false
  for(let i=0;i<8;i++){
   const x=idx[0]+(i&1),y=idx[1]+((i>>1)&1),z=idx[2]+(i>>2)
   const key=(x*grid[1].length+y)*grid[2].length+z
   let d=cache.get(key)
   if(!d){
    const q=[grid[0][x],grid[1][y],grid[2][z]]
    d=dentPoint(q,dims,p.mat,hits)
    for(let k=0;k<3;k++)d[k]-=q[k]
    cache.set(key,d)
   }
   shifts.push(d)
   if(d[0]||d[1]||d[2])active=true
  }
  if(!active)return emit(poly,cut)
  const span=hi.map((x,k)=>x-lo[k])
  const bits=[1,2,4]
  let pieces=[poly]
  for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
   const i=bits[a],j=bits[b],k=7-i-j
   // Skip diagonals whose two tetrahedra already have the same slope.
   if(shifts[0].every((v,t)=>Math.abs(v+shifts[i+j][t]-shifts[i][t]-shifts[j][t])<1e-9&&
    Math.abs(shifts[k][t]+shifts[7][t]-shifts[k+i][t]-shifts[k+j][t])<1e-9))continue
   const scale=span[a]/span[b],bias=lo[a]-scale*lo[b]
   for(let i=pieces.length-1;i>=0;i--){
    const pair=split(pieces[i],a,bias,b,scale)
    if(pair){pieces[i]=pair[0];pieces.push(pair[1])}
   }
  }
  function deform(q){
   const x=(q[0]-lo[0])/span[0],y=(q[1]-lo[1])/span[1],z=(q[2]-lo[2])/span[2]
   const a=x>=y?(x>=z?0:2):(y>=z?1:2),c=x<y?(x<z?0:2):(y<z?1:2)
   const u=[x,y,z],v=shifts[0],w=shifts[bits[a]],s=shifts[7-bits[c]],r=shifts[7]
   const mid=3-a-c
   return [0,1,2].map(k=>v[k]+(w[k]-v[k])*u[a]+(s[k]-w[k])*u[mid]+(r[k]-s[k])*u[c])
  }
  for(const piece of pieces)emit(piece,cut,deform)
 }
 function visit(poly,cut,first,last){
  const lo=first.map((j,k)=>grid[k][j]),hi=last.map((j,k)=>grid[k][j])
  if(!near(lo,hi,steel?1:.8))return emit(poly,cut)
  let axis=-1,n=1
  for(let k=0;k<3;k++)if(last[k]-first[k]>n){n=last[k]-first[k];axis=k}
  if(axis<0)return warp(poly,cut,first,lo,hi)
  const mid=first[axis]+(n>>1),at=grid[axis][mid]
  const a=first.slice(),b=last.slice();a[axis]=mid;b[axis]=mid
  const pair=split(poly,axis,at)
  if(pair){
   visit(pair[0],cut,first,b);visit(pair[1],cut,a,last)
  }else if(poly.some(q=>q[axis]>at+eps))visit(poly,cut,a,last)
  else visit(poly,cut,first,b)
 }
 for(const face of source){
  const {xyz,cut}=face,poly=[],lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity]
  for(let i=0;i<xyz.length;i+=3){
   const q=[xyz[i]+off[0],xyz[i+1]+off[1],xyz[i+2]+off[2]]
   for(let k=0;k<3;k++){
    lo[k]=Math.min(lo[k],q[k])
    hi[k]=Math.max(hi[k],q[k])
   }
   poly.push(q)
  }
  if(!near(lo,hi,1.19,true)){out.push(plain(face));continue}
  if(!grid){
   grid=stations(dims,p.mat,hits,post)
   if(post)postSamples.set(hits,{cache,dims,grid,count:hits.length})
  }
  const first=[],last=[]
  for(let k=0;k<3;k++){
   const axis=grid[k]
   let a=0,b=axis.length-1
   while(a<b-1&&axis[a+1]<=lo[k]+eps)a++
   while(b>a+1&&axis[b-1]>=hi[k]-eps)b--
   first.push(a);last.push(b)
  }
  visit(poly,cut,first,last)
 }
 return out.concat(rodSegments(p))
}
