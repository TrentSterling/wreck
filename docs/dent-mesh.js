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
export function dentPoint(xyz,dims,mat,hits){
 const steel=mat==='metal',stone=mat==='concrete'||mat==='plaster'
 const d=xyz.slice()
 for(const h of hits){
  const dx=xyz[0]-h[0],dy=xyz[1]-h[1],dz=xyz[2]-h[2],axis=h[3],r=h[4],power=h[5]
  const gap=xyz[axis]-h[axis],thin=steel&&dims[axis]<r*.72
  const t=Math.sqrt(Math.max(0,dx*dx+dy*dy+dz*dz-(thin?gap*gap:0)))/r
  if(t>=1)continue
  const dir=h[axis]>0?1:-1
  let amount
  if(steel){
   const a=Math.atan2(xyz[(axis+1)%3]-h[(axis+1)%3],xyz[(axis+2)%3]-h[(axis+2)%3])
   const pleat=Math.sin(5*a+.8)+.57*Math.sin(9*a-t*4)
   const q=clamp(t+pleat*.077*Math.sin(Math.PI*t),0,1)
   amount=.38*Math.pow(1-q*q,3.4)-.058*Math.exp(-Math.pow((q-.77)*8.4,2))
  }else{
   const grain=mat==='concrete'?concreteGrain(...xyz):noise(...xyz)-.5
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
export function deformGeometry(p,hits,steps=12){
 const dims=[p.w,p.h,p.d],steel=p.mat==='metal'
 const samples=dentSamples(dims,hits,steps)
 const positions=[],original=[],uv=[],idx=[]
 for(let k=0;k<3;k++)for(const sign of [-1,1]){
  const u=(k+1)%3,v=(k+2)%3,A=samples[u],B=samples[v],base=positions.length/3
  for(let j=0;j<B.length;j++)for(let i=0;i<A.length;i++){
   const xyz=[0,0,0]
   xyz[k]=sign*dims[k]*.5;xyz[u]=A[i];xyz[v]=B[j]
   original.push(...xyz)
   const U=k===0?2:0,V=k===1?2:1
   const x=xyz[U]+dims[U]*.5,y=xyz[V]+dims[V]*.5
   if((steel||p.mat==='wood'||p.mat==='paint')&&dims[V]>dims[U])uv.push(y,x)
   else uv.push(x,y)
   const d=dentPoint(xyz,dims,p.mat,hits)
   positions.push(...d)
   if(i&&j){
    const o=base+j*A.length+i,b=o-1,c=o-A.length,e=c-1
    if(sign>0)idx.push(e,c,o,e,o,b)
    else idx.push(e,o,c,e,b,o)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('rest',new T.Float32BufferAttribute(original,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere()
 return geo
}

