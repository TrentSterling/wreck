import {Vector3} from './three.core.js'

// The thin axis can be x, y or z. The other two axes form a right-handed
// plane. Each polygon is convex and shares its crack vertices with its
// neighbors, so the assembled shards exactly reproduce the original pane.
export function splitPane(p,hit,partial,seed,coarse=false){
 const dim=[p.w,p.h,p.d],k=dim.indexOf(Math.min(...dim)),u=(k+1)%3,v=(k+2)%3
 const w=dim[u],h=dim[v],depth=dim[k]
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const clamp=(a,b)=>Math.max(-b,Math.min(b,a))
 const c=[clamp(hit.getComponent(u),.47*w),clamp(hit.getComponent(v),.47*h)]
 const corners=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],border=[],parts=[]
 const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
 for(let side=0;side<4;side++){
  const a=corners[side],b=corners[(side+1)%4]
  const n=coarse?1:partial?3:2
  for(let i=0;i<n;i++)border.push(lerp(a,b,i?(i+(rand()-.5)*.74)/n:0))
 }
 function cell(poly,rim=false){
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity,twiceArea=0
  const n=poly.length
  for(let i=0;i<n;i++){
   const [x,y]=poly[i],b=poly[(i+1)%n]
   x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
   twiceArea+=x*b[1]-y*b[0]
  }
  const volume=twiceArea*.5*depth
  if(volume<1e-10)return
  const offset=new Vector3().setComponent(u,(x0+x1)/2).setComponent(v,(y0+y1)/2)
  const extents=[0,0,0];extents[k]=depth;extents[u]=x1-x0;extents[v]=y1-y0
  const top=[],bottom=[],faces=[{xyz:top,cut:false},{xyz:bottom,cut:false}]
  const pt=[0,0,0]
  for(const [x,y] of poly){
   pt[u]=x-offset.getComponent(u);pt[v]=y-offset.getComponent(v);pt[k]=depth*.5
   top.push(...pt);pt[k]=-depth*.5;bottom.unshift(...pt)
  }
  for(let i=0;i<n;i++){
   const j=(i+1)%n,a=i*3,b=j*3,d=(n-i-1)*3,e=(n-j-1)*3
   const outer=poly[i][0]===poly[j][0]&&Math.abs(poly[i][0])===w/2||
               poly[i][1]===poly[j][1]&&Math.abs(poly[i][1])===h/2
   faces.push({cut:!outer,xyz:[...bottom.slice(d,d+3),...bottom.slice(e,e+3),...top.slice(b,b+3),...top.slice(a,a+3)]})
  }
  parts.push({w:extents[0],h:extents[1],d:extents[2],offset,faces,hull:top.concat(bottom),volume,rim})
 }
 // A hammer breaks an uneven ring. Occasional longer teeth tear right
 // out to the border, while the surviving lip stays individually solid.
 const radius=Math.min(.34,Math.min(w,h)*.33)
 const inner=partial&&border.map((a,i)=>{
  const r=radius*(.56+rand()*.6+(i%3===1?.48:0))
  return lerp(c,a,Math.min(.87,r/Math.hypot(a[0]-c[0],a[1]-c[1])))
 })
 const first=Math.floor(rand()*4)
 for(let i=0;i<border.length;i++){
  const j=(i+1)%border.length,a=border[i],b=border[j]
  if(partial){
   const lo=inner[i],hi=inner[j]
   cell([c,lo,hi])
   if((i+first)%4===0){cell([lo,a,hi]);cell([a,b,hi],true)}
   else cell([lo,a,b,hi],true)
  }else if(!coarse&&i%4===first){
   const lo=lerp(c,a,.22+rand()*.47),hi=lerp(c,b,.16+rand()*.55)
   cell([c,lo,hi]);cell([lo,a,b,hi])
  }else cell([c,a,b])
 }
 return parts
}

// A narrow sliver of the broad face gets a pale fracture tint. Partition
// the original face so these facets never fight the depth buffer. The
// physics mesh stays simple for subsequent hammer strikes.
export function crackEdges(faces){
 const result=faces.slice(2)
 for(let side=0;side<2;side++){
  const xyz=faces[side].xyz,n=xyz.length/3,mid=[0,0,0]
  for(let i=0;i<xyz.length;i++)mid[i%3]+=xyz[i]/n
  // Cap the bevel in metres. A fixed percentage turned long tower pane
  // cracks into broad strips of white paint. Scaling the whole polygon
  // about one point also keeps every strip coplanar and gap free.
  let extent=0
  for(let i=0;i<xyz.length;i++)extent=Math.max(extent,Math.abs(xyz[i]-mid[i%3]))
  const inset=Math.min(.049,.0042/Math.max(.0001,extent))
  const inner=xyz.map((v,i)=>v+(mid[i%3]-v)*inset)
  result.push({xyz:inner,cut:false})
  for(let i=0;i<n;i++){
   const a=i*3,b=((i+1)%n)*3
   const cut=faces[2+(side?(2*n-2-i)%n:i)].cut
   result.push({cut,xyz:[...xyz.slice(a,a+3),...xyz.slice(b,b+3),...inner.slice(b,b+3),...inner.slice(a,a+3)]})
  }
 }
 return result
}
