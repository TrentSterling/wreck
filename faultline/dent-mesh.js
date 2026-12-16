import * as T from './three.core.js'
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const noise=(x,y,z)=>{
 const v=Math.sin(x*131.27+y*318.15+z*291.78)*4817.07
 return v-Math.floor(v)
}
// A sharp, continuous stone field. Re-tessellating a crater for a collider,
// a second hit or a split no longer rolls a fresh random depth per vertex.
const ridge=x=>4*Math.abs(x-Math.floor(x)-.5)-1
function concreteGrain(x,y,z){
 const seam=ridge(3.39*x+4.17*y-1.63*z+.43)
 const flank=ridge(5.31*z-3.07*x+1.61*y+.69)
 const flint=ridge(8.16*x-3.23*y+9.29*z+.15*seam)
 const grit=ridge(4.38*x+9.67*y-4.93*z+.17*flank)
 return clamp(.26*seam+.25*flank+.21*flint+.17*grit,-.5,.5)
}
// Both intact and fractured surfaces use this function in original member
// coordinates. Never measure a hit relative to a chip's new bounding box.
export function dentPoint(xyz,dims,mat,hits,d=xyz.slice()){
 const steel=mat==='metal',stone=mat==='concrete'||mat==='plaster'
 d[0]=xyz[0];d[1]=xyz[1];d[2]=xyz[2]
 for(const h of hits){
  const dx=xyz[0]-h[0],dy=xyz[1]-h[1],dz=xyz[2]-h[2],axis=h[3],r=h[4],power=h[5]
  const gap=xyz[axis]-h[axis],thin=steel&&dims[axis]<r*.72
  const dist=dx*dx+dy*dy+dz*dz-(thin?gap*gap:0)
  if(dist>=r*r)continue
  const t=Math.sqrt(Math.max(0,dist))/r
  if(t>=1)continue
  const dir=h[axis]>0?1:-1
  let amount
  if(steel){
   const a=Math.atan2(xyz[(axis+1)%3]-h[(axis+1)%3],xyz[(axis+2)%3]-h[(axis+2)%3])
   const pleat=Math.sin(5*a+.8)+.57*Math.sin(9*a-t*4)
   const q=clamp(t+pleat*.077*Math.sin(Math.PI*t),0,1)
   amount=.38*Math.pow(1-q*q,3.4)-.058*Math.exp(-Math.pow((q-.77)*8.4,2))
  }else{
   const grain=mat==='concrete'?concreteGrain(xyz[0],xyz[1],xyz[2]):noise(xyz[0],xyz[1],xyz[2])-.5
   const drop=clamp(1-t*1.47+grain*.34,0,1)
   amount=(stone?.38:.18)*Math.pow(drop,.68)
  }
  let depth=r*power*amount
  if(!thin){
   // Keep opposite sides from crossing as repeated impacts strip the face.
   const avail=dims[axis]*.44-dir*(xyz[axis]-d[axis])
   depth=Math.min(depth,Math.max(0,avail)*.72)
  }
  d[axis]-=dir*depth
 }
 return d
}
// Adaptive, shared edge sampling. Undamaged spans remain just one quad.
// Dents go across the back of a thin sheet, chips only into the struck side.
export function dentSamples(dims,hits,steps){
 return dims.map((d,k)=>{
  const a=[]
  for(const h of hits){
   const r=h[4]*1.07
   for(let i=-steps;i<=steps;i++){
    // Keep a repeated center ray off shared triangle edges in single precision.
    const x=h[k]+r*(i+.013*(k+1))/steps
    if(x>-.5*d+.003&&x<.5*d-.003)a.push(x)
   }
  }
  a.sort((x,y)=>x-y)
  const out=[-d*.5]
  for(const x of a)if(x-out.at(-1)>.011)out.push(x)
  out.push(d*.5)
  return out
 })
}
// Pre-size both meshes from the same sample grid. Physics only needs
// positions and triangle indices, never UVs, shading normals or bounds.
export function deformGeometry(p,hits,steps=12,collision=false){
 const dims=[p.w,p.h,p.d],samples=dentSamples(dims,hits,steps)
 let n=0,indices=0
 for(let k=0;k<3;k++){
  const a=samples[k].length,b=samples[(k+1)%3].length
  n+=2*a*b;indices+=12*(a-1)*(b-1)
 }
 const positions=new Float32Array(n*3),original=collision?null:new Float32Array(n*3)
 const uv=collision?null:new Float32Array(n*2)
 const idx=collision||n>65535?new Uint32Array(indices):new Uint16Array(indices)
 const xyz=[0,0,0],d=[0,0,0],brushed=p.mat==='metal'||p.mat==='wood'||p.mat==='paint'
 let at=0,t=0
 for(let k=0;k<3;k++)for(let sign=-1;sign<=1;sign+=2){
  const u=(k+1)%3,v=(k+2)%3,A=samples[u],B=samples[v]
  let U=k===0?2:0,V=k===1?2:1
  if(brushed&&dims[V]>dims[U])[U,V]=[V,U]
  xyz[k]=sign*dims[k]*.5
  for(let j=0;j<B.length;j++)for(let i=0;i<A.length;i++,at++){
   xyz[u]=A[i];xyz[v]=B[j]
   if(!collision){
    original[at*3]=xyz[0];original[at*3+1]=xyz[1];original[at*3+2]=xyz[2]
    uv[at*2]=xyz[U]+dims[U]*.5;uv[at*2+1]=xyz[V]+dims[V]*.5
   }
   dentPoint(xyz,dims,p.mat,hits,d)
   positions[at*3]=d[0];positions[at*3+1]=d[1];positions[at*3+2]=d[2]
   if(i&&j){
    const b=at-1,c=at-A.length,e=c-1
    idx[t++]=e;idx[t++]=sign>0?c:at;idx[t++]=sign>0?at:c
    idx[t++]=e;idx[t++]=sign>0?at:b;idx[t++]=sign>0?b:at
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(positions,3))
 geo.setIndex(new T.BufferAttribute(idx,1))
 if(!collision){
  geo.setAttribute('rest',new T.BufferAttribute(original,3))
  geo.setAttribute('uv',new T.BufferAttribute(uv,2))
  // Accumulate area-weighted normals in the same winding as Three.
  // Adjacent faces deliberately have separate vertices at hard seams.
  const normals=new Float32Array(n*3)
  for(let i=0;i<t;i+=3){
   const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3
   const x=positions[c]-positions[b],y=positions[c+1]-positions[b+1],z=positions[c+2]-positions[b+2]
   const u=positions[a]-positions[b],v=positions[a+1]-positions[b+1],w=positions[a+2]-positions[b+2]
   const X=y*w-z*v,Y=z*u-x*w,Z=x*v-y*u
   normals[a]+=X;normals[b]+=X;normals[c]+=X
   normals[a+1]+=Y;normals[b+1]+=Y;normals[c+1]+=Y
   normals[a+2]+=Z;normals[b+2]+=Z;normals[c+2]+=Z
  }
  for(let i=0;i<normals.length;i+=3){
   const x=normals[i],y=normals[i+1],z=normals[i+2],inv=1/(Math.sqrt(x*x+y*y+z*z)||1)
   normals[i]*=inv;normals[i+1]*=inv;normals[i+2]*=inv
  }
  geo.setAttribute('normal',new T.BufferAttribute(normals,3))
 }
 return geo
}
