// Clip the original four cage lines in undeformed member space. Each half-space
// comes from a convex shard face. Steel is rendered in the shard's own batch,
// so there is no independent body to freeze, trail behind, or reset.
function planes(faces){
 const out=[]
 for(const {xyz:p,steel} of faces){
  if(steel)continue
  for(let j=3;j+5<p.length;j+=3){
   const x=p[j]-p[0],y=p[j+1]-p[1],z=p[j+2]-p[2]
   const a=p[j+3]-p[0],b=p[j+4]-p[1],c=p[j+5]-p[2]
   const nx=y*c-z*b,ny=z*a-x*c,nz=x*b-y*a
   const len=Math.hypot(nx,ny,nz)
   if(len<1e-10)continue
   out.push([nx/len,ny/len,nz/len,(nx*p[0]+ny*p[1]+nz*p[2])/len])
   break
  }
 }
 return out
}
const sides=6
const circle=Array.from({length:sides},(_,j)=>[Math.cos(j*Math.PI*2/sides),Math.sin(j*Math.PI*2/sides)])
export function rodSegments(p){
 const out=[],hits=p.scars,dims=p.originalSize
 if(!p.core||p.mat!=='concrete'||!dims||!p.faces||!hits?.some(h=>h[5]>.95))return out
 // Same cover depth, grid and initial rib pitch as reinforce() in scars.js.
 const k=dims.indexOf(Math.max(...dims)),n=hits[0][3],u=3-k-n
 if(k===n||dims[n]<.24||dims[k]<.7||Math.min(...dims)<.08)return out
 const a=(k+1)%3,b=(k+2)%3,half=dims[k]/2,off=p.uvOffset||[0,0,0]
 const ribs=Math.min(94,Math.ceil(dims[k]/.018)),pitch=dims[k]/ribs
 const boundaries=planes(p.faces)
 if(boundaries.length<4)return out
 for(const side of [-1,1])for(const dir of [-1,1]){
  const line=[0,0,0]
  line[u]=dir*Math.min(.092,dims[u]*.31)
  line[n]=side*(dims[n]*.5-.056)
  const x=line[a]-off[a],y=line[b]-off[b]
  let low=-half,high=half
  for(const f of boundaries){
   const gap=f[3]-f[a]*x-f[b]*y
   if(Math.abs(f[k])<1e-8){
    // Assign a rod exactly on a split plane to only one side.
    if(gap< -1e-7||Math.abs(gap)<=1e-7&&(Math.abs(f[a])>.00001?f[a]:f[b])<0){low=high;break}
   }else{
    const t=off[k]+gap/f[k]
    if(f[k]>0)high=Math.min(high,t)
    else low=Math.max(low,t)
   }
   if(low>=high)break
  }
  if(high-low<.021)continue
  // Both fragments compute the SAME shifted break station. A short stub on
  // one piece corresponds to a recessed end on its neighbour. The function
  // is monotonic even at the outer ends, so subsequent cuts cannot duplicate it.
  const offset=dir*side*(side>0?.044:.034)
  const split=t=>t+offset*Math.min(1,(half-Math.abs(t))*7)
  const lo=split(low)+.001,hi=split(high)-.001
  if(Math.min(high,hi)-Math.max(low,lo)<.018)continue
  // Keep the original serration at exposed impact sites. A buried span needs
  // just two rings even on a multi-storey column.
  const rings=[[lo,.0097],[hi,.0097]]
  for(let j=1;j<ribs;j++){
   const t=j*pitch-half
   if(t<=lo+.002||t>=hi-.002)continue
   if(t-lo<.055||hi-t<.055||hits.some(h=>(h[k]-t)**2+(h[a]-line[a])**2+(h[b]-line[b])**2<h[4]**2))
    rings.push([t,.0097+(j%2)*.002])
  }
  const stub=offset>0?hi-high:low-lo
  if(stub>.012){
   const t=offset>0?high:low
   for(const d of [0,.012,.022]){
    const at=t+Math.sign(offset)*d
    if(d<stub-.002&&!rings.some(r=>Math.abs(r[0]-at)<.003))rings.push([at,d===.012?.0117:.0097])
   }
  }
  rings.sort((x,y)=>x[0]-y[0])
  let prev
  for(const [t,r] of rings){
   const curl=Math.max(low-t,t-high,0)/.044
   const ring=circle.map(([c,s])=>{
    const q=[0,0,0]
    q[k]=t-off[k];q[a]=x+c*r;q[b]=y+s*r
    q[n]-=side*.012*curl*curl
    return q
   })
   if(!prev)out.push({cut:true,steel:true,steelTip:true,xyz:ring.slice().reverse().flat()})
   else for(let j=0;j<sides;j++){
    const i=(j+1)%sides
    out.push({cut:true,steel:true,xyz:[...prev[j],...prev[i],...ring[i],...ring[j]]})
   }
   prev=ring
  }
  out.push({cut:true,steel:true,steelTip:true,xyz:prev.flat()})
 }
 return out
}
